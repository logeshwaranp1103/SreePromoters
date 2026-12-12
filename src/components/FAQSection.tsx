"use client";

import React, { useState } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "01. What documents will I receive after purchase?",
      a: "You will receive the relevant sale and property documents associated with your purchase, including the registered sale deed and other applicable supporting documents. Our team will guide you through the documentation and registration process.",
    },
    {
      q: "02. Is the layout DTCP/RERA approved?",
      a: "Yes, applicable projects are developed and marketed with the required approvals. The specific DTCP/RERA approval details and registration number will be shared with you for verification before booking.",
    },
    {
      q: "03. Can I visit the site before booking?",
      a: "Absolutely. We encourage customers to visit and personally inspect the property before making a decision. Our team can arrange a convenient site visit and assist you throughout the process.",
    },
    {
      q: "04. What is the payment process - is it in installments?",
      a: "Payment options depend on the specific project and property. Where installment plans are available, our team will explain the payment schedule, booking amount, milestones, and applicable terms clearly before you proceed.",
    },
    {
      q: "05. How do I sell my land through Sree Promoters?",
      a: "You can contact our team with your property details and ownership documents. We will review the property, understand your requirements, and guide you through the process of listing and finding suitable buyers.",
    },
    {
      q: "06. Do you assist with home loans?",
      a: "Yes, we can guide you regarding available home-loan or property-financing options and help you understand the basic process. Loan approval and terms are ultimately subject to the respective bank or financial institution.",
    },
    {
      q: "07. What areas do you currently operate in?",
      a: "We currently focus on selected locations across Coimbatore and surrounding areas, with properties available based on ongoing projects. Contact our team for the latest locations and available properties.",
    },
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="w-full py-16 md:py-24 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8 flex flex-col items-center gap-12">
        {/* Header */}
        <SectionHeading
          title="Frequently Asked Questions"
          highlight="Questions"
          subtitle="Learn more about our completed developments, regulatory approvals, track record, and property acquisition process."
        />

        {/* FAQ Outer Container */}
        <Reveal direction="up" delay={120} className="w-full">
          <div className="w-full bg-[#FAF9F5] rounded-[24px] p-4 sm:p-7 md:p-9 border-2 border-[#F5901E]/40 shadow-sm flex flex-col gap-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  className={`border-b border-orange-200/60 last:border-b-0 pb-4 transition-all duration-300 ${
                    isOpen ? "bg-white/80 rounded-2xl p-4 shadow-xs" : "p-2"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-[#141210] hover:text-[#F5901E] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span className="text-xl sm:text-2xl font-light text-[#F5901E] shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pt-3 text-xs sm:text-sm text-gray-700 leading-relaxed font-normal animate-fade-in-up">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
