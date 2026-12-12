"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import Categories from "@/components/Categories";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import InstagramSection from "@/components/InstagramSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ContactModal from "@/components/ContactModal";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"inquiry" | "sell" | "visit">("inquiry");
  const [selectedProperty, setSelectedProperty] = useState<string | undefined>(undefined);

  const handleOpenSell = () => {
    setSelectedProperty(undefined);
    setModalType("sell");
    setModalOpen(true);
  };

  const handleOpenContact = () => {
    setSelectedProperty(undefined);
    setModalType("inquiry");
    setModalOpen(true);
  };

  const handleOpenInquiry = (propertyTitle?: string) => {
    setSelectedProperty(propertyTitle);
    setModalType("inquiry");
    setModalOpen(true);
  };

  const handleSelectCategory = (category: string) => {
    setSelectedProperty(`${category} Consultation`);
    setModalType("inquiry");
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation */}
      <Navbar
        onOpenSellModal={handleOpenSell}
        onOpenContactModal={handleOpenContact}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Semantic H1 for SEO & Accessibility */}
        <h1 className="sr-only">
          Sree Promoters — Completed Projects Portfolio & Landmark Developments
        </h1>

        {/* Hero Section */}
        <Hero
          onOpenInquiry={handleOpenInquiry}
          onViewAll={() => {
            const el = document.getElementById("stats") || document.getElementById("categories");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* Stats Milestone Metric Strip */}
        <StatsSection />

        {/* Section 2: Property Categories (Delivered Portfolio) */}
        <Categories onSelectCategory={handleSelectCategory} />

        {/* Section 3: 4-Step Process Timeline */}
        <ProcessSection />

        <TestimonialsSection />

        {/* Instagram Profile & 6 Recent Posts Feed */}
        <InstagramSection />

        <FAQSection />
      </main>

      {/* Footer */}
      <Footer onOpenContactModal={handleOpenContact} />

      {/* Floating WhatsApp Action Widget */}
      <FloatingWhatsApp />

      {/* Interactive Modal */}
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialType={modalType}
        propertyTitle={selectedProperty}
      />
    </div>
  );
}
