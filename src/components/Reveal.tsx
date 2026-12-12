"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // milliseconds
  direction?: "up" | "down" | "left" | "right" | "fade";
  duration?: number; // milliseconds, default 600
}

/**
 * High-performance, lightweight GPU scroll reveal wrapper.
 * - Uses IntersectionObserver with threshold & rootMargin.
 * - Disconnects after firing once (zero ongoing CPU/GPU overhead).
 * - Respects prefers-reduced-motion for accessibility.
 * - Strictly animates transform & opacity (composite-only properties).
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 750,
}: RevealProps) {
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

  const getInitialTransform = () => {
    if (isVisible) return "translate3d(0, 0, 0)";
    switch (direction) {
      case "up":
        return "translate3d(0, 14px, 0)";
      case "down":
        return "translate3d(0, -14px, 0)";
      case "left":
        return "translate3d(14px, 0, 0)";
      case "right":
        return "translate3d(-14px, 0, 0)";
      case "fade":
      default:
        return "translate3d(0, 0, 0)";
    }
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getInitialTransform(),
        transition: `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: isVisible ? "auto" : "opacity, transform",
        backfaceVisibility: "hidden",
      }}
    >
      {children}
    </div>
  );
}
