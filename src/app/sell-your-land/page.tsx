"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function SellYourLandPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] overflow-hidden relative">
      {/* Navigation */}
      <Navbar />

      {/* Animated Ambient Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Floating Orb 1 */}
        <div className="absolute top-[18%] left-[12%] w-[380px] h-[380px] rounded-full bg-gradient-to-tr from-[#F5901E]/15 to-orange-300/10 blur-[90px] animate-float-gentle" />
        
        {/* Floating Orb 2 */}
        <div className="absolute bottom-[20%] right-[10%] w-[440px] h-[440px] rounded-full bg-gradient-to-br from-amber-400/15 via-[#F5901E]/10 to-transparent blur-[100px] animate-float-slow" />

        {/* Center Rotating Geometric Ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full border border-orange-200/40 border-dashed animate-spin-slow opacity-60 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full border border-orange-300/25 pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex items-center justify-center pt-[92px] md:pt-[106px] pb-16 px-4 sm:px-6">
        <div className="max-w-2xl w-full mx-auto text-center flex flex-col items-center">

          {/* Central Glassmorphic Card */}
          <div className="glass-glossy w-full p-8 sm:p-12 md:p-14 rounded-3xl md:rounded-[36px] shadow-2xl border border-white/90 flex flex-col items-center gap-6 animate-fade-in-up card-hover-lift">
            
            {/* Animated Pulse Icon Beacon */}
            <div className="relative flex items-center justify-center">
              <span className="absolute w-16 h-16 rounded-full bg-[#F5901E]/20 animate-ping" />
              <span className="absolute w-20 h-20 rounded-full bg-orange-400/10 animate-pulse" />
              <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F5901E] to-[#E67A0A] text-white flex items-center justify-center shadow-lg shadow-orange-500/25">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
            </div>

            {/* Status Capsule */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-orange-200/90 shadow-2xs transition-transform duration-300 hover:scale-105">
              <span className="w-2 h-2 rounded-full bg-[#66B336] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#141210]">
                Land Acquisition Portal
              </span>
            </div>

            {/* Page Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#141210] tracking-tight">
              Sell Your Land
            </h1>

            {/* Big Gradient Animated Coming Soon Headline */}
            <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#F5901E] via-[#FFB054] to-[#E67A0A] animate-gradient-flow py-1">
              Coming Soon
            </div>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-gray-600 max-w-md leading-relaxed">
              We are finalizing our seamless, direct-to-developer land evaluation platform. Stay tuned for priority launch access!
            </p>

            {/* Floating Highlight Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full bg-orange-50/80 text-orange-950 border border-orange-200/60 animate-pulse-subtle">
                <span className="text-[#F5901E]">✦</span> Zero Brokerage
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full bg-orange-50/80 text-orange-950 border border-orange-200/60 animate-pulse-subtle delay-150">
                <span className="text-[#F5901E]">✦</span> Direct Developer Deal
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full bg-orange-50/80 text-orange-950 border border-orange-200/60 animate-pulse-subtle delay-300">
                <span className="text-[#F5901E]">✦</span> 30-Day Title Verification
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/"
                className="group btn-interactive bg-white hover:bg-gray-50 text-[#141210] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full border border-gray-200 shadow-2xs flex items-center gap-1.5"
              >
                <span>←</span>
                <span>Back to Home</span>
              </Link>
              <Link
                href="/contact"
                className="btn-interactive bg-transparent hover:bg-orange-50/60 text-[#F5901E] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-colors"
              >
                Need Help? Contact Us
              </Link>
            </div>

          </div>

        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Widget */}
      <FloatingWhatsApp />
    </div>
  );
}
