"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { BuyProperty, formatCompactPrice, formatIndianCurrency } from "@/data/buyProperties";
import {
  MAP_DEFAULT_CENTER,
  MAP_DEFAULT_ZOOM,
  MAP_FOCUS_ZOOM,
  MAP_TILE_LAYERS,
} from "@/data/mapConfig";

// Import Leaflet styles
import "leaflet/dist/leaflet.css";

interface PropertyMapProps {
  properties: BuyProperty[];
  selectedPropertyId?: string;
  onSelectProperty?: (property: BuyProperty) => void;
  className?: string;
}

export default function PropertyMap({
  properties,
  selectedPropertyId,
  onSelectProperty,
  className = "",
}: PropertyMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const [activeLayer, setActiveLayer] = useState<"satellite" | "streets">("satellite");
  const [clickedProperty, setClickedProperty] = useState<BuyProperty | null>(null);
  const [isMapReady, setIsMapReady] = useState(false);

  // Derive active property cleanly to avoid cascading setState inside effect
  const activeProperty =
    (selectedPropertyId ? properties.find((p) => p.id === selectedPropertyId) : null) ||
    clickedProperty;

  // Initialize Leaflet map instance on mount
  useEffect(() => {
    if (!mapContainerRef.current) return;
    let isMounted = true;

    // Dynamically import Leaflet to ensure browser-only execution
    import("leaflet").then((L) => {
      if (!isMounted || !mapContainerRef.current) return;

      // Clean up previous instance if any
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      // Create Leaflet Map instance
      const map = L.map(mapContainerRef.current, {
        center: MAP_DEFAULT_CENTER,
        zoom: MAP_DEFAULT_ZOOM,
        zoomControl: false, // Custom clean zoom controls
        attributionControl: false,
        scrollWheelZoom: true,
        fadeAnimation: true,
        zoomAnimation: true,
      });

      // Add Tile Layer (Satellite by default)
      const initialLayerConfig = MAP_TILE_LAYERS.satellite;
      const tileLayer = L.tileLayer(initialLayerConfig.url, {
        subdomains: initialLayerConfig.subdomains,
        maxZoom: initialLayerConfig.maxZoom,
        attribution: initialLayerConfig.attribution,
      }).addTo(map);

      tileLayerRef.current = tileLayer;
      mapInstanceRef.current = map;
      setIsMapReady(true);

      // Invalidate size after layout settles to guarantee all tiles are fetched immediately
      setTimeout(() => {
        if (map) {
          map.invalidateSize();
        }
      }, 150);

      // Listen for window resize
      const onResize = () => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
        }
      };
      window.addEventListener("resize", onResize);

      // Also observe container size changes (CSS height tweaks, parent resizing)
      let resizeObserver: ResizeObserver | null = null;
      if (typeof ResizeObserver !== "undefined" && mapContainerRef.current) {
        resizeObserver = new ResizeObserver(() => {
          if (mapInstanceRef.current) {
            mapInstanceRef.current.invalidateSize();
          }
        });
        resizeObserver.observe(mapContainerRef.current);
      }
    });

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Switch between Satellite and Street Map
  const handleToggleLayer = useCallback(() => {
    if (!mapInstanceRef.current) return;
    const nextLayer = activeLayer === "satellite" ? "streets" : "satellite";
    const layerConfig = MAP_TILE_LAYERS[nextLayer];

    import("leaflet").then((L) => {
      if (!mapInstanceRef.current) return;
      if (tileLayerRef.current) {
        mapInstanceRef.current.removeLayer(tileLayerRef.current);
      }
      const newTileLayer = L.tileLayer(layerConfig.url, {
        subdomains: layerConfig.subdomains,
        maxZoom: layerConfig.maxZoom,
        attribution: layerConfig.attribution,
      }).addTo(mapInstanceRef.current);

      tileLayerRef.current = newTileLayer;
      setActiveLayer(nextLayer);
    });
  }, [activeLayer]);

  // Reset view back to MAP_DEFAULT_CENTER and MAP_DEFAULT_ZOOM
  const handleResetView = useCallback(() => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.flyTo(MAP_DEFAULT_CENTER, MAP_DEFAULT_ZOOM, {
      duration: 1.2,
      easeLinearity: 0.25,
    });
    setClickedProperty(null);
  }, []);

  // Custom Zoom controls
  const handleZoomIn = useCallback(() => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomIn();
    }
  }, []);

  const handleZoomOut = useCallback(() => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomOut();
    }
  }, []);

  // Update Markers when properties list or active selection changes
  useEffect(() => {
    if (!mapInstanceRef.current || !isMapReady) return;
    const map = mapInstanceRef.current;

    import("leaflet").then((L) => {
      // Remove stale markers
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current.clear();

      properties.forEach((prop) => {
        const lat = prop.latitude ?? prop.location.latitude;
        const lng = prop.longitude ?? prop.location.longitude;
        if (!lat || !lng) return;

        const isSelected =
          (selectedPropertyId && prop.id === selectedPropertyId) ||
          (activeProperty && activeProperty.id === prop.id);

        // Category icon emoji
        const categoryIcon =
          prop.type === "House" || prop.type === "Villa"
            ? "🏡"
            : prop.type === "Land"
            ? "🌴"
            : prop.type === "Commercial"
            ? "🏢"
            : "📐";

        const formattedPrice = formatCompactPrice(prop.price);

        // Custom HTML for the available buy property marker pin
        const markerHtml = `
          <div class="property-marker-wrapper ${isSelected ? "is-selected" : ""}" data-id="${prop.id}">
            <div class="property-marker-pin">
              <span class="marker-icon">${categoryIcon}</span>
              <span class="marker-label">${formattedPrice} • ${prop.type}</span>
            </div>
            <div class="marker-pointer"></div>
          </div>
        `;

        const customIcon = L.divIcon({
          className: "custom-property-div-icon",
          html: markerHtml,
          iconSize: [isSelected ? 124 : 110, 38],
          iconAnchor: [isSelected ? 62 : 55, 38],
        });

        const marker = L.marker([lat, lng], {
          icon: customIcon,
          title: `${prop.title} - ${formatIndianCurrency(prop.price)}`,
          riseOnHover: true,
        }).addTo(map);

        // Marker click handler: smoothly fly and zoom in close to the selected property
        marker.on("click", () => {
          setClickedProperty(prop);
          if (onSelectProperty) onSelectProperty(prop);

          map.flyTo([lat, lng], Math.max(map.getZoom(), MAP_FOCUS_ZOOM), {
            duration: 1.2,
            easeLinearity: 0.25,
          });
        });

        markersRef.current.set(prop.id, marker);
      });
    });
  }, [properties, selectedPropertyId, activeProperty, isMapReady, onSelectProperty]);

  // Synchronize map center when external selection changes
  useEffect(() => {
    if (!selectedPropertyId || !mapInstanceRef.current) return;
    const found = properties.find((p) => p.id === selectedPropertyId);
    if (found && (found.latitude || found.location.latitude)) {
      const lat = found.latitude ?? found.location.latitude!;
      const lng = found.longitude ?? found.location.longitude!;
      mapInstanceRef.current.flyTo(
        [lat, lng],
        Math.max(mapInstanceRef.current.getZoom(), MAP_FOCUS_ZOOM),
        { duration: 1.2, easeLinearity: 0.25 }
      );
    }
  }, [selectedPropertyId, properties]);

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      {/* Real Interactive Map Canvas */}
      <div
        ref={mapContainerRef}
        className="w-full h-full z-0 cursor-grab active:cursor-grabbing outline-none"
        style={{ minHeight: "100%" }}
      />

      {/* Modern Map Controls (Top Right on desktop) */}
      <div className="absolute top-20 sm:top-24 right-3 sm:right-6 z-20 flex flex-col gap-2">
        {/* Layer Switcher (Satellite / Street Map) */}
        <button
          type="button"
          onClick={handleToggleLayer}
          aria-label="Switch map layer"
          className="bg-white/95 hover:bg-white text-[#141210] hover:text-[#F5901E] px-3 py-1.5 rounded-full text-xs font-bold shadow-md border border-gray-200 backdrop-blur-md flex items-center gap-1.5 transition-all duration-200 cursor-pointer active:scale-95"
          title={`Switch to ${activeLayer === "satellite" ? "Street Map" : "Satellite"}`}
        >
          <span>{activeLayer === "satellite" ? "🗺️" : "🛰️"}</span>
          <span className="hidden sm:inline">
            {activeLayer === "satellite" ? "Map" : "Satellite"}
          </span>
        </button>

        {/* Reset View Button */}
        <button
          type="button"
          onClick={handleResetView}
          aria-label="Reset map view to default"
          className="bg-white/95 hover:bg-white text-[#141210] hover:text-[#F5901E] p-2 sm:px-3 sm:py-1.5 rounded-full text-xs font-bold shadow-md border border-gray-200 backdrop-blur-md flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer active:scale-95"
          title="Reset to default center"
        >
          <svg
            className="w-4 h-4 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="9" strokeWidth="2" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
            <line x1="12" y1="2" x2="12" y2="5" strokeWidth="2" strokeLinecap="round" />
            <line x1="12" y1="19" x2="12" y2="22" strokeWidth="2" strokeLinecap="round" />
            <line x1="2" y1="12" x2="5" y2="12" strokeWidth="2" strokeLinecap="round" />
            <line x1="19" y1="12" x2="22" y2="12" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Modern Zoom Controls (+ / -) in Bottom Right */}
      <div className="absolute bottom-24 sm:bottom-28 md:bottom-32 right-3 sm:right-6 z-30 flex flex-col gap-1.5 pointer-events-auto">
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label="Zoom in"
          title="Zoom in"
          className="w-9 h-9 sm:w-10 sm:h-10 bg-white/95 hover:bg-white text-[#141210] hover:text-[#F5901E] rounded-xl shadow-md border border-gray-200 backdrop-blur-md flex items-center justify-center font-bold text-lg transition-transform active:scale-95 cursor-pointer"
        >
          +
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label="Zoom out"
          title="Zoom out"
          className="w-9 h-9 sm:w-10 sm:h-10 bg-white/95 hover:bg-white text-[#141210] hover:text-[#F5901E] rounded-xl shadow-md border border-gray-200 backdrop-blur-md flex items-center justify-center font-bold text-lg transition-transform active:scale-95 cursor-pointer"
        >
          −
        </button>
      </div>

      {/* Available Property Marker Info Card (Renders when marker is clicked) */}
      {activeProperty && (
        <div className="absolute bottom-24 sm:bottom-28 left-3 sm:left-6 right-3 sm:right-auto z-30 max-w-[340px] sm:w-[330px] bg-white rounded-2xl p-3 shadow-2xl border border-gray-100 animate-modal-content">
          <div className="relative w-full h-[120px] rounded-xl overflow-hidden mb-2 bg-gray-100">
            <Image
              src={activeProperty.images[0] || "/images/properties/property-plot.png"}
              alt={activeProperty.title}
              fill
              className="object-cover"
            />
            {/* Close card button */}
            <button
              type="button"
              onClick={() => {
                setClickedProperty(null);
                if (onSelectProperty) onSelectProperty({ id: "" } as BuyProperty);
              }}
              aria-label="Close details"
              className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
            >
              ✕
            </button>
            {/* Type badge */}
            <span className="absolute bottom-2 left-2 bg-[#F5901E] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
              {activeProperty.type} • {activeProperty.area.value} {activeProperty.area.unit}
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-sm font-bold text-[#141210] line-clamp-1">
                {activeProperty.title}
              </h4>
              <span className="text-[11px] font-bold text-[#2D7335] bg-green-50 px-2 py-0.5 rounded-md border border-green-200/60 whitespace-nowrap">
                For Sale
              </span>
            </div>

            <div className="flex items-center gap-1 text-[11px] text-gray-500">
              <span>📍</span>
              <span className="truncate">{activeProperty.location.area}, {activeProperty.location.city}</span>
            </div>

            <div className="text-sm font-extrabold text-[#F5901E] mt-0.5">
              {formatIndianCurrency(activeProperty.price)}
              {activeProperty.priceNegotiable && (
                <span className="text-[10px] font-normal text-gray-500 ml-1">(Negotiable)</span>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-gray-100">
              <span className="text-[11px] font-semibold text-gray-500 truncate max-w-[150px]">
                {activeProperty.details.approval || "Clear Title"}
              </span>

              <Link
                href={`/buy-property/${activeProperty.slug}`}
                className="btn-interactive bg-[#F5901E] hover:bg-[#E67A0A] text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-xs flex items-center gap-1 transition-colors"
              >
                <span>View Property</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Custom Leaflet Styles */}
      <style jsx global>{`
        .leaflet-container {
          background-color: #1b2229;
          font-family: inherit;
        }

        .custom-property-div-icon {
          background: transparent !important;
          border: none !important;
        }

        /* Marker Pin */
        .property-marker-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          transform: translateZ(0);
          transition: transform 0.28s cubic-bezier(0.2, 0.9, 0.3, 1), filter 0.28s ease;
        }

        .property-marker-wrapper:hover {
          transform: scale(1.1) translateY(-2px);
          z-index: 1000 !important;
        }

        .property-marker-wrapper.is-selected {
          transform: scale(1.15) translateY(-4px);
          z-index: 1001 !important;
        }

        .property-marker-pin {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: #ffffff;
          color: #141210;
          padding: 4px 9px;
          border-radius: 9999px;
          border: 2px solid #f5901e;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
          font-weight: 700;
          font-size: 11px;
          white-space: nowrap;
          transition: all 0.25s ease;
        }

        .property-marker-wrapper.is-selected .property-marker-pin {
          background: #f5901e;
          color: #ffffff;
          border-color: #ffffff;
          box-shadow: 0 6px 20px rgba(245, 144, 30, 0.6);
        }

        .marker-icon {
          font-size: 12px;
          line-height: 1;
        }

        .marker-label {
          font-weight: 700;
          letter-spacing: -0.01em;
        }

        .marker-pointer {
          width: 0;
          height: 0;
          border-left: 6px solid transparent;
          border-right: 6px solid transparent;
          border-top: 6px solid #f5901e;
          margin-top: -1px;
        }

        .property-marker-wrapper.is-selected .marker-pointer {
          border-top-color: #ffffff;
        }
      `}</style>
    </div>
  );
}
