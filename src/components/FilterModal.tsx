"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Property } from "@/data/properties";

export interface FilterState {
  // Property Tab
  category: string;
  year: string;
  status: string;
  location: string;

  // Preferences Tab
  minBudget: number; // in Lakhs, 0 = no min
  maxBudget: number; // in Lakhs, 0 = no max
  budgetUnit: "lakhs" | "crores";
  minArea: number; // in sqft, 0 = no min
  maxArea: number; // in sqft, 0 = no max
  bhk: string; // "All" | "4 BHK"
  amenities: string[]; // multi-select
  sortBy: "newest" | "oldest" | "area-desc" | "area-asc";
  maxDistance: number; // in km, 0 = no filter
  userCoords: { lat: number; lng: number } | null;
  distanceOrigin: string; // "All" | "Current" | "Coimbatore" | "Pollachi" | "Saravanampatti"
}

export const defaultFilterState: FilterState = {
  category: "All",
  year: "All",
  status: "All",
  location: "All",
  minBudget: 0,
  maxBudget: 0,
  budgetUnit: "lakhs",
  minArea: 0,
  maxArea: 0,
  bhk: "All",
  amenities: [],
  sortBy: "newest",
  maxDistance: 0,
  userCoords: null,
  distanceOrigin: "All",
};

// Haversine formula for distance in km
function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Pure filter engine applied ONLY to Completed Projects
export function filterCompletedProjects(
  properties: Property[],
  filters: FilterState,
  searchQuery: string = ""
): Property[] {
  const filtered = properties.filter((item) => {
    // -------------------------------------------------------------
    // 1. PROPERTY TAB CRITERIA
    // -------------------------------------------------------------
    if (filters.category !== "All" && item.category !== filters.category) {
      return false;
    }

    if (filters.year !== "All" && item.completionYear !== filters.year) {
      return false;
    }

    if (filters.status !== "All" && item.projectStatus !== filters.status) {
      return false;
    }

    if (
      filters.location !== "All" &&
      !item.location.toLowerCase().includes(filters.location.toLowerCase())
    ) {
      return false;
    }

    // -------------------------------------------------------------
    // 2. PREFERENCES TAB CRITERIA
    // -------------------------------------------------------------
    // Budget range (stored in Lakhs)
    if (item.priceNum !== undefined) {
      if (filters.minBudget > 0 && item.priceNum < filters.minBudget) {
        return false;
      }
      if (filters.maxBudget > 0 && item.priceNum > filters.maxBudget) {
        return false;
      }
    }

    // Land / Built-up area in sq.ft
    if (item.areaSqft !== undefined) {
      if (filters.minArea > 0 && item.areaSqft < filters.minArea) {
        return false;
      }
      if (filters.maxArea > 0 && item.areaSqft > filters.maxArea) {
        return false;
      }
    }

    // Bedrooms / BHK (applied only if specifically chosen)
    if (filters.bhk !== "All") {
      if (!item.bhk || item.bhk !== filters.bhk) {
        return false;
      }
    }

    // Amenities (all selected amenities must be present)
    if (filters.amenities && filters.amenities.length > 0) {
      const allSpecs = [
        item.specs || "",
        ...(item.features || []),
        item.leadHeading || "",
      ]
        .join(" ")
        .toLowerCase();

      const hasAll = filters.amenities.every((amenity) =>
        allSpecs.includes(amenity.toLowerCase())
      );
      if (!hasAll) return false;
    }

    // Distance calculation
    if (filters.maxDistance > 0) {
      let originLat = 0;
      let originLng = 0;

      if (filters.distanceOrigin === "Current" && filters.userCoords) {
        originLat = filters.userCoords.lat;
        originLng = filters.userCoords.lng;
      } else if (filters.distanceOrigin === "Coimbatore") {
        originLat = 11.0168;
        originLng = 76.9558;
      } else if (filters.distanceOrigin === "Pollachi") {
        originLat = 10.6609;
        originLng = 77.0048;
      } else if (filters.distanceOrigin === "Saravanampatti") {
        originLat = 11.0805;
        originLng = 76.995;
      }

      if (originLat && originLng) {
        const dist = calculateDistanceKm(originLat, originLng, item.latitude, item.longitude);
        if (dist > filters.maxDistance) return false;
      }
    }

    // Optional Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchLoc = item.location.toLowerCase().includes(q);
      const matchCat = item.category.toLowerCase().includes(q);
      const matchType = item.projectType.toLowerCase().includes(q);
      if (!matchTitle && !matchLoc && !matchCat && !matchType) return false;
    }

    return true;
  });

  // Sorting by project completion or area
  if (filters.sortBy === "newest") {
    filtered.sort((a, b) => parseInt(b.completionYear || "0") - parseInt(a.completionYear || "0"));
  } else if (filters.sortBy === "oldest") {
    filtered.sort((a, b) => parseInt(a.completionYear || "0") - parseInt(b.completionYear || "0"));
  } else if (filters.sortBy === "area-desc") {
    filtered.sort((a, b) => (b.areaSqft || 0) - (a.areaSqft || 0));
  } else if (filters.sortBy === "area-asc") {
    filtered.sort((a, b) => (a.areaSqft || 0) - (b.areaSqft || 0));
  }

  return filtered;
}

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onApplyFilters: (newFilters: FilterState) => void;
  onResetFilters: () => void;
  allProperties: Property[];
  searchQuery?: string;
}

export default function FilterModal({
  isOpen,
  onClose,
  filters,
  onApplyFilters,
  onResetFilters,
  allProperties,
  searchQuery = "",
}: FilterModalProps) {
  const [activeTab, setActiveTab] = useState<"property" | "preferences">("property");
  const [localFilters, setLocalFilters] = useState<FilterState>(filters);
  const [geoStatus, setGeoStatus] = useState<string>("");

  const [prevFilters, setPrevFilters] = useState<FilterState>(filters);
  if (prevFilters !== filters) {
    setPrevFilters(filters);
    setLocalFilters(filters);
  }

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Compute live result count based on current local selections
  const previewResultsCount = useMemo(() => {
    return filterCompletedProjects(allProperties, localFilters, searchQuery).length;
  }, [allProperties, localFilters, searchQuery]);

  if (!isOpen) return null;

  // Real categories present in completed projects
  const propertyCategories = [
    { label: "All Projects", value: "All" },
    { label: "Plots", value: "Plots" },
    { label: "Villas", value: "Villas" },
    { label: "Farm Land", value: "Farm Land" },
    { label: "Land", value: "Land" },
    { label: "Commercial", value: "Commercial" },
  ];

  const yearOptions = ["All", "2024", "2023", "2022"];
  const statusOptions = [
    { label: "All", value: "All" },
    { label: "Completed & Handed Over", value: "Completed & Handed Over" },
    { label: "Fully Developed & Sold", value: "Fully Developed & Sold" },
  ];
  const locationOptions = ["All", "Coimbatore", "Saravanampatti", "Pollachi", "Avinashi Road", "Kovaipudur"];

  const amenityOptions = [
    "DTCP & RERA Approved",
    "Blacktop Roads",
    "Drainage",
    "Security",
    "Solar",
    "Park",
    "Borewell",
  ];

  const handleApply = () => {
    onApplyFilters(localFilters);
    onClose();
  };

  const handleClearAll = () => {
    setLocalFilters(defaultFilterState);
    onResetFilters();
  };

  const handleToggleAmenity = (amenity: string) => {
    setLocalFilters((prev) => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((a) => a !== amenity)
          : [...prev.amenities, amenity],
      };
    });
  };

  const handleRequestGeoLocation = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoStatus("Geolocation is not supported by your browser");
      return;
    }
    setGeoStatus("Locating...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocalFilters((prev) => ({
          ...prev,
          userCoords: {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          },
          distanceOrigin: "Current",
        }));
        setGeoStatus("Location detected successfully");
      },
      (err) => {
        setGeoStatus(err.message || "Unable to retrieve your location");
      },
      { timeout: 10000 }
    );
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm animate-modal-backdrop cursor-pointer"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-modal-title"
        className="relative w-full bg-transparent rounded-[32px] shadow-2xl flex flex-col animate-modal-content cursor-default"
        style={{
          maxWidth: "640px", 
          maxHeight: "75vh",  
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* =========================================================================
            TOP CONNECTED TAB HEADER (Exact Reference with Symmetrical Scooped Dip)
            ========================================================================= */}
{/* TOP FOLDER-STYLE TAB HEADER: two raised tabs with a deep valley between */}
<div className="relative w-full h-[52px] select-none shrink-0 bg-transparent">
  <svg
    viewBox="0 0 500 52"
    preserveAspectRatio="none"
    className="absolute inset-0 w-full h-full pointer-events-none"
    aria-hidden="true"
  >
    {/* LEFT TAB fill (Property) */}
    <path
      d="M 1 52 L 1 22 C 1 10.3 10.3 1 22 1 L 118 1 C 165 1 168 51 215 51 L 215 52 Z"
      style={{
        fill: activeTab === "property" ? "#ffffff" : "#FEDEB5",
        transition: "fill 350ms ease",
      }}
    />

    {/* RIGHT TAB fill (Preferences) */}
    <path
      d="M 285 52 L 285 51 C 332 51 335 1 382 1 L 478 1 C 489.7 1 499 10.3 499 22 L 499 52 Z"
      style={{
        fill: activeTab === "preferences" ? "#ffffff" : "#FEDEB5",
        transition: "fill 350ms ease",
      }}
    />

    {/* Orange outline: left tab */}
    <path
      d="M 1 52 L 1 22 C 1 10.3 10.3 1 22 1 L 118 1 C 165 1 168 51 215 51"
      fill="none"
      stroke="#F5901E"
      strokeWidth="2"
      vectorEffect="non-scaling-stroke"
    />

    {/* Orange outline: right tab */}
    <path
      d="M 285 51 C 332 51 335 1 382 1 L 478 1 C 489.7 1 499 10.3 499 22 L 499 52"
      fill="none"
      stroke="#F5901E"
      strokeWidth="2"
      vectorEffect="non-scaling-stroke"
    />

    {/* Bottom line: shown when Preferences is active
        (under the peach Property tab + the valley floor) */}
    <path
      d="M 1 51 L 285 51"
      fill="none"
      stroke="#F5901E"
      strokeWidth="2"
      vectorEffect="non-scaling-stroke"
      style={{
        opacity: activeTab === "preferences" ? 1 : 0,
        transition: "opacity 350ms ease",
      }}
    />

    {/* Bottom line: shown when Property is active
        (under the valley floor + the peach Preferences tab) */}
    <path
      d="M 215 51 L 499 51"
      fill="none"
      stroke="#F5901E"
      strokeWidth="2"
      vectorEffect="non-scaling-stroke"
      style={{
        opacity: activeTab === "property" ? 1 : 0,
        transition: "opacity 350ms ease",
      }}
    />
  </svg>

  <div
    role="tablist"
    aria-label="Filter sections"
    className="relative z-10 grid grid-cols-2 w-full h-full"
  >
    {/* Tab 1: Property (label sits on the left of its tab) */}
    <button
      type="button"
      role="tab"
      id="tab-property"
      aria-controls="panel-property"
      aria-selected={activeTab === "property"}
      onClick={() => setActiveTab("property")}
      className="group flex flex-col justify-end items-start pl-6 sm:pl-8 pb-2.5 h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5901E] active:scale-95 transition-transform"
    >
      <div className="flex flex-col items-start">
        <span
          className={`text-base sm:text-lg font-bold tracking-tight transition-all duration-300 origin-left ${
            activeTab === "property"
              ? "text-[#F5901E] scale-105 animate-tab-pop"
              : "text-[#D97706] group-hover:text-[#F5901E] group-hover:-translate-y-0.5"
          }`}
        >
          Property
        </span>
        <span
          className={`w-full h-[2.5px] bg-[#F5901E] rounded-full mt-1 origin-left transition-transform duration-300 ease-out ${
            activeTab === "property" ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </div>
    </button>

    {/* Tab 2: Preferences (label sits on the right of its tab) */}
    <button
      type="button"
      role="tab"
      id="tab-preferences"
      aria-controls="panel-preferences"
      aria-selected={activeTab === "preferences"}
      onClick={() => setActiveTab("preferences")}
      className="group flex flex-col justify-end items-end pr-5 sm:pr-7 pb-2.5 h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5901E] active:scale-95 transition-transform"
    >
      <div className="flex flex-col items-start">
        <span
          className={`text-base sm:text-lg font-bold tracking-tight transition-all duration-300 origin-left ${
            activeTab === "preferences"
              ? "text-[#F5901E] scale-105 animate-tab-pop"
              : "text-[#D97706] group-hover:text-[#F5901E] group-hover:-translate-y-0.5"
          }`}
        >
          Preferences
        </span>
        <span
          className={`w-full h-[2.5px] bg-[#F5901E] rounded-full mt-1 origin-left transition-transform duration-300 ease-out ${
            activeTab === "preferences" ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </div>
    </button>
  </div>

  {/* Close button floats at the top-right corner so it doesn't crowd the tabs */}
  <button
    type="button"
    onClick={onClose}
    aria-label="Close filter modal"
    className="absolute z-20 -top-2.5 -right-2.5 sm:-top-3 sm:-right-3 w-8 h-8 rounded-full bg-white border-2 border-[#F5901E] text-[#F5901E] shadow-lg flex items-center justify-center hover:bg-[#F5901E] hover:text-white hover:rotate-90 active:scale-90 transition-all duration-300 cursor-pointer"
  >
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  </button>
</div>

        <h2 id="filter-modal-title" className="sr-only">
          Filter Completed Projects
        </h2>

        {/* =========================================================================
            SCROLLABLE FILTER CONTENT AREA
            ========================================================================= */}
        <div className="flex-1 overflow-y-auto filter-card-scrollbar px-5 sm:px-8 py-5 sm:py-6 flex flex-col gap-6 bg-white border-x-2 border-[#F5901E]">
          {/* =========================================================================
              TAB 1: PROPERTY (Development Type, Year, Status, Location)
              ========================================================================= */}
          {activeTab === "property" && (
            <div
              id="panel-property"
              role="tabpanel"
              aria-labelledby="tab-property"
              className="flex flex-col gap-6 animate-fade-in"
            >
              {/* 1. PROPERTY TYPE */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between pb-1.5">
                  <span className="text-xs sm:text-[13px] font-extrabold tracking-wide uppercase text-[#141210]">
                    Property Type
                  </span>
                </div>
                <div className="w-full h-[1px] bg-gray-200 mb-3" />
                <div className="flex flex-wrap gap-2.5">
                  {propertyCategories.map((cat) => {
                    const isSelected = localFilters.category === cat.value;
                    return (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() =>
                          setLocalFilters((prev) => ({ ...prev, category: cat.value }))
                        }
                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${isSelected
                            ? "border-2 border-[#F5901E] bg-white text-[#141210] shadow-2xs"
                            : "border border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                          }`}
                      >
                        {/* Radio Dot indicator matching reference */}
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isSelected
                              ? "border-2 border-[#F5901E]"
                              : "border border-gray-300"
                            }`}
                        >
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-[#F5901E]" />
                          )}
                        </span>
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. COMPLETION YEAR */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between pb-1.5">
                  <span className="text-xs sm:text-[13px] font-extrabold tracking-wide uppercase text-[#141210]">
                    Completion Year
                  </span>
                </div>
                <div className="w-full h-[1px] bg-gray-200 mb-3" />
                <div className="flex flex-wrap gap-2.5">
                  {yearOptions.map((year) => {
                    const isSelected = localFilters.year === year;
                    return (
                      <button
                        key={year}
                        type="button"
                        onClick={() =>
                          setLocalFilters((prev) => ({ ...prev, year }))
                        }
                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${isSelected
                            ? "border-2 border-[#F5901E] bg-white text-[#141210] shadow-2xs"
                            : "border border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                          }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isSelected
                              ? "border-2 border-[#F5901E]"
                              : "border border-gray-300"
                            }`}
                        >
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-[#F5901E]" />
                          )}
                        </span>
                        <span>{year === "All" ? "All Years" : year}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. PROJECT STATUS */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between pb-1.5">
                  <span className="text-xs sm:text-[13px] font-extrabold tracking-wide uppercase text-[#141210]">
                    Project Status
                  </span>
                </div>
                <div className="w-full h-[1px] bg-gray-200 mb-3" />
                <div className="flex flex-wrap gap-2.5">
                  {statusOptions.map((status) => {
                    const isSelected = localFilters.status === status.value;
                    return (
                      <button
                        key={status.value}
                        type="button"
                        onClick={() =>
                          setLocalFilters((prev) => ({ ...prev, status: status.value }))
                        }
                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${isSelected
                            ? "border-2 border-[#F5901E] bg-white text-[#141210] shadow-2xs"
                            : "border border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                          }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isSelected
                              ? "border-2 border-[#F5901E]"
                              : "border border-gray-300"
                            }`}
                        >
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-[#F5901E]" />
                          )}
                        </span>
                        <span>{status.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. LOCATION */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between pb-1.5">
                  <span className="text-xs sm:text-[13px] font-extrabold tracking-wide uppercase text-[#141210]">
                    Location
                  </span>
                </div>
                <div className="w-full h-[1px] bg-gray-200 mb-3" />
                <div className="flex flex-wrap gap-2.5">
                  {locationOptions.map((loc) => {
                    const isSelected = localFilters.location === loc;
                    return (
                      <button
                        key={loc}
                        type="button"
                        onClick={() =>
                          setLocalFilters((prev) => ({ ...prev, location: loc }))
                        }
                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${isSelected
                            ? "border-2 border-[#F5901E] bg-white text-[#141210] shadow-2xs"
                            : "border border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                          }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isSelected
                              ? "border-2 border-[#F5901E]"
                              : "border border-gray-300"
                            }`}
                        >
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-[#F5901E]" />
                          )}
                        </span>
                        <span>{loc === "All" ? "All Locations" : loc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 2: PREFERENCES (Budget, Area, Bedrooms, Amenities, Sort, Distance)
              ========================================================================= */}
          {activeTab === "preferences" && (
            <div
              id="panel-preferences"
              role="tabpanel"
              aria-labelledby="tab-preferences"
              className="flex flex-col gap-6 animate-fade-in"
            >
              {/* A. PRICE / BUDGET RANGE (Exact UI from screenshot) */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between pb-1.5">
                  <span className="text-xs sm:text-[13px] font-extrabold tracking-wide uppercase text-[#141210]">
                    Price Range
                  </span>
                </div>
                <div className="w-full h-[1px] bg-gray-200 mb-3" />

                {/* Min & Max inputs */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 items-center">
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-bold text-gray-500 uppercase">
                      Min Price
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-sm">
                        ₹
                      </span>
                      <input
                        type="number"
                        placeholder="Min (Lakhs)"
                        value={localFilters.minBudget || ""}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setLocalFilters((prev) => ({
                            ...prev,
                            minBudget: Math.max(0, val),
                          }));
                        }}
                        className="w-full pl-8 pr-3 py-2 rounded-2xl border border-gray-200 bg-white text-sm font-semibold text-[#141210] focus:outline-none focus:border-[#F5901E] shadow-2xs"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-bold text-gray-500 uppercase">
                      Max Price
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-sm">
                        ₹
                      </span>
                      <input
                        type="number"
                        placeholder="Max (Lakhs)"
                        value={localFilters.maxBudget || ""}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setLocalFilters((prev) => ({
                            ...prev,
                            maxBudget: Math.max(0, val),
                          }));
                        }}
                        className="w-full pl-8 pr-3 py-2 rounded-2xl border border-gray-200 bg-white text-sm font-semibold text-[#141210] focus:outline-none focus:border-[#F5901E] shadow-2xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Unit chips: Lakhs / Crores */}
                <div className="flex items-center gap-2 mt-3">
                  <button
                    type="button"
                    onClick={() =>
                      setLocalFilters((prev) => ({ ...prev, budgetUnit: "lakhs" }))
                    }
                    className={`px-3.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${localFilters.budgetUnit === "lakhs"
                        ? "bg-[#FEDEB5] text-[#141210]"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                  >
                    Lakhs
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLocalFilters((prev) => ({ ...prev, budgetUnit: "crores" }))
                    }
                    className={`px-3.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${localFilters.budgetUnit === "crores"
                        ? "bg-[#FEDEB5] text-[#141210]"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                  >
                    Crores
                  </button>
                </div>
              </div>

              {/* B. PLOT / LAND AREA (sq.ft) */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between pb-1.5">
                  <span className="text-xs sm:text-[13px] font-extrabold tracking-wide uppercase text-[#141210]">
                    Plot / Land Area (Sq.ft)
                  </span>
                </div>
                <div className="w-full h-[1px] bg-gray-200 mb-3" />
                <div className="grid grid-cols-2 gap-3 sm:gap-4 items-center">
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-bold text-gray-500 uppercase">
                      Min Area
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 1200"
                      value={localFilters.minArea || ""}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setLocalFilters((prev) => ({
                          ...prev,
                          minArea: Math.max(0, val),
                        }));
                      }}
                      className="w-full px-3.5 py-2 rounded-2xl border border-gray-200 bg-white text-sm font-semibold text-[#141210] focus:outline-none focus:border-[#F5901E] shadow-2xs"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-bold text-gray-500 uppercase">
                      Max Area
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 5000"
                      value={localFilters.maxArea || ""}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setLocalFilters((prev) => ({
                          ...prev,
                          maxArea: Math.max(0, val),
                        }));
                      }}
                      className="w-full px-3.5 py-2 rounded-2xl border border-gray-200 bg-white text-sm font-semibold text-[#141210] focus:outline-none focus:border-[#F5901E] shadow-2xs"
                    />
                  </div>
                </div>
              </div>

              {/* C. BEDROOMS / BHK */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between pb-1.5">
                  <span className="text-xs sm:text-[13px] font-extrabold tracking-wide uppercase text-[#141210]">
                    Bedrooms / Configuration
                  </span>
                </div>
                <div className="w-full h-[1px] bg-gray-200 mb-3" />
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { label: "All Properties (Plots & Villas)", value: "All" },
                    { label: "4 BHK Luxury Villas", value: "4 BHK" },
                  ].map((opt) => {
                    const isSelected = localFilters.bhk === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          setLocalFilters((prev) => ({ ...prev, bhk: opt.value }))
                        }
                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${isSelected
                            ? "border-2 border-[#F5901E] bg-white text-[#141210] shadow-2xs"
                            : "border border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                          }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isSelected
                              ? "border-2 border-[#F5901E]"
                              : "border border-gray-300"
                            }`}
                        >
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-[#F5901E]" />
                          )}
                        </span>
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* D. AMENITIES (Multi-Select) */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between pb-1.5">
                  <span className="text-xs sm:text-[13px] font-extrabold tracking-wide uppercase text-[#141210]">
                    Amenities & Features
                  </span>
                </div>
                <div className="w-full h-[1px] bg-gray-200 mb-3" />
                <div className="flex flex-wrap gap-2.5">
                  {amenityOptions.map((amenity) => {
                    const isSelected = localFilters.amenities.includes(amenity);
                    return (
                      <button
                        key={amenity}
                        type="button"
                        onClick={() => handleToggleAmenity(amenity)}
                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${isSelected
                            ? "border-2 border-[#F5901E] bg-white text-[#141210] shadow-2xs"
                            : "border border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                          }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isSelected
                              ? "border-2 border-[#F5901E]"
                              : "border border-gray-300"
                            }`}
                        >
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-[#F5901E]" />
                          )}
                        </span>
                        <span>{amenity}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* E. SORT ORDER */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between pb-1.5">
                  <span className="text-xs sm:text-[13px] font-extrabold tracking-wide uppercase text-[#141210]">
                    Sort Order
                  </span>
                </div>
                <div className="w-full h-[1px] bg-gray-200 mb-3" />
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { label: "Newest Completed First (2024 → 2022)", value: "newest" },
                    { label: "Oldest Completed First (2022 → 2024)", value: "oldest" },
                    { label: "Largest Area First", value: "area-desc" },
                    { label: "Smallest Area First", value: "area-asc" },
                  ].map((opt) => {
                    const isSelected = localFilters.sortBy === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          setLocalFilters((prev) => ({
                            ...prev,
                            sortBy: opt.value as FilterState["sortBy"],
                          }))
                        }
                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${isSelected
                            ? "border-2 border-[#F5901E] bg-white text-[#141210] shadow-2xs"
                            : "border border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                          }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isSelected
                              ? "border-2 border-[#F5901E]"
                              : "border border-gray-300"
                            }`}
                        >
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-[#F5901E]" />
                          )}
                        </span>
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* F. DISTANCE FROM LOCATION */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between pb-1.5">
                  <span className="text-xs sm:text-[13px] font-extrabold tracking-wide uppercase text-[#141210]">
                    Distance from Location
                  </span>
                </div>
                <div className="w-full h-[1px] bg-gray-200 mb-3" />

                {/* Location Anchors */}
                <div className="flex flex-wrap gap-2.5 mb-3">
                  {[
                    { label: "All Hubs", value: "All" },
                    { label: "Coimbatore", value: "Coimbatore" },
                    { label: "Pollachi", value: "Pollachi" },
                    { label: "Saravanampatti", value: "Saravanampatti" },
                  ].map((hub) => {
                    const isSelected = localFilters.distanceOrigin === hub.value;
                    return (
                      <button
                        key={hub.value}
                        type="button"
                        onClick={() =>
                          setLocalFilters((prev) => ({
                            ...prev,
                            distanceOrigin: hub.value,
                          }))
                        }
                        className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${isSelected
                            ? "border-2 border-[#F5901E] bg-white text-[#141210] shadow-2xs"
                            : "border border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                          }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isSelected
                              ? "border-2 border-[#F5901E]"
                              : "border border-gray-300"
                            }`}
                        >
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-[#F5901E]" />
                          )}
                        </span>
                        <span>{hub.label}</span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={handleRequestGeoLocation}
                    className="rounded-full px-4 py-1.5 text-xs font-bold border border-orange-300 bg-orange-50 text-orange-950 hover:bg-orange-100 flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>📍</span>
                    <span>Use My Current Location</span>
                  </button>
                </div>

                {geoStatus && (
                  <p className="text-xs text-gray-600 mb-2 italic">{geoStatus}</p>
                )}

                {/* Max Distance Filter Chips */}
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Any Distance", value: 0 },
                    { label: "Within 10 km", value: 10 },
                    { label: "Within 25 km", value: 25 },
                    { label: "Within 50 km", value: 50 },
                  ].map((dist) => {
                    const isSelected = localFilters.maxDistance === dist.value;
                    return (
                      <button
                        key={dist.value}
                        type="button"
                        onClick={() =>
                          setLocalFilters((prev) => ({
                            ...prev,
                            maxDistance: dist.value,
                          }))
                        }
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${isSelected
                            ? "bg-[#F5901E] text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                      >
                        {dist.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* =========================================================================
            FIXED BOTTOM ACTION BAR (Exact Reference Recreation)
            ========================================================================= */}
        <div className="bg-white px-6 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-4 select-none border-x-2 border-b-2 border-[#F5901E] rounded-b-[32px]">
          <button
            type="button"
            onClick={handleClearAll}
            className="text-xs sm:text-sm font-bold text-[#F5901E] hover:underline cursor-pointer transition-colors"
          >
            Clear All
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="bg-[#F5901E] hover:bg-[#E67A0A] active:scale-95 text-white font-bold text-xs sm:text-sm px-5 sm:px-7 py-2.5 rounded-full shadow-[0_4px_14px_rgba(245,144,30,0.35)] transition-all cursor-pointer"
          >
            Show {previewResultsCount} Results
          </button>
        </div>
      </div>
    </div>
  );
}
