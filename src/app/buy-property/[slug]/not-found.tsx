import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PropertyNotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 flex items-center justify-center pt-[100px] pb-20 px-4">
        <div className="max-w-md w-full bg-[#FAF9F5] p-8 sm:p-10 rounded-3xl border border-orange-200/80 text-center flex flex-col items-center gap-4 shadow-sm animate-fade-in-up">
          <div className="w-16 h-16 rounded-full bg-orange-100 text-[#F5901E] flex items-center justify-center text-3xl">
            🔍
          </div>

          <h1 className="text-2xl font-bold text-[#141210]">Property Not Found</h1>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            The property you are looking for may have been sold, reserved, or the link might be incorrect.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 w-full">
            <Link
              href="/buy-property"
              className="w-full btn-gloss btn-interactive bg-[#F5901E] hover:bg-[#E67A0A] text-white font-bold py-3 px-6 rounded-full text-xs sm:text-sm text-center shadow-md transition-transform hover:scale-105"
            >
              Browse Available Properties
            </Link>
            <Link
              href="/"
              className="w-full bg-white hover:bg-gray-50 text-[#141210] border border-gray-300 font-bold py-3 px-6 rounded-full text-xs sm:text-sm text-center shadow-2xs transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
