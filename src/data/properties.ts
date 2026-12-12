export interface Property {
  id: string;
  title: string;
  category: "Plots" | "Villas" | "Land" | "Farm Land" | "Commercial";
  location: string;
  latitude: number;
  longitude: number;
  specs: string;
  price?: string;
  priceNum?: number;
  areaSqft: number;
  bhk?: string;
  image: string;
  gallery: string[];
  tag: string;
  badge?: string;
  dtcpApproval: string;
  reraNumber: string;
  leadHeading?: string;
  description: string;
  features: string[];
  completionYear: string;
  projectType: string;
  projectStatus:
    | "Completed"
    | "Delivered & Handed Over"
    | "Completed & Handed Over"
    | "Completed & Delivered"
    | "Fully Developed & Sold"
    | "Completed Project";
  unitsDelivered: string;
  totalArea?: string;
}

// Alias for portfolio terminology
export type Project = Property;

export const propertiesData: Property[] = [
  {
    id: "green-valley-plots",
    title: "Green Valley Plotted Community",
    category: "Plots",
    location: "Pollachi, Tamil Nadu",
    latitude: 10.6609,
    longitude: 77.0048,
    specs: "48 Plots Delivered • 30 ft Blacktop Roads • DTCP & RERA Approved",
    price: "Delivered",
    priceNum: 150,
    areaSqft: 2400,
    image: "/images/properties/detailed-hero-plot.jpg",
    gallery: ["/images/properties/detailed-hero-plot.jpg", "/images/properties/property-plot.png", "/images/properties/panel-plots.png"],
    tag: "COMPLETED PROJECT",
    badge: "Delivered 2023",
    dtcpApproval: "DTCP/POL/2023/108",
    reraNumber: "TN/31/Layout/2023/088",
    completionYear: "2023",
    projectType: "Plotted Land Development",
    projectStatus: "Delivered & Handed Over",
    unitsDelivered: "48 Residential Plots Delivered",
    totalArea: "6.5 Acres Developed",
    leadHeading: "A Landmark Master-Planned Residential Community Delivered with 100% Clear Titles",
    description: "Successfully executed and delivered by Sree Promoters, Green Valley Plotted Community stands as a benchmark of organized suburban residential development in Pollachi. The project was conceived, planned, and completed with full regulatory approvals, underground utilities, broad concrete blacktop roads, and avenue plantations.\n\nAll 48 plots were legally cleared, registered with individual pattas, and handed over to homeowners who have since commenced villa construction across the community.",
    features: [
      "48 Fully Developed DTCP & RERA Approved Plots",
      "30-Feet Wide High-Grade Blacktop Roads",
      "Comprehensive Underground Storm Drainage Network",
      "Dedicated Overhead Water Tank & Pipe Lines",
      "Solar Street Lighting & Avenue Trees",
      "100% Handover Completed with Individual Patta Transfer"
    ]
  },
  {
    id: "modern-luxury-villa-1",
    title: "Sree Elite Luxury Villas",
    category: "Villas",
    location: "Saravanampatti, Coimbatore",
    latitude: 11.0805,
    longitude: 76.9950,
    specs: "18 Luxury Villas • 4 BHK Design • 2400 Sq.ft • Completed 2024",
    price: "Delivered",
    priceNum: 150,
    areaSqft: 2400,
    bhk: "4 BHK",
    image: "/images/properties/hero-card-1.png",
    gallery: ["/images/properties/hero-card-1.png", "/images/properties/hero-card-2.png"],
    tag: "FEATURED PROJECT",
    badge: "Delivered 2024",
    dtcpApproval: "DTCP/CBE/2024/042",
    reraNumber: "TN/30/Building/2024/019",
    completionYear: "2024",
    projectType: "Luxury Villa Enclave",
    projectStatus: "Completed & Handed Over",
    unitsDelivered: "18 Designer Villas Built & Delivered",
    totalArea: "3.2 Acres Gated Community",
    leadHeading: "Contemporary Gated Enclave Combining Architectural Elegance & Sustainable Engineering",
    description: "Sree Elite Villas represents one of our most distinguished residential engineering achievements in Coimbatore's IT corridor. Designed by award-winning architects, the enclave comprises 18 standalone 4 BHK luxury residences built using premium materials, energy-efficient designs, and private rooftop entertainment spaces.\n\nThe project was delivered on schedule in 2024, complete with 24/7 security systems, paved internal boulevards, solar heating integration, and lush landscaped gardens.",
    features: [
      "18 Standalone Contemporary 4 BHK Villas",
      "2400 Sq.ft Built-up Area per Residence",
      "Gated Community with Smart Security Systems",
      "Solar Water Heating & Rainwater Harvesting",
      "Architectural Landscape Gardens & Club Lounge",
      "Fully Delivered & Inhabited Community"
    ]
  },
  {
    id: "residential-plot-pollachi",
    title: "Mayflower Residential Layout",
    category: "Plots",
    location: "Pollachi, Tamil Nadu",
    latitude: 10.6542,
    longitude: 77.0125,
    specs: "32 Plots • 30 ft Roads • Underground Utilities • Completed 2022",
    price: "Delivered",
    priceNum: 22.2,
    areaSqft: 2400,
    image: "/images/properties/property-plot.png",
    gallery: ["/images/properties/property-plot.png", "/images/properties/detailed-hero-plot.jpg"],
    tag: "COMPLETED PROJECT",
    badge: "Delivered 2022",
    dtcpApproval: "DTCP/POL/2022/108",
    reraNumber: "TN/31/Layout/2022/088",
    completionYear: "2022",
    projectType: "Plotted Development",
    projectStatus: "Fully Developed & Sold",
    unitsDelivered: "32 Approved Plots Handed Over",
    totalArea: "4.8 Acres Developed",
    leadHeading: "Thoughtfully Planned Residential Enclave Handed Over to 32 Families",
    description: "Completed and delivered in late 2022, Mayflower Residential Layout transformed raw agricultural land into a pristine, fully serviced living environment in Pollachi. The development was executed with precision engineering, including asphalt roads, water distribution mains, and dedicated recreational open spaces.",
    features: [
      "32 Fully Serviced Residential Plots",
      "30 Feet Wide Concrete Blacktop Roads",
      "Street Lighting & Underground Drainage Network",
      "Dedicated Park & Children Play Zone",
      "Completed Patta Transfer for All Landowners"
    ]
  },
  {
    id: "green-farm-land-1",
    title: "Ananya Farm Estates - Phase 1",
    category: "Farm Land",
    location: "Kinathukadavu, Coimbatore",
    latitude: 10.8200,
    longitude: 77.0180,
    specs: "14 Farm Estates • Fenced Perimeter • Borewell Network • Completed 2023",
    price: "Delivered",
    priceNum: 150,
    areaSqft: 5000,
    image: "/images/properties/property-farmland.png",
    gallery: ["/images/properties/property-farmland.png", "/images/properties/panel-farmland.png"],
    tag: "COMPLETED PROJECT",
    badge: "Delivered 2023",
    dtcpApproval: "Revenue Patta Verified",
    reraNumber: "TN/Agri/Exempt/2023",
    completionYear: "2023",
    projectType: "Gated Farmland Development",
    projectStatus: "Delivered & Handed Over",
    unitsDelivered: "14 Farm Parcels Delivered",
    totalArea: "16 Acres Agro-Development",
    leadHeading: "Sustainable Organic Agro-Community Developed Along the Pollachi Green Belt",
    description: "Ananya Farm Estates Phase 1 was planned to serve city residents seeking fertile, manageable farm parcels. Sree Promoters developed the land with red soil enrichment, drip-irrigation networks, organic fruit plantations, secured boundary fencing, and an on-site caretaker facility.",
    features: [
      "14 Individual Fenced Farm Plots (Quarter-Acre & Half-Acre)",
      "Dedicated Perennial Borewell & Water Storage System",
      "Internal 24-Foot Gravel Roads with Native Tree Lines",
      "Full Patta Documentation & Agricultural Compliance",
      "Handed Over with Fruit Orchard Saplings"
    ]
  },
  {
    id: "green-farm-land-2",
    title: "Ananya Farm Estates - Phase 2",
    category: "Farm Land",
    location: "Siruvani Foothills, Coimbatore",
    latitude: 10.9980,
    longitude: 76.8400,
    specs: "12 Farm Parcels • Mountain Views • Natural Stream Access • Completed 2024",
    price: "Delivered",
    priceNum: 150,
    areaSqft: 5000,
    image: "/images/properties/property-farmland.png",
    gallery: ["/images/properties/property-farmland.png", "/images/properties/panel-farmland.png"],
    tag: "COMPLETED PROJECT",
    badge: "Delivered 2024",
    dtcpApproval: "Revenue Patta Verified",
    reraNumber: "TN/Agri/Exempt/2024",
    completionYear: "2024",
    projectType: "Eco-Farm Development",
    projectStatus: "Completed & Handed Over",
    unitsDelivered: "12 Farm Parcels Delivered",
    totalArea: "14 Acres Agro-Estate",
    leadHeading: "Scenic Foothills Farmland Developed with Eco-Conscious Infrastructure",
    description: "Following the resounding success of Phase 1, Phase 2 in the Siruvani Foothills was planned and handed over in 2024. Featuring panoramic Western Ghats vistas, fertile topsoil, and natural water channels, this project set new standards for responsible agro-realty development.",
    features: [
      "12 Scenic Agricultural Parcels",
      "Natural Water Stream Border & Drip Lines",
      "Solar-Powered Boundary Security",
      "100% Unencumbered Legal Title & Verification"
    ]
  },
  {
    id: "prime-business-hub-1",
    title: "Sree Commercial Boulevard",
    category: "Commercial",
    location: "Avinashi Road, Coimbatore",
    latitude: 11.0260,
    longitude: 77.0150,
    specs: "8 Commercial Spaces • 60 ft Arterial Road • Completed 2023",
    price: "Delivered",
    priceNum: 85,
    areaSqft: 1200,
    image: "/images/properties/panel-commercial.png",
    gallery: ["/images/properties/panel-commercial.png", "/images/branding/trust-image.png"],
    tag: "COMPLETED PROJECT",
    badge: "Delivered 2023",
    dtcpApproval: "DTCP/COMM/2023/014",
    reraNumber: "TN/30/Commercial/2023/007",
    completionYear: "2023",
    projectType: "Commercial Landmark Development",
    projectStatus: "Completed & Delivered",
    unitsDelivered: "8 Commercial Units Handed Over",
    totalArea: "15,000 Sq.ft Commercial Complex",
    leadHeading: "Prime Arterial Frontage Retail & Office Destination Completed on Avinashi Road",
    description: "A flagship commercial development located on Coimbatore's bustling Avinashi Road corridor. Sree Promoters oversaw site acquisition, architectural design, municipal zoning approvals, construction management, and corporate tenant delivery.",
    features: [
      "15,000 Sq.ft Grade-A Commercial Space",
      "60-Foot Main Highway Arterial Frontage",
      "Dedicated Multi-Level Customer & Employee Parking",
      "Full Commercial DTCP & Fire Safety Certifications"
    ]
  },
  {
    id: "modern-luxury-villa-2",
    title: "Grandeur Palm Villas",
    category: "Villas",
    location: "Race Course, Coimbatore",
    latitude: 11.0020,
    longitude: 76.9720,
    specs: "12 Designer Villas • 4 BHK Luxury • Completed 2023",
    price: "Delivered",
    priceNum: 150,
    areaSqft: 2400,
    bhk: "4 BHK",
    image: "/images/properties/hero-card-1.png",
    gallery: ["/images/properties/hero-card-1.png", "/images/properties/hero-card-2.png"],
    tag: "COMPLETED PROJECT",
    badge: "Delivered 2023",
    dtcpApproval: "DTCP/CBE/2023/042",
    reraNumber: "TN/30/Building/2023/019",
    completionYear: "2023",
    projectType: "Luxury Villa Enclave",
    projectStatus: "Delivered & Handed Over",
    unitsDelivered: "12 Luxury Villas Handed Over",
    totalArea: "2.5 Acres Private Community",
    leadHeading: "Bespoke Contemporary Residences Built with High-End Craftsmanship",
    description: "A boutique development of 12 luxury villas in central Coimbatore. Completed in 2023, each home was customized to buyer specifications with imported Italian marble, automated lighting, and private landscaped courtyards.",
    features: [
      "12 Custom Contemporary Homes",
      "Premium Imported Fixtures & Finishes",
      "Private Courtyards & Rooftop Decks",
      "Delivered with 100% Completion Certifications"
    ]
  },
  {
    id: "modern-luxury-villa-3",
    title: "Hillview Heritage Villas",
    category: "Villas",
    location: "Kovaipudur, Coimbatore",
    latitude: 11.0180,
    longitude: 76.9040,
    specs: "16 Eco-Villas • 4 BHK Mountain Living • Completed 2022",
    price: "Delivered",
    priceNum: 150,
    areaSqft: 2400,
    bhk: "4 BHK",
    image: "/images/properties/hero-card-1.png",
    gallery: ["/images/properties/hero-card-1.png", "/images/properties/hero-card-2.png"],
    tag: "COMPLETED PROJECT",
    badge: "Delivered 2022",
    dtcpApproval: "DTCP/CBE/2022/042",
    reraNumber: "TN/30/Building/2022/019",
    completionYear: "2022",
    projectType: "Scenic Residential Enclave",
    projectStatus: "Completed & Handed Over",
    unitsDelivered: "16 Eco-Villas Delivered",
    totalArea: "3.5 Acres Community",
    leadHeading: "Peaceful Suburban Community Overlooking the Western Ghats Hills",
    description: "Nestled in the pleasant micro-climate of Kovaipudur, Hillview Heritage Villas was developed to merge peaceful hillside living with urban convenience. Handed over in 2022, the enclave features wide tree-lined boulevards and clubhouse facilities.",
    features: [
      "16 Spacious Eco-Villas",
      "Wide Tree-Lined Internal Avenues",
      "Dedicated Resident Clubhouse & Park",
      "100% Occupied and Functioning Community"
    ]
  },
  {
    id: "residential-plot-pollachi-2",
    title: "Green Palms Layout",
    category: "Plots",
    location: "Pollachi, Tamil Nadu",
    latitude: 10.6720,
    longitude: 76.9950,
    specs: "28 Plots • 30 ft Roads • Potable Water Network • Completed 2023",
    price: "Delivered",
    priceNum: 22.2,
    areaSqft: 2400,
    image: "/images/properties/property-plot.png",
    gallery: ["/images/properties/property-plot.png", "/images/properties/detailed-hero-plot.jpg"],
    tag: "COMPLETED PROJECT",
    badge: "Delivered 2023",
    dtcpApproval: "DTCP/POL/2023/108",
    reraNumber: "TN/31/Layout/2023/088",
    completionYear: "2023",
    projectType: "Plotted Development",
    projectStatus: "Fully Developed & Sold",
    unitsDelivered: "28 Plots Developed & Handed Over",
    totalArea: "4.2 Acres Layout",
    leadHeading: "Carefully Engineered Residential Plotted Layout in Prime Growth Corridor",
    description: "Green Palms Layout in Pollachi is a prime example of our turn-key land development capability. Sree Promoters completed road construction, underground drainage, and individual water taps before handing over plots with verified patta documentation.",
    features: [
      "28 Approved Residential Plots",
      "30 Feet Wide Concrete Blacktop Roads",
      "Underground Utility Ducts & Water Lines",
      "Full Handover & Successful Patta Transfer"
    ]
  },
  {
    id: "green-farm-land-3",
    title: "Whispering Groves Agro Estate",
    category: "Farm Land",
    location: "Velliangiri Foothills, Coimbatore",
    latitude: 10.9450,
    longitude: 76.7900,
    specs: "20 Farm Estates • Red Soil Groves • Water Supply • Completed 2022",
    price: "Delivered",
    priceNum: 150,
    areaSqft: 5000,
    image: "/images/properties/property-farmland.png",
    gallery: ["/images/properties/property-farmland.png", "/images/properties/panel-farmland.png"],
    tag: "COMPLETED PROJECT",
    badge: "Delivered 2022",
    dtcpApproval: "Revenue Patta Verified",
    reraNumber: "TN/Agri/Exempt/2022",
    completionYear: "2022",
    projectType: "Farmland Community",
    projectStatus: "Completed & Handed Over",
    unitsDelivered: "20 Farm Plots Delivered",
    totalArea: "22 Acres Agricultural Estate",
    leadHeading: "Serene Agricultural Retreat Near Spiritual & Natural Landmarks",
    description: "Situated in the spiritual sanctuary of the Velliangiri Foothills, Whispering Groves was conceptualized for nature enthusiasts. Developed with organic farming infrastructure and native plantation, the project was delivered in 2022.",
    features: [
      "20 Managed Agricultural Plots",
      "Natural Water Sources & Shared Drip Lines",
      "Solar Fencing & 24/7 Security",
      "Completed Land Handover"
    ]
  },
  {
    id: "green-farm-land-4",
    title: "Emerald Valley Farm Enclave",
    category: "Farm Land",
    location: "Alandurai, Coimbatore",
    latitude: 10.9380,
    longitude: 76.7320,
    specs: "15 Farm Estates • Tar Road Approach • Completed 2024",
    price: "Delivered",
    priceNum: 150,
    areaSqft: 5000,
    image: "/images/properties/property-farmland.png",
    gallery: ["/images/properties/property-farmland.png", "/images/properties/panel-farmland.png"],
    tag: "COMPLETED PROJECT",
    badge: "Delivered 2024",
    dtcpApproval: "Revenue Patta Verified",
    reraNumber: "TN/Agri/Exempt/2024",
    completionYear: "2024",
    projectType: "Coconut Grove Farm Development",
    projectStatus: "Delivered & Handed Over",
    unitsDelivered: "15 Farm Estates Handed Over",
    totalArea: "18 Acres Agricultural Land",
    leadHeading: "Thriving Coconut & Timber Grove Developed and Delivered",
    description: "A meticulously managed agro-realty development delivered in early 2024 in Alandurai. Featuring mature coconut trees, drip irrigation networks, and clear title deeds.",
    features: [
      "15 High-Yield Coconut Farm Plots",
      "Direct All-Weather Tar Road Access",
      "Individual Borewell Connectivity",
      "100% Handover Completed"
    ]
  },
  {
    id: "prime-business-hub-2",
    title: "Metro Trade Centre",
    category: "Commercial",
    location: "Trichy Road, Coimbatore",
    latitude: 11.0040,
    longitude: 77.0320,
    specs: "16 Commercial Units • Multi-Storey • Completed 2024",
    price: "Delivered",
    priceNum: 85,
    areaSqft: 1200,
    image: "/images/properties/panel-commercial.png",
    gallery: ["/images/properties/panel-commercial.png", "/images/branding/trust-image.png"],
    tag: "COMPLETED PROJECT",
    badge: "Delivered 2024",
    dtcpApproval: "DTCP/COMM/2024/014",
    reraNumber: "TN/30/Commercial/2024/007",
    completionYear: "2024",
    projectType: "Highway Commercial Landmark",
    projectStatus: "Completed & Delivered",
    unitsDelivered: "16 Retail & Office Spaces Delivered",
    totalArea: "22,000 Sq.ft Commercial Space",
    leadHeading: "Modern Commercial Retail & Corporate Hub on Trichy Road Growth Corridor",
    description: "Designed to meet the burgeoning commercial demand on Trichy Road, Metro Trade Centre was constructed and delivered by Sree Promoters in 2024, housing corporate offices and retail flagships.",
    features: [
      "16 Prime Retail & Office Suites",
      "Dual Highway Access & High Visibility",
      "High-Speed Elevators & 100% Power Backup",
      "Fully Occupied & Operational Commercial Complex"
    ]
  },
  {
    id: "modern-luxury-villa-4",
    title: "Skyline Panorama Villas",
    category: "Villas",
    location: "Thudiyalur, Coimbatore",
    latitude: 11.0720,
    longitude: 77.0420,
    specs: "10 Luxury Villas • Rooftop Terraces • Completed 2024",
    price: "Delivered",
    priceNum: 150,
    areaSqft: 2400,
    bhk: "4 BHK",
    image: "/images/properties/hero-card-1.png",
    gallery: ["/images/properties/hero-card-1.png", "/images/properties/hero-card-2.png"],
    tag: "COMPLETED PROJECT",
    badge: "Delivered 2024",
    dtcpApproval: "DTCP/CBE/2024/042",
    reraNumber: "TN/30/Building/2024/019",
    completionYear: "2024",
    projectType: "Luxury Villa Enclave",
    projectStatus: "Completed & Handed Over",
    unitsDelivered: "10 Luxury Villas Delivered",
    totalArea: "2 Acres Community",
    leadHeading: "Premium Architectural Villa Community Delivered in Thudiyalur Corridor",
    description: "Completed in 2024, Skyline Panorama Villas features 10 bespoke luxury villas showcasing modern architecture, private terrace lounges, and high-efficiency solar systems.",
    features: [
      "10 Architect-Designed Luxury Villas",
      "Private Rooftop Entertainment Terraces",
      "Gated Security with Intercom Integration",
      "Completed & Fully Handed Over"
    ]
  }
];
