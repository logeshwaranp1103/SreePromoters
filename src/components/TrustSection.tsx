"use client";

import React from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function TrustSection() {
  const coreValues = [
    {
      title: "Quality",
      desc: "We focus on delivering work with meticulous planning and lasting value — from durable blacktop avenues to underground utilities.",
      icon: (
        <svg className="w-6 h-6 text-[#F5901E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
    {
      title: "Integrity",
      desc: "We believe in transparent and responsible relationships. Every property undergoes comprehensive 30+ year legal scrutiny with zero ambiguities.",
      icon: (
        <svg className="w-6 h-6 text-[#F5901E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      title: "Commitment",
      desc: "We remain focused on delivering every development with care and consistency, honoring project commitments and timelines without compromise.",
      icon: (
        <svg className="w-6 h-6 text-[#F5901E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Trust",
      desc: "Our completed developments and lasting relationships form the foundation of our reputation, earned through reliable stewardship over a decade.",
      icon: (
        <svg className="w-6 h-6 text-[#F5901E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
  ];

  const trackRecordItems = [
    {
      num: "50+",
      label: "Completed Projects",
      desc: "A growing portfolio of successfully completed residential layouts, luxury villas, and agricultural enclaves.",
    },
    {
      num: "100%",
      label: "Legal Compliance",
      desc: "Every development adheres strictly to DTCP approvals, RERA guidelines, and verified documentation.",
    },
    {
      num: "500+",
      label: "Customer Trust",
      desc: "Enduring relationships built with families and investors who have secured their property with total peace of mind.",
    },
  ];

  return (
    <section id="about" className="w-full py-16 md:py-24 bg-[#FCFCFB] scroll-mt-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 flex flex-col gap-14 md:gap-20">
        
        {/* 1. Section Introduction */}
        <div className="flex flex-col items-center text-center gap-3.5">
          <Reveal direction="up" delay={0}>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold tracking-widest uppercase text-[#F5901E] bg-orange-50 border border-orange-200/80 shadow-2xs animate-text-float">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5901E] animate-pulse" />
              ABOUT US
            </span>
          </Reveal>
          
          <Reveal direction="up" delay={80}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-[#141210] tracking-tight leading-tight max-w-3xl">
              Building With Purpose.{" "}
              <span className="text-gradient-shimmer inline-block animate-text-glow font-black">Delivering With Trust.</span>
            </h2>
          </Reveal>

          <Reveal direction="up" delay={160}>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl font-normal leading-relaxed">
              Sree Promoters is a trusted real-estate development firm based in Western Tamil Nadu. 
              We are dedicated to shaping master-planned residential communities and land developments 
              defined by legal transparency, proven quality, and enduring customer relationships.
            </p>
          </Reveal>
        </div>

        {/* 2 & 5. Company Story + Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Narrative Story (Left 7 cols) */}
          <Reveal direction="left" delay={100} className="lg:col-span-7 flex flex-col gap-5 text-left">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F5901E]">
                Our Journey & Heritage
              </span>
              <h3 className="text-xl sm:text-2xl md:text-[26px] font-bold text-[#141210] tracking-tight leading-snug">
                Over a decade of excellence in planned land and villa developments.
              </h3>
            </div>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
              What began with a steadfast commitment to transparent real estate has grown into a reputable 
              development firm serving homebuyers, landowners, and regional investors. We believe property 
              ownership should never feel uncertain — which is why every parcel we develop is chosen with 
              meticulous foresight, legally vetted, and developed with high engineering standards.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
              From our initial site identification and DTCP / RERA approvals to ground infrastructure execution 
              and final registration, our team walks alongside every customer. We do not just hand over land; 
              we build trusted environments where families create legacies and investors realize lasting growth.
            </p>

            {/* Subtle Highlights Pill Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-100 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#66B336] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-[#141210]">
                  30+ Year Title Scrutiny
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-100 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#66B336] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-[#141210]">
                  On-Time Infrastructure Delivery
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-100 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#66B336] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-[#141210]">
                  100% Clear Encumbrances
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-100 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#66B336] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-[#141210]">
                  Dedicated Customer Support
                </span>
              </div>
            </div>
          </Reveal>

          {/* Visual Element (Right 5 cols) */}
          <Reveal direction="right" delay={200} className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[480px]">
              {/* Outer decorative gradient border */}
              <div className="relative bg-gradient-to-br from-[#FFE5CC] via-white to-[#FAF0E6] rounded-[28px] p-3 sm:p-4 shadow-[0_16px_40px_rgba(0,0,0,0.08)] border border-orange-100/70">
                <div className="relative w-full h-[360px] sm:h-[420px] rounded-[20px] overflow-hidden group">
                  <Image
                    src="/images/branding/trust-image.png"
                    alt="Sree Promoters Verified Development Quality and Documentation"
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.35,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

                  {/* Trust Badge Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-white/90 flex items-center gap-3.5 transition-transform duration-300 hover:scale-[1.02]">
                    <div className="w-11 h-11 rounded-xl bg-orange-50 border border-orange-200/80 flex items-center justify-center shrink-0 text-[#F5901E]">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs sm:text-sm font-bold text-[#141210]">
                        10+ Years Proven Track Record
                      </span>
                      <span className="text-[11px] text-gray-500 font-medium">
                        Coimbatore & Western Tamil Nadu
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

        </div>

        {/* 3. Core Values */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-center text-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F5901E]">
              What We Believe
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#141210] tracking-tight">
              Our Core Principles
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 max-w-xl font-normal">
              Every project is guided by our fundamental commitment to quality, accountability, and customer satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {coreValues.map((val, idx) => (
              <Reveal key={val.title} direction="up" delay={idx * 80}>
                <div className="h-full bg-white rounded-2xl p-6 sm:p-7 border border-gray-100 shadow-xs hover:shadow-lg transition-all duration-350 hover:-translate-y-1 flex flex-col gap-3 group">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0 group-hover:bg-[#F5901E] group-hover:text-white transition-colors duration-300">
                    {val.icon}
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-[#141210] group-hover:text-[#F5901E] transition-colors">
                    {val.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                    {val.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 4. Experience & Track Record */}
        <Reveal direction="up" delay={100}>
          <div className="w-full bg-[#FFC482]/25 rounded-[28px] p-6 sm:p-8 md:p-10 border border-[#FFC482]/40 shadow-xs">
            <div className="flex flex-col items-center text-center gap-2 mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F5901E]">
                What We Have Accomplished
              </span>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#141210] tracking-tight">
                Experience Grounded in Delivery
              </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
              {trackRecordItems.map((item, idx) => (
                <div
                  key={idx}
                  className={`bg-white rounded-2xl p-4 sm:p-7 flex flex-col items-center text-center gap-1.5 sm:gap-2.5 shadow-xs border border-gray-100/90 hover:shadow-md transition-shadow ${
                    idx === 2 ? "col-span-2 md:col-span-1" : ""
                  }`}
                >
                  <span className="text-2xl sm:text-4xl font-black text-gradient-shimmer tracking-tight animate-text-glow">
                    {item.num}
                  </span>
                  <span className="text-xs sm:text-base font-bold text-[#141210]">
                    {item.label}
                  </span>
                  <p className="text-[11px] sm:text-sm text-gray-600 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
