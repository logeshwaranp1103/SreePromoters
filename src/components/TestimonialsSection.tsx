"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  property: string;
  quote: string;
  avatar: string;
  bgImage: string;
  bgTitle: string;
  rating: string;
}

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Arun Kumar",
      role: "Resident Homeowner",
      property: "Green Valley Plotted Community – Pollachi",
      quote:
        "“Sree Promoters delivered our plot with 100% clear titles, blacktop roads, underground utilities, and individual patta right on schedule. Seeing our community blossom into a vibrant neighborhood is true proof of their commitment.”",
      avatar: "/images/testimonials/client-arun.jpg",
      bgImage: "/images/properties/detailed-hero-plot.jpg",
      bgTitle: "Green Valley Plotted Community Showcase",
      rating: "5.0",
    },
    {
      id: 2,
      name: "Dr. Revathi Sundaram",
      role: "Villa Owner",
      property: "Sree Elite Luxury Villas – Saravanampatti",
      quote:
        "“The architectural execution, on-time project completion, and transparent DTCP approvals made our villa experience seamless. Sree Promoters built exactly what was promised with remarkable attention to detail.”",
      avatar: "/images/testimonials/client-revathi.jpg",
      bgImage: "/images/properties/hero-card-1.png",
      bgTitle: "Sree Elite Luxury Villas Showcase",
      rating: "5.0",
    },
    {
      id: 3,
      name: "Karthik Subramanian",
      role: "Landowner & Property Seller",
      property: "Ananya Farm Estates – Kinathukadavu",
      quote:
        "“Selling our land parcel to Sree Promoters was a seamless experience. Their team completed title verification, transparent documentation, and on-time settlement with complete professionalism and integrity.”",
      avatar: "/images/testimonials/client-karthik.jpg",
      bgImage: "/images/testimonials/testimonial-bg.png",
      bgTitle: "Ananya Farm Estates Community Showcase",
      rating: "4.9",
    },
  ];

  const total = testimonials.length;
  const current = testimonials[currentIndex];

  // Auto rotation effect with progress tracking
  useEffect(() => {
    if (isPaused) return;

    const intervalStep = 50; // update progress every 50ms
    const totalDuration = 5500; // 5.5 seconds per slide
    const increment = (intervalStep / totalDuration) * 100;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((current) => (current + 1) % total);
          return 0;
        }
        return prev + increment;
      });
    }, intervalStep);

    return () => clearInterval(interval);
  }, [isPaused, total]);

  const handlePrev = () => {
    setProgress(0);
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setProgress(0);
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handleSelect = (index: number) => {
    setProgress(0);
    setCurrentIndex(index);
  };

  return (
    <section className="w-full py-16 md:py-24 bg-[#F5901E] text-white overflow-hidden relative">
      {/* Background soft ambient pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-4 md:px-8 flex flex-col gap-10 relative z-10">
        
        {/* Section Header Row */}
        <Reveal direction="up" delay={0}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
            <div className="max-w-[560px]">
              <span className="text-xs uppercase tracking-[0.12em] font-bold text-white/90 bg-white/15 px-3 py-1 rounded-full w-fit inline-flex items-center gap-1.5 mb-2.5 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                CLIENT VOICES
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight leading-tight">
                Trusted by Homebuyers &{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-white font-extrabold animate-text-glow">Investors</span>
                  <span className="absolute bottom-1 left-0 w-full h-[6px] bg-white/30 rounded-full animate-underline-grow" />
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-base md:text-[17px] text-white/90 max-w-[440px] font-normal leading-relaxed">
              Real experiences from residents and property owners across our delivered developments and communities.
            </p>
          </div>
        </Reveal>

        {/* Testimonial Showcase Container with Auto-Changing Image Backdrop & Card */}
        <Reveal direction="up" delay={140}>
          <div
            className="relative w-full min-h-[500px] lg:min-h-[540px] rounded-[24px] overflow-hidden shadow-2xl flex flex-col justify-end lg:justify-center p-4 sm:p-6 lg:p-10"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
          
            {/* Background Photography Slides with Crossfade */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              {testimonials.map((t, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <div
                    key={t.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      isActive ? "opacity-100 z-1" : "opacity-0 z-0 pointer-events-none"
                    }`}
                  >
                    <div
                      className={`relative w-full h-full transition-transform duration-6000 ease-out ${
                        isActive ? "scale-105" : "scale-100"
                      }`}
                    >
                      <Image
                        src={t.bgImage}
                        alt={t.bgTitle}
                        fill
                        className="object-cover"
                        priority={idx === 0}
                      />
                    </div>
                  </div>
                );
              })}
              {/* Deep Cinematic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/25 z-2 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent z-2 pointer-events-none hidden lg:block" />
            </div>

            {/* Top-Left Project Tag on Desktop */}
            <div className="absolute top-6 left-6 z-10 hidden sm:flex items-center gap-2 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-white/90 text-xs">
              <span className="w-2 h-2 rounded-full bg-[#F5901E] animate-pulse" />
              <span>Showcasing: <strong className="text-white">{current.property.split("–")[0]}</strong></span>
            </div>

            {/* Testimonial Floating White Card */}
            <div
              key={current.id}
              className="relative z-10 w-full lg:max-w-[620px] lg:ml-auto bg-white text-[#141210] rounded-[22px] p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.35)] flex flex-col gap-5 animate-testimonial-slide"
            >
              
              {/* Header: Dynamic Avatar, Name & Title */}
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-2xl overflow-hidden shadow-md shrink-0 bg-orange-100 border-2 border-orange-200 transition-transform duration-300 hover:scale-105">
                  <Image
                    src={current.avatar}
                    alt={current.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#141210]">
                    {current.name}
                  </h3>
                  <span className="text-xs sm:text-sm font-semibold text-[#F5901E] flex items-center gap-1.5">
                    {current.role}
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                  </span>
                </div>
              </div>

              {/* Property Badge */}
              <div>
                <span className="inline-block text-xs md:text-sm font-bold bg-orange-50 text-[#F5901E] px-3.5 py-1.5 rounded-lg border border-orange-200/60">
                  📍 {current.property}
                </span>
              </div>

              {/* Testimonial Quote */}
              <blockquote className="text-sm sm:text-base lg:text-[17px] text-gray-700 leading-relaxed italic border-l-2 border-[#F5901E] pl-3.5">
                {current.quote}
              </blockquote>

              {/* Bottom Row: Rating & Navigation Controls */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                {/* Star Rating with glowing stars */}
                <div className="flex items-center gap-2">
                  <div className="flex text-[#F5901E] text-base tracking-wide drop-shadow-xs">
                    {"★★★★★"}
                  </div>
                  <span className="text-base font-bold text-[#141210]">
                    {current.rating}
                  </span>
                  <span className="text-xs text-gray-400 font-normal">/ 5.0</span>
                </div>

                {/* Prev / Next Circular Arrows */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous Testimonial"
                    onClick={handlePrev}
                    className="w-10 h-10 rounded-full border border-gray-300 hover:border-[#F5901E] hover:bg-[#F5901E] hover:text-white text-gray-700 flex items-center justify-center transition-all duration-280 ease-[cubic-bezier(0.2,0.9,0.3,1)] transform hover:scale-105 active:scale-90 cursor-pointer shadow-xs"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Next Testimonial"
                    onClick={handleNext}
                    className="w-10 h-10 rounded-full border border-gray-300 hover:border-[#F5901E] hover:bg-[#F5901E] hover:text-white text-gray-700 flex items-center justify-center transition-all duration-280 ease-[cubic-bezier(0.2,0.9,0.3,1)] transform hover:scale-105 active:scale-90 cursor-pointer shadow-xs"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Progress bar line indicating slide time */}
              <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden mt-1">
                <div
                  className="bg-[#F5901E] h-full transition-all duration-75 ease-linear rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>

            </div>

            {/* Bottom Left Pagination Bar Indicator & Autoplay Status */}
            <div className="relative z-10 flex flex-col gap-2 mt-4 lg:mt-0 lg:absolute lg:bottom-10 lg:left-10 bg-black/40 lg:bg-transparent backdrop-blur-xs lg:backdrop-blur-none p-3 lg:p-0 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-white tracking-widest">
                  0{currentIndex + 1} / 0{total}
                </span>
                <span className="text-[11px] text-white/70 font-medium hidden sm:inline-block">
                  {isPaused ? "❚❚ Paused on hover" : "▶ Auto-rotating"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSelect(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-2 rounded-full cursor-pointer transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      currentIndex === i ? "w-12 bg-white shadow-xs" : "w-6 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
}
