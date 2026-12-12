"use client";

import React, { useState, useEffect, useRef } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function ProcessSection() {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      num: 1,
      title: "Identify & Plan",
      desc: "Strategic land acquisition & master planning.",
      icon: "📐",
    },
    {
      num: 2,
      title: "Approve & Comply",
      desc: "100% DTCP & RERA clear documentation.",
      icon: "📜",
    },
    {
      num: 3,
      title: "Develop & Build",
      desc: "Quality infrastructure & modern development.",
      icon: "🏗️",
    },
    {
      num: 4,
      title: "Deliver & Hand Over",
      desc: "Prompt registration & clear patta handover.",
      icon: "🤝",
    },
  ];

  return (
    <section ref={sectionRef} className="w-full py-14 md:py-24 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8 flex flex-col items-center gap-10 md:gap-14">
        {/* Section Heading */}
        <SectionHeading
          title="Our Proven Project Delivery Framework"
          highlight="Project Delivery"
          subtitle="From initial land acquisition to complete community handover — how Sree Promoters executes landmark developments."
        />

        {/* 4-Step Process Timeline Container */}
        <div className="relative w-full">
          {/* Connecting Line Track: starts at #1 center (12.5%) and ends at #4 center (87.5%) */}
          <div className="absolute top-[20px] sm:top-[32px] lg:top-[44px] -translate-y-1/2 left-[12.5%] right-[12.5%] h-[3px] sm:h-[4px] lg:h-[5px] bg-[#FDE8CD] rounded-full overflow-hidden pointer-events-none z-0" />

          {/* Animated Connecting Line: Born from left (#1) and ends in right (#4), keeping its full tail intact */}
          <div
            className="absolute top-[20px] sm:top-[32px] lg:top-[44px] -translate-y-1/2 left-[12.5%] h-[3px] sm:h-[4px] lg:h-[5px] bg-gradient-to-r from-[#F5901E] via-[#FF9F38] to-[#E67A0A] rounded-full pointer-events-none z-0 transition-[width] duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_0_10px_rgba(245,144,30,0.4)]"
            style={{
              width: isInView ? "75%" : "0%",
            }}
          />

          {/* Steps Container: Grid on Mobile (all 4 in single row), Flex on Desktop (grid removed) */}
          <div className="grid grid-cols-4 md:flex md:flex-row md:items-start md:justify-between gap-1.5 sm:gap-4 lg:gap-6 relative z-10">
            {steps.map((step, idx) => (
              <Reveal key={step.num} direction="up" delay={idx * 110} className="w-full md:flex-1">
                <div className="h-full flex flex-col items-center text-center p-1 sm:p-2 md:p-0 group cursor-default transition-all duration-350 ease-[cubic-bezier(0.2,0.8,0.2,1)] transform hover:-translate-y-1 md:hover:-translate-y-1.5">
                  {/* Number Badge with Opaque White Halo to sit neatly above connecting line */}
                  <div className="relative mb-2 sm:mb-4 lg:mb-6">
                    <div className="w-10 h-10 sm:w-16 sm:h-16 lg:w-[88px] lg:h-[88px] rounded-full bg-white border-2 border-[#F5901E]/30 p-0.5 sm:p-1.5 lg:p-2 flex items-center justify-center group-hover:scale-108 group-hover:border-[#F5901E] group-hover:shadow-[0_8px_24px_rgba(245,144,30,0.25)] transition-all duration-350 ease-[cubic-bezier(0.2,0.9,0.3,1)] shadow-2xs">
                      {/* Inner solid circle */}
                      <div className="w-7 h-7 sm:w-12 sm:h-12 lg:w-[72px] lg:h-[72px] rounded-full bg-gradient-to-br from-[#F5901E] to-[#E67A0A] group-hover:from-[#E67A0A] group-hover:to-[#D4750B] flex items-center justify-center text-white text-xs sm:text-xl lg:text-3xl font-bold shadow-md transition-all duration-250 ease-out">
                        {step.num}
                      </div>
                    </div>
                  </div>

                  {/* Step Title & Accent Underline */}
                  <div className="flex flex-col items-center gap-0.5 sm:gap-1.5 lg:gap-2 mb-1 sm:mb-2 lg:mb-3">
                    <h3 className="text-[10px] sm:text-base lg:text-xl font-bold text-[#141210] group-hover:text-[#F5901E] tracking-tight leading-tight transition-colors duration-250 ease-out">
                      {step.title}
                    </h3>
                    <div className="w-4 sm:w-8 lg:w-12 h-0.5 sm:h-1 bg-[#F5901E] rounded-full transition-[width] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-14" />
                  </div>

                  {/* Step Description: Hidden completely on mobile, very short on desktop */}
                  <p className="hidden md:block text-xs lg:text-sm text-gray-600 font-normal leading-snug sm:leading-relaxed max-w-[240px]">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
