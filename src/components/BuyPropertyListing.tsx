"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ContactModal from "@/components/ContactModal";
import BuyPropertyCard from "@/components/BuyPropertyCard";
import BuyPropertySkeleton from "@/components/BuyPropertySkeleton";
import ViewAllNotch from "@/components/ViewAllNotch";
import {
  BuyProperty,
  getAvailableBuyProperties,
} from "@/data/buyProperties";
import { Search, ArrowUpDown, ChevronDown, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

// Lazy-load the Leaflet map to guarantee smooth client-side hydration
const PropertyMap = dynamic(() => import("@/components/PropertyMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#1b2229] flex flex-col items-center justify-center text-white/80 gap-3">
      <div className="w-9 h-9 border-3 border-[#F5901E] border-t-transparent rounded-full animate-spin" />
      <span className="text-xs font-semibold tracking-wide">Loading Available Properties Map...</span>
    </div>
  ),
});

type SortOption = "newest" | "price-asc" | "price-desc";

const sortOptions: { value: SortOption; label: string; mobileLabel: string }[] = [
  { value: "newest", label: "Newest First", mobileLabel: "Newest" },
  { value: "price-asc", label: "Price: Low to High", mobileLabel: "Price: Low" },
  { value: "price-desc", label: "Price: High to Low", mobileLabel: "Price: High" },
];

export default function BuyPropertyListing() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [sortDropdownOpen, setSortDropdownOpen] = useState<boolean>(false);
  const sortDropdownRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedProperty, setSelectedProperty] = useState<BuyProperty | null>(null);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | undefined>(undefined);
  const [contactModalOpen, setContactModalOpen] = useState<boolean>(false);

  // Close sort dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(e.target as Node)) {
        setSortDropdownOpen(false);
      }
    };
    if (sortDropdownOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, [sortDropdownOpen]);

  // Smooth client hydration
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  // Filter ONLY available properties (sold/reserved excluded)
  const availableProperties = useMemo(() => {
    return getAvailableBuyProperties();
  }, []);

  // Filter and sort
  const filteredProperties = useMemo(() => {
    let result = [...availableProperties];

    // Filter by type
    if (activeCategory !== "All") {
      result = result.filter((p) => {
        if (activeCategory === "Plots") return p.type === "Plot";
        if (activeCategory === "Houses") return p.type === "House" || p.type === "Villa";
        if (activeCategory === "Land") return p.type === "Land";
        return p.type === activeCategory;
      });
    }

    // Filter by search query (location, area, city, title, or landmark)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.area.toLowerCase().includes(q) ||
          p.location.city.toLowerCase().includes(q) ||
          (p.location.landmark && p.location.landmark.toLowerCase().includes(q)) ||
          p.type.toLowerCase().includes(q)
      );
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === "price-asc") {
        return a.price - b.price;
      }
      if (sortBy === "price-desc") {
        return b.price - a.price;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return result;
  }, [availableProperties, activeCategory, searchQuery, sortBy]);

  const handleEnquire = (prop: BuyProperty) => {
    setSelectedProperty(prop);
    setContactModalOpen(true);
  };

  const handleResetFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
    setSortBy("newest");
  };

  const handleSelectOnMap = (prop: BuyProperty) => {
    setSelectedPropertyId(prop.id);
  };

  const handleScrollToGrid = () => {
    const el = document.getElementById("results-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Category counts
  const categoryCounts = useMemo(() => {
    return {
      All: availableProperties.length,
      Land: availableProperties.filter((p) => p.type === "Land").length,
      Plots: availableProperties.filter((p) => p.type === "Plot").length,
      Houses: availableProperties.filter((p) => p.type === "House" || p.type === "Villa").length,
    };
  }, [availableProperties]);

  const activeSort = sortOptions.find((o) => o.value === sortBy) || sortOptions[0];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 pt-[72px] md:pt-[82px] pb-16">
        {/* Interactive Available Properties Map Section */}
        <section id="map-section" className="relative w-full px-2 sm:px-4 md:px-6 pt-2 overflow-x-clip">
          {/* MAP CONTAINER: Height is controlled by --properties-map-height in globals.css */}
          <div className="relative w-full max-w-[1360px] mx-auto properties-map-wrapper">
            {/* Inner rounded container with map and controls */}
            <div className="relative w-full h-full rounded-[28px] overflow-hidden shadow-lg border border-gray-200 bg-[#1b2229]">
              {/* Real Interactive Leaflet Available Properties Map */}
              <PropertyMap
                properties={filteredProperties}
                selectedPropertyId={selectedPropertyId}
                onSelectProperty={handleSelectOnMap}
              />

              {/* Floating Top Orange Search & Filter Bar */}
              <div className="absolute top-3.5 sm:top-5 left-3 right-3 sm:left-8 sm:right-8 z-20 pointer-events-auto">
                <div className="bg-[#F5901E] rounded-full p-1.5 sm:p-2 max-w-[800px] mx-auto flex items-center justify-between shadow-2xl gap-1.5 sm:gap-2.5">
                  {/* Search input field */}
                  <div className="bg-white rounded-full px-3.5 sm:px-6 py-2 sm:py-2.5 md:py-3 flex-1 flex items-center gap-2 sm:gap-2.5 shadow-inner min-w-0 transition-all focus-within:ring-2 focus-within:ring-white/50">
                    <Search className="w-4 h-4 text-[#F5901E] shrink-0" aria-hidden="true" />
                    <input
                      type="text"
                      placeholder="Search properties, location..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full text-xs sm:text-sm text-[#141210] placeholder:text-gray-400 placeholder:text-xs sm:placeholder:text-sm focus:outline-none bg-transparent min-w-0"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center cursor-pointer transition-colors shrink-0"
                        aria-label="Clear search"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  {/* Enhanced Custom Sort Dropdown */}
                  <div ref={sortDropdownRef} className="relative shrink-0">
                    <button
                      type="button"
                      onClick={() => setSortDropdownOpen((prev) => !prev)}
                      aria-expanded={sortDropdownOpen}
                      aria-haspopup="listbox"
                      aria-label="Sort properties"
                      className="bg-white hover:bg-orange-50 text-[#141210] font-bold text-xs sm:text-sm py-2 sm:py-2.5 px-3 sm:px-4 rounded-full shadow-md cursor-pointer flex items-center gap-1.5 transition-all duration-200 border border-transparent hover:border-orange-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white select-none active:scale-95"
                    >
                      <ArrowUpDown className="w-3.5 h-3.5 text-[#F5901E] shrink-0" />
                      <span className="sm:hidden text-[11px] font-extrabold tracking-tight">
                        {activeSort.mobileLabel}
                      </span>
                      <span className="hidden sm:inline">
                        {activeSort.label}
                      </span>
                      <ChevronDown
                        className={cn(
                          "w-3.5 h-3.5 text-gray-500 transition-transform duration-200 shrink-0",
                          sortDropdownOpen && "rotate-180"
                        )}
                      />
                    </button>

                    {/* Custom Floating Sort Menu (never shows standard blue OS select popup) */}
                    {sortDropdownOpen && (
                      <div
                        role="listbox"
                        className="absolute right-0 top-full mt-2 w-48 sm:w-56 bg-white/98 backdrop-blur-md rounded-2xl shadow-2xl border border-orange-100 p-1.5 z-50 flex flex-col gap-1 animate-in fade-in slide-in-from-top-2 duration-150"
                      >
                        <div className="px-3 py-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-gray-400 border-b border-gray-100">
                          Sort Order
                        </div>
                        {sortOptions.map((opt) => {
                          const isSelected = sortBy === opt.value;
                          return (
                            <button
                              key={opt.value}
                              role="option"
                              aria-selected={isSelected}
                              type="button"
                              onClick={() => {
                                setSortBy(opt.value);
                                setSortDropdownOpen(false);
                              }}
                              className={cn(
                                "w-full text-left px-3 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-between transition-colors cursor-pointer",
                                isSelected
                                  ? "bg-[#F5901E] text-white font-bold shadow-xs"
                                  : "text-[#141210] hover:bg-orange-50 hover:text-[#F5901E]"
                              )}
                            >
                              <span>{opt.label}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-white shrink-0 ml-2" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Notch Mask using subtract-hero.png */}
              <ViewAllNotch
                targetId="results-section"
                onClick={handleScrollToGrid}
                label="VIEW ALL"
                compact={true}
              />
            </div>
          </div>
        </section>

        {/* Results / Inventory Grid Section matching Completed Projects Results */}
        <section
          id="results-section"
          className="max-w-[1360px] mx-auto px-4 md:px-8 pt-6 pb-8 flex flex-col gap-8 relative"
        >
          {/* Section Header matching Completed Projects */}
          <div className="flex flex-col items-center text-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F5901E] bg-orange-50 px-3.5 py-1 rounded-full border border-orange-200 animate-text-float inline-flex items-center gap-1.5 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5901E] animate-pulse" />
              VERIFIED INVENTORY FOR SALE
            </span>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#141210] tracking-tight">
              <span className="text-gradient-shimmer inline-block animate-text-glow font-black">
                {filteredProperties.length} Available {filteredProperties.length === 1 ? "Property" : "Properties"}
              </span>{" "}
              for Immediate Purchase
            </h1>

            <p className="text-xs sm:text-sm text-gray-600 max-w-xl">
              Each landmark parcel, residential plot, and luxury villa below features 100% legal title clearance, regulatory approvals, and immediate registration.
            </p>

            {/* Quick Interactive Category Filter Tabs matching Completed Projects */}
            <div className="flex items-center justify-center flex-wrap gap-2 pt-2 max-w-3xl">
              {(["All", "Plots", "Houses", "Land"] as const).map((cat) => {
                const isSelected = activeCategory === cat;
                const count = categoryCounts[cat];
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer flex items-center gap-1.5 shadow-2xs ${
                      isSelected
                        ? "bg-[#F5901E] text-white shadow-[0_4px_14px_rgba(245,144,30,0.35)] scale-105 ring-2 ring-orange-200"
                        : "bg-stone-100 hover:bg-orange-50 text-gray-700 hover:text-[#F5901E] border border-gray-200/80 hover:border-orange-200"
                    }`}
                  >
                    <span>{cat === "All" ? "All Inventory" : cat}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                        isSelected
                          ? "bg-white/25 text-white"
                          : "bg-orange-200/50 text-[#F5901E]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid Container with Ambient Backdrop Pattern */}
          <div className="relative w-full">
            <div className="absolute inset-0 -m-3 sm:-m-5 bg-[radial-gradient(#F5901E10_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none rounded-[32px]" />

            {/* Empty State matching Completed Projects */}
            {isLoading ? (
              <div className="relative z-10 grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 md:gap-7">
                {Array.from({ length: 6 }).map((_, i) => (
                  <BuyPropertySkeleton key={i} />
                ))}
              </div>
            ) : filteredProperties.length === 0 ? (
              <div className="relative z-10 py-16 text-center flex flex-col items-center gap-3 bg-stone-50 rounded-2xl border border-gray-200 animate-fade-in-up">
                <span className="text-4xl animate-bounce">🏡</span>
                <h3 className="text-lg font-bold text-[#141210]">
                  No properties available right now matching your criteria
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 max-w-md">
                  Try resetting your filters or contact our development team to inquire about upcoming pre-launch parcels.
                </p>
                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="bg-white hover:bg-orange-50 text-[#141210] border border-gray-300 px-5 py-2 rounded-full font-bold text-xs cursor-pointer shadow-xs transition-all hover:scale-105"
                  >
                    Reset Filters
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProperty(null);
                      setContactModalOpen(true);
                    }}
                    className="bg-[#F5901E] text-white px-5 py-2 rounded-full font-bold text-xs cursor-pointer hover:bg-[#E67A0A] shadow-md transition-all hover:scale-105"
                  >
                    Contact Us for Upcoming Listings
                  </button>
                </div>
              </div>
            ) : (
              /* Grid of Cards matching Completed Projects (desktop 3 col, tablet/mobile 2 col) */
              <div className="relative z-10 grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 md:gap-7">
                {filteredProperties.map((prop) => (
                  <BuyPropertyCard
                    key={prop.id}
                    property={prop}
                    isSelected={selectedPropertyId === prop.id}
                    onEnquire={handleEnquire}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />

      {/* Contact & Enquiry Modal matching existing site modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => {
          setContactModalOpen(false);
          setSelectedProperty(null);
        }}
        propertyTitle={
          selectedProperty
            ? `Inquiry: ${selectedProperty.title}`
            : "Property Consultation Request"
        }
      />
    </div>
  );
}
