/*
 * Any changes made in this file will automatically update both:
 * 1. Home Page: Stats Section (Animated Counters)
 * 2. About Us Page: Milestones Section (Peach Milestone Cards)
 */

export interface CompanyStat {
  id: string;
  target: number;
  prefix?: string;
  suffix: string;
  /** Primary label displayed on home and about */
  label: string;
  /** Short label used in compact milestone badges */
  shortLabel?: string;
  /** Detailed description for About Us milestone cards */
  description?: string;
  /** Small trust pill badge */
  badge?: string;
  /** Custom icon path for About Us page badge cards */
  aboutIcon: string;
  /** Lucide icon identifier for Home page counter cards */
  lucideIcon: "Award" | "Building2" | "ShieldCheck" | "Users";
}

export const companyStats: CompanyStat[] = [
  {
    id: "experience",
    target: 10,
    suffix: "+",
    label: "Years in Business",
    shortLabel: "In Business",
    description: "Delivering trusted real estate excellence and value since 2014.",
    badge: "Since 2014",
    aboutIcon: "/images/icons/badge-business.png",
    lucideIcon: "Award",
  },
  {
    id: "developed",
    target: 50,
    suffix: "+",
    label: "Projects Completed",
    shortLabel: "Developed",
    description: "Residential & plotted developments.",
    badge: "100% Delivered",
    aboutIcon: "/images/icons/badge-developed.png",
    lucideIcon: "Building2",
  },
  {
    id: "properties",
    target: 100,
    suffix: "+",
    label: "Verified Properties Available",
    shortLabel: "Properties Avail",
    description: "DTCP and RERA approved clear-title landmark projects.",
    badge: "DTCP & RERA Approved",
    aboutIcon: "/images/icons/badge-properties.png",
    lucideIcon: "ShieldCheck",
  },
  {
    id: "families",
    target: 10,
    suffix: "+",
    label: "Prime Locations",
    shortLabel: "Locations",
    description: "Properties across sought-after areas",
    badge: "Main Areas",
    aboutIcon: "/images/icons/badge-families.png",
    lucideIcon: "Users",
  },
];
