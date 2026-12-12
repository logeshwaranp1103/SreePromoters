"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNavbarScroll } from "@/hooks/useNavbarScroll";
import InstagramModal from "@/components/InstagramModal";

export interface NavbarProps {
  onOpenSellModal?: () => void;
  onOpenContactModal?: () => void;
}

export default function Navbar({ onOpenSellModal, onOpenContactModal }: NavbarProps = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [instagramModalOpen, setInstagramModalOpen] = useState(false);
  const { animStage, isScrolled, pillTransformClass, navLinksClass, actionsClass } = useNavbarScroll(mobileMenuOpen);
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Properties", href: "/properties" },
    { name: "Buy Property", href: "/buy-property" },
    { name: "Sell Property", href: "/sell-your-land" },
    { name: "Contact", href: "/contact" },
  ];

  // Close mobile drawer on Escape key
  React.useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Mobile Backdrop Overlay for tap-outside to close */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px] pointer-events-auto animate-fade-in"
          aria-hidden="true"
        />
      )}

      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-3 md:pt-4 pointer-events-none">
        {/* 2-Stage Morph Center Capsule: Logo hides last at center, expands first from center */}
        <div
          className={`h-[60px] md:h-[68px] rounded-full flex items-center justify-between transition-[width,max-width,padding,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] transform-gpu will-change-[width,max-width] overflow-hidden ${pillTransformClass} ${
            isScrolled && animStage !== "hidden"
              ? "shadow-[0_8px_24px_rgba(0,0,0,0.08)] bg-white/95 backdrop-blur-md"
              : "bg-white"
          }`}
        >
          {/* Logo: Centered in logo stage, left-aligned in full navbar */}
          <div
            className={`flex items-center transition-[width,margin] duration-250 ease-out ${
              animStage === "logo" ? "w-full justify-center" : "shrink-0"
            }`}
          >
            <Link
              href="/"
              className="relative flex items-center transition-transform duration-250 ease-[cubic-bezier(0.2,0.9,0.3,1)] hover:scale-[1.02] active:scale-95 shrink-0"
            >
              <Image
                src="/images/branding/logo.png"
                alt="Sree Promoters"
                width={280}
                height={80}
                className="h-8 sm:h-9 md:h-10 lg:h-11 w-auto object-contain"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation: Collapses during logo stage */}
          <nav
            className={`hidden lg:flex items-center gap-4 xl:gap-6 transition-[max-width,opacity] duration-250 ease-out overflow-hidden ${navLinksClass}`}
          >
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href === "/buy-property" &&
                  (pathname.startsWith("/buy-property") || pathname === "/buy-land" || pathname === "/buy"));
              const isSellAction = item.href === "/sell-your-land" && !!onOpenSellModal;
              return isSellAction ? (
                <button
                  key={item.name}
                  type="button"
                  onClick={onOpenSellModal}
                  className="text-[13px] xl:text-[14px] tracking-[0.01em] font-semibold transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer transform hover:-translate-y-0.5 active:scale-95 whitespace-nowrap text-[#141210] hover:text-[#F5901E] py-1 nav-link-indicator"
                >
                  {item.name}
                </button>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-[13px] xl:text-[14px] tracking-[0.01em] font-semibold transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer transform hover:-translate-y-0.5 active:scale-95 whitespace-nowrap ${
                    isActive
                      ? "bg-[#F5901E] text-white px-4 py-1.5 rounded-full shadow-[0_2px_10px_rgba(245,144,30,0.35)] hover:bg-[#e67a0a] scale-100"
                      : "text-[#141210] hover:text-[#F5901E] py-1 nav-link-indicator"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            {/* Instagram Live Feed Button */}
            <button
              type="button"
              onClick={() => setInstagramModalOpen(true)}
              aria-label="View Sree Promoters Instagram"
              className="p-1.5 text-[#141210] hover:text-[#F5901E] hover:bg-orange-50 rounded-full transition-all cursor-pointer group shrink-0"
              title="View Instagram Live Feed"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 transition-transform group-hover:scale-110"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </button>
          </nav>

          {/* Mobile Hamburger Toggle & Enquire Button: Collapses during logo stage */}
          <div
            className={`flex items-center gap-3 lg:hidden transition-[max-width,opacity] duration-250 ease-out overflow-hidden ${actionsClass}`}
          >
            {/* Mobile Instagram trigger */}
            <button
              type="button"
              onClick={() => setInstagramModalOpen(true)}
              aria-label="View Sree Promoters Instagram"
              className="p-1.5 text-[#141210] hover:text-[#F5901E] transition-colors rounded-full"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </button>

            {onOpenContactModal ? (
              <button
                type="button"
                onClick={onOpenContactModal}
                className="text-xs font-bold bg-[#F5901E] text-white px-3.5 py-1.5 rounded-full transition-all duration-250 hover:bg-[#e67a0a] active:scale-95 whitespace-nowrap cursor-pointer"
              >
                Contact
              </button>
            ) : (
              <Link
                href="/contact"
                className="text-xs font-bold bg-[#F5901E] text-white px-3.5 py-1.5 rounded-full transition-all duration-250 hover:bg-[#e67a0a] active:scale-95 whitespace-nowrap"
              >
                Contact
              </Link>
            )}
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#141210] hover:text-[#F5901E] focus:outline-none transition-colors duration-200"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-[90px] left-4 right-4 bg-white rounded-3xl p-6 shadow-2xl border border-[#E7E4DE] flex flex-col gap-2.5 animate-dropdown-menu pointer-events-auto">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href === "/buy-property" &&
                  (pathname.startsWith("/buy-property") || pathname === "/buy-land" || pathname === "/buy"));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-left text-base font-semibold py-2.5 px-4 rounded-xl transition-colors duration-200 ${
                    isActive
                      ? "bg-[#F5901E] text-white"
                      : "text-[#141210] hover:bg-orange-50 hover:text-[#F5901E]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            {/* Mobile Drawer Instagram Link */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setInstagramModalOpen(true);
              }}
              className="flex items-center gap-2.5 text-left text-base font-semibold py-2.5 px-4 rounded-xl text-[#141210] hover:bg-orange-50 hover:text-[#F5901E] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 text-[#F5901E]"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>Instagram Live Feed</span>
            </button>
          </div>
        )}
      </header>

      {/* Official Instagram Live Feed Modal */}
      <InstagramModal
        isOpen={instagramModalOpen}
        onClose={() => setInstagramModalOpen(false)}
      />
    </>
  );
}
