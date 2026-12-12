"use client";

import React, { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { ArrowUpRight, ExternalLink, ShieldCheck } from "lucide-react";
import { instagramProfile } from "@/data/instagram";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function InstagramSection() {
  const [iframeLoading, setIframeLoading] = useState(true);

  return (
    <section id="instagram-feed" className="w-full py-14 sm:py-20 bg-[#FAF9F5] border-t border-gray-100 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 md:px-8 flex flex-col gap-8 sm:gap-10">
        
        {/* =========================================================================
            1. Official Profile Header Card
            ========================================================================= */}
        <Reveal direction="up" delay={0}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 bg-white rounded-3xl p-5 sm:p-7 border border-orange-100 shadow-sm">
            
            {/* Left: Avatar + Profile Info */}
            <div className="flex items-center gap-4 sm:gap-5">
              {/* Instagram Gradient Ring around Profile Logo */}
              <a
                href={instagramProfile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group shrink-0"
                aria-label="View Sree Promoters on Instagram"
              >
                <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full p-[2.5px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] shadow-md transition-transform duration-300 group-hover:scale-105">
                  <div className="w-full h-full rounded-full bg-white p-1 flex items-center justify-center overflow-hidden">
                    <Image
                      src={instagramProfile.avatarUrl || "/images/branding/logo.png"}
                      alt="Sree Promoters Instagram"
                      width={65}
                      height={65}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                {/* Instagram badge */}
                <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center shadow-xs">
                  <InstagramIcon className="w-3 h-3" />
                </span>
              </a>

              {/* Text Meta */}
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#141210] tracking-tight">
                    {instagramProfile.name}
                  </h3>
                  {/* Verified Checkmark */}
                  <span
                    className="w-4 h-4 rounded-full bg-[#3897f0] text-white flex items-center justify-center text-[10px] font-bold"
                    title="Verified Property Developer"
                  >
                    ✓
                  </span>
                </div>

                <a
                  href={instagramProfile.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm font-semibold text-gray-500 hover:text-[#F5901E] transition-colors"
                >
                  @{instagramProfile.username}
                </a>

                <p className="text-xs sm:text-[13px] text-gray-600 font-normal mt-1 max-w-md line-clamp-1">
                  DTCP & RERA approved communities, luxury villas & farmland developments in Western Tamil Nadu.
                </p>
              </div>
            </div>

            {/* Right: Direct Follow Button */}
            <div className="flex items-center gap-3">
              <a
                href={instagramProfile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-300 hover:opacity-95 hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
              >
                <InstagramIcon className="w-4 h-4 transition-transform group-hover:rotate-6" />
                <span>Follow on Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

          </div>
        </Reveal>

        {/* =========================================================================
            2. Real Live Instagram Embed Window (Exactly 6 Posts, No Scroll)
            ========================================================================= */}
        <Reveal direction="up" delay={80}>
          <div
            className="relative w-full max-w-[760px] mx-auto rounded-2xl sm:rounded-3xl bg-[#171716] border border-orange-500/25 shadow-xl overflow-hidden flex flex-col h-[470px] sm:h-[590px] md:h-[705px]"
          >
            {/* Top Orange Brand Line */}
            <div className="w-full h-[3px] bg-gradient-to-r from-[#F5901E] via-[#FFB054] to-[#F5901E]" />

            {/* Embed Header Sub-bar */}
            <div className="flex items-center justify-between px-3.5 sm:px-6 py-2.5 sm:py-3 border-b border-white/10 bg-white/[0.03] text-xs shrink-0">
              <div className="flex items-center gap-2 text-white font-bold">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                <span className="text-[11px] sm:text-xs">Live Feed from @{instagramProfile.username}</span>
                <span className="hidden sm:inline-block text-gray-400 font-normal">
                  (6 Recent Posts)
                </span>
              </div>

              <a
                href={instagramProfile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5901E] hover:underline font-bold flex items-center gap-1 text-[11px] sm:text-xs"
              >
                <span>Open in App</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Iframe Viewport Container - Scroll Disabled */}
            <div className="relative w-full flex-1 bg-[#171716] overflow-hidden flex items-center justify-center">
              {/* Loader Skeleton */}
              {iframeLoading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#171716] p-6 text-center">
                  <div className="w-10 h-10 rounded-full border-2 border-[#F5901E] border-t-transparent animate-spin mb-3" />
                  <span className="text-xs text-gray-300 font-medium tracking-wider">
                    Loading @{instagramProfile.username} Live Feed...
                  </span>
                </div>
              )}

              {/* Official Live Instagram Embed Iframe without scrollbar */}
              <iframe
                src="https://www.instagram.com/sree_promoters/embed"
                title="Sree Promoters Instagram Live Feed"
                scrolling="no"
                className="w-full h-full border-0 relative z-0 bg-[#171716] overflow-hidden"
                style={{
                  height: "100%",
                  width: "100%",
                  overflow: "hidden",
                }}
                onLoad={() => setIframeLoading(false)}
              />
            </div>

            {/* Embed Bottom Status Bar */}
            <div className="px-4 sm:px-6 py-3 bg-[#121211] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400 shrink-0">
              <div className="flex items-center gap-2 text-[11px]">
                <ShieldCheck className="w-4 h-4 text-[#66B336]" />
                <span>Official Live Account • Sree Promoters Coimbatore & Pollachi</span>
              </div>
              <a
                href={instagramProfile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#F5901E] font-semibold text-[11px] transition-colors"
              >
                View all reels & posts on Instagram →
              </a>
            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
}
