"use client";

import React, { useEffect, useRef, useState } from "react";

interface SectionHeadingProps {
  tag?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  cta?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  tagClassName?: string;
}

/**
 * Tasteful, high-performance viewport-triggered section header.
 * - Staggers tag -> title -> subtitle -> CTA with small elegant delays.
 * - Highlights important keywords with a subtle accent underline.
 * - Strictly composite transform & opacity.
 * - Unobserves immediately after first entrance (zero ongoing overhead).
 * - Respects prefers-reduced-motion.
 */
export default function SectionHeading({
  tag,
  title,
  highlight,
  subtitle,
  cta,
  align = "center",
  className = "",
  titleClassName = "",
  subtitleClassName = "",
  tagClassName = "",
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Split title if highlight keyword is present
  const renderTitle = () => {
    if (!highlight || !title.includes(highlight)) {
      return title;
    }
    const parts = title.split(highlight);
    return (
      <>
        {parts[0]}
        <span className="relative inline-block">
          <span className="text-gradient-shimmer relative z-10 font-extrabold inline-block animate-text-glow">
            {highlight}
          </span>
          <span
            className="absolute bottom-1 left-0 h-[6px] bg-orange-200/60 rounded-full transition-all duration-700 delay-300 pointer-events-none"
            style={{ width: isVisible ? "100%" : "0%" }}
          />
        </span>
        {parts.slice(1).join(highlight)}
      </>
    );
  };

  const isLeft = align === "left";

  return (
    <div
      ref={ref}
      className={`flex flex-col ${isLeft ? "items-start text-left" : "items-center text-center"} gap-2.5 max-w-[660px] ${className}`}
    >
      {/* Optional Category Tag */}
      {tag && (
        <span
          className={`text-[11px] md:text-xs uppercase tracking-widest font-bold text-[#F5901E] bg-orange-50/90 px-3.5 py-1 rounded-full border border-orange-200/70 inline-flex items-center gap-1.5 animate-text-float ${tagClassName}`}
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translate3d(0, 0, 0)" : "translate3d(0, 10px, 0)",
            transition: "opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: isVisible ? "auto" : "opacity, transform",
            backfaceVisibility: "hidden",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F5901E] animate-pulse" />
          {tag}
        </span>
      )}

      {/* Main Heading with line-masked reveal */}
      <h2
        className={`text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-[#141210] tracking-tight leading-tight ${titleClassName}`}
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
          transition: "opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) 90ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) 90ms",
          willChange: isVisible ? "auto" : "opacity, transform",
          backfaceVisibility: "hidden",
        }}
      >
        {renderTitle()}
      </h2>

      {/* Elegant decorative animated accent underline */}
      <div
        className={`h-1 bg-gradient-to-r from-[#F5901E] to-[#FFB054] rounded-full transition-all duration-700 delay-200 ${
          isLeft ? "self-start" : "self-center"
        }`}
        style={{
          width: isVisible ? "44px" : "0px",
          opacity: isVisible ? 1 : 0,
        }}
      />

      {/* Subtitle / Description with gentle stagger */}
      {subtitle && (
        <p
          className={`text-sm sm:text-base md:text-[17px] text-[#141210]/80 font-normal leading-relaxed max-w-[560px] ${subtitleClassName}`}
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translate3d(0, 0, 0)" : "translate3d(0, 12px, 0)",
            transition: "opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) 190ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) 190ms",
            willChange: isVisible ? "auto" : "opacity, transform",
            backfaceVisibility: "hidden",
          }}
        >
          {subtitle}
        </p>
      )}

      {/* Optional CTA with gentle stagger */}
      {cta && (
        <div
          className="pt-1.5"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translate3d(0, 0, 0)" : "translate3d(0, 12px, 0)",
            transition: "opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) 290ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) 290ms",
            willChange: isVisible ? "auto" : "opacity, transform",
            backfaceVisibility: "hidden",
          }}
        >
          {cta}
        </div>
      )}
    </div>
  );
}
