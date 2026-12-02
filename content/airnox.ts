import type { Faq } from "./types";

export type AirnoxCategory = {
  id: string;
  name: string;
  tag: string;
  image: { src: string; alt: string };
  summary: string;
  materials: string;
  applications: string;
  highlights: string[];
};

export type AirnoxMaterialSpec = {
  material: string;
  lifespan: string;
  maintenance: string;
  sustainability: string;
  bestFor: string;
};

export const AIRNOX = {
  brand: "Airsol AirnoX",
  short: "AirnoX",
  subtitle: "Metal Urban Furniture & Architectural Site Products",
  heroSummary:
    "Commercial-grade metal urban furniture, architectural street seating, planter boxes, stainless steel bollards, litter bins, shelters, and pergolas — engineered for Indian climates and high-traffic public spaces.",
  pills: [
    "10+ urban furniture categories",
    "Custom sizes & 50+ RAL powder finishes",
    "SS 304 / 316, Aluminium, MS & WPC/NFC",
  ],
  overviewHeading: "Airsol AirnoX — Metal Urban Furniture",
  overviewParagraphs: [
    "Airsol AirnoX is our dedicated Metal Urban Furniture and architectural site-furnishing lineup, built around commercial-grade Mild Steel, SS 304/316 Stainless Steel, Powder-Coated Aluminium, and Metal–WPC/NFC Wood hybrids. Instead of sourcing benches, bins, planters, bollards, and shelters from fragmented vendors, developers, architects, and municipal bodies can specify one coordinated metal urban furniture package fabricated to project drawings.",
    "The lineup spans outdoor and park benches (including aluminium, MS, SS, cast iron, circular, and modular seating), architectural planter boxes, outdoor litter and dual-stream recycling dustbins, SS 304/316 safety bollards, commuter bus stop shelters, cantilever car parking sheds, architectural pergolas and gazebos, heavy-duty institutional canteen tables, and IP66 solar/LED street lighting structures.",
    "Every AirnoX product is engineered for demanding Indian outdoor conditions — intense UV radiation, heavy monsoon cycles, high humidity, and coastal salt spray. Frame metals, timber or WPC/NFC slats, architectural RAL powder-coating shades, anti-graffiti coatings, and bespoke dimensions are customized per project and quoted on request.",
  ],
  highlights: [
    {
      number: "01",
      title: "Structural Rigidity & Vandal Resistance",
      body: "Heavy-gauge Mild Steel, SS 304/316, and marine-grade Aluminium frames deliver high load-bearing capacity and long-term safety in public parks, transit hubs, and streetscapes.",
    },
    {
      number: "02",
      title: "Engineered for Indian Climate Extremes",
      body: "Dual-coat architectural powder finishes, hot-dip galvanized substrates, and UV-stabilized WPC/NFC composites resist monsoon corrosion, heat warping, termites, and coastal salt spray.",
    },
    {
      number: "03",
      title: "Material Harmony & Biophilic Aesthetics",
      body: "Combines the unbreakable skeleton of precision-fabricated metal with warm wood-grain WPC, NFC Wood, or seasoned hardwood slats to elevate concrete urban landscapes.",
    },
    {
      number: "04",
      title: "Custom Fabrication & Bulk Project Supply",
      body: "Flexible sizes, 50+ RAL powder-coated colors, laser-cut branding, and modular layouts built to your landscape architect drawings with pan-India delivery and installation support.",
    },
  ],
  categories: [
    {
      id: "outdoor-benches",
      name: "Outdoor & Park Benches",
      tag: "SEATING SYSTEMS",
      image: {
        src: "/images/products/airnox-benches.jpg",
        alt: "Powder-coated steel and wood-composite slat outdoor park benches along a promenade",
      },
      summary:
        "Ergonomic park, garden, and street benches built from Aluminium, Mild Steel, Stainless Steel, Cast Iron, and Metal + WPC/NFC Wood slats — including backrest, backless, circular, wall-mounted, and modular configurations.",
      materials: "Aluminium, Mild Steel (MS), SS 304/316, Cast Iron, WPC & NFC Wood",
      applications: "Public parks, gated townships, corporate plazas, hospitals, promenades",
      highlights: [
        "Ergonomic seat-to-backrest contour for extended comfort",
        "Anti-rust powder-coated frames with anchor-bolt mounting",
        "Zero-splinter, termite-proof WPC/NFC or seasoned hardwood slats",
      ],
    },
    {
      id: "architectural-planters",
      name: "Architectural Planter Boxes",
      tag: "BIOPHILIC LANDSCAPING",
      image: {
        src: "/images/products/airnox-planters-bins.jpg",
        alt: "Architectural metal planter boxes with greenery and stainless steel bins on a corporate plaza",
      },
      summary:
        "Durable square, rectangular, trough, and custom-profile planter boxes fabricated in Mild Steel, Stainless Steel, Aluminium, and Metal-Wood combinations for green urban infrastructure.",
      materials: "Powder-Coated MS, SS 304/316, Aluminium, Metal & Wood Hybrid",
      applications: "Luxury real estate, commercial podiums, hotels, smart cities, campuses",
      highlights: [
        "Internal waterproof lining and integrated drainage channels",
        "Supports IGBC, GRIHA, and LEED biophilic design goals",
        "Custom RAL shades and laser-cut architectural facades",
      ],
    },
    {
      id: "litter-recycling-bins",
      name: "Outdoor Dustbins & Recycling Stations",
      tag: "WASTE MANAGEMENT",
      image: {
        src: "/images/products/airnox-dustbins.jpg",
        alt: "Brushed stainless steel and perforated powder-coated outdoor dual-stream recycling dustbins",
      },
      summary:
        "Hygienic perforated steel bins, SS 304/316 litter bins, dual-compartment segregation units, metal mesh bins, ashtray bins, and wooden-slat clad outdoor waste receptacles.",
      materials: "SS 304/316, Perforated Galvanized Steel, MS + WPC Slats",
      applications: "Airports, malls, railway concourses, townships, smart-city streets",
      highlights: [
        "Dry/wet & multi-stream colour-coded waste segregation",
        "Lockable hinged doors with removable galvanized inner liners",
        "Rain-hood tops and heavy-duty pedestal or surface mounting",
      ],
    },
    {
      id: "ss-bollards",
      name: "SS Traffic & Pedestrian Bollards",
      tag: "SAFETY INFRASTRUCTURE",
      image: {
        src: "/images/products/airnox-bollards-lights.jpg",
        alt: "Brushed stainless steel safety bollards and LED street light poles along a pedestrian walkway",
      },
      summary:
        "Heavy-duty Stainless Steel (SS 304 and SS 316) fixed, removable, and reflective safety bollards engineered for perimeter security, vehicle control, and pedestrian walkway protection.",
      materials: "SS 304 & SS 316 Stainless Steel, Brushed or Mirror Finish",
      applications: "Corporate campuses, hotels, airports, pedestrian plazas, parking zones",
      highlights: [
        "High-impact resistance to protect facades and walkways",
        "3M-grade reflective bands and optional integrated LED heads",
        "Marine-grade SS 316 option for coastal and humid regions",
      ],
    },
    {
      id: "bus-shelters",
      name: "Bus Stop & Transit Shelters",
      tag: "URBAN TRANSIT",
      image: {
        src: "/images/products/airnox-shelters.jpg",
        alt: "Modern powder-coated steel and aluminium bus stop shelter along a smart city boulevard",
      },
      summary:
        "Modular commuter and passenger waiting shelters fabricated with high-strength Mild Steel, Stainless Steel, and Aluminium frames, protective roofing, and integrated seating.",
      materials: "Structural MS, SS 304, Powder-Coated Aluminium, Toughened Glass / ACP",
      applications: "Smart cities, municipal transport corridors, industrial estates, townships",
      highlights: [
        "Engineered for high wind loads, heavy monsoon, and solar heat",
        "Open sightlines with optional LED lighting and backlit signage bays",
        "Accessible layout with integrated metal waiting benches",
      ],
    },
    {
      id: "car-parking-sheds",
      name: "Car Parking Sheds & Canopies",
      tag: "VEHICLE PROTECTION",
      image: {
        src: "/images/products/airnox-car-sheds.jpg",
        alt: "Cantilever structural steel car parking canopies shading a commercial parking lot",
      },
      summary:
        "Cantilever and multi-bay structural steel car parking shelters and canopies engineered to shield commercial, industrial, and residential fleets from UV, rain, and hail.",
      materials: "Hot-Dip Galvanized / Epoxy-Coated MS Columns, Tensile / Polycarbonate / Metal Roofing",
      applications: "Corporate offices, factories, apartments, hospitals, commercial malls",
      highlights: [
        "Single-post cantilever designs maximizing bay manoeuvrability",
        "Reduces cabin heat build-up and UV paint degradation",
        "Modular multi-bay expansion with guttered rainwater drainage",
      ],
    },
    {
      id: "pergolas-gazebos",
      name: "Architectural Pergolas, Cabanas & Gazebos",
      tag: "ARCHITECTURAL SHADING",
      image: {
        src: "/images/products/airnox-pergola-canteen.jpg",
        alt: "Powder-coated aluminium louvered architectural pergola in a landscaped corporate courtyard",
      },
      summary:
        "Custom-built powder-coated aluminium and structural steel pergolas, louvered shade canopies, poolside cabanas, and outdoor gazebos for terraces, plazas, and resorts.",
      materials: "Powder-Coated Aluminium, Structural MS/SS, Treated Timber / WPC Louvers",
      applications: "Resort pool decks, rooftop terraces, clubhouses, commercial courtyards",
      highlights: [
        "Lowers direct solar glare and ambient deck temperatures",
        "Defines distinct outdoor dining, lounge, and social zones",
        "Concealed structural fasteners for clean architectural lines",
      ],
    },
    {
      id: "canteen-tables",
      name: "Canteen Tables & Institutional Dining",
      tag: "CAFETERIA & INSTITUTIONAL",
      image: {
        src: "/images/products/airnox-canteen-tables.jpg",
        alt: "Heavy-duty powder-coated metal-frame commercial canteen dining tables and benches",
      },
      summary:
        "Heavy-duty integrated metal-frame canteen tables and fixed-bench dining sets engineered for high-turnover corporate cafeterias, industrial canteens, food courts, and schools.",
      materials: "Powder-Coated MS / SS 304 Frames with SS, Laminate, or WPC Tops",
      applications: "Manufacturing canteens, IT parks, university dining halls, food courts",
      highlights: [
        "4, 6, and 8-seater integrated swing-seat or fixed-bench layouts",
        "Hygienic, easy-to-sanitize surfaces built for round-the-clock shifts",
        "Floor-bolt or free-standing anti-skid base options",
      ],
    },
    {
      id: "metal-wood-hybrid",
      name: "Metal & Wooden Hybrid Furniture",
      tag: "HYBRID COLLECTION",
      image: {
        src: "/images/products/airnox-metal-wood.jpg",
        alt: "Metal and warm wood-slat hybrid benches, planters, and stainless litter bins",
      },
      summary:
        "Bespoke outdoor swings, loungers, plaza tables, and architectural seating pairing precision-welded steel or aluminium skeletons with seasoned Teak, Acacia, Sheesham, or WPC/NFC slats.",
      materials: "MS, SS, or Aluminium Frames + Teak, Acacia, Sheesham, or WPC/NFC",
      applications: "Luxury hospitality, resort lawns, clubhouses, landscape courtyards",
      highlights: [
        "50+ architectural RAL powder-coat shades & anti-graffiti options",
        "Precision joinery combining metal strength with natural grain warmth",
        "Custom sizes fabricated to landscape architect BOQs",
      ],
    },
    {
      id: "street-lights",
      name: "Urban Street Lighting Poles & Fixtures",
      tag: "SMART ILLUMINATION",
      image: {
        src: "/images/products/airnox-street-lights.jpg",
        alt: "Modern dark powder-coated aluminium LED street lighting poles along a pedestrian promenade",
      },
      summary:
        "Die-cast marine-grade aluminium and galvanized steel LED & solar street light poles featuring IP66 weatherproof sealing and high-efficiency thermal dissipation.",
      materials: "Die-Cast Marine Aluminium Housing, Hot-Dip Galvanized Steel Poles",
      applications: "Private townships, highways, industrial parks, walkways, smart cities",
      highlights: [
        "IP66 dual-silicone gasket sealing against monsoon & dust storms",
        "High-efficiency thermal fins maintaining lumen output long-term",
        "Grid-powered LED and standalone solar-hybrid pole options",
      ],
    },
  ] satisfies AirnoxCategory[],
  materials: [
    {
      material: "Stainless Steel (SS 304 & 316)",
      lifespan: "15–20+ years",
      maintenance: "Very Low",
      sustainability: "100% Recyclable",
      bestFor: "Luxury coastal zones, bollards, bins & transit furniture",
    },
    {
      material: "Powder-Coated Aluminium",
      lifespan: "15–20+ years",
      maintenance: "Minimal",
      sustainability: "100% Recyclable",
      bestFor: "Coastal benches, pergolas, rooftops & street light housings",
    },
    {
      material: "Galvanized & Coated Mild Steel",
      lifespan: "8–12 years",
      maintenance: "Low",
      sustainability: "Recyclable Steel",
      bestFor: "Municipal parks, bus shelters, car sheds & canteen tables",
    },
    {
      material: "WPC & NFC Composite Slats",
      lifespan: "12–20+ years",
      maintenance: "Zero oiling",
      sustainability: "LEED / IGBC aligned",
      bestFor: "Hybrid metal benches, planters & weather-proof cladding",
    },
  ] satisfies AirnoxMaterialSpec[],
  customizationOptions: [
    {
      title: "Frame Metal Selection",
      detail: "High-strength Mild Steel (MS), marine-grade Stainless Steel (SS 304 / SS 316), or lightweight extruded Aluminium.",
    },
    {
      title: "Slat & Cladding Finishes",
      detail: "UV-stabilized Wood Polymer Composite (WPC), Natural Fiber Composite (NFC), or seasoned Teak, Acacia & Sheesham.",
    },
    {
      title: "50+ Architectural RAL Colors",
      detail: "Dual-coat salt-spray-tested powder coatings with matte, metallic, textured, and anti-graffiti options.",
    },
    {
      title: "Bespoke Layouts & Branding",
      detail: "Custom dimensions, curved radii, and CNC laser-cut emblems fabricated directly to your project BOQ and drawings.",
    },
  ],
  sectors: [
    "Real Estate & Gated Townships",
    "Municipal Corporations & Smart Cities",
    "Corporate Campuses & IT Parks",
    "Hospitality, Resorts & Clubhouses",
    "Industrial Plants & Employee Canteens",
    "Healthcare & Educational Institutions",
  ],
  faqs: [
    {
      q: "Can AirnoX metal urban furniture be customized to our architect's drawings?",
      a: "Yes. Every AirnoX bench, planter, bin, shelter, pergola, and canteen table can be fabricated to custom dimensions, mounting details, and 50+ RAL powder-coat shades based on your BOQ or CAD layout.",
    },
    {
      q: "Which metal and finish should we specify for coastal or high-monsoon sites?",
      a: "For coastal cities and high-humidity sites, we recommend SS 316 or marine-grade powder-coated Aluminium paired with WPC or NFC composite slats, which prevent rusting, warping, and termite damage.",
    },
    {
      q: "Do you supply bulk quantities for townships, factories, and smart-city projects?",
      a: "Yes. We manufacture in-house for bulk commercial, industrial, real-estate, and municipal tenders with pan-India dispatch and site installation support.",
    },
    {
      q: "How do I request a catalogue or project quote for AirnoX?",
      a: "Share your required product categories, approximate quantities, material preference, and city in the quote form below — our engineering team will prepare a customized specification and proposal.",
    },
  ] satisfies Faq[],
} as const;
