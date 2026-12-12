"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ContactModal from "@/components/ContactModal";
import FilterModal, {
  FilterState,
  defaultFilterState,
  filterCompletedProjects,
} from "@/components/FilterModal";
import { propertiesData } from "@/data/properties";

export default function PropertiesPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedProjectTitle, setSelectedProjectTitle] = useState<string | undefined>(undefined);
  const [visibleCount, setVisibleCount] = useState(12);

  const [filters, setFilters] = useState<FilterState>(defaultFilterState);

  const filteredProperties = useMemo(() => {
    return filterCompletedProjects(propertiesData, filters, searchQuery);
  }, [filters, searchQuery]);

  const handleConsultProject = (projectTitle: string) => {
    setSelectedProjectTitle(projectTitle);
    setInquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 pt-[72px] md:pt-[82px] pb-16">
        {/* Sleek Hero Header Banner with Search Bar & Filter */}
        <section className="relative w-full px-3 sm:px-4 md:px-6 pt-3 pb-4 overflow-x-clip">
          <div className="relative w-full max-w-[1360px] mx-auto rounded-3xl bg-gradient-to-b from-[#FAF9F5] via-[#FFFBF6] to-white border border-orange-100/80 p-6 sm:p-10 md:p-12 shadow-sm overflow-hidden text-center flex flex-col items-center gap-4">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 right-1/4 w-80 h-80 bg-orange-100/40 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />

            {/* Badge */}
            <span className="relative z-10 text-xs font-bold uppercase tracking-widest text-[#F5901E] bg-orange-50/90 px-3.5 py-1 rounded-full border border-orange-200/80 inline-flex items-center gap-1.5 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5901E] animate-pulse" />
              COMPLETED PROJECTS PORTFOLIO
            </span>

            {/* Main Title */}
            <h1 className="relative z-10 text-2xl sm:text-4xl md:text-5xl font-black text-[#141210] tracking-tight max-w-2xl leading-tight">
              Delivered Communities &{" "}
              <span className="bg-gradient-to-r from-[#F5901E] to-[#D4750B] bg-clip-text text-transparent">
                Landmark Developments
              </span>
            </h1>

            <p className="relative z-10 text-xs sm:text-sm md:text-base text-gray-600 max-w-xl leading-relaxed">
              Explore our proven track record of 100% completed, delivered, and handed-over residential enclaves across Pollachi and Coimbatore.
            </p>

            {/* Prominent Orange Search & Filter Bar */}
            <div className="relative z-10 w-full max-w-[760px] mt-2">
              <div className="bg-[#F5901E] rounded-full p-2 flex items-center justify-between shadow-xl">
                {/* Search input field */}
                <div className="bg-white rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex-1 flex items-center gap-2 shadow-inner">
                  <span className="text-gray-400 font-bold text-base sm:text-lg">＋</span>
                  <input
                    type="text"
                    placeholder="Search completed projects by name, location, or type..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full text-xs sm:text-sm text-[#141210] placeholder-gray-400 focus:outline-none bg-transparent"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="text-xs text-gray-400 hover:text-gray-600 cursor-pointer font-bold px-1"
                      aria-label="Clear search"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Filter Icon Button */}
                <button
                  type="button"
                  onClick={() => setFilterModalOpen(true)}
                  aria-label="Filter Completed Projects"
                  className="w-10 h-10 sm:w-11 sm:h-11 bg-white hover:bg-orange-50 text-[#141210] rounded-full flex items-center justify-center shrink-0 ml-2.5 sm:ml-3 shadow-md transition-transform hover:scale-105 cursor-pointer"
                >
                  <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 6h16M4 12h16M4 18h16" />
                    <circle cx="8" cy="6" r="2" fill="currentColor" />
                    <circle cx="16" cy="12" r="2" fill="currentColor" />
                    <circle cx="10" cy="18" r="2" fill="currentColor" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Results / Portfolio Grid Section */}
        <section id="results-section" className="max-w-[1360px] mx-auto px-4 md:px-8 pt-10 pb-8 flex flex-col gap-8 relative">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F5901E] bg-orange-50 px-3.5 py-1 rounded-full border border-orange-200 animate-text-float inline-flex items-center gap-1.5 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5901E] animate-pulse" />
              PROVEN TRACK RECORD
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#141210] tracking-tight">
              <span className="text-gradient-shimmer inline-block animate-text-glow font-black">{filteredProperties.length} Completed Project{filteredProperties.length === 1 ? "" : "s"}</span> in our Portfolio
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 max-w-xl">
              Each landmark development below represents our dedication to clear titles, regulatory approvals, and durable infrastructure delivery.
            </p>

            {/* Quick Interactive Category Filter Tabs for the Grid */}
            <div className="flex items-center justify-center flex-wrap gap-2 pt-2 max-w-3xl">
              {(["All", "Plots", "Villas", "Land", "Farm Land", "Commercial"] as const).map((cat) => {
                const isSelected = filters.category === cat;
                const count = cat === "All"
                  ? propertiesData.length
                  : propertiesData.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFilters((prev) => ({ ...prev, category: cat }));
                      setVisibleCount(12);
                    }}
                    className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer flex items-center gap-1.5 shadow-2xs ${
                      isSelected
                        ? "bg-[#F5901E] text-white shadow-[0_4px_14px_rgba(245,144,30,0.35)] scale-105 ring-2 ring-orange-200"
                        : "bg-stone-100 hover:bg-orange-50 text-gray-700 hover:text-[#F5901E] border border-gray-200/80 hover:border-orange-200"
                    }`}
                  >
                    <span>{cat === "All" ? "All Portfolios" : cat}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                        isSelected ? "bg-white/25 text-white" : "bg-orange-200/50 text-[#F5901E]"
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

            {/* Grid of Completed Project Cards */}
            {filteredProperties.length === 0 ? (
              <div className="relative z-10 py-16 text-center flex flex-col items-center gap-3 bg-stone-50 rounded-2xl border border-gray-200 animate-fade-in-up">
                <span className="text-4xl animate-bounce">🏛️</span>
                <h3 className="text-lg font-bold text-[#141210]">No completed projects match your current filters</h3>
                <p className="text-xs sm:text-sm text-gray-500 max-w-md">
                  Try resetting your filters to explore our complete portfolio of delivered projects.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setFilters(defaultFilterState);
                  }}
                  className="bg-[#F5901E] text-white px-5 py-2 rounded-full font-bold text-xs cursor-pointer hover:bg-[#E67A0A] shadow-md transition-all hover:scale-105"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="relative z-10 grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 md:gap-7">
                {filteredProperties.slice(0, visibleCount).map((prop, idx) => {
                  const detailLink = `/properties/${prop.id}`;

                  // Format price matching the design (e.g. ₹85L, ₹1.50Cr, ₹22.2L Onwards)
                  let displayPrice = "Price on Request";
                  if (prop.priceNum) {
                    if (prop.priceNum >= 100) {
                      displayPrice = `₹${(prop.priceNum / 100).toFixed(2).replace(/\.00$/, "")}Cr`;
                    } else {
                      displayPrice = `₹${prop.priceNum}L`;
                    }
                  } else if (prop.price && prop.price !== "Delivered") {
                    displayPrice = prop.price;
                  } else {
                    if (prop.category === "Villas") displayPrice = "₹1.50Cr";
                    else if (prop.category === "Commercial") displayPrice = "₹85L";
                    else if (prop.category === "Farm Land") displayPrice = "₹1.5Cr";
                    else displayPrice = "₹22.2L";
                  }

                  // Clean specs line
                  const cleanSpecs = prop.specs
                    .replace(/Delivered/gi, "")
                    .replace(/Completed \d{4}/gi, "")
                    .replace(/DTCP & RERA Approved/gi, "DTCP Approved")
                    .replace(/\s*•\s*/g, " • ")
                    .trim();

                  // "★ New" badge on selected cards
                  const isNew = idx === 0 || idx === 5 || idx === 6 || idx === 11 || prop.badge?.includes("2024");
                  const categoryTag = prop.category === "Plots" ? "PREMIUM PLOT" : "FEATURED PROPERTY";

                  return (
                    <div
                      key={`${prop.id}-${filters.category}`}
                      onClick={() => router.push(detailLink)}
                      className="bg-white rounded-[18px] sm:rounded-[28px] p-2.5 sm:p-4 border-2 border-[#FDB863]/60 hover:border-[#F5901E] shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_36px_rgba(245,144,30,0.16)] flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                    >
                      <div>
                        {/* Project Image Preview with rounded corners and smooth zoom */}
                        <div className="relative w-full aspect-[16/11] sm:aspect-[4/3] rounded-[14px] sm:rounded-[20px] overflow-hidden bg-gray-100 mb-2 sm:mb-3">
                          <Image
                            src={prop.image}
                            alt={prop.title}
                            fill
                            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                          />

                          {/* Green "★ New" badge on top right */}
                          {isNew && (
                            <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-[#1B5E20] text-white text-[9px] sm:text-[11px] font-bold px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full flex items-center gap-0.5 sm:gap-1 shadow-md">
                              <span className="text-[10px] sm:text-[12px]">★</span>
                              <span>New</span>
                            </div>
                          )}
                        </div>

                        {/* Category Tag */}
                        <div className="px-0.5 sm:px-1 mb-0.5 sm:mb-1">
                          <span className="text-[9px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#F5901E]">
                            {categoryTag}
                          </span>
                        </div>

                        {/* Title and Price Header Row */}
                        <div className="px-0.5 sm:px-1 flex flex-col sm:flex-row items-start sm:justify-between gap-1 sm:gap-2.5 mb-1.5 sm:mb-2">
                          <div className="flex flex-col min-w-0 pr-1 w-full sm:w-auto">
                            <h3 className="text-xs sm:text-base md:text-[18px] font-extrabold text-[#141210] tracking-tight leading-snug truncate group-hover:text-[#F5901E] transition-colors">
                              {prop.title}
                            </h3>
                            <div className="flex items-center gap-1 text-[10px] sm:text-xs text-gray-500 font-medium mt-0.5">
                              <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                              </svg>
                              <span className="truncate">{prop.location}</span>
                            </div>
                          </div>

                          <div className="flex flex-row sm:flex-col items-baseline sm:items-end shrink-0 text-left sm:text-right mt-0.5 sm:mt-0">
                            <span className="text-xs sm:text-base md:text-[19px] font-extrabold text-[#F5901E] sm:text-[#141210] leading-none">
                              {displayPrice}
                            </span>
                          </div>
                        </div>

                        {/* Specs / Features bullet line */}
                        <div className="px-0.5 sm:px-1 mb-2 sm:mb-3">
                          <p className="text-[10px] sm:text-xs font-bold text-[#141210] truncate">
                            {cleanSpecs || `${prop.areaSqft} Sq.ft • ${prop.projectType}`}
                          </p>
                        </div>
                      </div>

                      <div>
                        {/* Divider line */}
                        <div className="w-full h-[1px] bg-gray-200 mb-2 sm:mb-3" />

                        {/* Bottom Actions Row */}
                        <div className="px-0.5 sm:px-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-1.5 sm:gap-2">
                          <Link
                            href={detailLink}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-[#F5901E] hover:bg-[#E67A0A] text-white text-[10px] sm:text-xs md:text-[13px] font-bold px-2.5 sm:px-6 py-2 sm:py-2.5 rounded-full shadow-[0_2px_8px_rgba(245,144,30,0.25)] transition-all duration-200 hover:scale-[1.02] active:scale-95 text-center whitespace-nowrap cursor-pointer"
                          >
                            View Property
                          </Link>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleConsultProject(prop.title);
                            }}
                            className="hidden sm:flex group/link text-[#F5901E] hover:text-[#D4750B] text-xs sm:text-[13px] font-bold items-center gap-1.5 transition-colors cursor-pointer py-1"
                          >
                            <span>Enquire Now</span>
                            <span className="transition-transform duration-200 group-hover/link:translate-x-1 font-bold">→</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* View More Button */}
          {visibleCount < filteredProperties.length && (
            <div className="flex justify-center pt-6 pb-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="px-8 py-2.5 rounded-full bg-white hover:bg-orange-50 border-2 border-gray-300 hover:border-[#F5901E] text-xs sm:text-sm font-bold text-[#141210] hover:text-[#F5901E] transition-all cursor-pointer shadow-xs hover:shadow-md flex items-center gap-2"
              >
                <span>View more</span>
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />

      {/* Filter Modal */}
      <FilterModal
        isOpen={filterModalOpen}
        onClose={() => setFilterModalOpen(false)}
        filters={filters}
        onApplyFilters={(newFilters) => setFilters(newFilters)}
        onResetFilters={() => setFilters(defaultFilterState)}
        allProperties={propertiesData}
        searchQuery={searchQuery}
      />

      {/* Project Consultation Modal */}
      <ContactModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        propertyTitle={selectedProjectTitle}
      />
    </div>
  );
}
