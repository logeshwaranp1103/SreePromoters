import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sreepromoters.com"),
  title: "Sree Promoters | Completed Projects Portfolio & Developments",
  description: "Explore our portfolio of successfully delivered residential layouts, luxury villas, farmland communities, and commercial landmarks across Coimbatore and Western Tamil Nadu with 100% clear titles.",
  keywords: "Sree Promoters, completed real estate projects, delivered plotted communities, luxury villas Coimbatore, real estate developers Western Tamil Nadu, DTCP approved developments",
  // Browser Tab Icon (place any new logo in /public and update path here)
  icons: {
    icon: "/sp_logo.png",
    shortcut: "/sp_logo.png",
    apple: "/sp_logo.png",
  },
  openGraph: {
    title: "Sree Promoters | Completed Projects Portfolio & Landmark Developments",
    description: "Explore our proven track record of landmark developments, luxury villas, and master-planned layouts built on trust.",
    images: ["/images/banners/hero-bg.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} font-sans`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <meta name="darkreader-lock" />
      </head>
      <body className="min-h-screen bg-white text-[#141210] antialiased selection:bg-[#F5901E] selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
