"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export interface FooterProps {
  onOpenContactModal?: () => void;
}

export default function Footer({ onOpenContactModal }: FooterProps = {}) {
  return (
    <footer id="contact" className="relative w-full bg-transparent text-white overflow-hidden">
      {/* Top upward tab transition using public/subtract-footer.png matching uploaded reference */}
      <div className="relative w-full overflow-hidden leading-none select-none pointer-events-none">
        <div className="relative w-full h-[36px] sm:h-[50px] md:h-[68px] lg:h-[86px]">
          <Image
            src="/images/branding/subtract-footer.png"
            alt="Footer curve"
            fill
            className="object-cover object-top"
            priority
          />
        </div>
      </div>

      {/* Main Footer Body with solid orange background */}
      <div className="w-full bg-[#F5901E] text-white -mt-[1px]">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 md:px-14 pt-2 pb-0 flex flex-col gap-10">

          <Reveal direction="up" delay={0}>
            {/* Top Row: "Let's talk" & Email on left, DTCP & RERA Reg on right */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-2">
              <div className="flex flex-col">
                {onOpenContactModal ? (
                  <button
                    type="button"
                    onClick={onOpenContactModal}
                    className="text-left text-sm sm:text-base font-normal text-white/90 hover:text-white hover:underline cursor-pointer transition-colors"
                  >
                    Let&apos;s talk
                  </button>
                ) : (
                  <span className="text-sm sm:text-base font-normal text-white/90">
                    Let&apos;s talk
                  </span>
                )}
                <a
                  href="mailto:info@sreepromoters.com"
                  className="text-2xl sm:text-3xl md:text-[34px] font-bold tracking-tight text-white hover:text-white/80 transition-all duration-280 ease-[cubic-bezier(0.2,0.9,0.3,1)] inline-block border-b-2 border-white pb-0.5 mt-1 hover:translate-x-1"
                >
                  info@sreepromoters.com
                </a>
              </div>

              <div className="flex flex-col sm:items-end text-xs sm:text-sm font-medium text-white/95 leading-relaxed tracking-wide">
                <span>DTCP NO:DTCP/DEMO/2026/001</span>
                <span>RERA No.: TN/DEMO/2026/001</span>
              </div>
            </div>
          </Reveal>

          {/* Thin white divider line */}
          <div className="w-full h-[1px] bg-white/40 -mt-2" />

          {/* 4 Columns: Address, Phone, Social, Legal */}
          <Reveal direction="up" delay={100}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 text-xs sm:text-sm">
              {/* Address */}
              <div className="flex flex-col gap-2">
                <h4 className="text-base sm:text-lg font-bold text-white tracking-wide">Address</h4>
                <p className="text-white/90 leading-relaxed max-w-[220px]">
                  123, Avinashi Road, Coimbatore, Tamil Nadu – 641018
                </p>
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <h4 className="text-base sm:text-lg font-bold text-white tracking-wide">Phone</h4>
                <a
                  href="tel:+919876543210"
                  className="text-white/90 hover:text-white transition-all duration-280 ease-[cubic-bezier(0.2,0.9,0.3,1)] hover:translate-x-1 inline-block"
                >
                  +91 98765 43210
                </a>
              </div>

              {/* Social */}
              <div className="flex flex-col gap-2">
                <h4 className="text-base sm:text-lg font-bold text-white tracking-wide">Social</h4>
                <div className="flex flex-col gap-1.5 text-white/90">
                  <a href="https://www.instagram.com/sree_promoters" target="_blank" rel="noopener noreferrer" className="hover:underline hover:translate-x-1 transition-transform duration-250 ease-[cubic-bezier(0.2,0.9,0.3,1)] inline-block">
                    Instagram
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:translate-x-1 transition-transform duration-250 ease-[cubic-bezier(0.2,0.9,0.3,1)] inline-block">
                    Facebook
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:translate-x-1 transition-transform duration-250 ease-[cubic-bezier(0.2,0.9,0.3,1)] inline-block">
                    YouTube
                  </a>
                  <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:translate-x-1 transition-transform duration-250 ease-[cubic-bezier(0.2,0.9,0.3,1)] inline-block">
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Legal */}
              <div className="flex flex-col gap-2">
                <h4 className="text-base sm:text-lg font-bold text-white tracking-wide">Legal</h4>
                <div className="flex flex-col gap-1.5 text-white/90">
                  <Link href="/privacy-policy" className="hover:underline hover:translate-x-1 transition-transform duration-250 ease-[cubic-bezier(0.2,0.9,0.3,1)] inline-block">
                    Privacy Policy
                  </Link>
                  <Link href="/terms-and-conditions" className="hover:underline hover:translate-x-1 transition-transform duration-250 ease-[cubic-bezier(0.2,0.9,0.3,1)] inline-block">
                    Terms
                  </Link>
                  <Link href="/cookies" className="hover:underline hover:translate-x-1 transition-transform duration-250 ease-[cubic-bezier(0.2,0.9,0.3,1)] inline-block">
                    Cookies
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Dedicated Copyright Row cleanly separated above the giant text */}
          <div className="w-full border-t border-white/20 pt-4 flex items-center justify-between text-xs sm:text-sm text-white/90">
            <p>© 2026 Sree Promoters. All Rights Reserved.</p>
          </div>

          {/* Bottom Giant Brand Text cut 30% at the footer boundary */}
          <div className="relative w-full overflow-hidden pb-0 -mt-3 sm:-mt-2">
            {/* Sree Promoters cut 30% from the bottom - responsive so it fits horizontally without clipping on the right */}
            <div
              className="w-full overflow-hidden select-none pointer-events-none pr-14 sm:pr-0"
              style={{
                fontSize: "clamp(1.75rem, 7.8vw, 8rem)",
                height: "0.73em",
                lineHeight: "0.95",
              }}
            >
              <span className="font-black tracking-tighter text-white block whitespace-nowrap">
                Sree Promoters
              </span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
