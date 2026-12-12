export interface InstagramProfile {
  username: string;
  name: string;
  profileUrl: string;
  avatarUrl?: string;
  isVerified?: boolean;
}

export interface InstagramPostItem {
  id: string;
  type: "post" | "reel";
  url: string;
  title: string;
  caption: string;
  thumbnail: string;
  date: string;
  likes?: string;
}

export const instagramProfile: InstagramProfile = {
  username: "sree_promoters",
  name: "Sree Promoters",
  profileUrl: "https://www.instagram.com/sree_promoters",
  avatarUrl: "/images/branding/logo.png",
  isVerified: true,
};

export const instagramPosts: InstagramPostItem[] = [
  {
    id: "post-1",
    type: "reel",
    url: "https://www.instagram.com/sree_promoters",
    title: "Green Valley Plotted Community — Ready for Villa Construction",
    caption: "Successfully executed and delivered plotted community in Pollachi. 100% DTCP & RERA approved with individual patta and blacktop roads.",
    thumbnail: "/images/properties/detailed-hero-plot.jpg",
    date: "Recent",
    likes: "248",
  },
  {
    id: "post-2",
    type: "post",
    url: "https://www.instagram.com/sree_promoters",
    title: "Key Handover Ceremony at Sree Elite Luxury Villas 🎉",
    caption: "Welcoming our happy families into their dream villas in Saravanampatti. On-time delivery with transparent documentation.",
    thumbnail: "/images/properties/hero-card-1.png",
    date: "Recent",
    likes: "412",
  },
  {
    id: "post-3",
    type: "reel",
    url: "https://www.instagram.com/sree_promoters",
    title: "Drone tour across Ananya Farm Estates, Kinathukadavu 🌿",
    caption: "Explore peaceful managed agro-farmland living with fertile red soil, drip irrigation, and avenue plantations.",
    thumbnail: "/images/properties/property-farmland.png",
    date: "Recent",
    likes: "389",
  },
  {
    id: "post-4",
    type: "post",
    url: "https://www.instagram.com/sree_promoters",
    title: "100% DTCP & RERA verified plotted community in Pollachi",
    caption: "Guaranteed legal clearance, crystal clear title documentation, and bank loan approvals from premier lenders.",
    thumbnail: "/images/properties/panel-plots.png",
    date: "Recent",
    likes: "195",
  },
  {
    id: "post-5",
    type: "reel",
    url: "https://www.instagram.com/sree_promoters",
    title: "Suburban residential growth corridors: Where to invest in 2026",
    caption: "Strategic insights into Coimbatore's booming real estate corridors and high-yield residential plots.",
    thumbnail: "/images/properties/property-plot.png",
    date: "Recent",
    likes: "520",
  },
  {
    id: "post-6",
    type: "post",
    url: "https://www.instagram.com/sree_promoters",
    title: "Behind the scenes with our legal verification team",
    caption: "Every plot undergoes 30+ year parent document verification before development to ensure 100% safety for our clients.",
    thumbnail: "/images/branding/trust-image.png",
    date: "Recent",
    likes: "310",
  },
];
