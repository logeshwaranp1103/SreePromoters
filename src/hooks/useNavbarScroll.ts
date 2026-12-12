"use client";

import { useState, useEffect, useRef } from "react";

// =========================================================================================
// 🧭 2-STAGE CENTER MORPH NAVBAR SCROLL ANIMATION
// =========================================================================================
// Behavior:
//   - Hiding:
//       1. Edges shrink from both sides into a compact center pill with JUST the logo.
//       2. The center logo pill then contracts and vanishes last at the center.
//   - Showing:
//       1. The logo pill appears and expands first at the center.
//       2. It then expands outward to both sides into the full navbar with all links.
// =========================================================================================

export type NavbarAnimStage = "full" | "logo" | "hidden";

export interface NavbarScrollState {
  animStage: NavbarAnimStage;
  isScrolled: boolean;
  pillTransformClass: string;
  navLinksClass: string;
  actionsClass: string;
}

export function useNavbarScroll(isMobileMenuOpen: boolean = false): NavbarScrollState {
  const [animStage, setAnimStage] = useState<NavbarAnimStage>("full");
  const [isScrolled, setIsScrolled] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const currentStageRef = useRef<NavbarAnimStage>("full");
  const isExpandingRef = useRef(false);
  const isHidingRef = useRef(false);

  // Keep ref in sync safely inside an effect
  useEffect(() => {
    currentStageRef.current = animStage;
  }, [animStage]);

  useEffect(() => {
    let lastScrollY = typeof window !== "undefined" ? window.scrollY : 0;
    let ticking = false;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Enable subtle shadow and frosted glass when scrolled down past 20px
      setIsScrolled(currentScrollY > 20);

      // -------------------------------------------------------------------
      // 📱 MOBILE / TABLET RULE: NEVER HIDE NAVBAR ON SCREENS < 1024px
      // -------------------------------------------------------------------
      if (typeof window !== "undefined" && window.innerWidth < 1024) {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        isExpandingRef.current = false;
        isHidingRef.current = false;
        if (currentStageRef.current !== "full") {
          setAnimStage("full");
        }
        lastScrollY = currentScrollY;
        return;
      }

      // Keep navbar locked in full view when the mobile drawer is active
      if (isMobileMenuOpen) {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        isExpandingRef.current = false;
        isHidingRef.current = false;
        setAnimStage("full");
        lastScrollY = currentScrollY;
        return;
      }

      // Always keep navbar fully expanded near the very top of the page (within 25px)
      if (currentScrollY <= 25) {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        isExpandingRef.current = false;
        isHidingRef.current = false;
        setAnimStage("full");
        lastScrollY = currentScrollY;
        return;
      }

      const diff = currentScrollY - lastScrollY;

      // -------------------------------------------------------------------
      // 1. SCROLLING UP (Expand: Logo first, then full navbar)
      // -------------------------------------------------------------------
      if (diff < -1) {
        // If we were in the middle of hiding, cancel it immediately
        if (isHidingRef.current) {
          if (timerRef.current) clearTimeout(timerRef.current);
          isHidingRef.current = false;
        }

        if (currentStageRef.current === "hidden" && !isExpandingRef.current) {
          if (timerRef.current) clearTimeout(timerRef.current);
          isExpandingRef.current = true;
          // Step 1: Expand to center logo pill smoothly
          setAnimStage("logo");

          // Step 2: Expand to full navbar seamlessly
          timerRef.current = setTimeout(() => {
            setAnimStage("full");
            isExpandingRef.current = false;
            timerRef.current = null;
          }, 280);
        } else if (currentStageRef.current === "logo" && !isExpandingRef.current) {
          isExpandingRef.current = true;
          timerRef.current = setTimeout(() => {
            setAnimStage("full");
            isExpandingRef.current = false;
            timerRef.current = null;
          }, 220);
        }
      }
      // -------------------------------------------------------------------
      // 2. SCROLLING DOWN (Hide: Shrink to center logo, then logo vanishes last)
      // -------------------------------------------------------------------
      else if (diff > 5 && currentScrollY > 80) {
        // If we were expanding, only reverse if strong scroll down
        if (isExpandingRef.current) {
          if (timerRef.current) clearTimeout(timerRef.current);
          isExpandingRef.current = false;
        }

        if (currentStageRef.current === "full" && !isHidingRef.current) {
          if (timerRef.current) clearTimeout(timerRef.current);
          isHidingRef.current = true;
          // Step 1: Contract to center logo pill
          setAnimStage("logo");

          // Step 2: Contract center logo to 0 width (hides last)
          timerRef.current = setTimeout(() => {
            setAnimStage("hidden");
            isHidingRef.current = false;
            timerRef.current = null;
          }, 300);
        }
      }

      lastScrollY = currentScrollY;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleResize = () => {
      if (typeof window !== "undefined" && window.innerWidth < 1024) {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        isExpandingRef.current = false;
        isHidingRef.current = false;
        setAnimStage("full");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleResize);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isMobileMenuOpen]);

  // CSS classes for the 3 stages:
  // "full" -> Full width navbar with all links
  // "logo" -> Compact center pill with JUST the logo
  // "hidden" -> 0px width completely hidden at the center
  let pillTransformClass = "";
  let navLinksClass = "";
  let actionsClass = "";

  if (animStage === "full") {
    pillTransformClass =
      "w-full max-w-[1280px] px-4 md:px-7 pointer-events-auto border border-[#E7E4DE]/70 bg-white shadow-[0_2px_16px_rgba(0,0,0,0.05)] visible";
    navLinksClass = "max-w-[850px] opacity-100 pointer-events-auto";
    actionsClass = "max-w-[200px] opacity-100 pointer-events-auto";
  } else if (animStage === "logo") {
    pillTransformClass =
      "w-[190px] max-w-[190px] px-3 pointer-events-auto border border-[#E7E4DE]/70 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.1)] visible";
    navLinksClass = "max-w-0 opacity-0 pointer-events-none overflow-hidden";
    actionsClass = "max-w-0 opacity-0 pointer-events-none overflow-hidden";
  } else {
    // "hidden"
    pillTransformClass =
      "w-0 max-w-0 px-0 pointer-events-none border-0 border-transparent bg-transparent shadow-none invisible";
    navLinksClass = "max-w-0 opacity-0 pointer-events-none overflow-hidden";
    actionsClass = "max-w-0 opacity-0 pointer-events-none overflow-hidden";
  }

  return {
    animStage,
    isScrolled,
    pillTransformClass,
    navLinksClass,
    actionsClass,
  };
}
