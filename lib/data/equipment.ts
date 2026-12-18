export interface Equipment {
  slug: string;
  name: string;
  type: string;
  tagline: string;
  bestFor: string;
  dailyRate: number;
  weeklyRate?: string;
  monthlyRate?: string;
  unitsAvailable: number;
  image?: string;
  galleryImages?: { src: string; alt: string }[];
  brochureUrl?: string;
  manufacturerUrl?: string;
  highlights: string[];
  specifications: Record<string, string>;
  specSources?: { label: string; url: string }[];
  included: string[];
  optional: string[];
  idealFor: string[];
}

export const equipment: Equipment[] = [
  {
    slug: "elise-1200",
    name: "FirstGreen Elise 1200",
    type: "Electric Skid Steer with Cab",
    tagline: "Enclosed cab for operator comfort and all-weather work",
    bestFor: "Best for operators who need climate control and comfort on all-day jobs",
    dailyRate: 525,
    weeklyRate: "$1,200",
    monthlyRate: "Contact for rates",
    unitsAvailable: 2,
    image: "/images/elise-1200.jpg",
    galleryImages: [
      { src: "/images/elise-1200.jpg", alt: "FirstGreen Elise 1200 electric skid steer with enclosed cab, available for rent in Salinas and Lodi California" },
      { src: "/images/elise-1200-alt1.png", alt: "FirstGreen Elise 1200 zero-emission skid steer showing cab design" },
      { src: "/images/elise-1200-alt2.png", alt: "FirstGreen Elise 1200 electric skid steer on California job site" },
      { src: "/images/elise-1200-alt3.png", alt: "FirstGreen Elise 1200 bucket attachment detail" },
    ],
    brochureUrl: "https://drive.google.com/uc?export=download&id=1woAUSgWvOYtS-ws8OnwE9KwM56z8VNC3",
    manufacturerUrl: "https://first.green/en/elise",
    highlights: [
      "Enclosed cab with climate control",
      "1,200 kg rated operating capacity",
      "Full-day battery runtime",
      "Zero emissions, low noise",
      "Compact footprint for tight spaces",
    ],
    specifications: {
      "Rated Capacity": "2,646 lb (1,200 kg)",
      "Operating Weight": "8,378 lb (3,800 kg)",
      "Width": "71.3 in (181 cm)",
      "Hydraulic Flow": "17.2 gpm at 2,611 psi (65 l/min, 180 bar)",
      "Cab": "Enclosed with HVAC",
      "Runtime": "Full work day typical",
      "Charging": "Standard 120V overnight",
    },
    specSources: [
      { label: "FirstGreen Elise", url: "https://first.green/en/elise" },
      { label: "FirstGreen Elise 1200 brochure", url: "https://pdf.directindustry.com/pdf/first-green-industries/elise-1200/4571518-1091062.html" },
    ],
    included: [
      "Delivered fully charged",
      "One heavy-duty outdoor-rated extension cord",
      "Laminated charging instruction card",
      "Return at 10% battery or above",
      "Standard bucket OR forks",
      "Operator orientation",
      "Equipment manual and safety docs",
      "Free yard pickup in Salinas or Lodi (proof of insurance required)",
    ],
    optional: [
      "Delivery (quoted based on distance)",
      "Specialty attachments (on request)",
      "Extended rental discounts",
    ],
    idealFor: [
      "All-weather job sites",
      "Utility and PG&E work",
      "Public works projects",
      "Urban construction",
      "Indoor work with ventilation",
    ],
  },
  {
    slug: "elise-1200-cbl",
    name: "FirstGreen Elise 1200 CBL",
    type: "Remote-Controlled Electric Skid Steer",
    tagline: "Cabless and run by wireless remote, so the operator stands clear of the work",
    bestFor: "Best for tight-access, hazardous, or confined work where the operator can stand clear and watch the bucket",
    dailyRate: 450,
    weeklyRate: "$1,200",
    monthlyRate: "Contact for rates",
    unitsAvailable: 2,
    image: "/images/cbl-1200.jpg",
    galleryImages: [
      { src: "/images/cbl-1200.jpg", alt: "FirstGreen Elise 1200 CBL cabless electric skid steer available for rent in California" },
      { src: "/images/skid-steer-3.jpg", alt: "FirstGreen Elise 1200 CBL electric skid steer in operation" },
    ],
    brochureUrl: "https://drive.google.com/uc?export=download&id=1_l0UDJuf2tPMXgyqjfRY3jIPTsMRVuFo",
    manufacturerUrl: "https://first.green/en/cbl",
    highlights: [
      "Wireless remote control, no cab",
      "1,200 kg rated operating capacity",
      "Full-day battery runtime",
      "Zero emissions, low noise",
      "Lower rental cost option",
    ],
    specifications: {
      "Rated Capacity": "2,646 lb (1,200 kg)",
      "Operating Weight": "7,826 lb (3,550 kg)",
      "Width": "71.3 in (181 cm)",
      "Operation": "Wireless remote (cabless), range up to 164 ft (50 m)",
      "Runtime": "Full work day typical",
      "Charging": "Standard 120V overnight",
    },
    specSources: [
      { label: "FirstGreen Elise CBL", url: "https://first.green/en/cbl" },
      { label: "Equipment World on the Elise CBL remote", url: "https://www.equipmentworld.com/construction-equipment/compact-equipment/skid-steer-loaders/article/15662850/worlds-first-cabless-remotely-operated-electric-skid-steer-the-elise-cbl" },
    ],
    included: [
      "Delivered fully charged",
      "One heavy-duty outdoor-rated extension cord",
      "Laminated charging instruction card",
      "Return at 10% battery or above",
      "Standard bucket OR forks",
      "Operator orientation",
      "Equipment manual and safety docs",
      "Free yard pickup in Salinas or Lodi (proof of insurance required)",
    ],
    optional: [
      "Delivery (quoted based on distance)",
      "Specialty attachments (on request)",
      "Extended rental discounts",
    ],
    idealFor: [
      "Indoor construction and renovation",
      "Warehouses and distribution centers",
      "School and campus work",
      "Hospital and healthcare facilities",
      "Residential neighborhoods",
    ],
  },
  {
    slug: "jcb-19c-1e",
    name: "JCB 19C-1E",
    type: "Electric Mini Excavator",
    tagline: "Zero emission excavator for compact jobsites",
    bestFor: "Best for digging, trenching, and utility work where emissions and noise matter",
    dailyRate: 450,
    weeklyRate: "$1,200",
    monthlyRate: "Contact for rates",
    unitsAvailable: 10,
    image: "/images/jcb-19c-1e.jpg",
    galleryImages: [
      { src: "/images/jcb-19c-1e.jpg", alt: "JCB 19C-1E electric mini excavator available for rent in California" },
    ],
    manufacturerUrl: "https://www.jcb.com/en-us/products/mini-excavators/19c-1e",
    highlights: [
      "Zero tailpipe emissions",
      "2-ton class mini excavator",
      "Up to 5 hours of continuous digging, about a day of typical work",
      "10 dB quieter at the operator station than the diesel version (JCB)",
      "No diesel, no fumes",
    ],
    specifications: {
      "Operating Weight": "4,105 lb (1,862 kg)",
      "Width": "38.6 in tracks retracted, 52.4 in extended (980 to 1,330 mm)",
      "Height": "7 ft 8 in over canopy (2,345 mm)",
      "Transport Length": "12 ft 6 in (3,815 mm)",
      "Max Dig Depth": "7 ft 11 in (2,421 mm)",
      "Auxiliary Hydraulics": "About 8.5 gpm at 2,900 psi (32 l/min, 200 bar)",
      "Power Source": "48 V lithium-ion battery",
      "Runtime": "Up to 5 hours continuous use (about a full day of typical work)",
      "Charging": "Onboard charger: about 12 hours on 110V, about 8 hours on 220V",
    },
    specSources: [
      { label: "JCB 19C-1E", url: "https://www.jcb.com/en-us/products/mini-excavators/19c-1e" },
      { label: "JCB 19C-1E quick start guide", url: "https://jcb.com/dfsmedia/261086efe15a46f5afb95d093ef038ea/39784-source" },
    ],
    included: [
      "Delivered fully charged",
      "Charging cable",
      "Return at 10% battery or above",
      "Standard bucket",
      "Operator orientation",
      "Equipment manual and safety docs",
      "Free yard pickup in Salinas or Lodi (proof of insurance required)",
    ],
    optional: [
      "Delivery (quoted based on distance)",
      "Additional buckets and attachments",
      "Extended rental discounts",
    ],
    idealFor: [
      "Utility and underground work",
      "Urban construction sites",
      "Indoor demolition with ventilation",
      "Landscaping and hardscaping",
      "Noise-restricted areas",
    ],
  },
];

export function getEquipmentBySlug(slug: string): Equipment | undefined {
  return equipment.find((e) => e.slug === slug);
}
