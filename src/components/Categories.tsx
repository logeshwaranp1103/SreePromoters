"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

interface CategoriesProps {
  onSelectCategory?: (category: string) => void;
}

export default function Categories({ onSelectCategory }: CategoriesProps) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isPaused, setIsPaused] = useState(false);

  const categories = [
    {
      id: "plots",
      name: "Plotted Layouts",
      categoryKey: "Plots",
      subtitle: "Completed DTCP & RERA Approved Residential Communities",
      image: "/images/properties/panel-plots.png",
      badge: "Proven",
      count: "12+ Delivered",
      href: "/properties?type=plots",
    },
    {
      id: "villas",
      name: "Luxury Villas",
      categoryKey: "Villas",
      subtitle: "Delivered Gated Communities & Contemporary Homes",
      image: "/images/properties/panel-villas.png",
      badge: "Completed",
      count: "8+ Delivered",
      href: "/properties?type=villas",
    },
    {
      id: "land",
      name: "Land Developments",
      categoryKey: "Land",
      subtitle: "Successfully Master-Planned & Legally Cleared Projects",
      image: "/images/properties/panel-land.png",
      badge: "Verified",
      count: "25+ Parcels",
      href: "/properties?type=land",
    },
    {
      id: "farmland",
      name: "Farm Communities",
      categoryKey: "Farm Land",
      subtitle: "Delivered Agro-Estates & Managed Farmland Enclaves",
      image: "/images/properties/panel-farmland.png",
      badge: "Handed Over",
      count: "15+ Handed Over",
      href: "/properties?type=farmland",
    },
    {
      id: "commercial",
      name: "Commercial Hubs",
      categoryKey: "Commercial",
      subtitle: "Completed Main Road Commercial & Retail Destinations",
      image: "/images/properties/panel-commercial.png",
      badge: "Delivered",
      count: "6+ Completed",
      href: "/properties?type=commercial",
    },
  ];

  // Idle auto-preview rotation across completed project sectors
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % categories.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused, categories.length]);

  return (
    <section id="categories" className="w-full py-12 md:py-20 bg-white overflow-hidden scroll-mt-14">
      <div className="max-w-[1240px] mx-auto px-4 md:px-6 flex flex-col items-center gap-8 md:gap-10">
        
        {/* Section Heading & Subheading */}
        <SectionHeading
          tag="DELIVERED PORTFOLIO"
          title="Our Portfolio of Completed Developments"
          highlight="Completed Developments"
          subtitle="Explore our proven track record across master-planned plotted layouts, luxury villas, agro-communities, and commercial spaces."
          titleClassName="text-2xl md:text-3xl lg:text-[34px]"
        />

        {/* Category Sector Quick-Pills Filter Bar */}
        <Reveal direction="up" delay={80}>
          <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-2.5 max-w-[980px]">
            {categories.map((cat, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    setIsPaused(true);
                  }}
                  onMouseEnter={() => {
                    setActiveIdx(idx);
                    setIsPaused(true);
                  }}
                  className={cn(
                    "px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer flex items-center gap-1.5 shadow-2xs",
                    isSelected
                      ? "bg-[#F5901E] text-white shadow-[0_4px_14px_rgba(245,144,30,0.35)] scale-105 ring-2 ring-orange-200"
                      : "bg-orange-50/70 hover:bg-orange-100/80 text-gray-700 border border-orange-200/50 hover:scale-102"
                  )}
                >
                  <span>{cat.name}</span>
                  <span
                    className={cn(
                      "text-[10px] px-1.5 py-0.2 rounded-full font-bold",
                      isSelected ? "bg-white/25 text-white" : "bg-orange-200/50 text-[#F5901E]"
                    )}
                  >
                    {cat.count.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Categories Main Outer Box with Animated Expanding Gallery */}
        <Reveal direction="up" delay={140} className="w-full">
          <div
            className="w-full bg-[#FFC482]/30 rounded-[26px] sm:rounded-[30px] p-3 sm:p-5 border border-white/90 shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            
            {/* Animated Expanding Gallery Container */}
            <div className="w-full grid grid-cols-2 lg:flex lg:flex-row items-stretch gap-2.5 sm:gap-3.5 h-auto lg:h-[420px] overflow-visible pb-2 lg:pb-0">
              {categories.map((cat, idx) => {
                const isActive = activeIdx === idx;
                
                return (
                  <div
                    key={cat.id}
                    onMouseEnter={() => {
                      setActiveIdx(idx);
                      setIsPaused(true);
                    }}
                    onClick={() => onSelectCategory && onSelectCategory(cat.categoryKey)}
                    className={cn(
                      "relative group rounded-[16px] sm:rounded-[20px] overflow-hidden border border-white/80 cursor-pointer transition-[flex,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-end p-3 sm:p-5 md:p-6 select-none shrink-0 card-gloss-sweep",
                      // Mobile & Tablet sizing: 2 per row
                      "h-[210px] sm:h-[280px] w-full lg:w-auto",
                      idx === 4 ? "col-span-2 sm:col-span-1 lg:col-span-1" : "",
                      // Desktop accordion expansion
                      "lg:h-full lg:min-w-[125px]",
                      isActive
                        ? "lg:flex-[2.6] shadow-[0_20px_45px_rgba(245,144,30,0.22)] ring-2 ring-white/90 animate-border-glow"
                        : "lg:flex-1 opacity-95 hover:opacity-100 hover:shadow-lg"
                    )}
                  >
                    {/* Background Image with Zoom & Ken Burns subtle transition */}
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      className={cn(
                        "object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.35,1)]",
                        isActive ? "scale-108" : "scale-100 group-hover:scale-105"
                      )}
                      priority={idx < 2}
                    />

                    {/* Dynamic Dark Gradient Overlay */}
                    <div
                      className={cn(
                        "absolute inset-0 bg-gradient-to-t transition-opacity duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none",
                        isActive
                          ? "from-black/92 via-black/45 to-black/15"
                          : "from-black/80 via-black/35 to-black/10"
                      )}
                    />

                    {/* Badge at top left with animated sparkle */}
                    {cat.badge && (
                      <div className="absolute top-2.5 sm:top-4 left-2.5 sm:left-4 z-10 flex items-center gap-1 bg-[#3E7620]/95 backdrop-blur-md text-white px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wide shadow-sm animate-text-float">
                        <Sparkles className="w-3 h-3 text-yellow-300 animate-pulse" />
                        <span>{cat.badge}</span>
                      </div>
                    )}

                    {/* Top Right Arrow with hover bounce & rotation */}
                    <div
                      className={cn(
                        "absolute top-2.5 sm:top-4 right-2.5 sm:right-4 z-10 w-6 h-6 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center text-white transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-sm",
                        isActive
                          ? "opacity-100 scale-100 bg-[#F5901E] border-[#F5901E] shadow-[0_4px_12px_rgba(245,144,30,0.5)] rotate-45"
                          : "opacity-80 scale-90 bg-white/20 backdrop-blur-md border-white/40 group-hover:opacity-100 group-hover:scale-100 group-hover:bg-[#F5901E]"
                      )}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300" />
                    </div>

                    {/* Bottom Content Area */}
                    <div className="relative z-10 flex flex-col gap-1 sm:gap-1.5 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]">
                      {/* Count Tag with glowing accent */}
                      <span className="text-[10px] sm:text-xs uppercase tracking-wider font-bold text-orange-300 animate-text-glow inline-flex items-center gap-1 sm:gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-pulse" />
                        {cat.count}
                      </span>

                      {/* Category Title */}
                      <h3 className="text-sm sm:text-lg lg:text-[23px] font-bold text-white tracking-tight leading-tight whitespace-nowrap group-hover:text-orange-100 transition-colors">
                        {cat.name}
                      </h3>

                      {/* Subtitle description with smooth accordion reveal */}
                      <p
                        className={cn(
                          "hidden sm:block text-xs sm:text-[13px] text-white/90 leading-relaxed whitespace-nowrap truncate transition-[max-height,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden",
                          isActive
                            ? "max-h-12 opacity-100 mt-0.5"
                            : "lg:max-h-0 lg:opacity-0 max-h-12 opacity-85"
                        )}
                      >
                        {cat.subtitle}
                      </p>

                      {/* Action Link Row */}
                      <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-white mt-0.5 sm:mt-1 pt-1.5 sm:pt-2 border-t border-white/25">
                        <span className="group-hover:underline">Explore {cat.categoryKey}</span>
                        <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 text-[#F5901E]" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Action Pill Button */}
            <div className="w-full flex justify-center mt-5 sm:mt-6">
              <Link
                href="/properties"
                className="group btn-gloss btn-interactive inline-flex items-center gap-2.5 bg-[#F5901E] hover:bg-[#E67A0A] text-white font-bold text-xs sm:text-sm px-7 py-3 rounded-full shadow-[0_6px_20px_rgba(245,144,30,0.35)] cursor-pointer"
              >
                <span>Explore All Completed Projects</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
