import type { DetailPage } from "./types";

/**
 * Product pages. Copy describes what Airsol manufactures and how units are
 * engineered. No capacities, certifications or performance figures are
 * stated; those come from project-specific selections.
 */
export const PRODUCTS: DetailPage[] = [
  {
    slug: "air-handling-units",
    name: "Air Handling Units (AHU)",
    short: "Air handling units",
    icon: "ahu",
    seoTitle: "AHU Manufacturer in Ahmedabad | Airsol",
    metaDescription:
      "We manufacture custom single-skin and double-skin Air Handling Units (AHUs) in Ahmedabad for pharmaceutical, commercial and industrial HVAC projects.",
    h1: "Air handling units, built to your airflow and filtration brief",
    summary:
      "Double-skin and single-skin AHUs configured section by section, from fresh-air mixing to final filtration, for comfort, process and cleanroom applications.",
    directAnswer:
      "We manufacture custom single-skin and double-skin Air Handling Units (AHUs) at our facility in Ahmedabad, Gujarat for commercial, industrial and pharmaceutical applications. Each unit is fabricated to approved general arrangement drawings, airflow, external static pressure and filtration briefs.",
    image: { src: "/images/products/ahu-rooftop.webp", alt: "Modular air handling units installed on a building rooftop" },
    quoteProjectType: "ahu",
    sections: [
      {
        heading: "How we configure an AHU",
        paragraphs: [
          "An air handling unit is the part of an HVAC system that conditions air and moves it through the ductwork. It filters, cools or heats, and sometimes dehumidifies the air before a fan pushes it to the rooms it serves. Because every building asks something different of that air, we do not start from a catalogue model. We start from the application: what the space is used for, how much air it needs, what the air must be cleaned of, and what the ducted system will resist.",
          "From those inputs we arrange the sections in the order the air will meet them. A typical sequence is a mixing box for return and fresh air, a pre-filter, a fine filter, a cooling coil with a drain pan, an optional heating coil, the fan section and, where the brief calls for it, a terminal HEPA stage. Each section is drawn into a general arrangement drawing that you approve before fabrication begins.",
        ],
      },
      {
        heading: "Selecting the fan and coil",
        paragraphs: [
          "Two numbers decide most of an AHU's selection: the airflow it must deliver and the external static pressure of the duct system downstream. We take both from the design, add the internal losses of the filters and coils at their dirty condition, and select a fan that runs near its efficient operating point at that duty rather than at the edge of its curve.",
          "Coil selection follows the cooling or heating load, the entering air conditions and the chilled-water or refrigerant supply available on site. For pharmaceutical and process areas, where humidity matters as much as temperature, we check the coil's latent capacity and the face velocity across it so that condensate is carried to the drain pan and not into the airstream.",
        ],
      },
      {
        heading: "Construction details that matter on site",
        paragraphs: [
          "Panels, framework and access doors are chosen for the environment the unit will live in, whether that is a plant room, a rooftop or a process floor. Inspection and service access is planned in from the drawing stage so that filters can be changed and coils cleaned without dismantling the casing. Leakage, insulation thickness and the finish of internal surfaces are specified to match your project standard.",
          "After dispatch, our installation team can set, connect and commission the unit, measure delivered airflow and pressure drops, and hand over the readings with the as-installed drawings.",
        ],
      },
    ],
    specs: [
      { label: "Construction", value: "Single-skin or double-skin panels, per project specification" },
      { label: "Typical sections", value: "Mixing box, pre-filter, fine filter, cooling coil, heating coil, fan, HEPA terminal stage" },
      { label: "Fan", value: "Selected for the design airflow and total static pressure" },
      { label: "Coils", value: "Chilled water, hot water or DX, sized to the project load" },
      { label: "Filtration", value: "Staged filtration up to HEPA, as the application requires" },
      { label: "Access", value: "Hinged inspection doors and removable filter frames" },
      { label: "Drawings", value: "General arrangement drawing issued for approval before fabrication" },
    ],
    materialsScope: {
      inHouse: [
        "Casing panels, structural framing and access doors",
        "Filter frames, mixing boxes, plenums and drain pans",
        "Sectional unit assembly and workmanship inspection",
      ],
      boughtIn: [
        "Motors, fan/blower assemblies and variable frequency drives (VFDs)",
        "Cooling/heating coils, pre-filters, fine filters and HEPA filter media",
        "Dampers, actuators, gauges and electrical switchgear",
      ],
      note: "Final panel materials, insulation thickness and bought-in component makes follow the approved project specification.",
    },
    industries: [
      { label: "Pharmaceutical and healthcare", href: "/industries/pharmaceutical-healthcare" },
      { label: "Commercial buildings", href: "/industries/commercial-buildings" },
      { label: "Manufacturing Industries", href: "/industries/manufacturing" },
      { label: "Food processing", href: "/industries/food-processing" },
    ],
    selectionInputs: [
      "Design airflow (CFM or CMH) and the share of fresh air",
      "External static pressure of the duct system",
      "Cooling or heating load and the chilled-water or DX source",
      "Required filtration stages and any cleanroom class",
      "Installation location, available footprint and access route",
      "Quantity and project schedule",
    ],
    applications: [
      "Pharmaceutical production and cleanrooms",
      "Hospitals and healthcare facilities",
      "Commercial buildings and offices",
      "Hotels and banquet areas",
      "Manufacturing and process areas",
    ],
    faqs: [
      {
        q: "Do you make standard AHU models or only custom units?",
        a: "Each unit is configured to the project's airflow, static pressure, coil load and filtration stages. We issue a general arrangement drawing for your approval before fabrication starts.",
      },
      {
        q: "What information do you need to quote an AHU?",
        a: "Design airflow, fresh-air percentage, external static pressure, the cooling or heating load, the filtration stages required and where the unit will be installed. If you only have room sizes and usage, our engineering team can help derive these.",
      },
      {
        q: "Can you supply an AHU for a pharmaceutical cleanroom?",
        a: "Yes. For cleanroom work we design the AHU together with the room pressure cascade, filtration stages and air-change requirements. See our cleanroom HVAC service for how we approach those projects.",
      },
      {
        q: "Do you install and commission the AHUs you manufacture?",
        a: "Yes. We can set, connect, test and commission the unit, then hand over measured airflow and pressure readings.",
      },
    ],
    related: [
      { label: "AHU installation and commissioning", href: "/services/ahu-installation-commissioning" },
      { label: "Cleanroom HVAC", href: "/services/cleanroom-hvac" },
      { label: "HEPA filtration", href: "/products/hepa-filtration" },
      { label: "Article: selecting an AHU for a pharmaceutical facility", href: "/blogs/ahu-selection-pharmaceutical-facility" },
    ],
  },
  {
    slug: "hvac-ducting",
    name: "HVAC Ducting and Accessories",
    short: "HVAC ducting",
    icon: "duct",
    seoTitle: "HVAC Duct Manufacturer in Ahmedabad | Airsol",
    metaDescription:
      "We manufacture rectangular and round GI ducting, TDF-flanged ductwork, fittings, dampers, grilles and diffusers at our Ahmedabad facility for supply and installation.",
    h1: "HVAC ducting and accessories, fabricated and installed",
    summary:
      "Rectangular and round ductwork, fittings, dampers, grilles and diffusers, made in our own facility and installed to the approved shop drawings.",
    directAnswer:
      "We manufacture rectangular and round HVAC ducting, fittings and sheet-metal duct accessories at our Ahmedabad facility using CNC laser cutting, 5 ft duct grooving, lock-forming, Pittsburgh lock-forming and TDF flange machinery. We supply fabricated ductwork and also handle site installation and air balancing.",
    image: { src: "/images/products/ducting-fittings.webp", alt: "Galvanised sheet-metal duct fittings and transitions" },
    quoteProjectType: "ducting",
    sections: [
      {
        heading: "Ducting is where airflow is won or lost",
        paragraphs: [
          "A well-selected fan can still under-deliver if the ductwork between it and the room adds more resistance than the design allowed for. Sharp elbows, abrupt transitions, undersized branches and leaking joints all eat into the static pressure the fan can provide. That is why we treat duct fabrication as an engineering task and not only a sheet-metal one.",
          "Every job starts from a duct layout sized for the airflow in each run. We prepare shop drawings that show sizes, gauges, fittings, supports and access panels, and we fabricate only after those drawings are approved.",
        ],
      },
      {
        heading: "What we fabricate",
        paragraphs: [
          "Our workshop produces rectangular ducts, round and spiral-style ducts, reducers, transitions, bends with turning vanes where needed, take-offs, plenums and collars. Material and gauge follow the application: galvanised steel for most supply, return and ventilation systems, and heavier or different materials for kitchen exhaust and corrosive or high-temperature duty, as the specification requires.",
          "We also supply and fit the accessories that make a duct system controllable and serviceable: volume control dampers, fire dampers where specified, non-return dampers, flexible connections, access doors, grilles, registers and diffusers. Insulation and acoustic lining are applied to the thickness your project calls for.",
        ],
      },
      {
        heading: "Installation and handover",
        paragraphs: [
          "Our installation teams hang and seal the ductwork, fix supports at the spacing the drawings show, and connect to the air handling units, fans and terminals. Before handover we check joints, run the system, balance branch flows with the dampers and record the readings.",
          "Because fabrication and installation are under one roof, changes found on site can be handled quickly, without waiting on a separate supplier.",
        ],
      },
    ],
    specs: [
      { label: "Duct types", value: "Rectangular, round, plenums, transitions, take-offs" },
      { label: "Material", value: "Galvanised steel as standard; other materials as specified" },
      { label: "Accessories", value: "Volume control dampers, non-return dampers, access doors, flexible connections" },
      { label: "Terminals", value: "Grilles, registers, linear and square diffusers" },
      { label: "Insulation", value: "Thermal and acoustic insulation to project thickness" },
      { label: "Drawings", value: "Shop drawings issued for approval before fabrication" },
    ],
    materialsScope: {
      inHouse: [
        "Rectangular and round duct runs, bends, reducers and plenums",
        "Grooved, Pittsburgh lock-formed and TDF-flanged duct sections",
        "Custom sheet-metal collars, take-offs and mounting supports",
      ],
      boughtIn: [
        "Standard grilles, registers, diffusers and fire/volume dampers (as specified)",
        "Thermal and acoustic insulation rolls, sealants and fasteners",
      ],
      note: "Material grade and sheet gauge are selected strictly to the project or consultant specification.",
    },
    industries: [
      { label: "Commercial buildings", href: "/industries/commercial-buildings" },
      { label: "Pharmaceutical and healthcare", href: "/industries/pharmaceutical-healthcare" },
      { label: "Hotels and restaurants", href: "/industries/hotels-restaurants" },
      { label: "Manufacturing Industries", href: "/industries/manufacturing" },
    ],
    selectionInputs: [
      "HVAC layout or architectural drawings",
      "Airflow per zone or per terminal",
      "Required insulation and finish",
      "Ceiling void and routing constraints",
      "Site access and installation schedule",
    ],
    applications: [
      "Central air-conditioning supply and return",
      "Fresh-air and exhaust ventilation",
      "Commercial kitchen exhaust (to kitchen-duty specification)",
      "Basement and car-park ventilation",
      "Industrial process ventilation",
    ],
    faqs: [
      {
        q: "Do you only fabricate, or also install ducting?",
        a: "Both. We fabricate in our own facility and install with our own teams, which keeps drawings, fabrication and site changes in one place.",
      },
      {
        q: "Can you work from our consultant's drawings?",
        a: "Yes. We prepare shop drawings from the consultant's layout, issue them for approval and fabricate to the approved revision.",
      },
      {
        q: "Do you supply grilles, diffusers and dampers?",
        a: "Yes. We supply and fit the terminals and dampers needed to control and balance the system.",
      },
      {
        q: "Is kitchen exhaust duct made the same way?",
        a: "No. Kitchen exhaust ducts carry grease-laden air and are built to a heavier, sealed specification with cleaning access. See our commercial kitchen exhaust service.",
      },
    ],
    related: [
      { label: "Ducting installation", href: "/services/hvac-ducting-installation" },
      { label: "Industrial ventilation", href: "/services/industrial-ventilation" },
      { label: "Blowers and fans", href: "/products/blowers-and-fans" },
      { label: "Tool: air changes per hour calculator", href: "/tools#ach" },
    ],
  },
  {
    slug: "hepa-filtration",
    name: "Clean Room and HEPA Filtration Systems",
    short: "Clean Room",
    icon: "cleanroom",
    seoTitle: "Cleanroom HVAC & HEPA Filtration Solutions | Airsol",
    metaDescription:
      "Pre-filters, fine filters, HEPA housings and terminal filter modules for pharmaceutical, healthcare and process environments.",
    h1: "Clean room and staged air filtration for controlled environments",
    summary:
      "Clean rooms, pre-filters, fine filters and HEPA stages arranged for controlled environments, in AHUs, ducted housings and terminal modules.",
    directAnswer:
      "Airsol HVAC Industry manufactures sealed filter frames, in-duct filter housings and ceiling terminal modules for pre-filter, fine filter and HEPA filtration stages. Working from your room classification or process brief, we configure the housing and fan duty together and source certified filter media matched to the application.",
    image: { src: "/images/products/filter-panel.webp", alt: "Technician holding a pleated panel air filter" },
    quoteProjectType: "cleanroom",
    sections: [
      {
        heading: "Filtration is a sequence, not a single filter",
        paragraphs: [
          "A HEPA filter is designed to capture very fine particles, but it is also the most expensive filter in the system and the slowest to replace. If it is asked to catch coarse dust as well, it loads quickly and its pressure drop climbs. Good filtration design therefore stages the job: coarse pre-filters take the larger particles, fine filters take the next band, and the HEPA stage handles what remains.",
          "We arrange these stages in the air handling unit and, where the room requires it, at the terminal. The filter classes are taken from your process requirement and the cleanroom classification you are designing to, not chosen by habit.",
        ],
      },
      {
        heading: "Housings and terminal modules",
        paragraphs: [
          "Filters only work if air cannot bypass them. Our housings and frames are built to seal the filter against its seat and to allow safe removal when it is changed. Terminal HEPA modules are fitted at the ceiling of controlled rooms so that clean air is delivered directly into the space, and we can provide test ports where your validation protocol calls for filter integrity testing.",
          "For industrial applications where the aim is to protect equipment or the outdoor environment rather than a product, we combine filtration with our dust collection equipment.",
        ],
      },
      {
        heading: "Planning for the life of the filters",
        paragraphs: [
          "Each stage adds resistance that grows as the filter loads. We size the fan for the dirty-filter condition so that airflow holds up between changes, and we recommend differential pressure gauges across each stage so your maintenance team can see when a change is due rather than guessing.",
          "Our after-sales team can schedule filter inspections and replacements as part of a maintenance contract.",
        ],
      },
    ],
    specs: [
      { label: "Stages", value: "Pre-filter, fine filter, HEPA terminal or in-duct" },
      { label: "Filter class", value: "Selected to the project's process and cleanroom requirement" },
      { label: "Housings", value: "Sealed frames and housings for AHU, in-duct or ceiling terminal mounting" },
      { label: "Monitoring", value: "Differential pressure gauges across stages (recommended)" },
      { label: "Testing access", value: "Test ports where the validation protocol requires them" },
    ],
    materialsScope: {
      inHouse: [
        "Filter mounting frames, plenums and terminal housings",
        "Gasketed sealing assemblies and test-port integration",
      ],
      boughtIn: [
        "Pre-filter, fine filter and HEPA filter elements",
        "Differential pressure gauges and instrumentation",
      ],
    },
    industries: [
      { label: "Pharmaceutical and healthcare", href: "/industries/pharmaceutical-healthcare" },
      { label: "Food processing", href: "/industries/food-processing" },
      { label: "Manufacturing Industries", href: "/industries/manufacturing" },
    ],
    selectionInputs: [
      "Room classification or process cleanliness requirement",
      "Airflow per room and the number of terminals",
      "Outdoor air conditions and dust load",
      "Validation and testing requirements",
      "Maintenance access constraints",
    ],
    applications: [
      "Pharmaceutical cleanrooms and controlled areas",
      "Hospital operating theatres and critical care",
      "Food processing and packaging rooms",
      "Electronics and precision assembly areas",
      "Laboratories",
    ],
    faqs: [
      {
        q: "Which HEPA grade do I need?",
        a: "That depends on the room classification and the process. Share your requirement or your consultant's specification and we will select the filter class and staging to suit.",
      },
      {
        q: "Why do I need pre-filters if I have HEPA?",
        a: "Pre-filters and fine filters capture the larger particles so the HEPA stage is not overloaded. This keeps pressure drop stable and extends HEPA life.",
      },
      {
        q: "Do you provide filter replacement?",
        a: "Yes. Filter inspection and replacement can be part of a maintenance contract with our after-sales team.",
      },
    ],
    related: [
      { label: "Cleanroom HVAC", href: "/services/cleanroom-hvac" },
      { label: "Air handling units", href: "/products/air-handling-units" },
      { label: "Pharmaceutical and healthcare", href: "/industries/pharmaceutical-healthcare" },
      { label: "Maintenance and after-sales support", href: "/services/maintenance-support" },
    ],
  },
  {
    slug: "blowers-and-fans",
    name: "Industrial Ventilation Fans and Blowers",
    short: "Blowers and fans",
    icon: "fan",
    seoTitle: "Industrial Blower Manufacturer | Airsol",
    metaDescription:
      "Centrifugal blowers and axial ventilation fans built and supplied by Airsol for industrial exhaust, fresh air, kitchen and process ventilation.",
    h1: "Industrial blowers and ventilation fans",
    summary:
      "Centrifugal blowers and axial fans selected to the airflow and static pressure of your system, for exhaust, fresh air and process duty.",
    directAnswer:
      "We fabricate and supply industrial centrifugal blowers and ventilation fans for exhaust, fresh-air supply, kitchen extraction and process ventilation. Units are configured to your airflow and static pressure requirements in our Ahmedabad facility.",
    image: { src: "/images/products/centrifugal-blower.webp", alt: "Centrifugal blower with motor on a base frame" },
    quoteProjectType: "industrial-ventilation",
    sections: [
      {
        heading: "Choosing between a centrifugal blower and an axial fan",
        paragraphs: [
          "Both move air, but they suit different jobs. Axial fans move large volumes against low resistance, which makes them a good fit for wall exhaust, shed ventilation and short duct runs. Centrifugal blowers develop higher pressure, so they are the usual choice for long duct systems, systems with filters or scrubbers, kitchen exhaust and process extraction.",
          "We make that choice from the system, not from the fan. Once the duct layout is known, we estimate its resistance, add the losses of any filters, hoods or collectors, and select a fan whose curve meets that duty at a sensible operating point.",
        ],
      },
      {
        heading: "Construction for the duty",
        paragraphs: [
          "Impeller type, housing material, drive arrangement and motor enclosure all depend on what the fan will handle. Clean air at ambient temperature asks little of a fan; grease-laden kitchen exhaust, dusty process air or warm air from an oven asks a great deal more. We specify the construction for the air stream and the location, including weather protection for rooftop units and vibration isolation where the fan sits on a structure.",
          "Direct-drive and belt-drive arrangements are both available. Belt drives allow the fan speed to be adjusted during commissioning; direct drives reduce maintenance. Variable frequency drives can be added where airflow needs to change with demand.",
        ],
      },
      {
        heading: "Installed and balanced",
        paragraphs: [
          "A fan is only as good as its connection to the system. Our teams install fans with flexible connections, proper inlet and outlet conditions, and access for maintenance. At commissioning we measure the delivered airflow and static pressure, adjust the drive if needed and record the results.",
        ],
      },
    ],
    specs: [
      { label: "Types", value: "Centrifugal blowers, axial fans, inline duct fans" },
      { label: "Drive", value: "Direct drive or belt drive; VFD optional" },
      { label: "Construction", value: "Specified for the air stream: clean, grease-laden, dusty or warm air" },
      { label: "Mounting", value: "Floor, wall, ceiling-suspended or rooftop with weather protection" },
      { label: "Accessories", value: "Flexible connections, vibration isolators, guards, dampers" },
    ],
    materialsScope: {
      inHouse: [
        "Blower casings, base frames, mounting brackets and transitions",
        "Weather hoods, guards and sheet-metal enclosures",
      ],
      boughtIn: [
        "Electric motors, VFD controllers, belts, pulleys and bearings",
        "Vibration isolators and standard axial fan impellers (where specified)",
      ],
    },
    industries: [
      { label: "Manufacturing Industries", href: "/industries/manufacturing" },
      { label: "Hotels and restaurants", href: "/industries/hotels-restaurants" },
      { label: "Warehouses and industrial facilities", href: "/industries/warehouses-industrial-facilities" },
      { label: "Commercial buildings", href: "/industries/commercial-buildings" },
    ],
    selectionInputs: [
      "Required airflow (CFM or CMH)",
      "System static pressure, or the duct layout so we can estimate it",
      "Nature of the air stream: clean, grease, dust, fumes or heat",
      "Mounting location and available space",
      "Power supply and any control requirement",
    ],
    applications: [
      "Factory and warehouse ventilation",
      "Commercial kitchen exhaust and make-up air",
      "Basement and car-park ventilation",
      "Dust and fume extraction",
      "Fresh-air supply for buildings",
    ],
    faqs: [
      {
        q: "How do I know what size blower I need?",
        a: "You need the airflow and the system static pressure. Our calculators give a preliminary airflow estimate, and our engineers estimate static pressure from the duct layout before selecting the fan.",
      },
      {
        q: "Can one fan serve several exhaust points?",
        a: "Often, yes, if the ductwork is designed and balanced so each branch draws its share. We size the branches and the fan together.",
      },
      {
        q: "Do you supply fans for kitchen exhaust?",
        a: "Yes, as part of a complete kitchen exhaust system with hoods, ducting and make-up air.",
      },
    ],
    related: [
      { label: "Industrial ventilation", href: "/services/industrial-ventilation" },
      { label: "Article: how to select a centrifugal blower", href: "/blogs/how-to-select-centrifugal-blower" },
      { label: "Dust collection", href: "/products/dust-collection" },
      { label: "Tool: CFM and CMH converter", href: "/tools#converter" },
    ],
  },
  {
    slug: "air-washers",
    name: "Air Washers and Treated Fresh Air Units",
    short: "Air washers and TFA units",
    icon: "airWasher",
    seoTitle: "Air Washer & TFA Unit Manufacturer | Airsol",
    metaDescription:
      "Evaporative air washers for large industrial spaces and treated fresh air (TFA) units that filter and condition outdoor air before it enters a building.",
    h1: "Air washers and treated fresh air units",
    summary:
      "Evaporative air washers for large industrial spaces, and TFA units that filter and condition outdoor air before it reaches occupied rooms.",
    directAnswer:
      "We manufacture evaporative air washers for factories and warehouses alongside treated fresh air (TFA) units that filter, cool and dehumidify outdoor air for commercial and cleanroom buildings. Housings and sheet-metal assemblies are built in our Ahmedabad facility.",
    quoteProjectType: "industrial-ventilation",
    sections: [
      {
        heading: "Air washers for large, hot spaces",
        paragraphs: [
          "In many factories and warehouses, conventional air-conditioning is neither practical nor necessary. What workers and processes need is a steady supply of cooler, cleaner air. An air washer delivers this by drawing outdoor air through wetted media or a spray section, where evaporation lowers its temperature, and then blowing it into the space through ducts or direct outlets.",
          "The cooling effect of an air washer depends on the dryness of the outdoor air. It works best in hot, dry conditions, such as much of Gujarat's summer, and less well when the air is already humid. We look at the local climate and the space's heat load before recommending one, and we will tell you when a different approach suits better.",
        ],
      },
      {
        heading: "Treated fresh air units",
        paragraphs: [
          "Buildings need outdoor air for the people inside them, but untreated outdoor air carries dust, heat and moisture into a conditioned space. A treated fresh air (TFA) unit takes that outdoor air, filters it, and cools or dehumidifies it before it joins the building's air-conditioning system. This lets the main units work on the room load rather than fighting raw outdoor air.",
          "We configure TFA units with the filtration stages, coil and fan that the fresh-air quantity and the outdoor design conditions require, and connect them into the duct system so that fresh air reaches each zone in the intended amount.",
        ],
      },
      {
        heading: "Built for maintenance",
        paragraphs: [
          "Units that handle water need regular attention. We design for drainage, access to the pump, nozzles or media, and easy cleaning of the tank, and we can include these units in a maintenance schedule so that water quality and airflow are kept in check.",
        ],
      },
    ],
    specs: [
      { label: "Air washer type", value: "Wetted media or spray type, per application" },
      { label: "TFA conditioning", value: "Filtration with cooling and/or dehumidification coil" },
      { label: "Fan", value: "Selected for the required airflow and static pressure" },
      { label: "Filtration", value: "Pre-filter and fine filter stages as required" },
      { label: "Access", value: "Service doors for media, pump, nozzles, tank and filters" },
    ],
    materialsScope: {
      inHouse: [
        "Unit casings, sump tanks, eliminator housings and access doors",
        "Filter frames, mixing sections and connecting duct transitions",
      ],
      boughtIn: [
        "Evaporative cooling pads, spray nozzles and circulation pumps",
        "Motors, fan assemblies, pre/fine filter media and controls",
      ],
    },
    industries: [
      { label: "Manufacturing Industries", href: "/industries/manufacturing" },
      { label: "Warehouses and industrial facilities", href: "/industries/warehouses-industrial-facilities" },
      { label: "Food processing", href: "/industries/food-processing" },
      { label: "Hotels and restaurants", href: "/industries/hotels-restaurants" },
    ],
    selectionInputs: [
      "Floor area, height and heat sources in the space",
      "Required fresh-air quantity",
      "Local outdoor design conditions",
      "Water and drainage availability",
      "Air distribution: ducted or direct",
    ],
    applications: [
      "Textile, engineering and assembly shop floors",
      "Warehouses and distribution centres",
      "Fresh-air supply for offices, hotels and hospitals",
      "Food processing areas needing ventilation",
    ],
    faqs: [
      {
        q: "Will an air washer work in humid weather?",
        a: "Evaporative cooling is less effective when outdoor air is already humid. We assess your location and season before recommending an air washer, and suggest alternatives where it would not perform.",
      },
      {
        q: "What is the difference between an air washer and a TFA unit?",
        a: "An air washer cools air by evaporation and is mainly used for industrial spaces. A TFA unit filters and conditions outdoor air before it enters an air-conditioned building.",
      },
      {
        q: "Do air washers need maintenance?",
        a: "Yes. Water quality, media or nozzles, the pump and the tank need periodic attention. We can include this in a maintenance contract.",
      },
    ],
    related: [
      { label: "Industrial ventilation", href: "/services/industrial-ventilation" },
      { label: "Air handling units", href: "/products/air-handling-units" },
      { label: "Warehouses and industrial facilities", href: "/industries/warehouses-industrial-facilities" },
      { label: "Tool: air changes per hour", href: "/tools#ach" },
    ],
  },
  {
    slug: "dust-collection",
    name: "Dust Collection and Industrial Air Management Equipment",
    short: "Dust collection",
    icon: "dust",
    seoTitle: "Industrial Dust Collector Manufacturer | Airsol",
    metaDescription:
      "Industrial dust collectors, cyclones, capture hoods and conveying ductwork manufactured by Airsol for manufacturing and process plants.",
    h1: "Dust collection and industrial air management equipment",
    summary:
      "Extraction hoods, conveying ductwork, collectors and fans designed together, so dust is captured at the source and carried to where it can be handled.",
    directAnswer:
      "We manufacture industrial dust collection equipment, cyclone bodies, machine capture hoods and conveying ductwork at our Ahmedabad facility. We size the hood, duct velocity, collector and fan together for grinding, powder handling, packaging and process plants.",
    quoteProjectType: "industrial-ventilation",
    sections: [
      {
        heading: "Capture at the source",
        paragraphs: [
          "Dust that escapes into a workshop is far harder to deal with than dust caught where it is made. A dust collection system therefore begins at the hood: an enclosure, slot or canopy placed close to the process, with enough air drawn through it to pull the dust in. The airflow needed depends on the hood shape, its distance from the source and how forcefully the process throws material out.",
          "We visit the process, look at how dust is generated and design hoods that capture it without getting in the operator's way.",
        ],
      },
      {
        heading: "Conveying and collecting",
        paragraphs: [
          "Once captured, dust has to be carried through the ductwork without settling. That means keeping air velocity in the ducts high enough for the material being conveyed, using gradual bends and branch entries, and providing clean-out points. Undersized ducts waste energy; oversized ducts let dust drop out and block the system.",
          "At the end of the duct, a collector separates the dust from the air. The right collector depends on the particle size, the dust load and how the collected material will be handled: cyclones for coarse material, filter-based collectors for fine dust, and wet arrangements for some sticky or combustible dusts as the process demands. The fan is then sized for the total resistance of hoods, ducts and collector.",
        ],
      },
      {
        heading: "A system you can maintain",
        paragraphs: [
          "We plan for dust discharge, filter cleaning and access from the start, and recommend pressure gauges across the collector so your team can see how it is performing. Where combustible dusts are involved, the safety measures required by the applicable standards and your insurer must be part of the design, and we work with your safety team on these.",
        ],
      },
    ],
    specs: [
      { label: "Components", value: "Capture hoods, conveying ductwork, collector, fan, discharge" },
      { label: "Collector type", value: "Cyclone, filter-based or wet, selected for the dust" },
      { label: "Duct design", value: "Sized to keep conveying velocity for the material handled" },
      { label: "Monitoring", value: "Differential pressure across the collector (recommended)" },
      { label: "Access", value: "Clean-out points and filter access planned in" },
    ],
    materialsScope: {
      inHouse: [
        "Collector hoppers, cyclone bodies, housing panels and discharge transitions",
        "Machine capture hoods, canopies and conveying ductwork",
      ],
      boughtIn: [
        "Filter bags or cartridges, pulse-cleaning valves and timers",
        "Motors, VFDs and differential pressure gauges",
      ],
    },
    industries: [
      { label: "Manufacturing Industries", href: "/industries/manufacturing" },
      { label: "Pharmaceutical and healthcare", href: "/industries/pharmaceutical-healthcare" },
      { label: "Food processing", href: "/industries/food-processing" },
    ],
    selectionInputs: [
      "Process description and the type of dust or fume",
      "Number and location of extraction points",
      "Approximate dust load and particle size, if known",
      "How collected material will be handled or disposed of",
      "Any combustibility or safety requirements",
    ],
    applications: [
      "Grinding, cutting and machining areas",
      "Powder handling and mixing",
      "Packaging and bagging lines",
      "Woodworking and fabrication shops",
    ],
    faqs: [
      {
        q: "Can you add extraction to an existing machine?",
        a: "Usually, yes. We study the machine and the way dust is released, then design a hood and duct connection that fits it.",
      },
      {
        q: "Which type of dust collector do I need?",
        a: "It depends on particle size, dust load and how the material is handled afterwards. We recommend the collector after reviewing the process.",
      },
      {
        q: "Do you handle combustible dust?",
        a: "Combustible dust systems need specific safety measures under the applicable standards. We design these with your safety team and do not treat them as a standard extraction job.",
      },
    ],
    related: [
      { label: "Blowers and fans", href: "/products/blowers-and-fans" },
      { label: "Industrial ventilation", href: "/services/industrial-ventilation" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Article: industrial ventilation, ACH and static pressure", href: "/blogs/industrial-ventilation-ach-static-pressure" },
    ],
  },
  {
    slug: "commercial-kitchen-exhaust-hoods",
    name: "Commercial Kitchen Exhaust Hoods",
    short: "Kitchen exhaust hoods",
    icon: "hood",
    seoTitle: "Kitchen Exhaust Hood Manufacturer | Airsol",
    metaDescription:
      "We manufacture stainless steel wall and island commercial kitchen exhaust hoods with grease filters in Ahmedabad for hotels, restaurants and central kitchens.",
    h1: "Commercial kitchen exhaust hoods, built to your cooking line",
    summary:
      "Stainless steel wall-mounted, single-island and double-island canopy hoods fabricated with grease filters, drip channels and duct connections.",
    directAnswer:
      "We manufacture stainless steel commercial kitchen exhaust hoods at our facility in Ahmedabad for hotels, restaurants, central kitchens and industrial canteens. Hoods are fabricated to the cooking line layout using CNC laser cutting, TIG/MIG welding and sheet-metal forming, with optional fresh-air make-up integration.",
    image: { src: "/images/work/site-3.webp", alt: "Commercial kitchen with stainless steel exhaust hoods over the cooking line" },
    quoteProjectType: "kitchen-exhaust",
    sections: [
      {
        heading: "Hood styles and stainless steel fabrication",
        paragraphs: [
          "Every cooking line releases heat, steam, smoke and grease differently depending on appliance layout and cooking duty. We fabricate wall-mounted canopy hoods, single-island hoods and double-island hoods sized to match the overhang and capture zone required above the equipment.",
          "Canopy bodies are CNC laser-cut, bent and TIG/laser welded for clean joints, fitted with removable grease baffle filters, grease collection channels, drain plugs and duct collars ready for site connection.",
        ],
      },
      {
        heading: "Integrated with exhaust ducting and make-up air",
        paragraphs: [
          "A hood can only capture effectively when paired with properly sized exhaust ducting, a centrifugal exhaust blower and planned make-up air. We can supply standalone hoods to your approved drawings or deliver the complete kitchen exhaust and fresh-air package.",
        ],
      },
    ],
    specs: [
      { label: "Hood configurations", value: "Wall-mounted canopy, single island, double island" },
      { label: "Construction", value: "Stainless steel fabrication with CNC-cut and TIG/laser-welded joints" },
      { label: "Filtration", value: "Removable grease filters with collection channel" },
      { label: "Options", value: "Make-up air plenum, lighting provision, custom duct collars" },
      { label: "Drawings", value: "Fabricated to approved kitchen layout or shop drawings" },
    ],
    materialsScope: {
      inHouse: [
        "Stainless steel canopy bodies, grease channels and plenum boxes",
        "Exhaust duct collars, heavier-gauge grease ducting and mounting frames",
      ],
      boughtIn: [
        "Standard grease baffle filters, lighting fixtures and exhaust fans/motors",
        "Fire suppression interface hardware (when specified by project)",
      ],
    },
    industries: [
      { label: "Hotels and restaurants", href: "/industries/hotels-restaurants" },
      { label: "Food processing", href: "/industries/food-processing" },
      { label: "Commercial buildings", href: "/industries/commercial-buildings" },
    ],
    selectionInputs: [
      "Cooking line layout and appliance dimensions",
      "Hood style (wall-mounted, single island or double island)",
      "Cooking duty (light, medium, heavy or extra-heavy)",
      "Ceiling height, duct connection position and make-up air preference",
      "Quantity and delivery schedule",
    ],
    applications: [
      "Hotel and resort main kitchens",
      "Restaurants and quick-service outlets",
      "Central and cloud kitchens",
      "Hospital and institutional canteens",
    ],
    faqs: [
      {
        q: "Can you fabricate kitchen exhaust hoods to custom dimensions?",
        a: "Yes. We fabricate wall-mounted and island canopy hoods against your kitchen layout or approved shop drawings.",
      },
      {
        q: "Do you supply standalone hoods or full kitchen exhaust systems?",
        a: "We can supply standalone hoods or the complete kitchen exhaust system including heavier-gauge grease ducting, blowers and make-up air.",
      },
      {
        q: "How do I estimate hood exhaust airflow before requesting a quote?",
        a: "Use our kitchen exhaust calculator for a preliminary airflow estimate from hood length and cooking duty, then share your layout for detailed selection.",
      },
    ],
    related: [
      { label: "Service: commercial kitchen exhaust", href: "/services/commercial-kitchen-exhaust" },
      { label: "Tool: kitchen exhaust calculator", href: "/tools#kitchen" },
      { label: "Article: kitchen exhaust CFM calculation", href: "/blogs/commercial-kitchen-exhaust-cfm-calculation" },
      { label: "Our manufacturing capacity", href: "/manufacturing-capacity" },
    ],
  },
  {
    slug: "sheet-metal-fabrication",
    name: "Sheet-Metal Components & Customized Fabrication",
    short: "Sheet-metal fabrication",
    icon: "sheetMetal",
    seoTitle: "Sheet Metal Fabrication in Ahmedabad | Airsol",
    metaDescription:
      "We fabricate sheet-metal components and custom HVAC enclosures in Ahmedabad using 1.5 kW CNC laser cutting, shearing, bending and MIG, TIG, laser and spot welding.",
    h1: "Sheet-metal components and customized HVAC fabrication",
    summary:
      "Custom sheet-metal housings, plenums, transitions, frames and enclosures cut, formed and welded to approved drawings at our Ahmedabad facility.",
    directAnswer:
      "We fabricate sheet-metal components and custom HVAC assemblies at our manufacturing facility in Ahmedabad, Gujarat. Equipped with a 1.5 kW CNC laser cutting machine, shearing, power press/bending and MIG, TIG, laser and spot welding, we build parts to customer drawings and project specifications.",
    quoteProjectType: "other",
    sections: [
      {
        heading: "Cutting, bending and welding under one roof",
        paragraphs: [
          "HVAC installations and industrial plants regularly need custom sheet-metal parts that standard catalogues do not cover—specialized equipment housings, retrofit plenums, transition pieces, louvers, access panels and structural enclosures.",
          "Using our 1.5 kW CNC laser cutter, sheet-metal shearing machine, power press/bending machine, drilling machine and grinding/cutting equipment, we form accurate blanks and bends before joining them with spot, MIG, TIG or laser welding as the joint finish requires.",
        ],
      },
      {
        heading: "Controlled checks before dispatch",
        paragraphs: [
          "Every fabrication batch follows our manufacturing sequence: material selection and inspection, cutting and processing, forming and fabrication, welding and assembly, dimensional and workmanship checks, and final inspection before dispatch.",
        ],
      },
    ],
    specs: [
      { label: "Cutting & forming", value: "CNC Laser Cutting (1.5 kW), Shearing, Power Press / Bending, Drilling" },
      { label: "Welding", value: "Foot-operated spot welding, MIG, TIG and laser welding" },
      { label: "Duct forming", value: "5 ft duct grooving, lock-forming, Pittsburgh lock-forming, TDF flange" },
      { label: "Drawings", value: "Fabricated to customer drawings or approved shop drawings" },
      { label: "Checks", value: "Material, dimensional and workmanship inspection before dispatch" },
    ],
    materialsScope: {
      inHouse: [
        "Laser cutting, shearing, bending, drilling and sheet-metal forming",
        "MIG, TIG, laser and spot welding, assembly and dimensional checks",
      ],
      boughtIn: [
        "Raw sheet metal coils/sheets, fasteners and bought-in hardware",
        "Third-party surface coatings or electrical fittings when specified",
      ],
      note: "Material grade, sheet thickness and finish follow the customer drawing or project brief.",
    },
    industries: [
      { label: "Manufacturing Industries", href: "/industries/manufacturing" },
      { label: "Commercial buildings", href: "/industries/commercial-buildings" },
      { label: "Pharmaceutical and healthcare", href: "/industries/pharmaceutical-healthcare" },
      { label: "Food processing", href: "/industries/food-processing" },
    ],
    selectionInputs: [
      "Engineering drawings (CAD/PDF) or dimensional sketch",
      "Material grade, sheet thickness and surface finish requirement",
      "Welding and joint finish expectations",
      "Quantity and target delivery schedule",
    ],
    applications: [
      "Custom HVAC equipment casings and retrofit plenums",
      "Industrial ventilation hoods, canopies and transitions",
      "Equipment base frames and sheet-metal enclosures",
      "Specialized duct fittings and access panels",
    ],
    faqs: [
      {
        q: "What cutting and welding machinery does Airsol have for sheet-metal fabrication?",
        a: "Our Ahmedabad facility operates a 1.5 kW CNC laser cutting machine, shearing machine, power press/bending machine, drilling and grinding machines, plus MIG, TIG, laser and spot welding equipment.",
      },
      {
        q: "Can you fabricate parts from our CAD or PDF drawings?",
        a: "Yes. Email drawings to sales@airsolhvac.com or airsolhvac@gmail.com, or share them via our quote form; we review dimensions, material thickness and tolerances before confirming.",
      },
      {
        q: "Do you handle small custom batches as well as project quantities?",
        a: "Yes. Share your drawings, quantity and schedule and we will quote accordingly.",
      },
    ],
    related: [
      { label: "Our manufacturing capacity", href: "/manufacturing-capacity" },
      { label: "HVAC ducting and accessories", href: "/products/hvac-ducting" },
      { label: "HVAC accessories and supports", href: "/products/hvac-accessories" },
      { label: "Air handling units", href: "/products/air-handling-units" },
    ],
  },
  {
    slug: "hvac-accessories",
    name: "HVAC Accessories and Supporting Structures",
    short: "HVAC accessories",
    icon: "accessories",
    seoTitle: "HVAC Accessories Manufacturer | Airsol",
    metaDescription:
      "We manufacture HVAC accessories and supporting structures in Ahmedabad including TDF flanges, duct supports, brackets, plenums, transitions, collars and access doors.",
    h1: "HVAC accessories and supporting structures",
    summary:
      "TDF flanges, duct hangers, structural supports, plenums, take-off collars, access doors and sheet-metal fittings fabricated for reliable HVAC installation.",
    directAnswer:
      "We manufacture HVAC accessories and supporting structures at our Ahmedabad facility, including TDF-flanged connectors, plenums, collars, access doors, equipment mounting frames and structural duct supports. Fabricating accessories in-house ensures they match the ductwork and equipment built for the project.",
    quoteProjectType: "ducting",
    sections: [
      {
        heading: "Why matched accessories matter on site",
        paragraphs: [
          "Air leakage, sagging runs and vibration often start at the connections and supports rather than the straight duct itself. When flanges, collars, access doors and mounting brackets are fabricated together with the main ductwork and units, joints align cleanly and installation stays on schedule.",
          "Our workshop produces TDF flanges, duct take-off collars, splitter/transition pieces, inspection access doors, equipment base frames and structural support brackets to match approved shop drawings.",
        ],
      },
      {
        heading: "Fabricated items vs sourced controls",
        paragraphs: [
          "Sheet-metal accessories, flanges, frames and supporting brackets are fabricated in our facility, while specialized control hardware such as motorized damper actuators, differential pressure gauges, vibration isolators and flexible connectors are sourced to project specification.",
        ],
      },
    ],
    specs: [
      { label: "Flanges & joints", value: "TDF flange profiles, slip/drive connectors and corners" },
      { label: "Duct fittings", value: "Take-off collars, plenum boxes, reducers, offsets and access doors" },
      { label: "Supports", value: "Structural brackets, trapeze channels and equipment base frames" },
      { label: "Machinery", value: "TDF flange machine, power press/bending, CNC laser and welding" },
      { label: "Drawings", value: "Built to project duct layout or component specifications" },
    ],
    materialsScope: {
      inHouse: [
        "TDF flanges, duct collars, plenums, transitions and inspection doors",
        "Structural duct supports, mounting brackets and equipment base frames",
      ],
      boughtIn: [
        "Gaskets, sealants, fasteners, threaded rods and vibration isolators",
        "Actuators, standard grilles/diffusers and gauges (where specified)",
      ],
    },
    industries: [
      { label: "Commercial buildings", href: "/industries/commercial-buildings" },
      { label: "Manufacturing Industries", href: "/industries/manufacturing" },
      { label: "Pharmaceutical and healthcare", href: "/industries/pharmaceutical-healthcare" },
      { label: "Hotels and restaurants", href: "/industries/hotels-restaurants" },
    ],
    selectionInputs: [
      "List of accessories or shop drawings showing sizes and quantities",
      "Material grade and thickness specification",
      "Duct flange standard (e.g. TDF) and support spacing requirements",
      "Site location and delivery schedule",
    ],
    applications: [
      "Commercial and industrial HVAC duct networks",
      "AHU and blower base frames and duct transitions",
      "Cleanroom and hospital service voids",
      "Kitchen and process exhaust duct installations",
    ],
    faqs: [
      {
        q: "Can you supply HVAC accessories and supports for contractors installing their own projects?",
        a: "Yes. We manufacture duct accessories, TDF-flanged fittings, collars, plenums and supporting structures to your schedule and drawings.",
      },
      {
        q: "Do you supply dampers, grilles and diffusers along with sheet-metal accessories?",
        a: "Yes. We supply volume control dampers, non-return dampers, grilles, registers and diffusers alongside our fabricated fittings.",
      },
      {
        q: "Are custom equipment mounting frames and supports built in-house?",
        a: "Yes. Structural base frames, brackets and supports are cut, bent and welded in our Ahmedabad workshop.",
      },
    ],
    related: [
      { label: "HVAC ducting and accessories", href: "/products/hvac-ducting" },
      { label: "Sheet-metal fabrication", href: "/products/sheet-metal-fabrication" },
      { label: "Ducting installation", href: "/services/hvac-ducting-installation" },
      { label: "Our manufacturing capacity", href: "/manufacturing-capacity" },
    ],
  },
  {
    slug: "biogas-dehumidifier-refrigerated-type",
    name: "Biogas Dehumidifier – Refrigerated Type",
    short: "Biogas Dehumidifier (Refrigerated)",
    icon: "biogasDehumidifier",
    seoTitle: "Refrigerated Biogas Dehumidifier Manufacturer (100–2000 Nm³/hr) | Airsol",
    metaDescription:
      "Single-skid H₂S-resistant stainless steel refrigerated biogas dehumidifier (100 to 2,000 Nm³/hr) manufactured by Airsol. Low-pressure biogas handling down to +3°C dew point.",
    h1: "Biogas dehumidifier – refrigerated type",
    summary:
      "Single-skid SS304/SS316L refrigerated biogas dehumidifier removing moisture down to +3°C dew point (<60% RH) across low-pressure 0.1–0.3 kg/cm²(g) streams (100–2,000 Nm³/hr).",
    image: {
      src: "/images/products/biogas-dehumidifier-refrigerated.jpg",
      alt: "Single-skid stainless steel refrigerated biogas dehumidifier unit",
    },
    quoteProjectType: "biogas-drying",
    sections: [
      {
        heading: "Refrigerated biogas dehumidification from 100 to 2,000 Nm³/hr",
        paragraphs: [
          "Raw biogas leaves anaerobic digesters and reactors saturated with water vapor. Airsol designs and manufactures complete refrigerated biogas dehumidification skids—from compact 100–300 Nm³/hr gas-engine units up to 2,000 Nm³/hr industrial biogas plants—cooling inlet gas (up to 40°C) down to a controlled +3°C atmospheric dew point so water vapor condenses cleanly before reaching gas engines, blowers or upgrading systems.",
          "An integrated refrigeration circuit using non-ozone-depleting refrigerant feeds a dedicated stainless steel refrigerated gas heat exchanger (available with air-cooled or water-cooled condenser) paired with an automatic moisture separator and condensate drain.",
        ],
      },
      {
        heading: "Low-pressure biogas handling & H₂S-resistant wetted construction",
        paragraphs: [
          "Biogas leaving digesters or gas holders typically operates at low positive pressure. Airsol sizes the refrigerated gas heat exchanger channels and mist separation stage specifically for low-pressure biogas handling (0.1 to 0.3 kg/cm²(g)) with very low gas-side pressure drop, protecting digester dome balance and downstream engine inlet pressure.",
          "Because moisture combined with hydrogen sulfide (H₂S) creates acidic condensate, all gas-contact components—heat exchanger tubes/plates, separator vessel, gas headers and drain internals—are fabricated in corrosion- and H₂S-resistant stainless steel (SS304 / SS316L) with TIG and laser-welded leak-tight joints at our Odhav, Ahmedabad manufacturing plant.",
        ],
      },
      {
        heading: "Engine protection & single-skid automation",
        paragraphs: [
          "Delivering dry biogas at less than 60% outlet relative humidity prevents condensate corrosion and cavitation inside gas engines, blowers and pipelines while improving combustion stability and thermal efficiency.",
          "Every unit is pre-assembled, wired and pressure-tested on a single compact structural skid with fully automatic microprocessor/PLC control so installation requires only biogas inlet/outlet, condensate drain and utility connections.",
        ],
      },
    ],
    specs: [
      { label: "Operation", value: "Fully Automatic" },
      { label: "Design & build", value: "Customized, Single Skid Mounted (manufactured in-house)" },
      { label: "Capacity range", value: "100 to 2,000 Nm³/hr (includes 100–300 Nm³/hr engine skids)" },
      { label: "Operating pressure", value: "0.1 to 0.3 kg/cm²(g) (Low-pressure biogas handling)" },
      { label: "Inlet biogas temp.", value: "Up to 40°C" },
      { label: "Outlet relative humidity", value: "Less than 60%" },
      { label: "Dew point", value: "Up to +3°C (ATM)" },
      { label: "Heat exchanger & condenser", value: "Refrigerated gas heat exchanger; Air-Cooled / Water-Cooled condenser" },
      { label: "Gas-contact MOC", value: "H₂S-resistant Stainless Steel (SS304 / SS316L wetted parts)" },
      { label: "Refrigerant", value: "Non-ozone-depleting refrigerant" },
    ],
    selectionInputs: [
      "Biogas flow rate (e.g. 100–300 Nm³/hr or up to 2,000 Nm³/hr)",
      "Operating pressure (typically 0.1–0.3 kg/cm²g) and inlet gas temperature",
      "Gas composition including moisture saturation and H₂S concentration (ppm)",
      "Target outlet dew point (+3°C ATM) or relative humidity (<60%)",
      "Preference for air-cooled or water-cooled refrigeration condenser",
    ],
    applications: [
      "Sugar industries and distilleries",
      "Breweries and wineries",
      "Dehydration of landfill gas",
      "Wastewater and sewage treatment plants",
      "Biogas gas engines (100–300 Nm³/hr & larger CHP units)",
      "Pre-cooling ahead of CBG upgrading & desiccant dryers",
    ],
    faqs: [
      {
        q: "Does Airsol manufacture refrigerated biogas dehumidifiers for 100–300 Nm³/hr flow rates?",
        a: "Yes. Airsol configures single-skid refrigerated biogas dehumidifiers starting from 100–300 Nm³/hr gas-engine capacities up to 2,000 Nm³/hr industrial biogas plants.",
      },
      {
        q: "How are the gas heat exchanger and wetted parts protected against H₂S?",
        a: "All gas-contact parts—including the refrigerated gas heat exchanger, demister/separator, headers and condensate traps—are fabricated in H₂S-resistant stainless steel (SS304 or SS316L) with TIG/laser-welded leak-tight seams.",
      },
      {
        q: "Is the unit suitable for low-pressure biogas right after a digester or blower?",
        a: "Yes. It is engineered for 0.1 to 0.3 kg/cm²(g) low-pressure biogas handling with low internal gas-side pressure drop so downstream gas engines and burners receive steady pressure.",
      },
      {
        q: "What dew point and condenser options are available?",
        a: "The system chills biogas up to 40°C down to a +3°C atmospheric dew point (<60% RH) using a non-ozone-depleting refrigerant circuit, offered in both air-cooled and water-cooled condenser builds.",
      },
    ],
    related: [
      { label: "Biogas Dryer – Heatless Type", href: "/products/biogas-dryer-heatless-type" },
      { label: "Biogas Dryer – Externally Heated Type", href: "/products/biogas-dryer-externally-heated-type" },
      { label: "Request a biogas quote", href: "/request-a-quote?type=biogas-drying" },
    ],
  },
  {
    slug: "biogas-dryer-heatless-type",
    name: "Biogas Dryer – Heatless Type",
    short: "Biogas Dryer (Heatless)",
    icon: "biogasHeatless",
    seoTitle: "Heatless Biogas Dryer (Twin-Tower Molecular Sieve -40°C) | Airsol",
    metaDescription:
      "Fully automatic twin-tower molecular sieve heatless biogas dryer (200 to 3,000 Nm³/hr, 5–15 kg/cm²g) achieving -40°C dew point for CBG plants and pipelines, built by Airsol.",
    h1: "Biogas dryer – heatless type",
    summary:
      "Fully automatic twin-tower special-grade molecular sieve desiccant dryer achieving -40°C ATM dew point at 5–15 kg/cm²(g) for CBG plants and pipelines (200–3,000 Nm³/hr).",
    image: {
      src: "/images/products/biogas-dryer-heatless.jpg",
      alt: "Twin-tower heatless molecular sieve biogas dryer skid",
      fit: "contain",
    },
    quoteProjectType: "biogas-drying",
    sections: [
      {
        heading: "Deep moisture removal for CBG cylinder filling and pipelines",
        paragraphs: [
          "Liquid or vapor-phase water in compressed biogas leads to acid corrosion, compressor cavitation and hydrate freezing inside high-pressure cascades, cylinders and distribution pipelines. Eliminating moisture to a deep dew point is mandatory before Compressed Bio-Gas (CBG) cylinder filling.",
          "Airsol manufactures Heatless Type Biogas Dryers using a twin-tower pressure-swing adsorption design filled with special-grade molecular sieves, engineered for 200 to 3,000 Nm³/hr flows (custom lower capacities available) at 5 to 15 kg/cm²(g) to reach a -40°C atmospheric dew point quickly after start-up.",
        ],
      },
      {
        heading: "Automatic twin-tower drying and regeneration",
        paragraphs: [
          "The twin molecular sieve towers operate in continuous alternating cycles: while Tower A dries compressed biogas (inlet temperature up to 30°C), Tower B depressurizes and regenerates automatically before switching back into service without operator intervention.",
          "Suitable for all types of upgraded biogas streams, the heatless configuration requires no external electrical heater, keeping maintenance intervals and operating costs low.",
        ],
      },
      {
        heading: "Single skid-mounted, leak-tested assembly",
        paragraphs: [
          "Both pressure vessels, special-grade molecular sieve charges, actuated changeover valves, instrumentation and flameproof/safe automatic controls are mounted and pressure-tested on one single rigid skid for fast site commissioning.",
        ],
      },
    ],
    specs: [
      { label: "Operation", value: "Fully Automatic" },
      { label: "Design & build", value: "Customized, Single Skid Mounted (manufactured in-house)" },
      { label: "Capacity range", value: "200 to 3,000 Nm³/hr" },
      { label: "Operating pressure", value: "5 to 15 kg/cm²(g)" },
      { label: "Inlet biogas temp.", value: "Up to 30°C" },
      { label: "Dew point", value: "Up to -40°C (ATM)" },
      { label: "Type & desiccant", value: "Twin Tower — Special Grade Molecular Sieves" },
      { label: "Gas-contact build", value: "Corrosion- & H₂S-compatible wetted valves and vessels" },
    ],
    selectionInputs: [
      "Biogas flow capacity (200 to 3,000 Nm³/hr or custom)",
      "Operating pressure (5 to 15 kg/cm²g) and inlet gas temperature (up to 30°C)",
      "Required atmospheric dew point (-40°C ATM)",
      "Upstream H₂S / CO₂ scrubbing and pre-cooling status",
      "Hazardous-area electrical classification",
    ],
    applications: [
      "Compressed Bio-Gas (CBG / Bio-CNG) plants",
      "Sugar industries",
      "Breweries and wineries",
      "Dehumidification of landfill gas",
      "Wastewater treatment plants",
      "High-pressure biogas pipelines and cylinder filling",
    ],
    faqs: [
      {
        q: "What pressure and capacity range does the heatless biogas dryer cover?",
        a: "Standard heatless twin-tower molecular sieve units operate across 5 to 15 kg/cm²(g) for capacities from 200 to 3,000 Nm³/hr, with custom sizing available.",
      },
      {
        q: "How does the dryer maintain continuous -40°C dew point output?",
        a: "Two molecular sieve towers cycle automatically: one dries pressurized biogas while the second tower regenerates, delivering steady -40°C atmospheric dew point gas without interruption.",
      },
      {
        q: "When should I select externally heated instead of heatless?",
        a: "Choose our Externally Heated Type dryer when minimizing purge gas loss for higher net CBG recovery or reaching -60°C atmospheric dew point is required.",
      },
    ],
    related: [
      { label: "Biogas Dryer – Externally Heated Type", href: "/products/biogas-dryer-externally-heated-type" },
      { label: "Biogas Dehumidifier – Refrigerated Type", href: "/products/biogas-dehumidifier-refrigerated-type" },
      { label: "Request a biogas quote", href: "/request-a-quote?type=biogas-drying" },
    ],
  },
  {
    slug: "biogas-dryer-externally-heated-type",
    name: "Biogas Dryer – Externally Heated Type",
    short: "Biogas Dryer (Externally Heated)",
    icon: "biogasHeated",
    seoTitle: "Externally Heated Biogas Dryer (-40°C to -60°C, Low Purge) | Airsol",
    metaDescription:
      "Externally heated twin-tower biogas dryer (200 to 3,000 Nm³/hr) using dry hot biogas regeneration for -40°C to -60°C dew point with very low purge loss, engineered by Airsol.",
    h1: "Biogas dryer – externally heated type",
    summary:
      "Fully automatic twin-tower externally heated biogas dryer using dry hot biogas regeneration for -40°C (-60°C optional) dew point with very low purge loss (200–3,000 Nm³/hr).",
    image: {
      src: "/images/products/biogas-dryer-externally-heated.jpg",
      alt: "Externally heated twin-tower biogas dryer skid with regeneration heater",
      fit: "contain",
    },
    quoteProjectType: "biogas-drying",
    sections: [
      {
        heading: "Dry hot biogas regeneration with very low purge loss",
        paragraphs: [
          "Unlike conventional heatless dryers that consume larger shares of dry gas for unheated purging, Airsol's Externally Heated Biogas Dryer routes dry regeneration biogas through a pre-installed external heater before sweeping the off-stream molecular sieve tower.",
          "Hot biogas regeneration increases moisture desorption efficiency dramatically, achieving very low purge loss and maximizing usable CBG output for cylinder bottling or pipeline injection.",
        ],
      },
      {
        heading: "Achieving -40°C standard and -60°C on request",
        paragraphs: [
          "Engineered for 200 to 3,000 Nm³/hr at 5 to 15 kg/cm²(g) and up to 30°C inlet temperature, the twin-tower package reliably achieves a -40°C atmospheric dew point as standard and can be engineered down to -60°C (ATM) on request.",
          "Eliminating residual water vapor prevents pipeline corrosion, compressor cavitation and hydrate freezing across high-pressure CBG bottling and upgrading systems.",
        ],
      },
      {
        heading: "Compact single-skid design & automated reliability",
        paragraphs: [
          "Manufactured in-house as a customized, single skid-mounted unit combining dual molecular sieve vessels, external heater, actuated switching valves and automated controls for low operational and maintenance costs.",
        ],
      },
    ],
    specs: [
      { label: "Operation", value: "Fully Automatic" },
      { label: "Design & build", value: "Customized, Single Skid Mounted (manufactured in-house)" },
      { label: "Capacity range", value: "200 to 3,000 Nm³/hr" },
      { label: "Operating pressure", value: "5 to 15 kg/cm²(g)" },
      { label: "Inlet biogas temp.", value: "Up to 30°C" },
      { label: "Dew point", value: "-40°C ATM (-60°C possible on request)" },
      { label: "Type & regeneration", value: "Twin Tower with External Heater (Dry Hot Biogas)" },
      { label: "Purge loss", value: "Very Low" },
    ],
    selectionInputs: [
      "Biogas flow capacity (200 to 3,000 Nm³/hr)",
      "Operating pressure (5 to 15 kg/cm²g) and inlet temperature (up to 30°C)",
      "Target dew point (-40°C ATM standard or down to -60°C)",
      "Utility power availability and hazardous-area classification",
      "Downstream CBG compressor or pipeline interface requirements",
    ],
    applications: [
      "Compressed Bio-Gas (CBG) plants",
      "Sugar industries",
      "Breweries and wineries",
      "Dehumidification of landfill gas",
      "Wastewater treatment plants",
      "High-efficiency biogas upgrading and bottling lines",
    ],
    faqs: [
      {
        q: "How does the externally heated dryer reduce biogas purge loss?",
        a: "Heating the dry regeneration biogas externally boosts its water-carrying capacity, so far less dry biogas is required to regenerate the saturated molecular sieve bed.",
      },
      {
        q: "Can Airsol engineer the unit for -60°C dew point?",
        a: "Yes. Standard configuration delivers a -40°C atmospheric dew point, and custom builds can achieve -60°C dew point on request.",
      },
      {
        q: "Is the dryer supplied pre-assembled on a skid?",
        a: "Yes. Both molecular sieve towers, the external heater, switching valves, instruments and control panel are factory-mounted on a single skid for quick installation.",
      },
    ],
    related: [
      { label: "Biogas Dryer – Heatless Type", href: "/products/biogas-dryer-heatless-type" },
      { label: "Biogas Dehumidifier – Refrigerated Type", href: "/products/biogas-dehumidifier-refrigerated-type" },
      { label: "Request a biogas quote", href: "/request-a-quote?type=biogas-drying" },
    ],
  },
];

/** Products on the facts list that are covered on a service page rather than a product page. */
export const PRODUCT_EXTRAS = [
  {
    name: "Fresh air and exhaust ventilation systems",
    icon: "airflow" as const,
    summary: "Supply and extract systems for buildings, basements and industrial spaces.",
    href: "/services/industrial-ventilation",
  },
  {
    name: "AirnoX Metal Urban Furniture",
    icon: "urbanBench" as const,
    summary: "Outdoor benches, architectural planters, SS bollards, litter bins, shelters, pergolas and canteen tables.",
    href: "/products/airnox",
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
