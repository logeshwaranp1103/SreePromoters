"use client";

import React, { useState, useEffect, useRef } from "react";
import Reveal from "@/components/Reveal";
import { Building2, ShieldCheck, Users, Award } from "lucide-react";

import { companyStats, CompanyStat } from "@/data/stats";

const getStatIcon = (iconName: CompanyStat["lucideIcon"], className = "w-4 h-4 sm:w-5 sm:h-5") => {
  switch (iconName) {
    case "Building2":
      return <Building2 className={`${className} text-[#F5901E]`} />;
    case "ShieldCheck":
      return <ShieldCheck className={`${className} text-[#66B336]`} />;
    case "Users":
      return <Users className={`${className} text-[#F5901E]`} />;
    case "Award":
    default:
      return <Award className={`${className} text-[#F5901E]`} />;
  }
};

// High-performance animated counter component using requestAnimationFrame
function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  startAnimation,
  duration = 1800,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  startAnimation: boolean;
  duration?: number;
}) {
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Cubic ease-out curve for natural deceleration
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCurrentValue(Math.floor(easeOut * target));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCurrentValue(target);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [startAnimation, target, duration]);

  return (
    <span className="inline-flex items-baseline font-extrabold tracking-tight">
      {prefix && <span>{prefix}</span>}
      <span>{currentValue}</span>
      {suffix && <span className="text-[#F5901E] ml-0.5">{suffix}</span>}
    </span>
  );
}

export default function StatsSection() {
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
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stats"
      className="relative w-full py-10 md:py-14 bg-white overflow-hidden scroll-mt-20 -mt-1 z-10"
    >
      {/* Background Animated Ambient Glow Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-orange-100/35 blur-3xl animate-float-gentle" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-amber-100/25 blur-3xl animate-float-slow" />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
        <Reveal direction="up" delay={0}>
          {/* Outer Glassmorphic Framing Container */}
          <div className="bg-gradient-to-b from-[#FCFCFA] via-white to-[#FAF9F5]/50 rounded-2xl md:rounded-3xl border border-orange-100/90 shadow-[0_8px_30px_rgba(20,18,16,0.04)] p-2.5 sm:p-6 md:p-8 backdrop-blur-xs">
            <div className="grid grid-cols-4 gap-1 sm:gap-6 md:gap-8">
              {companyStats.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`group relative flex flex-col items-center text-center p-1.5 sm:p-5 rounded-xl md:rounded-2xl transition-all duration-500 hover:bg-orange-50/50 hover:-translate-y-1 hover:shadow-sm ${
                    isInView
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }`}
                  style={{
                    transitionDelay: `${idx * 120}ms`,
                  }}
                >
                  {/* Icon Beacon with Subtle Ping & Pulse Effect */}
                  <div className="relative flex items-center justify-center mb-2 sm:mb-3.5">
                    <span className="hidden sm:inline-block absolute w-10 h-10 rounded-xl bg-orange-400/20 animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-orange-50 border border-orange-200/70 flex items-center justify-center shadow-2xs transition-transform duration-300 group-hover:scale-110 group-hover:bg-white group-hover:shadow-md group-hover:shadow-orange-500/10">
                      {getStatIcon(stat.lucideIcon, "w-4 h-4 sm:w-5 sm:h-5")}
                    </div>
                  </div>

                  {/* Animated Big Number Counter */}
                  <div className="text-xl sm:text-3xl lg:text-[42px] font-extrabold text-[#141210] tracking-tight leading-none mb-1 sm:mb-1.5 flex items-baseline justify-center select-none">
                    <span className="bg-gradient-to-r from-[#141210] via-[#141210] to-[#F5901E] bg-clip-text text-transparent group-hover:from-[#F5901E] group-hover:to-[#E67A0A] transition-all duration-300">
                      <AnimatedCounter
                        target={stat.target}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                        startAnimation={isInView}
                        duration={1600 + idx * 150}
                      />
                    </span>
                  </div>

                  {/* Stat Title */}
                  <h3 className="text-[10px] sm:text-xs md:text-sm font-bold text-[#141210] tracking-tight sm:tracking-wide leading-tight mb-1 group-hover:text-black transition-colors">
                    <span className="sm:hidden">{stat.shortLabel || stat.label}</span>
                    <span className="hidden sm:inline">{stat.label}</span>
                  </h3>

                  {/* Micro pill badge (shown on tablet and desktop) */}
                  {stat.badge && (
                    <div className="hidden sm:block mt-2 sm:mt-3">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white border border-gray-200/80 text-gray-600 shadow-2xs group-hover:border-orange-200 group-hover:text-orange-950 group-hover:bg-orange-50/70 transition-all duration-300">
                        <span className="w-1 h-1 rounded-full bg-[#F5901E] mr-1 opacity-70 group-hover:animate-ping" />
                        {stat.badge}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
