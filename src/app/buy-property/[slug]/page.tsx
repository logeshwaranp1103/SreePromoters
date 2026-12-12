import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BuyPropertyDetailView from "@/components/BuyPropertyDetailView";
import {
  getBuyPropertyBySlugOrId,
  buyPropertiesData,
  formatIndianCurrency,
} from "@/data/buyProperties";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return buyPropertiesData.map((prop) => ({
    slug: prop.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getBuyPropertyBySlugOrId(slug);

  if (!property) {
    return {
      title: "Property Not Found | Sree Promoters",
      description: "The requested property listing could not be found.",
    };
  }

  return {
    title: `${property.title} | Buy Property in ${property.location.city} - Sree Promoters`,
    description: `Verified listing: ${property.title} in ${property.location.area}, ${property.location.city}. Area: ${property.area.value} ${property.area.unit}. Price: ${formatIndianCurrency(property.price)}. Clear legal documentation and immediate handover.`,
    openGraph: {
      title: `${property.title} | Sree Promoters`,
      description: `${property.type} for sale in ${property.location.area}, ${property.location.city}. Price: ${formatIndianCurrency(property.price)}.`,
      images: property.images && property.images.length > 0 ? [property.images[0]] : ["/images/properties/detailed-hero-plot.jpg"],
    },
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = getBuyPropertyBySlugOrId(slug);

  if (!property) {
    notFound();
  }

  return <BuyPropertyDetailView property={property} />;
}
