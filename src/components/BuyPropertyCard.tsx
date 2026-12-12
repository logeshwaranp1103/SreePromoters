"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { BuyProperty, formatIndianCurrency } from "@/data/buyProperties";

interface BuyPropertyCardProps {
  property: BuyProperty;
  onEnquire?: (property: BuyProperty) => void;
  className?: string;
  isSelected?: boolean;
}

export default function BuyPropertyCard({
  property,
  onEnquire,
  className = "",
  isSelected = false,
}: BuyPropertyCardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [imgError, setImgError] = useState(false);

  const mainImage =
    !imgError && property.images && property.images.length > 0
      ? property.images[0]
      : "/images/properties/detailed-hero-plot.jpg";

  // Use /buy-land when currently in /buy-land, otherwise /buy-property
  const basePath = pathname?.startsWith("/buy-land") ? "/buy-land" : "/buy-property";
  const detailLink = `${basePath}/${property.slug}`;

  // Category Tag matching the exact style of Completed Projects
  const categoryTag =
    property.type === "Plot"
      ? "PREMIUM PLOT"
      : property.type === "Land"
      ? "PRIME LAND"
      : property.type === "House"
      ? "INDEPENDENT HOUSE"
      : property.type === "Villa"
      ? "LUXURY VILLA"
      : "COMMERCIAL PROPERTY";

  // Clean specs line matching Completed Projects
  const specsParts = [
    `${property.area.value} ${property.area.unit}`,
    property.details?.facing ? `${property.details.facing}` : "",
    property.details?.roadWidth ? `${property.details.roadWidth}` : "",
    property.details?.approval ? `${property.details.approval}` : "Clear Title",
  ].filter(Boolean);

  const cleanSpecs = specsParts.join(" • ");

  return (
    <div
      id={`property-card-${property.id}`}
      onClick={() => router.push(detailLink)}
      className={`bg-white rounded-[18px] sm:rounded-[28px] p-2.5 sm:p-4 border-2 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_36px_rgba(245,144,30,0.16)] flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
        isSelected
          ? "border-[#F5901E] ring-2 ring-[#F5901E]/40"
          : "border-[#FDB863]/60 hover:border-[#F5901E]"
      } ${className}`}
    >
      <div>
        {/* Project Image Preview with rounded corners and smooth zoom */}
        <div className="relative w-full aspect-[16/11] sm:aspect-[4/3] rounded-[14px] sm:rounded-[20px] overflow-hidden bg-gray-100 mb-2 sm:mb-3">
          <Image
            src={mainImage}
            alt={property.title}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            onError={() => setImgError(true)}
            loading="lazy"
          />

          {/* Green "★ Available" badge on top right matching Completed Projects badge */}
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-[#1B5E20] text-white text-[9px] sm:text-[11px] font-bold px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full flex items-center gap-0.5 sm:gap-1 shadow-md">
            <span className="text-[10px] sm:text-[12px]">★</span>
            <span className="capitalize">{property.status}</span>
          </div>

          {/* Optional Negotiable badge on top left */}
          {property.priceNegotiable && (
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-[#F5901E] text-white text-[8px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md">
              Negotiable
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
              {property.title}
            </h3>
            <div className="flex items-center gap-1 text-[10px] sm:text-xs text-gray-500 font-medium mt-0.5">
              <svg
                className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-400 shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="truncate">
                {property.location.area}, {property.location.city}
              </span>
            </div>
          </div>

          <div className="flex flex-row sm:flex-col items-baseline sm:items-end shrink-0 text-left sm:text-right mt-0.5 sm:mt-0">
            <span className="text-xs sm:text-base md:text-[19px] font-extrabold text-[#F5901E] sm:text-[#141210] leading-none">
              {formatIndianCurrency(property.price)}
            </span>
          </div>
        </div>

        {/* Specs / Features bullet line */}
        <div className="px-0.5 sm:px-1 mb-2 sm:mb-3">
          <p className="text-[10px] sm:text-xs font-bold text-[#141210] truncate">
            {cleanSpecs}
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
            View Details
          </Link>

          {onEnquire ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEnquire(property);
              }}
              className="hidden sm:flex group/link text-[#F5901E] hover:text-[#D4750B] text-xs sm:text-[13px] font-bold items-center gap-1.5 transition-colors cursor-pointer py-1"
            >
              <span>Enquire Now</span>
              <span className="transition-transform duration-200 group-hover/link:translate-x-1 font-bold">
                →
              </span>
            </button>
          ) : (
            <Link
              href={detailLink}
              onClick={(e) => e.stopPropagation()}
              className="hidden sm:flex group/link text-[#F5901E] hover:text-[#D4750B] text-xs sm:text-[13px] font-bold items-center gap-1.5 transition-colors cursor-pointer py-1"
            >
              <span>Enquire Now</span>
              <span className="transition-transform duration-200 group-hover/link:translate-x-1 font-bold">
                →
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
