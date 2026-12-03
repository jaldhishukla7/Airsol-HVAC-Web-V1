import type { IconName } from "@/components/icons/hvac-icons";

/**
 * Projects and End-Consumer Clients.
 */

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
  plate?: "white" | "dark";
};

export type Sector = {
  id: string;
  label: string;
  icon: IconName;
  /** Industry page the sector links to. */
  industrySlug: string;
};

export const SECTORS: Sector[] = [
  { id: "healthcare", label: "Healthcare & Pharma", icon: "pharma", industrySlug: "pharmaceutical-healthcare" },
  { id: "industrial", label: "Industry", icon: "factory", industrySlug: "manufacturing" },
  { id: "psu", label: "PSU & Government", icon: "landmark", industrySlug: "commercial-buildings" },
  { id: "hospitality", label: "Hotels & Restaurants", icon: "hotel", industrySlug: "hotels-restaurants" },
  { id: "commercial", label: "Commercial & Real Estate", icon: "building", industrySlug: "commercial-buildings" },
];

export type Project = {
  slug: string;
  client: string;
  sector: Sector["id"];
  /** Short highlight shown on compact cards. */
  subtitle?: string;
  /** Only where the client has a single, well-known location. */
  location?: string;
  overview: string;
  featured?: boolean;
  year?: string;
  scope?: string[];
  equipment?: string[];
  designCriteria?: string[];
  outcome?: string;
  images?: ProjectImage[];
};

export const PROJECTS: Project[] = [
  // Healthcare & Pharma
  {
    slug: "brussels-laboratories",
    client: "Brussels Laboratories Pvt. Ltd",
    sector: "healthcare",
    subtitle: "AHU Maintenance, Cleanroom & Dust Collection",
    featured: true,
    images: [
      {
        src: "/images/projects/brussels-laboratories-real.jpg",
        alt: "Pharmaceutical cleanroom facility for Brussels Laboratories Pvt. Ltd",
        width: 1280,
        height: 961,
      },
    ],
    overview:
      "Brussels Laboratories Pvt. Ltd is a pharmaceutical manufacturing facility. Airsol delivered AHU maintenance, cleanroom HVAC provision, and a dedicated dust collection system engineered for granule and pharmaceutical production.",
    scope: [
      "AHU maintenance and scheduled performance servicing",
      "Cleanroom facility provision with controlled filtration and pressure",
      "Dust collection system installed for granule and pharma production",
    ],
    equipment: [
      "Air handling units (AHUs) and filtration stages",
      "Cleanroom HEPA air distribution",
      "Industrial dust collection system for granule & pharma lines",
    ],
    designCriteria: [
      "Granule and pharmaceutical production dust containment",
      "Controlled cleanroom environmental conditions",
    ],
  },
  {
    slug: "apollo-cvhf",
    client: "Apollo CVHF Heart Institute",
    sector: "healthcare",
    subtitle: "Cardiac Care Hospital HVAC",
    location: "Ahmedabad, Gujarat",
    featured: true,
    images: [
      {
        src: "/images/projects/apollo-cvhf-bing.webp",
        alt: "Apollo CVHF Heart Institute hospital building in Ahmedabad",
        width: 467,
        height: 428,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "Apollo CVHF Heart Institute is a cardiac care hospital. It is one of the healthcare facilities in Airsol's client portfolio, where clean, controlled air and reliable ventilation are part of patient care.",
  },
  {
    slug: "namostu-te-hospitals",
    client: "Namo'stu Te Hospitals",
    sector: "healthcare",
    subtitle: "Hospital Air Handling & Ventilation",
    images: [
      {
        src: "/images/projects/namostu-te-hospitals-bing.jpg",
        alt: "Namo'stu Te Hospitals facility entrance",
        width: 680,
        height: 453,
      },
    ],
    overview:
      "Namo'stu Te Hospitals is a healthcare client of Airsol. Hospitals need filtered supply air, controlled pressures between clean and dirty areas, and ventilation that runs reliably around the clock.",
  },

  // Industry
  {
    slug: "highly-electrical-appliance",
    client: "Highly Electrical Appliance India Pvt. Ltd",
    sector: "industrial",
    subtitle: "2,50,000 sq. ft. Ventilation & Machine Cleanroom",
    featured: true,
    images: [
      {
        src: "/images/projects/highly-banner2.jpg",
        alt: "Highly Electrical Appliance India Pvt. Ltd manufacturing facility",
        width: 1500,
        height: 866,
      },
    ],
    overview:
      "Highly Electrical Appliance India Pvt. Ltd operates a large-scale manufacturing and warehousing facility. Airsol engineered and set up the ventilation system across approx. 2,50,000 sq. ft. of manufacturing and warehouse space, along with a dedicated cleanroom for the machine area.",
    scope: [
      "Large-scale ventilation system for approx. 2,50,000 sq. ft. manufacturing and warehouse facility",
      "Dedicated cleanroom setup for precision machine area",
    ],
    designCriteria: [
      "Approx. 2,50,000 sq. ft. combined manufacturing & warehouse airflow coverage",
      "Controlled cleanroom environment for critical machine operations",
    ],
  },
  {
    slug: "cropnosys-india",
    client: "Cropnosys India Pvt. Ltd",
    sector: "industrial",
    subtitle: "Vapi Plant Kitchen Exhaust & Fresh Air",
    location: "Vapi, Gujarat",
    images: [
      {
        src: "/images/projects/cropnosys-hd.webp",
        alt: "Cropnosys India Pvt. Ltd official logo",
        width: 1718,
        height: 238,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "Cropnosys India Pvt. Ltd operates an industrial manufacturing plant in Vapi. Airsol set up the industrial kitchen exhaust and fresh air ventilation system at the Vapi plant to maintain safe, balanced airflow.",
    scope: [
      "Industrial kitchen exhaust system setup at the Vapi plant",
      "Fresh air supply and balanced make-up air ventilation",
    ],
  },
  {
    slug: "gujarat-fluorochemicals-gfl2",
    client: "Gujarat Fluorochemicals (GFL-2)",
    sector: "industrial",
    subtitle: "15,000 Pax/Day Round-the-Clock Kitchen System",
    location: "Gujarat",
    featured: true,
    images: [
      {
        src: "/images/projects/gujarat-fluorochemicals-gfl2-bing2.jpg",
        alt: "Gujarat Fluorochemicals Limited manufacturing complex",
        width: 1280,
        height: 720,
      },
    ],
    overview:
      "Gujarat Fluorochemicals (GFL-2) runs a mega, round-the-clock industrial kitchen serving 15,000 pax capacity per day. Airsol set up the heavy-duty industrial kitchen exhaust and fresh air system engineered for continuous 24/7 operation.",
    scope: [
      "Industrial kitchen exhaust system for mega round-the-clock canteen",
      "High-capacity fresh air supply system for continuous kitchen operation",
    ],
    designCriteria: [
      "15,000 pax per day meal service capacity",
      "Round-the-clock (24/7) continuous thermal and smoke extraction",
    ],
  },
  {
    slug: "aia-engineering",
    client: "AIA Engineering",
    sector: "industrial",
    subtitle: "Industrial Plant Ventilation",
    images: [
      {
        src: "/images/projects/aia-engineering-bing.jpg",
        alt: "AIA Engineering industrial plant facility",
        width: 576,
        height: 400,
      },
    ],
    overview:
      "AIA Engineering is an engineering and manufacturing company and an industrial client of Airsol. Manufacturing plants typically need heat removal, fresh-air supply, and dust and fume extraction at the source.",
  },

  // PSU & Government
  {
    slug: "indian-oil",
    client: "IOCL (Indian Oil Limited)",
    sector: "psu",
    subtitle: "Energy & Refinery PSU",
    featured: true,
    images: [
      {
        src: "/images/projects/indian-oil-hd.png",
        alt: "Indian Oil Corporation Limited emblem",
        width: 1280,
        height: 1530,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "IOCL (Indian Oil Limited) is one of India's flagship energy PSUs and a valued client of Airsol. Energy and industrial facilities demand ventilation and air management equipment that is robust, serviceable and selected for demanding operating conditions.",
  },
  {
    slug: "army-dhrangadhra-jaisalmer",
    client: "Indian Army (Dhrangadhra & Jaisalmer Unit)",
    sector: "psu",
    subtitle: "Defence Establishments",
    location: "Dhrangadhra & Jaisalmer",
    images: [
      {
        src: "/images/projects/army-dhrangadhra-jaisalmer.png",
        alt: "Indian Army emblem representing Dhrangadhra & Jaisalmer units",
        width: 960,
        height: 961,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "Airsol has served Indian Army establishments at the Dhrangadhra and Jaisalmer units, providing dependable ventilation and air management systems engineered for harsh climatic conditions.",
  },
  {
    slug: "ongc-mehsana",
    client: "ONGC Mehsana",
    sector: "psu",
    subtitle: "Oil & Natural Gas PSU",
    location: "Mehsana, Gujarat",
    images: [
      {
        src: "/images/projects/ongc-mehsana.jpg",
        alt: "ONGC (Oil and Natural Gas Corporation) campus",
        width: 1280,
        height: 720,
      },
    ],
    overview:
      "Oil and Natural Gas Corporation (ONGC) Mehsana asset is a major PSU energy establishment in Airsol's portfolio, requiring reliable industrial ventilation and HVAC engineering.",
  },
  {
    slug: "government-of-gujarat",
    client: "Government of Gujarat",
    sector: "psu",
    subtitle: "State Government Infrastructure",
    location: "Gujarat",
    images: [
      {
        src: "/images/projects/government-of-gujarat-hd.png",
        alt: "State Emblem of India representing Government of Gujarat",
        width: 1280,
        height: 2040,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "Airsol executes HVAC, air handling and ventilation projects for Government of Gujarat departments and public institutional buildings.",
  },
  {
    slug: "gandhinagar-municipal-corporation",
    client: "Gandhinagar Municipal Corporation",
    sector: "psu",
    subtitle: "Civic & Municipal Facilities",
    location: "Gandhinagar, Gujarat",
    images: [
      {
        src: "/images/projects/gandhinagar-municipal-corporation-hd.png",
        alt: "Gandhinagar Municipal Corporation official emblem",
        width: 500,
        height: 293,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "Gandhinagar Municipal Corporation is a public sector civic client of Airsol, supported with engineered ventilation, ducting and air-management systems for municipal facilities.",
  },
  {
    slug: "indian-railways",
    client: "Indian Railways",
    sector: "psu",
    subtitle: "National Rail Infrastructure",
    images: [
      {
        src: "/images/projects/indian-railways.jpg",
        alt: "Indian Railways official crest",
        width: 447,
        height: 447,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "Indian Railways is a national PSU client in Airsol's portfolio, supported with robust ventilation, air handling and HVAC contracting solutions.",
  },
  {
    slug: "irctc",
    client: "IRCTC",
    sector: "psu",
    subtitle: "Railway Catering & Hospitality PSU",
    images: [
      {
        src: "/images/projects/irctc-fallback-hd.png",
        alt: "IRCTC official logo",
        width: 3840,
        height: 2160,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "Indian Railway Catering and Tourism Corporation (IRCTC) is a PSU client of Airsol, requiring commercial kitchen exhaust, fresh air and ventilation systems built for high-volume service.",
  },
  {
    slug: "sai-gandhinagar",
    client: "SAI (Sports Authority of India - Gandhinagar)",
    sector: "psu",
    subtitle: "National Sports Training Centre",
    location: "Gandhinagar, Gujarat",
    images: [
      {
        src: "/images/projects/sai-gandhinagar.jpg",
        alt: "Sports Authority of India athletic stadium facility",
        width: 536,
        height: 373,
      },
    ],
    overview:
      "Sports Authority of India (SAI) Gandhinagar is an institutional PSU client of Airsol, where HVAC, fresh air and ventilation support athletic training and residential facilities.",
  },

  // Hotels & Restaurants
  {
    slug: "club-mahindra",
    client: "Club Mahindra",
    sector: "hospitality",
    subtitle: "Resorts & Hospitality",
    featured: true,
    images: [
      {
        src: "/images/projects/club-mahindra.jpg",
        alt: "Club Mahindra Resort property",
        width: 739,
        height: 415,
      },
    ],
    overview:
      "Club Mahindra is a leisure and resort brand and a hospitality client of Airsol. Resorts combine guest comfort, kitchen ventilation and back-of-house systems that must work quietly and reliably.",
  },
  {
    slug: "one8",
    client: "One8",
    sector: "hospitality",
    subtitle: "Brand owned by Virat Kohli",
    featured: true,
    images: [
      {
        src: "/images/projects/one8-real.jpg",
        alt: "One8 Commune hospitality and dining venue",
        width: 452,
        height: 678,
        fit: "contain",
        plate: "dark",
      },
    ],
    overview:
      "One8 is a flagship hospitality and dining brand owned by Virat Kohli. Airsol delivered commercial kitchen exhaust and fresh-air ventilation tailored for high-volume dining and live kitchen service.",
  },
  {
    slug: "the-secret-kitchen",
    client: "The Secret Kitchen",
    sector: "hospitality",
    subtitle: "Founded by Chef Aanal Kotak",
    images: [
      {
        src: "/images/projects/the-secret-kitchen-real.jpg",
        alt: "The Secret Kitchen restaurant culinary presentation",
        width: 516,
        height: 387,
      },
    ],
    overview:
      "The Secret Kitchen is a celebrated dining brand founded by Chef Aanal Kotak. Airsol engineered kitchen exhaust and fresh-air ventilation to keep the kitchen cool and dining spaces odour-free.",
  },
  {
    slug: "bhagwati-sweets-mart-patan",
    client: "Bhagwati Sweets Mart - Patan",
    sector: "hospitality",
    subtitle: "Renowned for Dewda · Patan, Gujarat",
    location: "Patan, Gujarat",
    images: [
      {
        src: "/images/projects/bhagwati-sweets-mart-patan-real.jpg",
        alt: "Bhagwati Sweet Mart brand badge",
        width: 447,
        height: 447,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "Bhagwati Sweets Mart in Patan is a renowned brand famous for authentic Dewda across Patan district, Gujarat. Airsol provided commercial kitchen exhaust and fresh-air ventilation suited for continuous high-heat sweet preparation.",
  },
  {
    slug: "kensville-golf-country-club",
    client: "Kensville Golf and Country Club",
    sector: "hospitality",
    subtitle: "Golf & Leisure Destination",
    location: "Ahmedabad, Gujarat",
    images: [
      {
        src: "/images/projects/kensville-golf-country-club-real.jpg",
        alt: "Golf and country club greens and hospitality landscape",
        width: 547,
        height: 365,
      },
    ],
    overview:
      "Kensville Golf and Country Club is a golf and leisure destination and a hospitality client of Airsol, with the dining, banquet and guest areas that demand good kitchen exhaust and fresh-air design.",
  },
  {
    slug: "ninis-kitchen",
    client: "Nini's Kitchen",
    sector: "hospitality",
    subtitle: "Fine Dining & Café Chain",
    images: [
      {
        src: "/images/projects/ninis-kitchen-real.jpg",
        alt: "Contemporary café and fine-dining restaurant interior",
        width: 506,
        height: 395,
      },
    ],
    overview:
      "Nini's Kitchen is a leading hospitality client of Airsol. Restaurants need balanced kitchen exhaust and make-up air that keeps the cooking line comfortable and dining areas free of smoke and odour.",
  },
  {
    slug: "niro-by-ninis",
    client: "Niro by Nini's",
    sector: "hospitality",
    subtitle: "Dining & Hospitality",
    images: [
      {
        src: "/images/projects/niro-by-ninis-hd.jpg",
        alt: "Niro by Nini's specialty beverage",
        width: 1639,
        height: 2048,
        fit: "contain",
        plate: "dark",
      },
    ],
    overview:
      "Niro by Nini's is a food and hospitality client of Airsol. Cafés and restaurants need kitchen ventilation that keeps cooking areas workable and dining areas free of kitchen smells.",
  },
  {
    slug: "barbeque-culture",
    client: "Barbeque Culture",
    sector: "hospitality",
    subtitle: "Live-Grill Dining",
    images: [
      {
        src: "/images/projects/barbeque-culture-real.jpg",
        alt: "Grilled skewers and live barbecue dining platter",
        width: 638,
        height: 480,
      },
    ],
    overview:
      "Barbeque Culture is a live-grill and barbeque restaurant client of Airsol, requiring high-capacity smoke extraction, hood exhaust and balanced make-up air.",
  },
  {
    slug: "rustic-rays",
    client: "Rustic Rays",
    sector: "hospitality",
    subtitle: "Restaurant & Café",
    images: [
      {
        src: "/images/projects/rustic-rays-real.jpg",
        alt: "Warm brick-and-wood café dining interior",
        width: 398,
        height: 502,
        fit: "contain",
        plate: "dark",
      },
    ],
    overview:
      "Rustic Rays is a restaurant client of Airsol, equipped with commercial kitchen exhaust and fresh-air ventilation engineered for smooth kitchen and dining operation.",
  },
  {
    slug: "kiwa-by-rustic-rays",
    client: "Kiwa by Rustic Rays",
    sector: "hospitality",
    subtitle: "Specialty Dining by Rustic Rays",
    images: [
      {
        src: "/images/projects/kiwa-real.png",
        alt: "Kiwa by Rustic Rays hospitality interiors",
        width: 1024,
        height: 402,
        fit: "contain",
        plate: "dark",
      },
    ],
    overview:
      "Kiwa by Rustic Rays is a specialty dining venue by Rustic Rays and a hospitality client of Airsol, featuring balanced exhaust and fresh-air systems.",
  },
  {
    slug: "realbite",
    client: "Realbite",
    sector: "hospitality",
    subtitle: "Food & Hospitality",
    images: [
      {
        src: "/images/projects/realbite-bing2.png",
        alt: "Real Bites brand emblem",
        width: 450,
        height: 444,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "Realbite is a food-service client of Airsol, supported with stainless steel kitchen exhaust hoods, blowers and make-up air ventilation.",
  },
  {
    slug: "poptos",
    client: "Poptos",
    sector: "hospitality",
    subtitle: "Café & QSR Dining",
    images: [
      {
        src: "/images/projects/poptos-bing.jpg",
        alt: "Poptos café and dining interior",
        width: 480,
        height: 640,
        fit: "contain",
        plate: "dark",
      },
    ],
    overview:
      "Poptos is a café and restaurant brand in Airsol's hospitality portfolio, engineered for effective kitchen heat, smoke and odour extraction.",
  },
  {
    slug: "papa-louies-pizza",
    client: "Papa Louie's Pizza",
    sector: "hospitality",
    subtitle: "Pizzeria & QSR Kitchen",
    images: [
      {
        src: "/images/projects/papa-louies-pizza-real.jpg",
        alt: "Papa Louie's Pizza dining interior",
        width: 506,
        height: 395,
      },
    ],
    overview:
      "Papa Louie's Pizza is a pizzeria client of Airsol, equipped with oven exhaust extraction and fresh-air supply for comfortable kitchen temperatures.",
  },
  {
    slug: "us-pizza",
    client: "US Pizza",
    sector: "hospitality",
    subtitle: "Pizza Restaurant Chain",
    images: [
      {
        src: "/images/projects/us-pizza-real.jpg",
        alt: "U.S. Pizza brand banner",
        width: 738,
        height: 258,
        fit: "contain",
        plate: "dark",
      },
    ],
    overview:
      "US Pizza is a pizza restaurant chain in Airsol's client portfolio, supported with commercial kitchen exhaust and heat-removal ventilation.",
  },
  {
    slug: "torritos",
    client: "Torritos",
    sector: "hospitality",
    subtitle: "Restaurant & Kitchen",
    images: [
      {
        src: "/images/projects/torritos-real.jpg",
        alt: "Torritos restaurant exterior",
        width: 399,
        height: 501,
        fit: "contain",
        plate: "dark",
      },
    ],
    overview:
      "Torritos is a restaurant client of Airsol, with commercial kitchen exhaust hoods, ducting and balanced fresh-air ventilation.",
  },
  {
    slug: "hotel-dakshinayan",
    client: "Hotel Dakshinayan",
    sector: "hospitality",
    subtitle: "Hotel & Hospitality",
    images: [
      {
        src: "/images/projects/hotel-dakshinayan-bing.png",
        alt: "Dakshinayan Restaurant logo",
        width: 554,
        height: 554,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "Hotel Dakshinayan is a hospitality client of Airsol. Hotels need kitchen exhaust and make-up air in the back of house, and fresh air and comfortable conditions in guest areas.",
  },
  {
    slug: "hotel-saffron",
    client: "Hotel Saffron",
    sector: "hospitality",
    subtitle: "Hotel & Banquets",
    images: [
      {
        src: "/images/projects/hotel-saffron-hd.png",
        alt: "Hotel Saffron official brand logo",
        width: 972,
        height: 242,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "Hotel Saffron is a hospitality client of Airsol. Hotel kitchens and banquet areas swing between light and heavy loads, so exhaust and fresh-air systems have to be sized for the busiest service.",
  },
  {
    slug: "the-biryani-legend",
    client: "The Biryani Legend",
    sector: "hospitality",
    subtitle: "Restaurant Kitchens",
    images: [
      {
        src: "/images/projects/the-biryani-legend-bing.jpg",
        alt: "The Biryani Legend signature biryani platter",
        width: 447,
        height: 447,
        fit: "contain",
        plate: "dark",
      },
    ],
    overview:
      "The Biryani Legend is a restaurant client of Airsol. Restaurant kitchens produce heat, smoke and grease all service long, which a well-designed hood, exhaust and make-up air system has to remove.",
  },

  // Commercial & Real Estate
  {
    slug: "adani-shantigram",
    client: "Adani Shantigram",
    sector: "commercial",
    subtitle: "Integrated Township",
    location: "Ahmedabad, Gujarat",
    featured: true,
    images: [
      {
        src: "/images/general/commercial-office.webp",
        alt: "Modern commercial real-estate building exterior",
        width: 986,
        height: 657,
      },
    ],
    overview:
      "Adani Shantigram is a large integrated township development. It is one of the commercial and real-estate clients in Airsol's portfolio, where air handling, ducting and ventilation must be coordinated with every other building service.",
  },
  {
    slug: "jumbo-group-africa",
    client: "Jumbo Group - Africa",
    sector: "commercial",
    subtitle: "International Commercial & Industrial",
    location: "Africa",
    featured: true,
    images: [
      {
        src: "/images/projects/jumbo-group-africa.jpg",
        alt: "Jumbo Group corporate logo",
        width: 4601,
        height: 497,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "Jumbo Group - Africa is an international commercial and industrial client of Airsol, supported with custom-manufactured HVAC, air handling and ventilation solutions.",
  },
  {
    slug: "modern-group-uganda",
    client: "Modern Group - Uganda, Africa",
    sector: "commercial",
    subtitle: "East Africa Industrial & Commercial",
    location: "Uganda, Africa",
    images: [
      {
        src: "/images/projects/modern-group-uganda-real.jpg",
        alt: "Modern Group Uganda leadership",
        width: 1920,
        height: 640,
        fit: "contain",
        plate: "dark",
      },
    ],
    overview:
      "Modern Group in Uganda, Africa is an international client of Airsol, served with engineered HVAC, air handling and industrial ventilation equipment.",
  },
  {
    slug: "balaji-buildcon",
    client: "Balaji Buildcon",
    sector: "commercial",
    subtitle: "Commercial & Real Estate",
    images: [
      {
        src: "/images/projects/balaji-buildcon-bing.jpg",
        alt: "Balaji Buildcon brand emblem",
        width: 200,
        height: 200,
        fit: "contain",
        plate: "white",
      },
    ],
    overview:
      "Balaji Buildcon is a commercial and real-estate client of Airsol, where HVAC ducting, fresh air and building ventilation systems are integrated cleanly with architectural and MEP services.",
  },
];

/**
 * Real site photos from the previous website. Which client each shows is
 * TODO_CONFIRM, so they are shown as a general gallery without attribution.
 */
export const SITE_PHOTOS: ProjectImage[] = [
  { src: "/images/work/site-1.webp", alt: "Rooftop air handling units connected to insulated supply ductwork", width: 720, height: 406 },
  { src: "/images/work/site-6.webp", alt: "Plant room with an air handling unit and chilled-water piping", width: 1024, height: 461 },
  { src: "/images/work/site-3.webp", alt: "Commercial kitchen with stainless steel exhaust hoods over the cooking line", width: 1024, height: 768 },
  { src: "/images/work/site-8.webp", alt: "Centrifugal exhaust blower with galvanised ducting on a rooftop", width: 768, height: 1024 },
  { src: "/images/work/site-2.webp", alt: "Louvred ventilation units mounted on a rooftop frame", width: 576, height: 1024 },
  { src: "/images/work/site-7.webp", alt: "Portable axial ventilation fan on a steel stand", width: 492, height: 566 },
  { src: "/images/work/site-4.webp", alt: "Restaurant dining area with ceiling-mounted air distribution", width: 768, height: 1024 },
  { src: "/images/work/site-5.webp", alt: "Rooftop ductwork and ventilation equipment against the skyline", width: 720, height: 960 },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const getSector = (id: string) => SECTORS.find((s) => s.id === id)!;
