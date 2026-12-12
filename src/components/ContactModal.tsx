"use client";

import React, { useState } from "react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: "inquiry" | "sell" | "visit";
  propertyTitle?: string;
}

export default function ContactModal({
  isOpen,
  onClose,
  initialType = "inquiry",
  propertyTitle,
}: ContactModalProps) {
  const [formType, setFormType] = useState<"inquiry" | "sell" | "visit">(initialType);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    propertyCategory: "Plots",
    areaLocation: "",
    notes: "",
  });

  // Close on Escape key
  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-modal-backdrop cursor-pointer"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 overflow-hidden animate-modal-content cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-black flex items-center justify-center transition-colors cursor-pointer"
        >
          ✕
        </button>

        {submitted ? (
          <div className="py-10 text-center flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-[#66B336]/20 text-[#66B336] flex items-center justify-center text-3xl font-bold">
              ✓
            </div>
            <h3 className="text-2xl font-bold text-[#141210]">Thank You!</h3>
            <p className="text-gray-600 max-w-sm text-sm">
              Your inquiry has been received. Our development advisory team will reach out to you within 24 hours.
            </p>
          </div>
        ) : (
          <div>
            {/* Header Tabs */}
            <div className="mb-6">
              <span className="text-xs uppercase tracking-wider font-bold text-[#F5901E]">
                {propertyTitle ? "PROJECT INQUIRY" : "GET IN TOUCH"}
              </span>
              <h3 id="contact-modal-title" className="text-2xl font-bold text-[#141210] mt-1">
                {propertyTitle ? propertyTitle : formType === "sell" ? "Sell Your Land to Sree Promoters" : "Project Consultation"}
              </h3>
            </div>

            {/* Type selector if not bound to a specific project */}
            {!propertyTitle && (
              <div className="grid grid-cols-3 gap-2 p-1 bg-stone-100 rounded-xl mb-5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setFormType("inquiry")}
                  className={`py-2 rounded-lg transition-all ${
                    formType === "inquiry" ? "bg-white text-[#F5901E] shadow-sm font-bold" : "text-gray-600 hover:text-black"
                  }`}
                >
                  Portfolio Inquiry
                </button>
                <button
                  type="button"
                  onClick={() => setFormType("sell")}
                  className={`py-2 rounded-lg transition-all ${
                    formType === "sell" ? "bg-white text-[#F5901E] shadow-sm font-bold" : "text-gray-600 hover:text-black"
                  }`}
                >
                  Sell Land
                </button>
                <button
                  type="button"
                  onClick={() => setFormType("visit")}
                  className={`py-2 rounded-lg transition-all ${
                    formType === "visit" ? "bg-white text-[#F5901E] shadow-sm font-bold" : "text-gray-600 hover:text-black"
                  }`}
                >
                  Project Tour
                </button>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Arun Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-[#F5901E] focus:outline-none text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-[#F5901E] focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    Development Type
                  </label>
                  <select
                    value={formData.propertyCategory}
                    onChange={(e) => setFormData({ ...formData, propertyCategory: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:border-[#F5901E] focus:outline-none text-sm bg-white"
                  >
                    <option value="Plots">Plotted Communities</option>
                    <option value="Villas">Luxury Villa Enclaves</option>
                    <option value="Land">Land Developments</option>
                    <option value="Farmland">Farm Communities</option>
                    <option value="Commercial">Commercial Landmarks</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  Location / Specific Region
                </label>
                <input
                  type="text"
                  placeholder="e.g. Coimbatore, Pollachi, Saravanampatti"
                  value={formData.areaLocation}
                  onChange={(e) => setFormData({ ...formData, areaLocation: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-[#F5901E] focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  Message / Details
                </label>
                <textarea
                  rows={3}
                  placeholder="Share details about your query, property requirements, or land details..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-[#F5901E] focus:outline-none text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#F5901E] hover:bg-[#E67A0A] text-white font-bold py-3.5 rounded-xl shadow-lg transition-all mt-2 cursor-pointer"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
