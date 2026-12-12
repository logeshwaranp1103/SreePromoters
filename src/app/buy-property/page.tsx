import type { Metadata } from "next";
import BuyPropertyListing from "@/components/BuyPropertyListing";

export const metadata: Metadata = {
  title: "Buy Property | Verified Plots, Land & Houses for Sale - Sree Promoters",
  description:
    "Explore our current inventory of DTCP approved plots, fertile agricultural land parcels, and luxury houses for sale across Pollachi and Coimbatore with 100% clear titles.",
  openGraph: {
    title: "Buy Land & Property in Pollachi & Coimbatore | Sree Promoters",
    description:
      "Verified properties currently available for immediate purchase with full legal clearance.",
  },
};

export default function BuyPropertyPage() {
  return <BuyPropertyListing />;
}
