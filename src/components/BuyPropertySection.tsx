"use client";

import React from "react";
import Link from "next/link";
import BuyPropertyCard from "@/components/BuyPropertyCard";
import { getAvailableBuyProperties } from "@/data/buyProperties";

export default function BuyPropertySection() {
  const featuredProperties = getAvailableBuyProperties().slice(0, 3);

  return (
    <section id="buy-property" className="relative w-full py-16 md:py-24 bg-[#FAF9F5] overflow-hidden scroll-mt-16">
      {/* Ambient Background Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] right-[5%] w-[380px] h-[380px] rounded-full bg-gradient-to-bl from-[#F5901E]/12 to-amber-300/10 blur-[90px]" />
        <div className="absolute bottom-[10%] left-[5%] w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-orange-400/10 via-[#F5901E]/5 to-transparent blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8 flex flex-col gap-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col items-start gap-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F5901E] bg-orange-50 px-3.5 py-1.5 rounded-full border border-orange-200 inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              FEATURED INVENTORY
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#141210] tracking-tight">
              Properties Available For Immediate Sale
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              DTCP approved plots, legal-cleared agricultural parcels, and luxury residences available for purchase in Pollachi & Coimbatore.
            </p>
          </div>

          <Link
            href="/buy-property"
            className="btn-interactive inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#F5901E] hover:text-[#E67A0A] shrink-0"
          >
            <span>View All Available Properties</span>
            <span>→</span>
          </Link>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 md:gap-7">
          {featuredProperties.map((prop) => (
            <BuyPropertyCard key={prop.id} property={prop} />
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="flex justify-center pt-2">
          <Link
            href="/buy-property"
            className="btn-gloss btn-interactive bg-[#F5901E] hover:bg-[#E67A0A] text-white text-xs sm:text-sm font-bold px-8 py-3.5 rounded-full shadow-[0_4px_16px_rgba(245,144,30,0.35)] transition-transform hover:scale-105"
          >
            Explore Complete Inventory ({getAvailableBuyProperties().length} Properties) →
          </Link>
        </div>
      </div>
    </section>
  );
}
