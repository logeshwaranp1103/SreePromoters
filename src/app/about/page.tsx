"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Handshake,
  FileCheck,
  BadgeCheck,
  TrendingUp,
  Compass,
  ArrowDown,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Reveal from "@/components/Reveal";
import { companyStats } from "@/data/stats";

const showcaseSlides = [
  {
    image: "/images/banners/hero.png",
    title: "Contemporary Architectural Villas",
    location: "Pollachi & Coimbatore",
    tag: "Landmark Developments",
    shortTag: "Landmark",
    badge: "10+ YEARS TRUST",
  },
  {
    image: "/images/properties/detailed-hero-plot.jpg",
    title: "Master-Planned Plotted Communities",
    location: "Pollachi Corridor",
    tag: "DTCP & RERA Approved",
    shortTag: "DTCP & RERA",
    badge: "100% CLEAR TITLES",
  },
  {
    image: "/images/properties/hero-card-1.png",
    title: "Prime Growth Residential Enclaves",
    location: "Coimbatore Metro Region",
    tag: "High-Growth Zones",
    shortTag: "Growth Zones",
    badge: "DELIVERED ENCLAVES",
  },
];

const storyChapters = [
  {
    id: "vision",
    tab: "01 Founding Vision",
    title: "Making Property Ownership Transparent & Trustworthy",
    lead: "Sree Promoters was founded with a simple vision — to make buying and investing in property a more transparent and trustworthy experience.",
    support: "What began with a commitment to help people find the right property has grown into a trusted real-estate platform serving homebuyers, investors, and landowners.",
    highlight: "Founded on trust, driven by uncompromising transparency.",
  },
  {
    id: "approach",
    tab: "02 The Standard",
    title: "Documentation Without Uncertainty",
    lead: "We believe property decisions should never feel uncertain.",
    support: "That is why we focus on verified documentation, clear communication, genuine property details, and guidance at every stage of the journey. From your first enquiry and site visit to verification and registration, our team stays by your side.",
    highlight: "100% DTCP & RERA verified before every site visit.",
  },
  {
    id: "promise",
    tab: "03 Our Promise",
    title: "Confidence for Generations",
    lead: "We are not just helping people buy property; we are helping them make decisions they can feel confident about.",
    support: "Every relationship we build is rooted in honesty, ensuring your family's future is grounded on dependable land. Let us guide you home with the clarity, integrity, and unwavering support you deserve.",
    highlight: "Over 1,000 happy families who trust our guidance.",
  },
];

const trustPillars = [
  {
    icon: FileCheck,
    title: "100% DTCP",
    subtitle: "Clear Title Deeds",
  },
  {
    icon: BadgeCheck,
    title: "Honest Pricing",
    subtitle: "Zero Brokerage",
  },
  {
    icon: TrendingUp,
    title: "Prime Growth",
    subtitle: "Pollachi Corridors",
  },
  {
    icon: Compass,
    title: "Full Guidance",
    subtitle: "Site to Registration",
  },
];

export default function AboutPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  const tabsListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Auto-scroll active tab into view strictly within the scrollable tabs container on mobile
  useEffect(() => {
    const container = tabsListRef.current;
    const activeTabEl = tabRefs.current[activeChapter];
    if (container && activeTabEl && container.scrollWidth > container.clientWidth) {
      const tabLeft = activeTabEl.offsetLeft;
      const tabWidth = activeTabEl.offsetWidth;
      const containerWidth = container.clientWidth;
      container.scrollTo({
        left: tabLeft - containerWidth / 2 + tabWidth / 2,
        behavior: "smooth",
      });
    }
  }, [activeChapter]);

  // Keyboard navigation for accessible tabs
  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % storyChapters.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + storyChapters.length) % storyChapters.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = storyChapters.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActiveChapter(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  // Auto-slide for Left Image Showcase (pauses when user hovers or interacts)
  useEffect(() => {
    if (isCarouselPaused) return;
    const slideTimer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % showcaseSlides.length);
    }, 7000);

    return () => clearInterval(slideTimer);
  }, [isCarouselPaused]);

  // Auto-slide for Right Story Chapters
  useEffect(() => {
    const chapterTimer = setInterval(() => {
      setActiveChapter((prev) => (prev + 1) % storyChapters.length);
    }, 7000);

    return () => clearInterval(chapterTimer);
  }, []);

  const handleScrollToValues = () => {
    const el = document.getElementById("ownership-simple");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const valuesRow1 = [
    {
      title: "Mission",
      desc: "Making property ownership simple, transparent, and trustworthy with verified guidance at every step.",
      mobileDesc: "Simple, transparent property guidance at every step.",
      icon: "/images/icons/icon-mission.png",
      hasUnderline: true,
    },
    {
      title: "Transparency",
      desc: "Clear pricing, genuine property details, and honest communication with zero surprises.",
      mobileDesc: "Clear pricing and details with zero surprises.",
      icon: "/images/icons/icon-transparency.png",
      hasUnderline: true,
    },
    {
      title: "Integrity",
      desc: "Keeping our promises with complete honesty at the heart of every transaction.",
      mobileDesc: "Honest dealings and promises kept, every time.",
      icon: "/images/icons/icon-integrity.png",
      hasUnderline: true,
    },
  ];

  const valuesRow2 = [
    {
      title: "Customer First",
      desc: "Prioritizing your needs with dedicated guidance throughout your entire property journey.",
      mobileDesc: "Dedicated guidance focused entirely on your needs.",
      icon: "/images/icons/icon-customer-first.png",
      hasUnderline: true,
    },
    {
      title: "Local Commitment",
      desc: "Deep local knowledge helping you discover properties with prime growth and lasting value.",
      mobileDesc: "Local expertise helping you find high-value properties.",
      icon: "/images/icons/icon-local-commitment.png",
      hasUnderline: true,
    },
  ];

  // Synchronized with Home Stats from @/data/stats
  const milestones = companyStats.map((stat) => ({
    num: `${stat.prefix || ""}${stat.target.toLocaleString()}${stat.suffix}`,
    label: stat.shortLabel || stat.label,
    desc: stat.description,
    icon: stat.aboutIcon,
  }));

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141210]">
      {/* 1. Header Navigation matching uploaded screenshot */}
      <Navbar />

      <main className="flex-1 pt-[72px] sm:pt-[78px] lg:pt-[64px] pb-16 flex flex-col gap-16 md:gap-24 overflow-x-hidden">

        {/* =========================================================================
            2. Hero Banner: Architectural Image Showcase + Refined Our Story Experience
            ========================================================================= */}
        <section
          className="relative w-full px-4 sm:px-6 md:px-8 lg:px-12 max-w-[1480px] mx-auto mt-2 sm:mt-4 lg:mt-6 overflow-x-hidden min-w-0"
        >
          <Reveal direction="up" delay={0}>
            <div
              className="relative w-full rounded-[24px] sm:rounded-[32px] lg:rounded-[36px] overflow-hidden shadow-xl border border-[#E7E4DE] bg-gradient-to-br from-[#FFFDF9] via-[#FAF9F5] to-[#F7F2EA] p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 pb-8 sm:pb-10 md:pb-12 min-w-0"
            >
              {/* Ambient atmospheric background glows */}
              <div className="pointer-events-none absolute -top-36 -left-36 w-80 sm:w-96 h-80 sm:h-96 bg-[#F5901E]/10 rounded-full blur-3xl" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-36 -right-36 w-80 sm:w-96 h-80 sm:h-96 bg-[#66B336]/10 rounded-full blur-3xl" aria-hidden="true" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-8 xl:gap-10 items-start relative z-10 min-w-0">

                {/* Left Column (or Top on Mobile/Tablet): Multi-Angle Architectural Image Showcase */}
                <div
                  className="lg:col-span-6 flex flex-col gap-3 sm:gap-3.5 min-w-0 w-full"
                  onMouseEnter={() => setIsCarouselPaused(true)}
                  onMouseLeave={() => setIsCarouselPaused(false)}
                >

                  {/* 1. Primary Showcase Viewport (aspect-4/3 on mobile to keep headline above the fold) */}
                  <div
                    className="relative w-full aspect-[4/3] sm:aspect-square md:aspect-[16/10] lg:aspect-auto lg:h-[490px] xl:h-[520px] rounded-3xl overflow-hidden shadow-xl border border-black/10 group bg-neutral-900 max-w-full"
                  >
                    <Image
                      key={showcaseSlides[activeSlide].image}
                      src={showcaseSlides[activeSlide].image}
                      alt={showcaseSlides[activeSlide].title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 50vw"
                      priority
                      className="object-cover object-center max-w-full transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Architectural gradient overlays */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* Top Floating Badges (scaled down on mobile with no overlap) */}
                    <div className="absolute top-3 inset-x-3 sm:top-4 sm:inset-x-4 flex items-center justify-between gap-2 z-10 pointer-events-none">
                      {/* Trust Pill */}
                      <div className="flex items-center gap-1.5 sm:gap-2 bg-white/95 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full shadow-md border border-white/80 shrink-0">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#66B336] animate-pulse" aria-hidden="true" />
                        <span className="text-[12px] font-bold text-[#141210] tracking-wide uppercase">
                          {showcaseSlides[activeSlide].badge}
                        </span>
                      </div>

                      {/* Rating Badge */}
                      <div className="flex items-center gap-1 sm:gap-1.5 bg-black/70 backdrop-blur-md px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full shadow-md border border-white/20 text-white shrink-0">
                        <span className="text-amber-400 text-xs sm:text-sm" aria-hidden="true">★</span>
                        <span className="text-[12px] font-bold tracking-wide">
                          5.0 Rated
                        </span>
                      </div>
                    </div>

                    {/* Bottom Caption Pill & Location Info */}
                    <div className="absolute bottom-3.5 inset-x-3.5 sm:bottom-4 sm:inset-x-4 z-10 flex flex-col gap-1 text-white">
                      <div className="flex items-center gap-2">
                        <span className="bg-[#F5901E] text-white text-[12px] font-extrabold uppercase px-2.5 py-0.5 rounded-md tracking-wider">
                          {showcaseSlides[activeSlide].tag}
                        </span>
                      </div>
                      <h3
                        className="font-extrabold text-white tracking-tight drop-shadow-md [text-wrap:balance]"
                        style={{
                          fontSize: "clamp(1.25rem, 4.5vw, 2rem)",
                          lineHeight: 1.2,
                        }}
                      >
                        {showcaseSlides[activeSlide].title}
                      </h3>
                      <p className="text-[13px] sm:text-[14px] text-gray-200 flex items-center gap-1.5">
                        <span className="text-[#F5901E]" aria-hidden="true">📍</span> {showcaseSlides[activeSlide].location}
                      </p>
                    </div>
                  </div>

                  {/* 2. Image Angle Switcher */}
                  <div
                    role="region"
                    aria-label="Image perspective views"
                    className="w-full flex lg:grid lg:grid-cols-3 items-center gap-2 overflow-x-auto snap-x scrollbar-none pb-1 whitespace-nowrap min-w-0"
                  >
                    {showcaseSlides.map((slide, idx) => {
                      const isActive = activeSlide === idx;
                      return (
                        <button
                          key={slide.title}
                          type="button"
                          onClick={() => setActiveSlide(idx)}
                          aria-pressed={isActive}
                          title={slide.tag}
                          className={`snap-center shrink-0 md:shrink flex-1 min-w-[96px] sm:min-w-[110px] md:min-w-0 min-h-[44px] py-2 px-2 sm:px-2.5 xl:px-3 rounded-xl sm:rounded-2xl text-left transition-all duration-200 border flex items-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5901E] focus-visible:ring-offset-1 min-w-0 overflow-hidden ${
                            isActive
                              ? "bg-white border-[#F5901E] shadow-sm ring-1 ring-[#F5901E]/40"
                              : "bg-white/95 border-[#D1D5DB] text-[#374151] hover:bg-white hover:border-[#F5901E]/60 hover:text-[#141210]"
                          }`}
                        >
                          <div
                            className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0 transition-colors ${
                              isActive ? "bg-[#F5901E]" : "bg-gray-400"
                            }`}
                            aria-hidden="true"
                          />
                          <div className="flex flex-col min-w-0 flex-1 overflow-hidden">
                            <span
                              className={`text-[12px] sm:text-[13px] font-bold block min-w-0 truncate ${
                                isActive ? "text-[#141210]" : "text-[#374151]"
                              }`}
                            >
                              <span className="inline md:hidden truncate">{slide.shortTag}</span>
                              <span className="hidden md:inline truncate">{slide.tag}</span>
                            </span>
                            <span className="text-[11px] sm:text-[12px] text-[#4B5563] hidden md:block truncate min-w-0">
                              View Angle 0{idx + 1}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                </div>

                {/* Right Column (or Content on Mobile/Tablet): Refined "Our Story" Narrative Experience */}
                <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-4.5 min-w-0 w-full">

                  {/* 3. Eyebrow & Headline Header (Icon & Eyebrow in row 1, headline underneath) */}
                  <div className="flex flex-col gap-2 min-w-0">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#FFF4E8] p-1 flex items-center justify-center shadow-2xs border border-[#F5901E]/30 shrink-0 text-[#F5901E]">
                        <Handshake className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F5901E]" aria-hidden="true" />
                      </div>
                      <span className="text-[12px] font-extrabold tracking-widest text-[#F5901E] uppercase">
                        OUR STORY
                      </span>
                    </div>

                    <h1
                      className="font-extrabold text-[#141210] tracking-tight [text-wrap:balance]"
                      style={{
                        fontSize: "clamp(1.75rem, 5vw, 3rem)",
                        lineHeight: 1.15,
                      }}
                    >
                      A Decade of <span className="text-[#F5901E]">Trust</span>, Built on Transparency
                    </h1>
                  </div>

                  {/* 4. Interactive Chapter Tabs */}
                  <div
                    ref={tabsListRef}
                    role="tablist"
                    aria-label="Our Story Chapters"
                    className="w-full flex lg:grid lg:grid-cols-3 items-center gap-1.5 sm:gap-2 overflow-x-auto snap-x scrollbar-none p-1.5 bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-[#E7E4DE] shadow-2xs whitespace-nowrap min-w-0"
                  >
                    {storyChapters.map((chapter, idx) => {
                      const isActive = activeChapter === idx;
                      return (
                        <button
                          key={chapter.id}
                          ref={(el) => {
                            tabRefs.current[idx] = el;
                          }}
                          id={`story-tab-${idx}`}
                          role="tab"
                          aria-selected={isActive}
                          aria-controls={`story-tabpanel-${idx}`}
                          tabIndex={isActive ? 0 : -1}
                          type="button"
                          onClick={() => setActiveChapter(idx)}
                          onKeyDown={(e) => handleTabKeyDown(e, idx)}
                          className={`snap-center shrink-0 lg:shrink flex-1 min-h-[44px] px-3.5 sm:px-4 py-2.5 rounded-lg sm:rounded-xl text-[13px] sm:text-[14px] font-bold transition-all duration-200 text-center cursor-pointer flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5901E] focus-visible:ring-offset-1 ${
                            isActive
                              ? "bg-[#F5901E] text-white shadow-xs"
                              : "text-[#4B5563] hover:text-[#141210] hover:bg-gray-100/80"
                          }`}
                        >
                          {chapter.tab}
                        </button>
                      );
                    })}
                  </div>

                  {/* 5. Active Story Chapter Highlight Card */}
                  <div
                    id={`story-tabpanel-${activeChapter}`}
                    role="tabpanel"
                    aria-labelledby={`story-tab-${activeChapter}`}
                    tabIndex={0}
                    className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-[#E7E4DE] shadow-xs flex flex-col gap-2.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5901E] min-w-0"
                  >
                    <h2 className="text-base sm:text-lg md:text-xl font-bold text-[#141210] leading-snug">
                      {storyChapters[activeChapter].title}
                    </h2>

                    <div
                      key={activeChapter}
                      className="flex flex-col gap-1.5 transition-opacity duration-200 motion-reduce:transition-none animate-tab-fade"
                    >
                      <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#141210] font-bold">
                        {storyChapters[activeChapter].lead}
                      </p>
                      <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#4B5563] font-normal">
                        {storyChapters[activeChapter].support}
                      </p>
                    </div>

                    <div className="pt-1 flex items-center gap-2 text-[13px] sm:text-[14px] font-semibold text-[#66B336]">
                      <span className="text-base leading-none" aria-hidden="true">✦</span>
                      <span>{storyChapters[activeChapter].highlight}</span>
                    </div>
                  </div>

                  {/* Executive Quote Block (shown only on Tab 01 to avoid duplication and keep tabs 02/03 compact) */}
                  {activeChapter === 0 && (
                    <div className="relative border-l-[3.5px] border-[#F5901E] bg-[#FFF8F0] p-3 sm:p-3.5 rounded-r-xl shadow-2xs flex flex-col gap-0.5">
                      <div className="flex items-start gap-1.5">
                        <span className="text-2xl sm:text-3xl leading-none font-serif text-[#F5901E] select-none shrink-0 -mt-0.5" aria-hidden="true">
                          &ldquo;
                        </span>
                        <p className="text-[14px] sm:text-[15px] font-semibold text-[#141210] italic leading-snug">
                          We are not just helping people buy property; we are helping them make decisions they can feel confident about.
                        </p>
                      </div>
                      <p className="text-[12px] sm:text-[13px] text-[#4B5563] font-medium pl-4 sm:pl-5">
                        — Sree Promoters Leadership Team
                      </p>
                    </div>
                  )}

                  {/* 6. 4 Value Pillars / Trust Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 pt-0.5">
                    {trustPillars.map((pillar) => {
                      const Icon = pillar.icon;
                      return (
                        <div
                          key={pillar.title}
                          className="flex flex-col p-2.5 sm:p-3 rounded-xl bg-white border border-[#E7E4DE] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs"
                        >
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#FFF4E8] flex items-center justify-center text-[#F5901E] mb-1.5 shrink-0">
                            <Icon className="w-4 h-4 text-[#F5901E]" aria-hidden="true" />
                          </div>
                          <span className="text-[14px] sm:text-[15px] font-semibold text-[#141210] leading-snug">
                            {pillar.title}
                          </span>
                          <span className="text-[12px] sm:text-[13px] text-[#4B5563] mt-0.5 leading-tight font-medium">
                            {pillar.subtitle}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                </div>

              </div>

              {/* 9. Sleek Centered VIEW ALL Button */}
              <div className="w-full flex justify-center pt-6 sm:pt-8 relative z-20">
                <button
                  type="button"
                  onClick={handleScrollToValues}
                  aria-label="View all details - scroll to our core values"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-2.5 min-h-[44px] rounded-full bg-white text-[#141210] font-bold text-[12px] sm:text-[13px] tracking-wider uppercase border border-[#D1D5DB] shadow-xs hover:border-[#F5901E] hover:text-[#F5901E] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5901E] focus-visible:ring-offset-2 transition-all cursor-pointer active:scale-95"
                >
                  <span>VIEW ALL</span>
                  <ArrowDown className="w-4 h-4 text-[#F5901E]" aria-hidden="true" />
                </button>
              </div>

            </div>
          </Reveal>
        </section>


        {/* =========================================================================
            3. "Making Property Ownership Simple, Clear & Confident" (5 Core Values)
            ========================================================================= */}
        <section id="ownership-simple" className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 w-full flex flex-col gap-10 md:gap-14 scroll-mt-28">
          <div className="flex flex-col items-center text-center">
            <Reveal direction="up" delay={0}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold text-[#F5901E] tracking-tight leading-tight">
                Making Property Ownership Simple,<br className="hidden sm:inline" /> Clear &amp; Confident
              </h2>
            </Reveal>
            <Reveal direction="up" delay={60}>
              <p className="text-xs sm:text-sm md:text-base text-[#141210] font-medium max-w-2xl mx-auto leading-relaxed mt-3.5">
                We make property buying simple through transparent information, honest guidance, and local expertise.<br className="hidden md:inline" />
                From finding the right property to completing the purchase, we&apos;re with you every step of the way.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-col gap-8 md:gap-12 w-full">
            {/* Row 1: Mission, Transparency, Integrity (2 per row on mobile, 3 on desktop) */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8 md:gap-12">
              {valuesRow1.map((val, idx) => (
                <Reveal key={val.title} direction="up" delay={idx * 80} className={idx === 2 ? "col-span-2 md:col-span-1" : ""}>
                  <div className={`flex flex-col items-center text-center gap-1.5 sm:gap-2 group ${idx === 2 ? "max-w-[280px] mx-auto" : ""}`}>
                    <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={val.icon}
                        alt={val.title}
                        width={128}
                        height={128}
                        className="object-contain w-full h-full max-h-20 sm:max-h-28 md:max-h-32"
                      />
                    </div>
                    <h3 className="text-sm sm:text-lg md:text-xl font-extrabold text-[#141210] mt-0.5 sm:mt-1 tracking-tight">
                      {val.title}
                    </h3>
                    {val.hasUnderline && (
                      <div className="w-8 sm:w-10 h-[2px] sm:h-[3px] bg-[#F5901E] rounded-full mx-auto -mt-0.5 mb-0.5 sm:mb-1" />
                    )}
                    <p className="text-[11px] sm:text-xs md:text-[13px] text-gray-700 leading-snug sm:leading-relaxed font-normal max-w-[320px]">
                      <span className="sm:hidden">{val.mobileDesc}</span>
                      <span className="hidden sm:inline">{val.desc}</span>
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Row 2: Customer First, Local Commitment (2 per row on mobile, 2 columns centered on desktop) */}
            <div className="grid grid-cols-2 md:flex md:flex-row justify-center items-start md:items-center gap-4 sm:gap-8 md:gap-24">
              {valuesRow2.map((val, idx) => (
                <Reveal key={val.title} direction="up" delay={200 + idx * 80}>
                  <div className="flex flex-col items-center text-center gap-1.5 sm:gap-2 group max-w-[360px] mx-auto">
                    <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={val.icon}
                        alt={val.title}
                        width={158}
                        height={158}
                        className="object-contain w-full h-full max-h-20 sm:max-h-28 md:max-h-32"
                      />
                    </div>
                    <h3 className="text-sm sm:text-lg md:text-xl font-extrabold text-[#141210] mt-0.5 sm:mt-1 tracking-tight">
                      {val.title}
                    </h3>
                    {val.hasUnderline && (
                      <div className="w-8 sm:w-10 h-[2px] sm:h-[3px] bg-[#F5901E] rounded-full mx-auto -mt-0.5 mb-0.5 sm:mb-1" />
                    )}
                    <p className="text-[11px] sm:text-xs md:text-[13px] text-gray-700 leading-snug sm:leading-relaxed font-normal">
                      <span className="sm:hidden">{val.mobileDesc}</span>
                      <span className="hidden sm:inline">{val.desc}</span>
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>


        {/* =========================================================================
            4. "Milestones That Speak for Our Journey" (Peach Rounded Card with 4 Metrics)
            ========================================================================= */}
        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 w-full flex flex-col gap-10">
          <div className="flex flex-col items-center text-center">
            <Reveal direction="up" delay={0}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold text-[#F5901E] tracking-tight leading-tight">
                Milestones That Speak for<br className="hidden sm:inline" /> Our Journey
              </h2>
            </Reveal>
            <Reveal direction="up" delay={60}>
              <p className="text-xs sm:text-sm md:text-base text-[#141210] font-medium max-w-2xl mx-auto leading-relaxed mt-3.5">
                From our first project to every property delivered today, each milestone reflects the trust<br className="hidden md:inline" />
                of our customers and the commitment behind every development.
              </p>
            </Reveal>
          </div>

          <Reveal direction="up" delay={120}>
            {/* Peach Card Container exactly matching Hex #FFC482 */}
            <div className="w-full bg-[#FFC482] rounded-[20px] sm:rounded-[36px] p-2 sm:p-7 md:p-9 shadow-sm border border-[#FFB86B]/40">
              <div className="grid grid-cols-4 gap-1.5 sm:gap-4 md:gap-6">
                {milestones.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-[14px] sm:rounded-[26px] p-1.5 sm:p-5 md:p-7 flex flex-col items-center text-center shadow-xs transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    {/* Milestone Circular Badge */}
                    <div className="w-8 h-8 sm:w-14 sm:h-14 md:w-[72px] md:h-[72px] rounded-full overflow-hidden flex items-center justify-center mb-1 sm:mb-3 md:mb-4">
                      <Image
                        src={item.icon}
                        alt={item.label}
                        width={72}
                        height={72}
                        className="object-contain w-full h-full"
                      />
                    </div>

                    <span className="text-base sm:text-2xl md:text-3xl font-extrabold text-[#141210] tracking-tight leading-tight">
                      {item.num}
                    </span>

                    <span className="text-[10px] sm:text-base md:text-lg font-bold text-[#141210] mt-0.5 mb-0.5 sm:mb-2 leading-tight">
                      {item.label}
                    </span>

                    <p className="hidden md:block text-xs md:text-[13px] text-gray-700 leading-snug sm:leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>


        {/* =========================================================================
            5. "The People Behind Your Property Journey" (Leadership Showcase)
            ========================================================================= */}
        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 w-full flex flex-col gap-10 md:gap-14">
          <div className="flex flex-col items-center text-center">
            <Reveal direction="up" delay={0}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold text-[#F5901E] tracking-tight leading-tight">
                The People Behind Your<br className="hidden sm:inline" /> Property Journey
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* Person 1: Operations / Client Relations Executive */}
            <div className="md:col-span-4 lg:col-span-3 flex flex-col items-center text-center md:text-left gap-3.5">
              <Reveal direction="up" delay={80} className="w-full max-w-[270px]">
                <div className="relative w-full aspect-[270/360] rounded-[26px] sm:rounded-[30px] overflow-hidden bg-[#FAC78E] shadow-sm border border-orange-100/50">
                  <Image
                    src="/images/team/team-director.png"
                    alt="Customer Support & Operations Lead"
                    fill
                    sizes="(max-width: 768px) 100vw, 270px"
                    className="object-cover object-top"
                  />
                </div>
              </Reveal>
              <Reveal direction="up" delay={140}>
                <p className="text-xs sm:text-[13px] text-gray-800 leading-relaxed font-normal max-w-[270px]">
                  Dedicated to making every customer interaction clear, responsive, and stress-free. She ensures clients receive the right guidance from their first enquiry through to property registration.
                </p>
              </Reveal>
            </div>

            {/* Person 2: Managing Director (Taller Center Card) */}
            <div className="md:col-span-4 lg:col-span-4 flex justify-center">
              <Reveal direction="up" delay={120} className="w-full max-w-[340px]">
                <div className="relative w-full aspect-[340/480] rounded-[30px] sm:rounded-[36px] overflow-hidden bg-[#FAC78E] shadow-md border border-orange-100/50">
                  <Image
                    src="/images/team/team-director.png"
                    alt="Managing Director Sree Promoters"
                    fill
                    sizes="(max-width: 768px) 100vw, 340px"
                    className="object-cover object-top"
                  />
                </div>
              </Reveal>
            </div>

            {/* Right Narrative & "Meet the Team" Heading */}
            <div className="md:col-span-4 lg:col-span-5 flex flex-col justify-center gap-4 text-center md:text-left pl-0 md:pl-4">
              <Reveal direction="up" delay={180}>
                <p className="text-xs sm:text-sm md:text-[15px] text-gray-800 leading-relaxed font-normal max-w-[440px]">
                  At Sree Promoters, every property decision is backed by people who value honesty, clarity, and your peace of mind. Our leadership team brings local market knowledge and a strong focus on verified documentation, transparent transactions, and customer-first guidance. From your first conversation to site visits, document verification, and registration, we are here to make the journey simple and secure
                </p>
              </Reveal>
              <Reveal direction="up" delay={240}>
                <h3 className="text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#F5901E] tracking-tight leading-none mt-2">
                  Meet the Team
                </h3>
              </Reveal>
            </div>

          </div>
        </section>

      </main>

      {/* 6. Footer matching uploaded design with upward notch */}
      <Footer />

      {/* 7. Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
