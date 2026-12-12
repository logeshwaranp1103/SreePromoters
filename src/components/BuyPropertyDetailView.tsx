"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ContactModal from "@/components/ContactModal";
import ViewAllNotch from "@/components/ViewAllNotch";
import BuyPropertyCard from "@/components/BuyPropertyCard";
import {
  BuyProperty,
  formatIndianCurrency,
  getAvailableBuyProperties,
  getPropertyContact,
} from "@/data/buyProperties";

interface BuyPropertyDetailViewProps {
  property: BuyProperty;
}

export default function BuyPropertyDetailView({ property }: BuyPropertyDetailViewProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [pageUrl] = useState(() =>
    typeof window !== "undefined" ? window.location.href : ""
  );

  const handleScrollToContent = () => {
    const el = document.getElementById("property-content");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const images =
    property.images && property.images.length > 0
      ? property.images
      : ["/images/properties/detailed-hero-plot.jpg"];

  const currentImage = images[selectedImageIdx] || images[0];

  // Contact details: uses property override if provided, otherwise DEFAULT_PROPERTY_CONTACT
  const contact = getPropertyContact(property);
  const whatsappNumber = contact.whatsapp.replace(/\D/g, "");
  const whatsappMessage = encodeURIComponent(
    `Hello Sree Promoters, I am interested in "${property.title}" (${pageUrl || "listed on your website"}). Please share complete documents and arrange a site visit.`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  // Similar properties: available items excluding current one
  const similarProperties = getAvailableBuyProperties()
    .filter((p) => p.id !== property.id)
    .sort((a) => (a.type === property.type ? -1 : 1))
    .slice(0, 3);

  const isHouseOrVilla = property.type === "House" || property.type === "Villa";

  // Formatted specs string
  const specItems = [
    `${property.area.value} ${property.area.unit}`,
    property.details?.facing ? `${property.details.facing}` : "",
    property.details?.roadWidth ? `${property.details.roadWidth}` : "",
    property.details?.approval ? `${property.details.approval}` : "Clear Title",
  ].filter(Boolean);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 pt-[72px] md:pt-[82px] pb-16">
        {/* Full-width Landscape Hero Section matching Completed Projects */}
        <section className="relative w-full px-2 sm:px-4 md:px-6 pt-2 overflow-x-clip">
          <div className="relative w-full max-w-[1360px] mx-auto h-[460px] sm:h-[550px] md:h-[650px] lg:h-[670px]">
            {/* Inner rounded container with photo, gallery, and notch mask */}
            <div className="relative w-full h-full rounded-[28px] overflow-hidden shadow-lg border border-gray-200">
              {/* Main Landscape Hero Image */}
              <Image
                src={currentImage}
                alt={property.title}
                fill
                priority
                className="object-cover object-center transition-all duration-500"
              />

              {/* Status pill on top left */}
              <div className="absolute top-6 left-6 z-10 flex items-center gap-2">
                <span className="bg-white/95 backdrop-blur-md text-[#141210] text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md border border-gray-100 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                  <span className="capitalize">{property.status} for Sale</span>
                </span>
                {property.priceNegotiable && (
                  <span className="bg-[#F5901E] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                    Price Negotiable
                  </span>
                )}
              </div>

              {/* Photo counter for mobile (top right) */}
              {images.length > 1 && (
                <div className="sm:hidden absolute top-6 right-6 z-10 bg-black/60 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                  <span>📷</span>
                  <span>{selectedImageIdx + 1} / {images.length}</span>
                </div>
              )}

              {/* Interactive Left/Right arrows on hero image for mobile & desktop browsing */}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setSelectedImageIdx((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
                    aria-label="Previous property image"
                    className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm transition-transform active:scale-95 cursor-pointer shadow-md text-lg sm:text-xl font-bold"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedImageIdx((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
                    aria-label="Next property image"
                    className="sm:hidden absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm transition-transform active:scale-95 cursor-pointer shadow-md text-lg font-bold"
                  >
                    ›
                  </button>
                </>
              )}

              {/* Desktop Thumbnail cards: Elevated well above the notch line with z-30 to prevent any notch cutting */}
              {images.length > 1 && (
                <div className="absolute bottom-24 md:bottom-28 right-6 hidden sm:flex flex-col gap-3 z-30">
                  {images.slice(0, 2).map((thumb, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      className={`relative w-36 h-24 md:w-44 md:h-28 rounded-2xl overflow-hidden border-2 shadow-2xl hover:scale-105 transition-transform duration-300 cursor-pointer ${
                        selectedImageIdx === idx ? "border-[#F5901E] ring-2 ring-[#F5901E]/50" : "border-white"
                      }`}
                    >
                      <Image
                        src={thumb}
                        alt={`${property.title} thumbnail ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Bottom Notch Mask using subtract-hero.png matching Completed Projects */}
              <ViewAllNotch
                targetId="property-content"
                onClick={handleScrollToContent}
                label="VIEW ALL"
                compact={true}
              />
            </div>
          </div>
        </section>

        {/* Property Case Study Content Section matching Completed Projects */}
        <section
          id="property-content"
          className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-10 pt-6 sm:pt-10 pb-8 flex flex-col gap-6 sm:gap-8"
        >
          {/* Mobile Thumbnail Strip: In normal document flow so it never overlaps with breadcrumbs or text */}
          {images.length > 1 && (
            <div className="sm:hidden w-full">
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-2">
                Photo Gallery ({images.length} Photos)
              </span>
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
                {images.map((thumb, idx) => {
                  const isSelected = selectedImageIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      className={`relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer shadow-xs ${
                        isSelected
                          ? "border-[#F5901E] ring-2 ring-[#F5901E]/40 scale-102"
                          : "border-gray-200 opacity-70"
                      }`}
                    >
                      <Image
                        src={thumb}
                        alt={`${property.title} thumbnail ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Title Header & Property Metadata Block matching Completed Projects */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-6 border-b border-gray-200">
            {/* Left: Tag, Title, Location, Specs */}
            <div className="flex flex-col gap-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[#F5901E] bg-orange-50 px-3 py-1 rounded-full border border-orange-200 uppercase tracking-wider">
                  {property.type}
                </span>
                <span className="text-xs font-bold text-[#2D7335] bg-green-50 px-3 py-1 rounded-full border border-green-200 uppercase tracking-wider">
                  ✓ Available for Purchase
                </span>
                <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                  Total Area: {property.area.value} {property.area.unit}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-[#141210] tracking-tight leading-tight">
                {property.title}
              </h1>

              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-600 font-medium">
                <span>📍</span>
                <span>
                  {property.location.area}, {property.location.city}, {property.location.state}
                </span>
                {property.location.landmark && (
                  <>
                    <span className="text-gray-300">•</span>
                    <span className="text-gray-500 italic">Near {property.location.landmark}</span>
                  </>
                )}
              </div>

              {/* Specs bullet line matching Completed Projects */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs sm:text-sm font-semibold text-[#141210]">
                {specItems.map((item, idx, arr) => (
                  <React.Fragment key={idx}>
                    <span>{item.trim()}</span>
                    {idx < arr.length - 1 && (
                      <span className="text-[#F5901E] font-bold text-xs">•</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Right: Key Milestones Summary & Inquiries Card matching Completed Projects */}
            <div className="bg-[#FAF9F5] p-5 sm:p-6 rounded-2xl border border-orange-200/70 shadow-xs flex flex-col gap-4 lg:w-[320px] shrink-0">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  Offering Price
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-[#141210]">
                  {formatIndianCurrency(property.price)}
                </span>
                {property.priceNegotiable && (
                  <span className="text-xs font-semibold text-[#2D7335]">
                    ✓ Price Negotiable Upon Inspection
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2 pt-2 border-t border-gray-200/80 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-500">Approval / Status:</span>
                  <span className="font-bold text-[#141210]">
                    {property.details?.approval || "100% Legal Cleared"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-500">Ownership / Patta:</span>
                  <span className="font-bold text-[#141210]">
                    {property.details?.documents ? "Verified Available" : "Clear Title"}
                  </span>
                </div>
                {property.details?.facing && (
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-500">Facing Direction:</span>
                    <span className="font-bold text-[#141210]">{property.details.facing}</span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setInquiryModalOpen(true)}
                className="btn-gloss btn-interactive bg-[#F5901E] hover:bg-[#E67A0A] text-white font-bold text-xs sm:text-sm py-3 px-6 rounded-full shadow-md text-center cursor-pointer mt-1"
              >
                Inquire About This Property
              </button>

              {/* Direct Quick WhatsApp button */}
              <div className="pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs sm:text-sm font-bold py-3 px-4 rounded-full flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <span>💬 WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Key Details Table (DTCP, CMDA, Panchayat, Dimensions, Built-up area) */}
          <div className="bg-[#FAF9F5] rounded-2xl sm:rounded-3xl border border-orange-200/70 p-6 sm:p-8 flex flex-col gap-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#141210]">
              Key Details & Verified Documentation
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <tbody>
                  <tr className="border-b border-gray-200/70">
                    <th scope="row" className="py-2.5 px-3 font-semibold text-gray-500 w-1/3 sm:w-1/4">
                      Property Type
                    </th>
                    <td className="py-2.5 px-3 font-bold text-[#141210]">{property.type}</td>
                  </tr>
                  <tr className="border-b border-gray-200/70">
                    <th scope="row" className="py-2.5 px-3 font-semibold text-gray-500">
                      Total Area
                    </th>
                    <td className="py-2.5 px-3 font-bold text-[#141210]">
                      {property.area.value} {property.area.unit}
                    </td>
                  </tr>
                  {property.details?.dimensions && (
                    <tr className="border-b border-gray-200/70">
                      <th scope="row" className="py-2.5 px-3 font-semibold text-gray-500">
                        Dimensions
                      </th>
                      <td className="py-2.5 px-3 font-bold text-[#141210]">{property.details.dimensions}</td>
                    </tr>
                  )}
                  {property.details?.facing && (
                    <tr className="border-b border-gray-200/70">
                      <th scope="row" className="py-2.5 px-3 font-semibold text-gray-500">
                        Facing Direction
                      </th>
                      <td className="py-2.5 px-3 font-bold text-[#141210]">{property.details.facing}</td>
                    </tr>
                  )}
                  {property.details?.roadWidth && (
                    <tr className="border-b border-gray-200/70">
                      <th scope="row" className="py-2.5 px-3 font-semibold text-gray-500">
                        Road Width
                      </th>
                      <td className="py-2.5 px-3 font-bold text-[#141210]">{property.details.roadWidth}</td>
                    </tr>
                  )}
                  {property.details?.approval && (
                    <tr className="border-b border-gray-200/70">
                      <th scope="row" className="py-2.5 px-3 font-semibold text-gray-500">
                        Approval / Authority
                      </th>
                      <td className="py-2.5 px-3 font-bold text-[#141210]">{property.details.approval}</td>
                    </tr>
                  )}
                  {property.details?.documents && (
                    <tr className="border-b border-gray-200/70">
                      <th scope="row" className="py-2.5 px-3 font-semibold text-gray-500">
                        Ownership & Title Deeds
                      </th>
                      <td className="py-2.5 px-3 font-bold text-[#141210]">{property.details.documents}</td>
                    </tr>
                  )}
                  {isHouseOrVilla && (
                    <>
                      {property.details?.bedrooms && (
                        <tr className="border-b border-gray-200/70">
                          <th scope="row" className="py-2.5 px-3 font-semibold text-gray-500">
                            Bedrooms & Bathrooms
                          </th>
                          <td className="py-2.5 px-3 font-bold text-[#141210]">
                            {property.details.bedrooms} BHK ({property.details.bathrooms} Bathrooms)
                          </td>
                        </tr>
                      )}
                      {property.details?.builtUpArea && (
                        <tr className="border-b border-gray-200/70">
                          <th scope="row" className="py-2.5 px-3 font-semibold text-gray-500">
                            Built-up Area
                          </th>
                          <td className="py-2.5 px-3 font-bold text-[#141210]">
                            {property.details.builtUpArea}
                          </td>
                        </tr>
                      )}
                      {property.details?.floors && (
                        <tr className="border-b border-gray-200/70">
                          <th scope="row" className="py-2.5 px-3 font-semibold text-gray-500">
                            Floors
                          </th>
                          <td className="py-2.5 px-3 font-bold text-[#141210]">
                            G + {property.details.floors - 1} Floors
                          </td>
                        </tr>
                      )}
                      {property.details?.age && (
                        <tr className="border-b border-gray-200/70">
                          <th scope="row" className="py-2.5 px-3 font-semibold text-gray-500">
                            Age of Property
                          </th>
                          <td className="py-2.5 px-3 font-bold text-[#141210]">
                            {property.details.age}
                          </td>
                        </tr>
                      )}
                      {property.details?.parking && (
                        <tr className="border-b border-gray-200/70">
                          <th scope="row" className="py-2.5 px-3 font-semibold text-gray-500">
                            Parking
                          </th>
                          <td className="py-2.5 px-3 font-bold text-[#141210]">
                            {property.details.parking}
                          </td>
                        </tr>
                      )}
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Description Block matching Completed Projects */}
          <div className="flex flex-col gap-5 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141210]">
              Property Overview & Site Highlights
            </h2>

            <div className="flex flex-col gap-4 text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
              {property.description.split("\n\n").map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Highlights & Infrastructure Delivered matching Completed Projects */}
            {property.features && property.features.length > 0 && (
              <div className="flex flex-col gap-3 pt-4">
                <h4 className="text-base sm:text-lg font-bold text-[#141210]">
                  Key Features & Amenities Available:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {property.features.map((item, idx) => (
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

          {/* Location Map Section */}
          <div className="flex flex-col gap-4 pt-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xl sm:text-2xl font-bold text-[#141210]">
                Location & Neighborhood
              </h3>
              {property.location.mapLink && (
                <a
                  href={property.location.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#F5901E] hover:underline inline-flex items-center gap-1"
                >
                  <span>Open in Google Maps</span>
                  <span>↗</span>
                </a>
              )}
            </div>

            <div className="relative w-full h-[320px] sm:h-[400px] rounded-[24px] overflow-hidden border border-gray-200 bg-gray-100 shadow-xs">
              {property.location.embedMapUrl ? (
                <iframe
                  title={`Map location of ${property.title}`}
                  src={property.location.embedMapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center">
                  <span className="text-3xl">📍</span>
                  <p className="font-bold text-[#141210]">
                    {property.location.area}, {property.location.city}
                  </p>
                </div>
              )}
            </div>

            {/* Nearby facilities */}
            {property.details?.nearbyFacilities && property.details.nearbyFacilities.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <span className="font-bold text-gray-500 uppercase tracking-wider">Nearby:</span>
                {property.details.nearbyFacilities.map((fac, idx) => (
                  <span
                    key={idx}
                    className="bg-stone-100 text-gray-700 px-3 py-1 rounded-full font-medium"
                  >
                    ✦ {fac}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Back to Properties Button matching Completed Projects */}
          <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/buy-property"
              className="btn-interactive inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#141210] hover:text-[#F5901E] transition-colors"
            >
              <span>←</span>
              <span>Back to All Available Properties</span>
            </Link>

            <button
              type="button"
              onClick={() => setInquiryModalOpen(true)}
              className="btn-interactive text-xs sm:text-sm font-bold text-[#F5901E] hover:underline cursor-pointer"
            >
              Schedule a Site Visit with Sree Promoters →
            </button>
          </div>

          {/* Similar Properties Strip matching Completed Projects card grid */}
          {similarProperties.length > 0 && (
            <div className="pt-8 flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#F5901E]">
                  YOU MAY ALSO BE INTERESTED IN
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#141210]">
                  Similar Available Properties
                </h3>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 md:gap-7">
                {similarProperties.map((simProp) => (
                  <BuyPropertyCard key={simProp.id} property={simProp} />
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />

      {/* Inquiry Modal matching Completed Projects */}
      <ContactModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        propertyTitle={`Inquiry: ${property.title}`}
      />
    </div>
  );
}
