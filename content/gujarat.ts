import type { ContentSection, Faq, ProjectType } from "./types";

export type PlannedCityProof = {
  projects: string;
  customers: string;
  serviceCoverage: string;
  photos: string;
};

export type GujaratCity = {
  slug: string;
  name: string;
  short: string;
  regionLabel: string;
  published: boolean;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
  sections: ContentSection[];
  industrySlugs: string[];
  productSlugs: string[];
  serviceSlugs: string[];
  projectSlugs: string[];
  quoteProjectType: ProjectType;
  quoteSubject: string;
  faqs: Faq[];
  proofNeeded?: PlannedCityProof;
};

export const GUJARAT_HUB = {
  seoTitle: "HVAC Company in Gujarat | Equipment Manufacturer & Contractor | Airsol",
  metaDescription:
    "Looking for an HVAC company in Gujarat? Airsol manufactures AHUs, ducting, HEPA filtration, kitchen exhaust and blowers in Odhav, Ahmedabad and executes projects across Gujarat.",
  h1: "HVAC Company in Gujarat — Manufacturing & Contracting",
  summary:
    "Airsol HVAC Industry manufactures HVAC equipment in our 22,000+ sq. ft. facility at Odhav Industrial Estate, Ahmedabad and executes turnkey air handling, kitchen exhaust, ventilation and cleanroom projects across Gujarat.",
  sections: [
    {
      heading: "Manufacturing in Ahmedabad for projects across Gujarat",
      paragraphs: [
        "As an HVAC company in Gujarat combining in-house manufacturing with project contracting, Airsol builds double-skin and single-skin AHUs, galvanized and stainless steel ducting, commercial kitchen exhaust hoods, centrifugal blowers, air washers, dust collectors and HEPA terminal housings at our Odhav Industrial Estate plant in Ahmedabad.",
        "Because fabrication and airflow design sit under one roof, engineering changes, flange sizing and static-pressure matching happen before equipment reaches site across Central, North and South Gujarat.",
      ],
    },
    {
      heading: "Verified project footprint across Gujarat corridors",
      paragraphs: [
        "Our completed installations in Gujarat span hospitals and healthcare in Ahmedabad, civic and sports institutions in Gandhinagar, industrial kitchen and fresh-air systems in Vapi, PSU infrastructure in Mehsana, commercial and hospitality developments in Patan and Ahmedabad, and continuous industrial kitchens in Gujarat.",
        "Explore dedicated regional guides for Gandhinagar and the Vapi–Ankleshwar industrial belt below, alongside our Ahmedabad manufacturing capacity and services hub.",
      ],
    },
  ] satisfies ContentSection[],
  projectSlugs: [
    "apollo-cvhf",
    "gandhinagar-municipal-corporation",
    "sai-gandhinagar",
    "cropnosys-india",
    "gujarat-fluorochemicals-gfl2",
    "ongc-mehsana",
    "government-of-gujarat",
    "adani-shantigram",
    "kensville-golf-country-club",
  ],
  productSlugs: [
    "air-handling-units",
    "hvac-ducting",
    "hepa-filtration",
    "centrifugal-blowers",
    "air-washers-tfa",
    "scrubber-systems",
    "biogas-dehumidifier-refrigerated-type",
  ],
  serviceSlugs: [
    "commercial-kitchen-exhaust",
    "cleanroom-hvac",
    "industrial-ventilation",
    "hvac-contracting-installation",
  ],
  faqs: [
    {
      q: "Where is Airsol's Gujarat manufacturing plant located?",
      a: "Our head office and 22,000+ sq. ft. manufacturing facility are located at Road B Line 5, Plot No. 38/3, Odhav Road, Odhav Industrial Estate, Ahmedabad, Gujarat 382415.",
    },
    {
      q: "Which regions in Gujarat does Airsol serve?",
      a: "We execute design-build HVAC contracts and supply equipment from Ahmedabad across Gujarat, including completed projects in Ahmedabad, Gandhinagar, Vapi, Mehsana and Patan, plus equipment supply across Gujarat GIDC industrial estates.",
    },
    {
      q: "Does Airsol both manufacture equipment and install HVAC projects in Gujarat?",
      a: "Yes. Airsol holds ISO 9001:2015 certification covering design, manufacturing, supply, installation, testing, commissioning and maintenance of AHUs, ducting, cleanrooms, blowers and kitchen exhaust systems.",
    },
    {
      q: "How can I request a quote or site survey in Gujarat?",
      a: "Call +91 81418 48212 or +91 79905 44540, email sales@airsolhvac.com or airsolhvac@gmail.com, or submit your drawings through our Request a Quote page.",
    },
  ] satisfies Faq[],
};

export const ALL_GUJARAT_CITIES: GujaratCity[] = [
  {
    slug: "gandhinagar",
    name: "Gandhinagar",
    short: "Gandhinagar",
    regionLabel: "Institutional, Civic & Hospitality HVAC",
    published: true,
    seoTitle: "Kitchen Exhaust & HVAC Contractor in Gandhinagar | Airsol",
    metaDescription:
      "Commercial kitchen exhaust in Gandhinagar, HVAC ducting, AHUs and institutional ventilation by Airsol. Proven projects for Gandhinagar Municipal Corporation & SAI Gandhinagar.",
    h1: "Kitchen exhaust & HVAC engineering in Gandhinagar",
    summary:
      "Commercial kitchen exhaust in Gandhinagar, institutional air handling, fresh air ventilation and duct fabrication executed from Airsol's Odhav, Ahmedabad manufacturing plant.",
    sections: [
      {
        heading: "Commercial kitchen exhaust in Gandhinagar for hotels, canteens and campuses",
        paragraphs: [
          "Institutional canteens, hotels, cloud kitchens and banquet halls across Gandhinagar require balanced capture hoods, welded grease-duty ductwork, centrifugal exhaust blowers and filtered make-up air so heat, smoke and grease vapour are evacuated without pressurizing dining or corridor areas negatively.",
          "When designing kitchen exhaust in Gandhinagar, Airsol calculates exhaust CFM per cooking line, matches blower static pressure to vertical riser routing, and builds stainless steel canopy hoods and GI/SS ductwork at our nearby Ahmedabad plant before site installation and commissioning.",
        ],
      },
      {
        heading: "Civic and public-sector ventilation experience in Gandhinagar",
        paragraphs: [
          "Airsol has supported civic and national institutional clients in Gandhinagar—including Gandhinagar Municipal Corporation, Sports Authority of India (SAI) Gandhinagar, and Government of Gujarat infrastructure—with engineered ventilation, fresh air systems, ductwork and HVAC contracting.",
          "Because our Odhav factory and commissioning teams operate within easy reach of Gandhinagar, site surveys, drawing sign-off, ductwork delivery and balancing fit smoothly into institutional project schedules.",
        ],
      },
    ],
    industrySlugs: ["hotels-restaurants", "commercial-buildings", "pharmaceutical-healthcare"],
    productSlugs: ["air-handling-units", "hvac-ducting", "centrifugal-blowers", "air-washers-tfa"],
    serviceSlugs: [
      "commercial-kitchen-exhaust",
      "industrial-ventilation",
      "hvac-contracting-installation",
      "amc-maintenance",
    ],
    projectSlugs: ["gandhinagar-municipal-corporation", "sai-gandhinagar", "government-of-gujarat"],
    quoteProjectType: "kitchen-exhaust",
    quoteSubject: "Gandhinagar HVAC & kitchen exhaust projects",
    faqs: [
      {
        q: "Does Airsol execute complete kitchen exhaust in Gandhinagar?",
        a: "Yes. We design, fabricate and install stainless steel canopy hoods, grease-duty ductwork, centrifugal exhaust blowers and filtered fresh-air make-up systems for hotels, institutional canteens and restaurants in Gandhinagar.",
      },
      {
        q: "What existing projects has Airsol completed in Gandhinagar?",
        a: "Our published portfolio includes Gandhinagar Municipal Corporation (civic and municipal facilities ventilation and ducting) and SAI (Sports Authority of India - Gandhinagar) institutional HVAC and fresh-air work.",
      },
      {
        q: "Do you handle institutional AHUs, ducting and AMC in Gandhinagar?",
        a: "Yes. We supply double-skin AHUs, treated fresh air units, GI/SS ducting and planned annual maintenance across Gandhinagar institutional and commercial buildings.",
      },
    ],
  },
  {
    slug: "vapi-ankleshwar",
    name: "Vapi & Ankleshwar",
    short: "Vapi & Ankleshwar",
    regionLabel: "South Gujarat Chemical, API & Cleanroom Corridor",
    published: true,
    seoTitle: "Cleanroom Manufacturer in Vapi Ankleshwar Belt | Airsol HVAC",
    metaDescription:
      "Serving as a cleanroom manufacturer in Vapi Ankleshwar GIDC corridors: HEPA filtration, double-skin AHUs, scrubbers & industrial ventilation, with completed Vapi plant execution.",
    h1: "Cleanroom & industrial HVAC manufacturing for Vapi & Ankleshwar",
    summary:
      "As a cleanroom manufacturer in Vapi Ankleshwar industrial corridors, Airsol fabricates HEPA terminal housings, double-skin AHUs, fume scrubbers and process ventilation in Ahmedabad—backed by completed industrial kitchen exhaust & fresh air execution in Vapi.",
    sections: [
      {
        heading: "Cleanroom and process air systems built for GIDC facilities",
        paragraphs: [
          "Pharmaceutical API units, formulation blocks and chemical process plants along the South Gujarat belt rely on cleanroom pressure cascades, terminal HEPA filtration, corrosion-resistant exhaust ductwork and fume scrubbing built to handle demanding operating hours.",
          "Operating as a cleanroom manufacturer in Vapi Ankleshwar supply lines from our ISO 9001:2015 certified facility in Ahmedabad, Airsol engineers and builds double-skin AHUs, terminal HEPA filter housings, cleanroom air showers, chemical wet scrubbers and FRP/SS ducting tailored to room data sheets and static-pressure calculations.",
        ],
      },
      {
        heading: "Completed Vapi plant delivery and Ankleshwar equipment coverage",
        paragraphs: [
          "In Vapi, Airsol completed industrial kitchen exhaust and balanced fresh-air make-up ventilation for Cropnosys India Pvt. Ltd's manufacturing plant. Across Gujarat's industrial chemical sector, we also engineered a continuous 24/7 mega-kitchen system for Gujarat Fluorochemicals (GFL-2).",
          "For Ankleshwar GIDC projects, Airsol supplies factory-built cleanroom AHUs, HEPA filtration modules, dust collectors and ventilation systems directly from Ahmedabad to customer drawings—with no completed Ankleshwar installation claimed until published in our project portfolio.",
        ],
      },
    ],
    industrySlugs: ["pharmaceutical-healthcare", "manufacturing", "food-processing"],
    productSlugs: [
      "hepa-filtration",
      "air-handling-units",
      "cleanroom-air-shower",
      "scrubber-systems",
      "centrifugal-blowers",
      "hvac-ducting",
    ],
    serviceSlugs: ["cleanroom-hvac", "industrial-ventilation", "dust-fume-extraction", "commercial-kitchen-exhaust"],
    projectSlugs: ["cropnosys-india", "gujarat-fluorochemicals-gfl2"],
    quoteProjectType: "cleanroom",
    quoteSubject: "Vapi & Ankleshwar cleanroom and industrial HVAC",
    faqs: [
      {
        q: "Does Airsol manufacture cleanroom AHUs and HEPA filtration for Vapi and Ankleshwar?",
        a: "Yes. We manufacture double-skin AHUs, HEPA terminal housings, laminar units and cleanroom air showers in our Ahmedabad facility and supply them to pharmaceutical and process plants across Vapi and Ankleshwar GIDC.",
      },
      {
        q: "Has Airsol completed projects in Vapi or Ankleshwar?",
        a: "Our published portfolio confirms completed industrial kitchen exhaust and fresh-air ventilation work for Cropnosys India Pvt. Ltd in Vapi, Gujarat. We supply equipment and engineering support to Ankleshwar projects, while not yet listing a completed installation inside Ankleshwar.",
      },
      {
        q: "Can Airsol supply fume scrubbers and chemical exhaust systems for South Gujarat plants?",
        a: "Yes. We fabricate wet and dry scrubbers, FRP-lined and stainless steel ducting, and centrifugal blowers sized for corrosive process exhaust and dusty environments.",
      },
    ],
  },
  {
    slug: "surat",
    name: "Surat",
    short: "Surat",
    regionLabel: "South Gujarat Textile, Diamond & Commercial Hub",
    published: false,
    seoTitle: "HVAC Manufacturer & Contractor in Surat | Airsol",
    metaDescription: "Unpublished planned page for Surat.",
    h1: "HVAC systems in Surat",
    summary: "Planned regional page for Surat (awaiting local project proof).",
    sections: [],
    industrySlugs: ["manufacturing", "commercial-buildings", "hotels-restaurants"],
    productSlugs: ["air-handling-units", "air-washers-tfa", "hvac-ducting", "centrifugal-blowers"],
    serviceSlugs: ["industrial-ventilation", "commercial-kitchen-exhaust", "hvac-contracting-installation"],
    projectSlugs: [],
    quoteProjectType: "industrial-ventilation",
    quoteSubject: "Surat HVAC",
    faqs: [],
    proofNeeded: {
      projects: "At least 1-2 completed Surat HVAC, air washer, or kitchen exhaust installations added to content/projects.ts.",
      customers: "Approved client names/case details in Surat (e.g., textile mills, diamond workshops, hospitals, or hospitality).",
      serviceCoverage: "Confirmed installation/AMC dispatch scope and typical service coverage terms for Surat.",
      photos: "Authentic project photos or client logos approved for Surat showcase.",
    },
  },
  {
    slug: "vadodara",
    name: "Vadodara",
    short: "Vadodara",
    regionLabel: "Central Gujarat Pharma, Engineering & Process Belt",
    published: false,
    seoTitle: "HVAC Manufacturer & Contractor in Vadodara | Airsol",
    metaDescription: "Unpublished planned page for Vadodara.",
    h1: "HVAC systems in Vadodara",
    summary: "Planned regional page for Vadodara (awaiting local project proof).",
    sections: [],
    industrySlugs: ["pharmaceutical-healthcare", "manufacturing", "warehousing-logistics"],
    productSlugs: ["air-handling-units", "hepa-filtration", "hvac-ducting", "mist-collectors"],
    serviceSlugs: ["cleanroom-hvac", "industrial-ventilation", "dust-fume-extraction"],
    projectSlugs: [],
    quoteProjectType: "cleanroom",
    quoteSubject: "Vadodara HVAC",
    faqs: [],
    proofNeeded: {
      projects: "At least 1-2 completed Vadodara / Savli / Waghodia GIDC projects added to content/projects.ts.",
      customers: "Approved customer names or sector references in Vadodara.",
      serviceCoverage: "Confirmed installation, commissioning, and AMC coverage for Vadodara.",
      photos: "Authentic site installation or equipment photos from Vadodara.",
    },
  },
  {
    slug: "rajkot",
    name: "Rajkot",
    short: "Rajkot",
    regionLabel: "Saurashtra Foundry, Machine Tool & Industrial Hub",
    published: false,
    seoTitle: "HVAC Manufacturer & Contractor in Rajkot | Airsol",
    metaDescription: "Unpublished planned page for Rajkot.",
    h1: "HVAC systems in Rajkot",
    summary: "Planned regional page for Rajkot (awaiting local project proof).",
    sections: [],
    industrySlugs: ["manufacturing", "food-processing", "warehousing-logistics"],
    productSlugs: ["centrifugal-blowers", "mist-collectors", "axial-fans", "hvac-ducting"],
    serviceSlugs: ["industrial-ventilation", "dust-fume-extraction", "hvac-contracting-installation"],
    projectSlugs: [],
    quoteProjectType: "industrial-ventilation",
    quoteSubject: "Rajkot HVAC",
    faqs: [],
    proofNeeded: {
      projects: "At least 1-2 completed Rajkot / Metoda / Shapar-Veraval industrial ventilation or dust extraction projects.",
      customers: "Approved customer references in Saurashtra.",
      serviceCoverage: "Confirmed installation and after-sales maintenance coverage for Rajkot.",
      photos: "Site installation photos or customer logos in Rajkot.",
    },
  },
];

export const GUJARAT_CITIES = ALL_GUJARAT_CITIES.filter((c) => c.published);
export const PLANNED_GUJARAT_CITIES = ALL_GUJARAT_CITIES.filter((c) => !c.published);
export const getGujaratCity = (slug: string) => GUJARAT_CITIES.find((c) => c.slug === slug);
