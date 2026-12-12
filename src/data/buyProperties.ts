export type PropertyType = "Land" | "Plot" | "House" | "Villa" | "Commercial";
export type PropertyStatus = "available" | "sold" | "reserved";

export interface PropertyLocation {
  area: string;
  city: string;
  state: string;
  mapLink?: string;
  embedMapUrl?: string;
  landmark?: string;
  latitude?: number;
  longitude?: number;
}

export interface PropertyArea {
  value: number | string;
  unit: "cent" | "sq.ft" | "acre" | "cents" | "acres";
}

export interface PropertyDetails {
  facing?: string;
  roadWidth?: string;
  approval?: string;
  documents?: string;
  dimensions?: string;
  bedrooms?: number;
  bathrooms?: number;
  builtUpArea?: string;
  floors?: number;
  age?: string;
  parking?: string;
  nearbyFacilities?: string[];
}

export interface PropertyContact {
  phone: string;
  whatsapp: string;
  email: string;
}

export interface BuyProperty {
  id: string;
  slug: string;
  title: string;
  type: PropertyType;
  status: PropertyStatus;
  price: number; // in INR
  priceNegotiable: boolean;
  location: PropertyLocation;
  latitude: number;
  longitude: number;
  area: PropertyArea;
  description: string;
  images: string[];
  features: string[];
  details: PropertyDetails;
  /**
   * OPTIONAL: Contact for this specific property.
   * If omitted, it automatically falls back to DEFAULT_PROPERTY_CONTACT.
   * See instructions below for how to override contact for any individual property.
   */
  contact?: Partial<PropertyContact>;
  createdAt: string;
}

// =========================================================================================
// 📞 CENTRAL DEFAULT CONTACT FOR ALL PROPERTIES
// All properties automatically use these contact details by default.
// Change this object anytime to update the contact details across the entire inventory.
// =========================================================================================
export const DEFAULT_PROPERTY_CONTACT: PropertyContact = {
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "info@sreepromoters.com",
};

// =========================================================================================
// 💡 COMMAND / INSTRUCTION: HOW TO USE A DIFFERENT CONTACT FOR A SPECIFIC PROPERTY IN THE FUTURE
// -----------------------------------------------------------------------------------------
// If a specific property has an assigned dedicated manager or sales executive,
// simply add a `contact` block inside that property's entry like this:
//
//   contact: {
//     phone: "+91 98765 11111",            // Dedicated agent phone number
//     whatsapp: "919876511111",            // Dedicated WhatsApp number (digits only)
//     email: "manager@sreepromoters.com",  // Dedicated agent email
//   },
//
// Any field you leave out will automatically inherit from DEFAULT_PROPERTY_CONTACT.
// If you remove the `contact` block, the property defaults back to DEFAULT_PROPERTY_CONTACT.
// =========================================================================================

/**
 * Returns the effective contact information for any property.
 * Merges property-level override (if any) on top of DEFAULT_PROPERTY_CONTACT.
 */
export function getPropertyContact(property: BuyProperty): PropertyContact {
  return {
    ...DEFAULT_PROPERTY_CONTACT,
    ...(property.contact || {}),
  };
}

/**
 * Helper to format Indian Rupee currency (e.g. 2500000 -> ₹25,00,000)
 */
export function formatIndianCurrency(amount: number): string {
  if (typeof amount !== "number" || isNaN(amount)) return "Price on Request";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Compact Indian Lakh/Crore format (e.g. ₹25L, ₹1.45Cr)
 */
export function formatCompactPrice(amount: number): string {
  if (typeof amount !== "number" || isNaN(amount)) return "Price on Request";
  if (amount >= 10000000) {
    const cr = (amount / 10000000).toFixed(2).replace(/\.00$/, "");
    return `₹${cr} Cr`;
  }
  if (amount >= 100000) {
    const l = (amount / 100000).toFixed(2).replace(/\.00$/, "");
    return `₹${l} L`;
  }
  return formatIndianCurrency(amount);
}

// =========================================================================================
// 🏡 SAMPLE PROPERTIES DATA (Available for sale in Pollachi & Coimbatore)
// NOTE: Mark as sample data. You can add, edit, or remove entries below to update inventory.
// Notice: No repeated contact block! All properties use DEFAULT_PROPERTY_CONTACT by default.
// =========================================================================================

export const buyPropertiesData: BuyProperty[] = [
  {
    id: "prop-plot-01",
    slug: "30-cent-residential-plot-bypass-road-pollachi",
    title: "30 Cent Residential Plot, Near Bypass Road",
    type: "Plot",
    status: "available",
    price: 3600000,
    priceNegotiable: true,
    latitude: 10.6582,
    longitude: 77.004,
    location: {
      area: "Palakkad Road Bypass",
      city: "Pollachi",
      state: "Tamil Nadu",
      landmark: "500m from Pollachi-Palakkad Highway Bypass Junction",
      latitude: 10.6582,
      longitude: 77.004,
      mapLink: "https://maps.google.com/?q=Pollachi,Tamil+Nadu",
      embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62704.99047352332!2d76.974193!3d10.658253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba838029517173b%3A0xb35515324b102ce2!2sPollachi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1710000000000",
    },
    area: {
      value: 30,
      unit: "cents",
    },
    description:
      "A prime residential plot situated in a serene, fast-appreciating corridor of Pollachi. Ideal for constructing independent luxury villas or developing a boutique layout. The parcel features excellent ground water potential, clear unencumbered title deeds, and a broad 30-foot tar access road connecting directly to the bypass.\n\nAll municipal and panchayat clearances are in place with immediate registration facility.",
    images: [
      "/images/properties/property-plot.png",
      "/images/properties/detailed-hero-plot.jpg",
      "/images/properties/panel-plots.png",
    ],
    features: [
      "30 Feet Wide Direct Tar Road Approach",
      "Abundant Potable Water Potential at 40 Feet",
      "Immediate Clear Patta & Legal Scrutiny Report",
      "Close to CBSE Schools & Hospitals",
      "Boundary Fencing & Pillar Demarcation Completed",
      "Ready for Immediate Villa Construction",
    ],
    details: {
      facing: "North-East",
      roadWidth: "30 Feet Tar Road",
      approval: "DTCP & Local Panchayat Approved",
      documents: "Parent Deed 30 Years Clear, Patta, Chitta, FMB Sketch Available",
      dimensions: "100 ft x 130 ft approx.",
      nearbyFacilities: [
        "Bypass Highway (500m)",
        "Vidya Mandir School (1.5 km)",
        "Pollachi Government Hospital (3 km)",
        "Pollachi Central Bus Stand (4.2 km)",
      ],
    },
    createdAt: "2026-03-28T10:00:00Z",
  },
  {
    id: "prop-house-01",
    slug: "3-bhk-contemporary-duplex-house-saravanampatti",
    title: "3 BHK Contemporary Duplex House, Saravanampatti",
    type: "House",
    status: "available",
    price: 8400000,
    priceNegotiable: true,
    latitude: 11.0805,
    longitude: 76.995,
    location: {
      area: "Saravanampatti IT Corridor",
      city: "Coimbatore",
      state: "Tamil Nadu",
      landmark: "Near CHIL SEZ IT Park & KGiSL Campus",
      latitude: 11.0805,
      longitude: 76.995,
      mapLink: "https://maps.google.com/?q=Saravanampatti,Coimbatore",
      embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.2281898715114!2d76.9950!3d11.0805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f7e2c90a123f%3A0x7d77b8b7e77b!2sSaravanampatti%2C%20Coimbatore!5e0!3m2!1sen!2sin!4v1710000000001",
    },
    area: {
      value: 1950,
      unit: "sq.ft",
    },
    description:
      "Brand-new, architecturally designed 3 BHK contemporary duplex villa built on 3.5 cents land inside a private gated residential avenue. Featuring double-height living spaces, imported Italian marble finish flooring, premium Jaguar bath fittings, and a private landscaped terrace garden.\n\nLocated 5 minutes from leading IT parks in Saravanampatti, making it prime for both upscale family living and strong rental returns.",
    images: [
      "/images/properties/hero-card-1.png",
      "/images/properties/hero-card-2.png",
      "/images/properties/panel-villas.png",
    ],
    features: [
      "100% Vasthu Compliant East Facing Architecture",
      "Solar Water Heating Integration & Inverter Wiring",
      "Covered Car Porch for 2 Full-Size SUVs",
      "Siruvani Drinking Water Connection & Dedicated Borewell",
      "CCTV Gated Community with Intercom Access",
      "Teakwood Doors and UPVC Sound-Insulated Windows",
    ],
    details: {
      facing: "East Facing",
      roadWidth: "33 Feet Concrete Road",
      approval: "DTCP & Coimbatore Corporation Approved",
      documents: "Approved Building Plan, Completion Certificate, Bank Loan Approved by SBI & HDFC",
      dimensions: "Land: 35 ft x 43 ft (3.5 Cents)",
      bedrooms: 3,
      bathrooms: 4,
      builtUpArea: "1,950 Sq.ft",
      floors: 2,
      age: "Brand New / Ready to Move",
      parking: "2 Covered Car Parks",
      nearbyFacilities: [
        "CHIL SEZ IT Park (1.2 km)",
        "Kumaraguru College of Technology (2.5 km)",
        "Coimbatore Airport (9.5 km)",
        "Prozone Mall (6 km)",
      ],
    },
    createdAt: "2026-04-01T09:30:00Z",
  },
  {
    id: "prop-land-01",
    slug: "2-acre-commercial-highway-land-kinathukadavu",
    title: "2.25 Acre Prime Commercial Land, NH Highway Frontage",
    type: "Land",
    status: "available",
    price: 32500000,
    priceNegotiable: true,
    latitude: 10.82,
    longitude: 77.018,
    location: {
      area: "Coimbatore-Pollachi National Highway (NH-83)",
      city: "Kinathukadavu",
      state: "Tamil Nadu",
      landmark: "Adjacent to Kinathukadavu Toll Corridor",
      latitude: 10.82,
      longitude: 77.018,
      mapLink: "https://maps.google.com/?q=Kinathukadavu,Tamil+Nadu",
      embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62688.02482705036!2d77.018!3d10.820!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba847cbb621bb6d%3A0xa64aa8a313b!2sKinathukadavu%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1710000000002",
    },
    area: {
      value: 2.25,
      unit: "acres",
    },
    description:
      "Direct 4-lane NH Highway frontage commercial parcel of 2.25 Acres with 220 feet linear road frontage. High visibility corridor connecting Coimbatore and Pollachi. Highly suitable for logistics hub, multi-brand automobile showroom, institutional campus, or petrol pump/resort commercial complex.\n\nLevel land with ready high-tension electrical clearance, unencumbered single-owner patta document, and instant registration.",
    images: [
      "/images/properties/panel-land.png",
      "/images/properties/property-farmland.png",
      "/images/properties/panel-commercial.png",
    ],
    features: [
      "220 Feet Wide Direct Highway Road Frontage",
      "High Soil Bearing Capacity & Level Surface",
      "Single Owner Family Property - 40 Years Clear Title",
      "Suitable for Commercial, Logistics, or Healthcare",
      "High Industrial & Commercial Vehicle Footfall",
      "High Tension Power Lines Pre-Approved",
    ],
    details: {
      facing: "West Facing Highway Frontage",
      roadWidth: "150 Feet 4-Lane National Highway",
      approval: "Commercial Conversion Eligible / Unencumbered Agricultural to Commercial Patta",
      documents: "Parent Title Deed, Legal Scrutiny Certificate, Nil Encumbrance Certificate (EC) 35 Years",
      dimensions: "Frontage: 220 ft x Depth: 445 ft approx.",
      nearbyFacilities: [
        "Kinathukadavu Railway Station (3 km)",
        "Pollachi Town Center (18 km)",
        "Coimbatore Eachanari Junction (14 km)",
        "Fuel Station & Highway Hub (200m)",
      ],
    },
    createdAt: "2026-03-20T11:00:00Z",
  },
  {
    id: "prop-plot-02",
    slug: "dtcp-approved-corner-villa-plot-kovai-pudur",
    title: "Corner DTCP Approved Villa Plot, Kovaipudur",
    type: "Plot",
    status: "available",
    price: 4800000,
    priceNegotiable: false,
    latitude: 11.018,
    longitude: 76.904,
    location: {
      area: "Kovaipudur Hillview Enclave",
      city: "Coimbatore",
      state: "Tamil Nadu",
      landmark: "Opposite Sri Krishna College of Technology",
      latitude: 11.018,
      longitude: 76.904,
      mapLink: "https://maps.google.com/?q=Kovaipudur,Coimbatore",
      embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.489123!2d76.904!3d11.018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba85b001!2sKovaipudur%2C%20Coimbatore!5e0!3m2!1sen!2sin!4v1710000000003",
    },
    area: {
      value: 6.2,
      unit: "cents",
    },
    description:
      "A prized dual-road corner plot located in the refreshing hills of Kovaipudur, frequently called 'Little Ooty' for its pleasant climate. Surrounded by established elite residences and lush greenery.\n\nBenefitting from both 30-foot and 40-foot wide asphalt roads, this corner layout offers maximum natural ventilation, sunlight, and architectural flexibility for a grand villa.",
    images: [
      "/images/properties/detailed-hero-plot.jpg",
      "/images/properties/property-plot.png",
      "/images/properties/panel-plots.png",
    ],
    features: [
      "Dual Road Corner Plot (40 ft & 30 ft Roads)",
      "Unobstructed Panoramic Western Ghats Mountain Views",
      "100% DTCP and RERA Approved Gated Layout",
      "Underground Drainage & Potable Water Pipeline",
      "Gated Community with Avenue Trees and Parks",
      "Immediate Bank Loan Support (up to 80%)",
    ],
    details: {
      facing: "North-East Corner",
      roadWidth: "40 Feet & 30 Feet Roads",
      approval: "DTCP/CBE/2025/112 & RERA Registered",
      documents: "Individual Computer Patta, FMB Sketch, Clear Legal Search",
      dimensions: "52 ft x 52 ft approx. (Corner Cutout)",
      nearbyFacilities: [
        "Sri Krishna Institutions (1 km)",
        "Kovaipudur Main Market (1.8 km)",
        "Ukkadam Bus Terminal (9 km)",
        "Coimbatore Railway Junction (11 km)",
      ],
    },
    createdAt: "2026-03-25T15:00:00Z",
  },
  {
    id: "prop-house-02",
    slug: "4-bhk-luxury-independent-villa-race-course",
    title: "4 BHK Ultra-Luxury Independent Villa, Race Course Road",
    type: "House",
    status: "available",
    price: 21500000,
    priceNegotiable: true,
    latitude: 11.002,
    longitude: 76.972,
    location: {
      area: "Race Course Extension",
      city: "Coimbatore",
      state: "Tamil Nadu",
      landmark: "Near Coimbatore Cosmopolitan Club & Thomas Park",
      latitude: 11.002,
      longitude: 76.972,
      mapLink: "https://maps.google.com/?q=Race+Course,Coimbatore",
      embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.321!2d76.972!3d11.002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859a!2sRace+Course%2C%20Coimbatore!5e0!3m2!1sen!2sin!4v1710000000004",
    },
    area: {
      value: 3600,
      unit: "sq.ft",
    },
    description:
      "A masterpiece of contemporary architecture situated in Coimbatore's most prestigious postal code. This 4 BHK luxury mansion stands on a 5.5 cent plot and boasts custom Italian marble, home automation, private elevator provision, double-height foyer, and dedicated servant quarters.\n\nDesigned for discerning executives seeking privacy, elegance, and central urban connectivity in the heart of Coimbatore.",
    images: [
      "/images/properties/hero-card-2.png",
      "/images/properties/hero-card-1.png",
      "/images/properties/panel-villas.png",
    ],
    features: [
      "Custom Italian Marble & Natural Teak Finishes",
      "Smart Home Automation (Lights, AC, Security)",
      "Private Rooftop BBQ Deck & Open Sky Courtyard",
      "Solar Rooftop 5kW Power Generation System",
      "Covered Garage for 3 Luxury Cars",
      "24/7 Monitored Smart Perimeter Security",
    ],
    details: {
      facing: "North Facing",
      roadWidth: "40 Feet Avenue Road",
      approval: "Corporation of Coimbatore & CMDA Sanctioned",
      documents: "100% Clear Title, Encumbrance Free, Building Completion Certificate Received",
      dimensions: "Land: 45 ft x 53 ft (5.5 Cents)",
      bedrooms: 4,
      bathrooms: 5,
      builtUpArea: "3,600 Sq.ft",
      floors: 3,
      age: "Brand New Construction (2026)",
      parking: "3 Covered Car Parks",
      nearbyFacilities: [
        "Race Course Jogging Promenade (300m)",
        "KG Hospital & GKNM Hospital (2 km)",
        "Brookefields Mall (3.5 km)",
        "Coimbatore Central Railway Station (2 km)",
      ],
    },
    createdAt: "2026-04-03T14:15:00Z",
  },
  {
    id: "prop-land-02",
    slug: "5-acre-managed-coconut-farmland-velliangiri-hills",
    title: "5 Acre Fertile Coconut Farm Land, Velliangiri Foothills",
    type: "Land",
    status: "available",
    price: 18500000,
    priceNegotiable: true,
    latitude: 10.938,
    longitude: 76.732,
    location: {
      area: "Alandurai / Siruvani Valley",
      city: "Coimbatore",
      state: "Tamil Nadu",
      landmark: "Near Isha Yoga Center & Western Ghats Biosphere",
      latitude: 10.938,
      longitude: 76.732,
      mapLink: "https://maps.google.com/?q=Alandurai,Coimbatore",
      embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62650.12!2d76.732!3d10.938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba85d!2sAlandurai%2C%20Coimbatore!5e0!3m2!1sen!2sin!4v1710000000005",
    },
    area: {
      value: 5,
      unit: "acres",
    },
    description:
      "A lush, fully yielding agricultural paradise spanning 5 Acres in the scenic micro-climate of the Siruvani valley. The property includes 320 mature yielding high-grade coconut palms, 2 independent operational borewells with sweet potable water, automated drip irrigation, and a traditional 2-bedroom farmhouse.\n\nSurrounded by misty mountain ridges, this property offers serene agro-lifestyle living and passive agricultural revenue.",
    images: [
      "/images/properties/property-farmland.png",
      "/images/properties/panel-farmland.png",
      "/images/properties/panel-land.png",
    ],
    features: [
      "320 Mature High-Yielding Tall Coconut Palms",
      "2 Active High-Yield Borewells with Submersible Pumps",
      "Complete Underground Drip Irrigation Network",
      "Includes 1,200 Sq.ft Fully Furnished Farm Villa",
      "Direct All-Weather Tar Road Access to Farm Gate",
      "Secured Solar-Powered Perimeter Fence",
    ],
    details: {
      facing: "East Facing Main Entrance",
      roadWidth: "24 Feet Panchayat Tar Road",
      approval: "Agricultural Freehold Land with Clear Revenue Patta",
      documents: "Single Title Deed, Adangal, Chitta, A-Register Verified",
      dimensions: "Rectangular Agro Layout (Approx 400 ft x 544 ft)",
      nearbyFacilities: [
        "Isha Yoga Center (6 km)",
        "Siruvani Main Road (1 km)",
        "Perur Temple (16 km)",
        "Coimbatore City Hub (22 km)",
      ],
    },
    createdAt: "2026-03-15T08:00:00Z",
  },
  {
    id: "prop-plot-03",
    slug: "15-cent-residential-plot-mahaligapuram-pollachi",
    title: "15 Cent Gated Residential Plot, Mahalingapuram",
    type: "Plot",
    status: "available",
    price: 4200000,
    priceNegotiable: true,
    latitude: 10.6542,
    longitude: 77.0125,
    location: {
      area: "Mahalingapuram Extension",
      city: "Pollachi",
      state: "Tamil Nadu",
      landmark: "Close to NGM College & Mariamman Temple",
      latitude: 10.6542,
      longitude: 77.0125,
      mapLink: "https://maps.google.com/?q=Mahalingapuram,Pollachi",
      embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62704.99047352332!2d77.0125!3d10.6542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8380!2sPollachi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1710000000006",
    },
    area: {
      value: 15,
      unit: "cents",
    },
    description:
      "A ready-to-build residential plot in the highly sought-after, tranquil Mahalingapuram neighborhood of Pollachi. Excellent residential community setting with established upscale homes and elite neighbors. Level ground with red soil, sweet ground water, and clean drainage.\n\nIdeal for an independent bungalow with a spacious private garden and car parking.",
    images: [
      "/images/properties/property-plot.png",
      "/images/properties/detailed-hero-plot.jpg",
      "/images/properties/panel-plots.png",
    ],
    features: [
      "Prime Residential Locality with High Value Appreciation",
      "30 Feet Wide Concrete Municipal Road",
      "Immediate Municipal Tap Water Connection Available",
      "Underground Electric Cabling & LED Streetlights",
      "Close to Premier Schools, Colleges & Markets",
      "100% Clear Documents with Individual Patta",
    ],
    details: {
      facing: "South Facing",
      roadWidth: "30 Feet Concrete Road",
      approval: "DTCP & Pollachi Municipality Approved",
      documents: "Clean 30-Year Parent Title, Encumbrance Certificate, Patta",
      dimensions: "65 ft x 100 ft",
      nearbyFacilities: [
        "NGM College (1 km)",
        "Pollachi Market (2 km)",
        "Pollachi Railway Junction (2.5 km)",
        "Pollachi New Bus Stand (2.8 km)",
      ],
    },
    createdAt: "2026-04-02T16:00:00Z",
  },
  {
    id: "prop-house-03",
    slug: "3-bhk-independent-villa-thudiyalur-coimbatore",
    title: "3 BHK Premium Gated Villa, Thudiyalur Corridor",
    type: "House",
    status: "available",
    price: 7600000,
    priceNegotiable: true,
    latitude: 11.072,
    longitude: 77.042,
    location: {
      area: "Thudiyalur - Mettupalayam Road",
      city: "Coimbatore",
      state: "Tamil Nadu",
      landmark: "Near VG Hospital & Thudiyalur Junction",
      latitude: 11.072,
      longitude: 77.042,
      mapLink: "https://maps.google.com/?q=Thudiyalur,Coimbatore",
      embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.123!2d77.042!3d11.072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f!2sThudiyalur%2C%20Coimbatore!5e0!3m2!1sen!2sin!4v1710000000007",
    },
    area: {
      value: 1800,
      unit: "sq.ft",
    },
    description:
      "A newly finished 3 BHK modern independent villa in a secure 40-home gated enclave along the rapid-growth Thudiyalur corridor. Features open-plan living, modular kitchen with granite tops, spacious master suite with walk-in wardrobe, and covered balcony overlooking landscaped greenery.\n\nEquipped with 24/7 security guard, children's park, and clubhouse with indoor games.",
    images: [
      "/images/properties/hero-card-1.png",
      "/images/properties/hero-card-2.png",
      "/images/properties/panel-villas.png",
    ],
    features: [
      "40-Villa Gated Community with Round-the-Clock Security",
      "Dedicated Children's Play Area and Resident Clubhouse",
      "Siruvani Drinking Water Supply and Borewell",
      "Rainwater Harvesting and Solar Street Lighting",
      "Individual Compound Wall with Designer Gate",
      "Ready for Immediate Move-in",
    ],
    details: {
      facing: "North Facing",
      roadWidth: "30 Feet Internal Paver Block Road",
      approval: "DTCP & Local Panchayat Sanctioned",
      documents: "Building Plan Approval, Patta, SBI Approved Project",
      dimensions: "Land: 32 ft x 45 ft (3.3 Cents)",
      bedrooms: 3,
      bathrooms: 3,
      builtUpArea: "1,800 Sq.ft",
      floors: 2,
      age: "Ready to Move (2026)",
      parking: "1 Large Covered Car Park + 2 Wheeler Space",
      nearbyFacilities: [
        "VG Hospital (1.5 km)",
        "Thudiyalur Junction (2.2 km)",
        "Roots Industries (3 km)",
        "Ganga Hospital (7 km)",
      ],
    },
    createdAt: "2026-03-30T12:00:00Z",
  },
  // Sample Reserved / Sold items to demonstrate filtering behavior
  {
    id: "prop-sold-01",
    slug: "sample-sold-plot-pollachi",
    title: "Sample Sold Plot (Should Not Appear in Active Listings)",
    type: "Plot",
    status: "sold",
    price: 2500000,
    priceNegotiable: false,
    latitude: 10.655,
    longitude: 77.009,
    location: {
      area: "Udumalpet Road",
      city: "Pollachi",
      state: "Tamil Nadu",
      latitude: 10.655,
      longitude: 77.009,
    },
    area: { value: 20, unit: "cents" },
    description: "Sample sold property for testing verification.",
    images: ["/images/properties/property-plot.png"],
    features: [],
    details: {},
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "prop-reserved-01",
    slug: "sample-reserved-villa-coimbatore",
    title: "Sample Reserved Villa (Should Not Appear in Active Listings)",
    type: "House",
    status: "reserved",
    price: 9500000,
    priceNegotiable: false,
    latitude: 10.825,
    longitude: 77.022,
    location: {
      area: "Vadavalli",
      city: "Coimbatore",
      state: "Tamil Nadu",
      latitude: 10.825,
      longitude: 77.022,
    },
    area: { value: 2200, unit: "sq.ft" },
    description: "Sample reserved property for testing verification.",
    images: ["/images/properties/hero-card-1.png"],
    features: [],
    details: {},
    createdAt: "2026-01-02T00:00:00Z",
  },
];

/**
 * Filter helper to retrieve ONLY active 'available' properties
 */
export function getAvailableBuyProperties(): BuyProperty[] {
  return buyPropertiesData.filter((p) => p.status === "available");
}

/**
 * Get property by slug or id
 */
export function getBuyPropertyBySlugOrId(slugOrId: string): BuyProperty | undefined {
  return buyPropertiesData.find(
    (p) => p.slug === slugOrId || p.id === slugOrId
  );
}
