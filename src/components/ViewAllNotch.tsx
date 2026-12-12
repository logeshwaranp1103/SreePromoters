"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ViewAllNotchProps {
  targetId?: string;
  onClick?: () => void;
  label?: string;
  className?: string;
  compact?: boolean;
}

export default function ViewAllNotch({
  targetId,
  onClick,
  label = "VIEW ALL",
  className = "",
  compact = false,
}: ViewAllNotchProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onClick) {
      onClick();
    } else if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const heightClasses = compact
    ? "h-8 sm:h-9 md:h-10"
    : "h-16 sm:h-18 md:h-20";

  const cutoutWidth = compact
    ? "w-[200px] sm:w-[230px] md:w-[260px]"
    : "w-[240px] sm:w-[280px] md:w-[320px]";

  const buttonClasses = compact
    ? "pointer-events-auto absolute top-[28%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 group flex items-center gap-1 text-white font-bold text-[9px] sm:text-[10px] md:text-[11px] tracking-widest uppercase cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95"
    : "pointer-events-auto absolute top-[24%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 group flex items-center gap-1.5 text-white font-bold text-[10px] sm:text-[11px] md:text-xs tracking-widest uppercase cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95";

  const bufferHeight = compact ? "h-1" : "h-3";

  return (
    <div
      className={cn(
        "absolute -bottom-[1px] left-0 right-0 w-full z-20 pointer-events-none select-none",
        className
      )}
    >
      {/* Pure CSS & Vector SVG Notch Mask */}
      <div className="relative w-full flex items-end justify-center">
        {/* Left White Flank with seamless overlap */}
        <div className={cn("flex-1 bg-white -mr-1", heightClasses)} />

        {/* Center Vector Notch Cutout */}
        <div className={cn("relative shrink-0", cutoutWidth, heightClasses)}>
          <svg
            viewBox="0 0 320 80"
            preserveAspectRatio="none"
            className="w-full h-full block"
            aria-hidden="true"
          >
            {/* Perfectly flush top at y=0 across full width, smooth notch dip to y=38, deep solid white bed to y=85 */}
            <path
              d="M -10 0 
                 L 0 0 
                 C 18 0, 26 5, 36 15 
                 L 56 33 
                 C 64 38, 72 38, 82 38 
                 L 238 38 
                 C 248 38, 256 38, 264 33 
                 L 284 15 
                 C 294 5, 302 0, 320 0 
                 L 330 0 
                 L 330 85 
                 L -10 85 
                 Z"
              fill="#FFFFFF"
            />
          </svg>

          {/* Interactive VIEW ALL Button centered directly in the transparent notch dip */}
          <button
            type="button"
            onClick={handleClick}
            aria-label={`${label} - scroll to section`}
            className={buttonClasses}
          >
            <span className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] group-hover:text-[#F5901E] transition-colors">
              {label}
            </span>
            <span className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] group-hover:text-[#F5901E] transition-colors font-extrabold">
              ↓
            </span>
          </button>
        </div>

        {/* Right White Flank with seamless overlap */}
        <div className={cn("flex-1 bg-white -ml-1", heightClasses)} />
      </div>

      {/* Deep Solid White Buffer */}
      <div className={cn("w-full bg-white -mt-[1px]", bufferHeight)} />
    </div>
  );
}