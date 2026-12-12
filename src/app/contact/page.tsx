"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Reveal from "@/components/Reveal";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    serviceType: "Site Visit Request",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFCFB]">
      <Navbar />

      <main className="flex-1 pt-[110px] md:pt-[130px] pb-20">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex flex-col gap-14">
          
          {/* Header Banner */}
          <Reveal direction="up" delay={0}>
            <div className="flex flex-col items-center text-center gap-4 pt-6 max-w-3xl mx-auto">
              <span className="text-xs uppercase tracking-widest font-bold text-[#F5901E] bg-orange-50 px-4 py-1.5 rounded-full border border-orange-200">
                WE ARE HERE FOR YOU
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#141210] leading-tight">
                <span className="block overflow-hidden py-0.5">
                  <span className="inline-block">
                    Let’s Discuss Your Next{" "}
                    <span className="text-highlight-accent text-[#F5901E] relative inline-block">
                      Property Milestone
                    </span>
                  </span>
                </span>
              </h1>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl">
                Whether you want to tour our completed projects, explore available properties, or sell your land directly to Sree Promoters, our team is ready to assist.
              </p>
            </div>
          </Reveal>

          {/* Contact Details & Form 2-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Direct Contacts & Office Cards */}
            <Reveal direction="left" delay={100} className="lg:col-span-5 flex flex-col gap-6">
              {/* Office Address Card */}
              <div className="card-hover-lift bg-white p-7 rounded-[28px] border border-gray-200 shadow-sm flex flex-col gap-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#F5901E] flex items-center justify-center text-2xl font-bold">
                  📍
                </div>
                <h3 className="text-xl font-bold text-[#141210]">Head Office</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  123, Avinashi Road, Coimbatore, Tamil Nadu – 641018
                </p>
                <div className="pt-2 text-xs font-semibold text-[#F5901E] flex items-center gap-1">
                  <span>Open Mon - Sat (9:00 AM - 7:00 PM)</span>
                </div>
              </div>

              {/* Direct Phone & WhatsApp Card */}
              <div className="card-hover-lift bg-white p-7 rounded-[28px] border border-gray-200 shadow-sm flex flex-col gap-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#F5901E] flex items-center justify-center text-2xl font-bold">
                  📞
                </div>
                <h3 className="text-xl font-bold text-[#141210]">Phone & WhatsApp</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Speak directly with our senior property consultants or schedule an on-site inspection.
                </p>
                <div className="flex flex-col gap-1 pt-1">
                  <a
                    href="tel:+919876543210"
                    className="text-lg font-bold text-[#141210] hover:text-[#F5901E] transition-colors"
                  >
                    +91 98765 43210
                  </a>
                  <a
                    href="mailto:info@sreepromoters.com"
                    className="text-sm font-semibold text-[#F5901E] hover:underline"
                  >
                    info@sreepromoters.com
                  </a>
                </div>
              </div>

              {/* Government Accreditation Box */}
              <div className="bg-[#FAF9F5] p-6 rounded-[28px] border border-orange-200/60 flex flex-col gap-2.5 text-xs text-gray-700">
                <span className="font-bold text-[#141210] uppercase tracking-wider text-[11px]">
                  GOVERNMENT REGISTRATIONS
                </span>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#66B336]"></span>
                  <span>DTCP Reg: <strong>DTCP/DEMO/2026/001</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#66B336]"></span>
                  <span>TNRERA Approval: <strong>TN/DEMO/2026/001</strong></span>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Interactive Send Message Form */}
            <Reveal direction="right" delay={150} className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-[32px] border-2 border-[#F5901E]/30 shadow-xl">
              {submitted ? (
                <div className="py-16 text-center flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#66B336]/20 text-[#66B336] flex items-center justify-center text-3xl font-bold">
                    ✓
                  </div>
                  <h3 className="text-2xl font-bold text-[#141210]">Message Dispatched!</h3>
                  <p className="text-gray-600 max-w-md text-sm leading-relaxed">
                    Thank you for reaching out, {formData.name}. One of our client relationship managers will contact you at {formData.phone} shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-interactive mt-4 bg-[#F5901E] text-white px-6 py-2.5 rounded-full text-sm font-bold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <h3 className="text-2xl font-bold text-[#141210]">Send Us a Message</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      Leave your query and our team will get back to you with complete details.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-700 block mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Priya Sundaram"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-[#F5901E] focus:ring-2 focus:ring-[#F5901E]/20 focus:outline-none text-sm transition-all"
                      />
                    </div>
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
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-[#F5901E] focus:ring-2 focus:ring-[#F5901E]/20 focus:outline-none text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-700 block mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="priya@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-[#F5901E] focus:ring-2 focus:ring-[#F5901E]/20 focus:outline-none text-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 block mb-1">
                        Purpose of Inquiry
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#F5901E] focus:ring-2 focus:ring-[#F5901E]/20 focus:outline-none bg-white transition-all"
                      >
                        <option value="Project Portfolio Tour">Project Portfolio Tour</option>
                        <option value="Buy Property">Buy Property / Plot</option>
                        <option value="Sell Land for Development">Sell Land to Sree Promoters</option>
                        <option value="General Query">General Development Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Your Message / Details
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Share details about your query, land parcel, or property requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-[#F5901E] focus:ring-2 focus:ring-[#F5901E]/20 focus:outline-none text-sm resize-none transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-gloss btn-interactive w-full bg-[#F5901E] hover:bg-[#E67A0A] text-white font-bold py-4 rounded-full shadow-lg transition-transform hover:scale-[1.01] mt-2 cursor-pointer text-base"
                  >
                    Submit Message
                  </button>
                </form>
              )}
            </Reveal>

          </div>

        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
