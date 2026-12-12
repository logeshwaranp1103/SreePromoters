"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ContactModal from "@/components/ContactModal";
import ViewAllNotch from "@/components/ViewAllNotch";
import { propertiesData } from "@/data/properties";
import { cn } from "@/lib/utils";

export default function PropertyDetailsPage() {
  const params = useParams();
  const id = params?.id as string;
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  // If id is provided, find it; otherwise fallback to green-valley-plots
  const project =
    propertiesData.find((p) => p.id === id) ||
    propertiesData.find((p) => p.id === "green-valley-plots") ||
    propertiesData[0];

  if (!project) {
    notFound();
  }

  const handleScrollToContent = () => {
    const el = document.getElementById("project-content");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const isGreenValley = project.id === "green-valley-plots";
  const defaultHeroImage = isGreenValley ? "/images/properties/detailed-hero-plot.jpg" : project.image;
  const rawGallery = isGreenValley
    ? ["/images/properties/detailed-hero-plot.jpg", "/images/properties/property-plot.png", "/images/properties/panel-plots.png"]
    : [project.image, ...(project.gallery || [])];
  const galleryList = Array.from(new Set(rawGallery.filter(Boolean)));

  const [selectedImageState, setSelectedImageState] = useState<{ projectId: string; img: string } | null>(null);
  const selectedImage = selectedImageState?.projectId === project.id ? selectedImageState.img : defaultHeroImage;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 pt-[72px] md:pt-[82px] pb-16">
        {/* Full-width Landscape Hero Section */}
        <section className="relative w-full px-2 sm:px-4 md:px-6 pt-2 overflow-x-clip">
          <div className="relative w-full max-w-[1360px] mx-auto h-[460px] sm:h-[550px] md:h-[650px] lg:h-[670px]">
            {/* Inner rounded container with photo and gallery */}
            <div className="relative w-full h-full rounded-[28px] overflow-hidden shadow-lg border border-gray-200">
              {/* Main Landscape Hero Image */}
              <Image
                key={selectedImage}
                src={selectedImage}
                alt={project.title}
                fill
                priority
                className="object-cover object-center transition-all duration-300"
              />

              {/* Thumbnail cards on bottom right - side showcase of multi image */}
              {galleryList && galleryList.length > 1 && (
                <div className="absolute bottom-14 sm:bottom-16 md:bottom-20 right-4 sm:right-6 md:right-8 hidden sm:flex flex-col gap-3 z-30">
                  {galleryList.slice(0, 2).map((thumb, idx) => {
                    const isSelected = selectedImage === thumb;
                    return (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setSelectedImageState({ projectId: project.id, img: thumb })}
                        aria-label={`Show photo ${idx + 1}`}
                        className={cn(
                          "relative w-36 h-24 md:w-44 md:h-28 rounded-2xl overflow-hidden shadow-xl transition-all duration-200 cursor-pointer block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5901E]",
                          isSelected
                            ? "border-[2.5px] border-[#F5901E] ring-2 ring-[#F5901E]/60 scale-105 shadow-2xl"
                            : "border-2 border-white/90 opacity-80 hover:opacity-100 hover:scale-[1.02]"
                        )}
                      >
                        <Image
                          src={thumb}
                          alt={`Project Gallery ${idx + 1}`}
                          fill
                          sizes="(max-width: 768px) 144px, 176px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
              {/* Bottom Notch Mask - compact height specifically for property detail page */}
              <ViewAllNotch
                targetId="project-content"
                onClick={handleScrollToContent}
                label="VIEW ALL"
                compact={true}
              />
            </div>
          </div>
        </section>

        {/* Project Case Study Content Section */}
        <section
          id="project-content"
          className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-10 pt-10 pb-8 flex flex-col gap-8"
        >
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
            <Link href="/" className="hover:text-[#F5901E] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-[#F5901E] transition-colors">
              Completed Projects
            </Link>
            <span>/</span>
            <span className="text-[#141210]">{project.title}</span>
          </div>

          {/* Title Header & Project Metadata Block */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-6 border-b border-gray-200">
            {/* Left: Tag, Title, Location, Specs */}
            <div className="flex flex-col gap-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[#F5901E] bg-orange-50 px-3 py-1 rounded-full border border-orange-200 uppercase tracking-wider">
                  {project.projectType || "Completed Project"}
                </span>
                <span className="text-xs font-bold text-[#2D7335] bg-green-50 px-3 py-1 rounded-full border border-green-200 uppercase tracking-wider">
                  ✓ {project.projectStatus}
                </span>
                <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                  Completed in {project.completionYear}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-[#141210] tracking-tight leading-tight">
                {project.title}
              </h1>

              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-600 font-medium">
                <span>📍</span>
                <span>{project.location}</span>
                {project.totalArea && (
                  <>
                    <span className="text-gray-300">•</span>
                    <span>Total Area: {project.totalArea}</span>
                  </>
                )}
              </div>

              {/* Specs bullet line */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs sm:text-sm font-semibold text-[#141210]">
                {project.specs.split("•").map((item, idx, arr) => (
                  <React.Fragment key={idx}>
                    <span>{item.trim()}</span>
                    {idx < arr.length - 1 && (
                      <span className="text-[#F5901E] font-bold text-xs">•</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Right: Key Milestones Summary & Inquiries Card */}
            <div className="bg-[#FAF9F5] p-5 sm:p-6 rounded-2xl border border-orange-200/70 shadow-xs flex flex-col gap-4 lg:w-[320px] shrink-0">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  Project Track Record
                </span>
                <span className="text-lg font-extrabold text-[#141210]">
                  {project.unitsDelivered}
                </span>
              </div>

              <div className="flex flex-col gap-2 pt-2 border-t border-gray-200/80 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-500">DTCP Approval:</span>
                  <span className="font-bold text-[#141210]">{project.dtcpApproval}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-500">RERA Registration:</span>
                  <span className="font-bold text-[#141210]">{project.reraNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-500">Year Completed:</span>
                  <span className="font-bold text-[#141210]">{project.completionYear}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setInquiryModalOpen(true)}
                className="btn-gloss btn-interactive bg-[#F5901E] hover:bg-[#E67A0A] text-white font-bold text-xs sm:text-sm py-3 px-6 rounded-full shadow-md text-center cursor-pointer mt-1"
              >
                Inquire About Our Projects
              </button>
            </div>
          </div>

          {/* Description Block */}
          <div className="flex flex-col gap-5 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141210]">
              Project Overview & Execution
            </h2>

            {project.leadHeading && (
              <h3 className="text-lg sm:text-xl font-bold text-[#F5901E]">
                {project.leadHeading}
              </h3>
            )}

            <div className="flex flex-col gap-4 text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
              {project.description.split("\n\n").map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Highlights & Infrastructure Delivered */}
            {project.features && project.features.length > 0 && (
              <div className="flex flex-col gap-3 pt-4">
                <h4 className="text-base sm:text-lg font-bold text-[#141210]">
                  Key Infrastructure & Features Delivered:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-gray-800 bg-[#FAF9F5] p-3 rounded-xl border border-gray-200/70"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#F5901E] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Back to Projects Button */}
          <div className="pt-6 border-t border-gray-200 flex items-center justify-between">
            <Link
              href="/properties"
              className="btn-interactive inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#141210] hover:text-[#F5901E] transition-colors"
            >
              <span>←</span>
              <span>Back to All Completed Projects</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />

      {/* Inquiry Modal */}
      <ContactModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        propertyTitle={project.title}
      />
    </div>
  );
}
