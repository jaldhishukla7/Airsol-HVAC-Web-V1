import type { IconName } from "@/components/icons/hvac-icons";

/**
 * Projects and End-Consumer Clients.
 */

export type ProjectImage = { src: string; alt: string; width: number; height: number };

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
    overview:
      "Apollo CVHF Heart Institute is a cardiac care hospital. It is one of the healthcare facilities in Airsol's client portfolio, where clean, controlled air and reliable ventilation are part of patient care.",
  },
  {
    slug: "namostu-te-hospitals",
    client: "Namo'stu Te Hospitals",
    sector: "healthcare",
    subtitle: "Hospital Air Handling & Ventilation",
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
    overview:
      "IOCL (Indian Oil Limited) is one of India's flagship energy PSUs and a valued client of Airsol. Energy and industrial facilities demand ventilation and air management equipment that is robust, serviceable and selected for demanding operating conditions.",
  },
  {
    slug: "army-dhrangadhra-jaisalmer",
    client: "Indian Army (Dhrangadhra & Jaisalmer Unit)",
    sector: "psu",
    subtitle: "Defence Establishments",
    location: "Dhrangadhra & Jaisalmer",
    overview:
      "Airsol has served Indian Army establishments at the Dhrangadhra and Jaisalmer units, providing dependable ventilation and air management systems engineered for harsh climatic conditions.",
  },
  {
    slug: "ongc-mehsana",
    client: "ONGC Mehsana",
    sector: "psu",
    subtitle: "Oil & Natural Gas PSU",
    location: "Mehsana, Gujarat",
    overview:
      "Oil and Natural Gas Corporation (ONGC) Mehsana asset is a major PSU energy establishment in Airsol's portfolio, requiring reliable industrial ventilation and HVAC engineering.",
  },
  {
    slug: "government-of-gujarat",
    client: "Government of Gujarat",
    sector: "psu",
    subtitle: "State Government Infrastructure",
    location: "Gujarat",
    overview:
      "Airsol executes HVAC, air handling and ventilation projects for Government of Gujarat departments and public institutional buildings.",
  },
  {
    slug: "gandhinagar-municipal-corporation",
    client: "Gandhinagar Municipal Corporation",
    sector: "psu",
    subtitle: "Civic & Municipal Facilities",
    location: "Gandhinagar, Gujarat",
    overview:
      "Gandhinagar Municipal Corporation is a public sector civic client of Airsol, supported with engineered ventilation, ducting and air-management systems for municipal facilities.",
  },
  {
    slug: "indian-railways",
    client: "Indian Railways",
    sector: "psu",
    subtitle: "National Rail Infrastructure",
    overview:
      "Indian Railways is a national PSU client in Airsol's portfolio, supported with robust ventilation, air handling and HVAC contracting solutions.",
  },
  {
    slug: "irctc",
    client: "IRCTC",
    sector: "psu",
    subtitle: "Railway Catering & Hospitality PSU",
    overview:
      "Indian Railway Catering and Tourism Corporation (IRCTC) is a PSU client of Airsol, requiring commercial kitchen exhaust, fresh air and ventilation systems built for high-volume service.",
  },
  {
    slug: "sai-gandhinagar",
    client: "SAI (Sports Authority of India - Gandhinagar)",
    sector: "psu",
    subtitle: "National Sports Training Centre",
    location: "Gandhinagar, Gujarat",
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
    overview:
      "Club Mahindra is a leisure and resort brand and a hospitality client of Airsol. Resorts combine guest comfort, kitchen ventilation and back-of-house systems that must work quietly and reliably.",
  },
  {
    slug: "one8",
    client: "One8",
    sector: "hospitality",
    subtitle: "Brand owned by Virat Kohli",
    featured: true,
    overview:
      "One8 is a flagship hospitality and dining brand owned by Virat Kohli. Airsol delivered commercial kitchen exhaust and fresh-air ventilation tailored for high-volume dining and live kitchen service.",
  },
  {
    slug: "the-secret-kitchen",
    client: "The Secret Kitchen",
    sector: "hospitality",
    subtitle: "Founded by Chef Aanal Kotak",
    overview:
      "The Secret Kitchen is a celebrated dining brand founded by Chef Aanal Kotak. Airsol engineered kitchen exhaust and fresh-air ventilation to keep the kitchen cool and dining spaces odour-free.",
  },
  {
    slug: "bhagwati-sweets-mart-patan",
    client: "Bhagwati Sweets Mart - Patan",
    sector: "hospitality",
    subtitle: "Renowned for Dewda · Patan, Gujarat",
    location: "Patan, Gujarat",
    overview:
      "Bhagwati Sweets Mart in Patan is a renowned brand famous for authentic Dewda across Patan district, Gujarat. Airsol provided commercial kitchen exhaust and fresh-air ventilation suited for continuous high-heat sweet preparation.",
  },
  {
    slug: "kensville-golf-country-club",
    client: "Kensville Golf and Country Club",
    sector: "hospitality",
    subtitle: "Golf & Leisure Destination",
    location: "Ahmedabad, Gujarat",
    overview:
      "Kensville Golf and Country Club is a golf and leisure destination and a hospitality client of Airsol, with the dining, banquet and guest areas that demand good kitchen exhaust and fresh-air design.",
  },
  {
    slug: "ninis-kitchen",
    client: "Nini's Kitchen",
    sector: "hospitality",
    subtitle: "Fine Dining & Café Chain",
    overview:
      "Nini's Kitchen is a leading hospitality client of Airsol. Restaurants need balanced kitchen exhaust and make-up air that keeps the cooking line comfortable and dining areas free of smoke and odour.",
  },
  {
    slug: "niro-by-ninis",
    client: "Niro by Nini's",
    sector: "hospitality",
    subtitle: "Dining & Hospitality",
    overview:
      "Niro by Nini's is a food and hospitality client of Airsol. Cafés and restaurants need kitchen ventilation that keeps cooking areas workable and dining areas free of kitchen smells.",
  },
  {
    slug: "barbeque-culture",
    client: "Barbeque Culture",
    sector: "hospitality",
    subtitle: "Live-Grill Dining",
    overview:
      "Barbeque Culture is a live-grill and barbeque restaurant client of Airsol, requiring high-capacity smoke extraction, hood exhaust and balanced make-up air.",
  },
  {
    slug: "rustic-rays",
    client: "Rustic Rays",
    sector: "hospitality",
    subtitle: "Restaurant & Café",
    overview:
      "Rustic Rays is a restaurant client of Airsol, equipped with commercial kitchen exhaust and fresh-air ventilation engineered for smooth kitchen and dining operation.",
  },
  {
    slug: "kiwa-by-rustic-rays",
    client: "Kiwa by Rustic Rays",
    sector: "hospitality",
    subtitle: "Specialty Dining by Rustic Rays",
    overview:
      "Kiwa by Rustic Rays is a specialty dining venue by Rustic Rays and a hospitality client of Airsol, featuring balanced exhaust and fresh-air systems.",
  },
  {
    slug: "realbite",
    client: "Realbite",
    sector: "hospitality",
    subtitle: "Food & Hospitality",
    overview:
      "Realbite is a food-service client of Airsol, supported with stainless steel kitchen exhaust hoods, blowers and make-up air ventilation.",
  },
  {
    slug: "poptos",
    client: "Poptos",
    sector: "hospitality",
    subtitle: "Café & QSR Dining",
    overview:
      "Poptos is a café and restaurant brand in Airsol's hospitality portfolio, engineered for effective kitchen heat, smoke and odour extraction.",
  },
  {
    slug: "papa-louies-pizza",
    client: "Papa Louie's Pizza",
    sector: "hospitality",
    subtitle: "Pizzeria & QSR Kitchen",
    overview:
      "Papa Louie's Pizza is a pizzeria client of Airsol, equipped with oven exhaust extraction and fresh-air supply for comfortable kitchen temperatures.",
  },
  {
    slug: "us-pizza",
    client: "US Pizza",
    sector: "hospitality",
    subtitle: "Pizza Restaurant Chain",
    overview:
      "US Pizza is a pizza restaurant chain in Airsol's client portfolio, supported with commercial kitchen exhaust and heat-removal ventilation.",
  },
  {
    slug: "torritos",
    client: "Torritos",
    sector: "hospitality",
    subtitle: "Restaurant & Kitchen",
    overview:
      "Torritos is a restaurant client of Airsol, with commercial kitchen exhaust hoods, ducting and balanced fresh-air ventilation.",
  },
  {
    slug: "hotel-dakshinayan",
    client: "Hotel Dakshinayan",
    sector: "hospitality",
    subtitle: "Hotel & Hospitality",
    overview:
      "Hotel Dakshinayan is a hospitality client of Airsol. Hotels need kitchen exhaust and make-up air in the back of house, and fresh air and comfortable conditions in guest areas.",
  },
  {
    slug: "hotel-saffron",
    client: "Hotel Saffron",
    sector: "hospitality",
    subtitle: "Hotel & Banquets",
    overview:
      "Hotel Saffron is a hospitality client of Airsol. Hotel kitchens and banquet areas swing between light and heavy loads, so exhaust and fresh-air systems have to be sized for the busiest service.",
  },
  {
    slug: "the-biryani-legend",
    client: "The Biryani Legend",
    sector: "hospitality",
    subtitle: "Restaurant Kitchens",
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
    overview:
      "Jumbo Group - Africa is an international commercial and industrial client of Airsol, supported with custom-manufactured HVAC, air handling and ventilation solutions.",
  },
  {
    slug: "modern-group-uganda",
    client: "Modern Group - Uganda, Africa",
    sector: "commercial",
    subtitle: "East Africa Industrial & Commercial",
    location: "Uganda, Africa",
    overview:
      "Modern Group in Uganda, Africa is an international client of Airsol, served with engineered HVAC, air handling and industrial ventilation equipment.",
  },
  {
    slug: "balaji-buildcon",
    client: "Balaji Buildcon",
    sector: "commercial",
    subtitle: "Commercial & Real Estate",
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
