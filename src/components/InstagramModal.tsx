"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, X, ExternalLink, ShieldCheck } from "lucide-react";
import { instagramProfile } from "@/data/instagram";

interface InstagramModalProps {
  isOpen: boolean;
  onClose: () => void;
}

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

export default function InstagramModal({ isOpen, onClose }: InstagramModalProps) {
  const [iframeLoading, setIframeLoading] = useState(true);

  // Lock Body Scroll & Keyboard Escape Listener
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);

      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Sree Promoters Official Instagram Account"
    >
      {/* Dark Frosted Glass Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-md animate-modal-backdrop cursor-pointer"
      />

      {/* Modal Window Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#171716] text-[#FAF9F5] w-[96vw] sm:w-[90vw] max-w-[800px] max-h-[94vh] border border-orange-500/30 shadow-2xl rounded-2xl z-10 overflow-hidden my-auto flex flex-col animate-modal-content"
      >
        {/* Top Orange Brand Line */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#F5901E] via-[#FFB054] to-[#F5901E] pointer-events-none z-30" />

        {/* Modal Header */}
        <div className="flex items-center justify-between p-3 sm:p-5 border-b border-white/10 bg-white/[0.04] backdrop-blur-md relative z-20 gap-3">
          {/* Left: Profile Handle & Logo */}
          <a
            href={instagramProfile.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 sm:gap-4 min-w-0 flex-1 group/header cursor-pointer"
            aria-label="Visit Sree Promoters Instagram profile"
          >
            <div className="shrink-0 flex items-center justify-center p-1 bg-white rounded-xl shadow-xs">
              <Image
                src={instagramProfile.avatarUrl || "/images/branding/logo.png"}
                alt={instagramProfile.name}
                width={44}
                height={44}
                className="h-8 w-8 sm:h-11 sm:w-11 object-contain"
              />
            </div>

            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-sm sm:text-lg font-extrabold text-white tracking-wide truncate group-hover/header:text-[#F5901E] transition-colors">
                  @{instagramProfile.username}
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 bg-[#F5901E] text-white text-[9px] font-bold uppercase tracking-wider rounded-full shrink-0">
                  OFFICIAL ACCOUNT
                </span>
              </div>
              <span className="text-[11px] sm:text-xs text-gray-300 font-medium truncate">
                {instagramProfile.name} • DTCP & RERA Approved
              </span>
            </div>
          </a>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={instagramProfile.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Sree Promoters Instagram profile in new tab"
              className="hidden sm:flex px-4 py-2 bg-[#F5901E] hover:bg-[#E67A0A] text-white font-bold text-xs uppercase tracking-wider rounded-full transition-all items-center gap-1.5 shadow-sm group cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>OPEN INSTAGRAM</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Instagram Modal"
              className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Body — Real Live Instagram Embed Window */}
        <div className="flex flex-col p-2.5 sm:p-5 overflow-hidden bg-[#121211]">
          <div
            className="relative w-full max-w-[760px] mx-auto bg-[#171716] border border-white/10 rounded-xl overflow-hidden flex flex-col items-center justify-center"
            style={{ height: "clamp(340px, calc(105px + 64vw), 590px)" }}
          >
            {/* Loader Skeleton */}
            {iframeLoading && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#171716] p-6 text-center">
                <div className="w-12 h-12 rounded-full border-2 border-[#F5901E] border-t-transparent animate-spin mb-3" />
                <span className="text-xs text-gray-300 font-medium tracking-wider">
                  Loading @{instagramProfile.username} Live Instagram Feed...
                </span>
              </div>
            )}

            {/* Official Live Instagram Profile Embed Iframe */}
            <iframe
              src="https://www.instagram.com/sree_promoters/embed"
              title="Sree Promoters Instagram Live Account"
              scrolling="no"
              className="w-full h-full border-0 rounded-xl relative z-0 bg-[#171716] overflow-hidden"
              style={{
                width: "100%",
                height: "100%",
                overflow: "hidden",
              }}
              onLoad={() => setIframeLoading(false)}
            />
          </div>
        </div>

        {/* Footer Bar */}
        <div className="p-3 sm:p-4 bg-[#171716] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-gray-300 text-[11px]">
            <ShieldCheck className="w-4 h-4 text-[#66B336]" />
            <span>Official Instagram Account for Sree Promoters • Coimbatore & Pollachi</span>
          </div>

          <a
            href={instagramProfile.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-95 text-white rounded-full text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-md"
          >
            <InstagramIcon className="w-3.5 h-3.5" />
            <span>FOLLOW @{instagramProfile.username} ON INSTAGRAM</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
