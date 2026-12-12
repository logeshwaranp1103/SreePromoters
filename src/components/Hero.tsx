"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import ViewAllNotch from "@/components/ViewAllNotch";

interface HeroProps {
  onOpenInquiry?: (projectTitle?: string) => void;
  onViewAll?: () => void;
}

const heroSlides = [
  {
    image: "/images/banners/1.png",
    title: "Sree Landmark Communities",
    location: "Pollachi & Coimbatore",
    tag: "Landmark Developments",
  },
  {
    image: "/images/banners/2.png",
    title: "Green Valley Plotted Community",
    location: "Pollachi",
    tag: "100% DTCP & RERA Approved Plots",
  },
  {
    image: "/images/banners/3.png",
    title: "Green Valley Plotted Community",
    location: "Pollachi",
    tag: "100% DTCP & RERA Approved Plots",
  },
  {
    image: "/images/banners/4.png",
    title: "Sree Elite Luxury Villas",
    location: "Saravanampatti",
    tag: "Delivered Luxury Villa Enclave",
  },
  {
    image: "/images/banners/5.png",
    title: "Ananya Farm Estates",
    location: "Kinathukadavu",
    tag: "Managed Agro-Living Community",
  },
  {
    image: "/images/banners/6.png",
    title: "Master-Planned Growth Corridors",
    location: "Coimbatore Metro Region",
    tag: "Prime Residential & Commercial Parcels",
  },
];

const extendedSlides = [
  heroSlides[heroSlides.length - 1],
  ...heroSlides,
  heroSlides[0],
];

const AUTO_SLIDE_INTERVAL = 4500;

export default function Hero({ onViewAll }: HeroProps) {
  // 1 is the first real slide in extendedSlides
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Auto-slide effect - robust interval that never gets stuck
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        setIsTransitioning(true);
        if (prev >= extendedSlides.length - 1) {
          return 2;
        }
        return prev + 1;
      });
    }, AUTO_SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, []);

  // Seamless infinite loop when transition ends on a clone
  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    // Only respond to the container's transform transition, not child animations
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;

    if (currentIndex >= extendedSlides.length - 1) {
      setIsTransitioning(false);
      setCurrentIndex(1);
    } else if (currentIndex <= 0) {
      setIsTransitioning(false);
      setCurrentIndex(heroSlides.length);
    }
  };

  // Safety fallback: if onTransitionEnd fails to fire (e.g. background tab or throttled RAF), auto-reset
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (currentIndex >= extendedSlides.length - 1) {
      timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(1);
      }, 850);
    } else if (currentIndex <= 0) {
      timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(heroSlides.length);
      }, 850);
    }
    return () => clearTimeout(timeout);
  }, [currentIndex]);

  // Re-enable CSS transition after instantaneous jump
  useEffect(() => {
    if (!isTransitioning) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isTransitioning]);

  const scrollToProjects = () => {
    if (onViewAll) {
      onViewAll();
    } else {
      const el = document.getElementById("categories");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePrevSlide = () => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev <= 0 ? heroSlides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev >= extendedSlides.length - 1 ? 2 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 45) {
      handleNextSlide();
    } else if (diff < -45) {
      handlePrevSlide();
    }
    setTouchStartX(null);
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-white"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Hero Slideshow Background Container - Responsive on mobile, full-height on desktop
          Adjust heights easily below:
          - Mobile (<640px): 55vh, min 360px
          - Tablet (sm/md): 70vh - 80vh, min 520px - 660px
          - Desktop (lg+): 90vh, min 814px
      */}
      <div className="relative w-full flex flex-col justify-between h-[55vh] sm:h-[70vh] md:h-[80vh] lg:h-[90vh] min-h-[360px] sm:min-h-[520px] md:min-h-[660px] lg:min-h-[814px]">
        {/* Background Slides with physical horizontal sliding & infinite loop */}
        <div className="absolute inset-x-0 top-0 bottom-4 sm:bottom-0 z-0 overflow-hidden select-none">
          <div
            className={`flex w-full h-full will-change-transform ${
              isTransitioning
                ? "transition-transform duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)]"
                : ""
            }`}
            style={{
              transform: `translate3d(-${currentIndex * 100}%, 0, 0)`,
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {extendedSlides.map((slide, index) => {
              const isCurrent = index === currentIndex;
              return (
                <div
                  key={`${slide.image}-${index}`}
                  className="relative min-w-full w-full h-full shrink-0 overflow-hidden"
                >
                  <div
                    className={`relative w-full h-full transition-transform duration-[6000ms] ease-out ${
                      isCurrent ? "scale-105" : "scale-100"
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={`${slide.title} - ${slide.location}`}
                      fill
                      priority={index <= 2}
                      className="object-cover object-center pointer-events-none select-none"
                      quality={90}
                      sizes="100vw"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        {/* Hero Bottom Notch: VIEW ALL ↓ */}
        <ViewAllNotch targetId="categories" onClick={scrollToProjects} label="VIEW ALL" />
      </div>
    </section>
  );
}