/**
 * English source text for the whole site. Every other language file has the
 * same shape (checked by TypeScript). Brand, client and project names are not
 * translated and live in src/content.
 */
export const en = {
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    projects: "Projects",
    contact: "Contact",
    bookConsultation: "Book Consultation",
    terms: "Terms",
    privacy: "Privacy",
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
    menuNavLabel: "Site navigation",
    footerNavLabel: "Footer navigation",
    explore: "Explore",
    contactHeading: "Contact",
    rightsReserved: "All rights reserved.",
    language: "Language",
    promoTitle: "Planning a restaurant, hotel or cloud kitchen?",
    promoCta: "Talk to us",
  },
  site: {
    tagline: "Food & beverage consultants for restaurants, hotels and cloud kitchens.",
  },
  intro: {
    loadingLabel: "Loading Resto Consultancy",
    tagline: "Food & beverage consultants · Since 2011",
  },
  welcome: {
    title: "Welcome to Resto Mate Easy",
    subtitle: "We connect with you in your own language.",
    chooseLanguage: "Choose your language",
    ideaTitle: "Tell us your café or restaurant idea",
    ideaBody: "We'll help you plan it step by step.",
    projectsLabel: "successful projects completed",
    citiesTitle: "We are available across India",
    cities: [
      "Ahmedabad",
      "Surat",
      "Vadodara",
      "Kochi",
      "Coimbatore",
      "Mysuru",
      "Goa",
      "Patna",
      "Ranchi",
      "Jamshedpur",
      "Guwahati",
      "Indore",
      "Bhopal",
      "Raipur",
      "Dehradun",
      "Srinagar",
      "Siliguri",
    ],
    budgetLines: ["Your budget.", "Your business.", "Your brand."],
    budgetBody:
      "Tell us your investment budget and business vision. We'll help you build a business model that fits your goals.",
    buildButton: "Build my business model",
    next: "Next",
    back: "Back",
    skip: "Skip to website",
  },
  hero: {
    eyebrow: "Hospitality Consultants · India & International · Since 2011",
    headline: [
      [{ text: "We build hospitality" }],
      [{ text: "businesses that " }, { text: "win.", accent: true }],
    ] as { text: string; accent?: boolean }[][],
    description:
      "635+ projects across India and beyond — restaurants, cafés, hotels and cloud kitchens, from concept and kitchen design to licensing, staffing and a confident launch.",
    secondaryCta: "See our projects",
    statProjects: "Projects",
    statBrands: "Brands",
    statCountries: "Countries",
    statYears: "Years",
    scroll: "Scroll",
    showcaseCaption: "Restaurants · Lounges · Hotels · Kitchens",
  },
  ask: {
    title: "Ask Resto",
    placeholder: "Ask us anything…",
    submit: "Send question",
    suggestionsLabel: "Not sure where to start? Try one of these.",
    suggestions: [
      "Can you set up my restaurant from scratch?",
      "What does a kitchen layout with SOP include?",
      "Do you work with hotels and resorts?",
      "Can you help with menu planning and costing?",
    ],
  },
  about: {
    label: "Who we are",
    title: "Expert food & beverage consultants, from first plan to handover.",
    paragraphs: [
      "We help our clients set up fully functional food & beverage businesses. Our team has extensive experience in developing, launching and supporting many national and international start-ups, with end-to-end consulting — from sourcing raw materials to testing and manufacturing the product.",
      "We are a passionate, dedicated team providing hospitality solutions to prestigious clients. We offer technical and advisory support and work alongside architects and other consultants to deliver a product in line with the owner's vision and budget — and we're flexible enough to bring them on board as your project needs.",
    ],
    founderRole: "Founder, Resto Consultancy",
    marketCaption: "Projected CAGR of India's F&B market, 2019–2024 (Market Study)",
    marketBody:
      "Behind the success of food & beverage companies sit accurate, impeccable consultations — guidance on quality, productivity and process safety. Every new entrant needs a robust process plan, sound raw-material sourcing and the right ingredients in the right ratios.",
    philosophy:
      "We're inspired by clients who value creative design and want a competitive edge. We combine strategic thinking and creative insight with market trends and economic evaluation — so intuition and experience come together in an authentic brand story.",
  },
  services: {
    label: "What we do",
    title: "Everything it takes to open — and keep running.",
    intro:
      "End-to-end food & beverage consulting, organised the way a property actually comes together.",
    groups: [
      {
        title: "Restaurant set-up & SOPs",
        summary: "From the first floor plan to handing over a running property.",
        items: [
          "Kitchen and restaurant layout with SOP",
          "Food & beverage menu planning",
          "Menu-wise kitchen equipment & utensils procurement",
          "Food & beverage budgeting",
          "Menu, mocktail & cocktail trials",
          "Final presentation of food",
          "Standardised vendor management",
          "Overall staff budgeting",
          "Housekeeping materials as per SOP",
          "Housekeeping operations as per SOP",
          "Handover once the property is operational",
        ],
      },
      {
        title: "Kitchen operations",
        summary: "Systems that keep the kitchen consistent, safe and costed.",
        items: [
          "Food receiving",
          "Segregation of food products",
          "Storage facilities development",
          "Daily food & beverage operations as per SOP",
          "Food & beverage inventory",
          "Food & beverage costing",
        ],
      },
      {
        title: "Business & growth support",
        summary:
          "People, spaces, brands and partnerships — support that carries on long after opening day.",
        items: [
          "Manpower support",
          "Staff training & management",
          "Layout & interior support",
          "Auditing",
          "Handling leased properties",
          "Franchise support",
          "Brand support",
          "Property management on a profit-sharing basis",
        ],
      },
    ],
    cta: "All services",
  },
  projects: {
    label: "Projects",
    title: "Hotels, restaurants and kitchens we've delivered.",
    intro:
      "635+ projects across India and Bangladesh — here are some of them, from 3-star hotels and island resorts to Bengali restaurants, banquets and cloud kitchens.",
    featured: [
      {
        type: "Premium 3-star hotel · 54 keys",
        summary:
          "A 54-key premium three-star hotel on the coast at New Digha, West Bengal.",
      },
      {
        type: "Bengali restaurant · 92 + 54 covers",
        summary:
          "A 92-cover Bengali restaurant in Kolkata, followed by a 54-cover outlet in Dhaka. The brand now runs four outlets in Kolkata and one in Dhaka.",
      },
      {
        type: "Bengali restaurant & café · 40 + 20 covers",
        summary:
          "A 40-cover Bengali restaurant in Delhi and a 20-cover Bengali café in Noida for India's only multinational ethnic food & lifestyle brand inspired by Bengali culture.",
      },
      {
        type: "Cloud kitchen",
        summary:
          "A delivery-first cloud kitchen in Patuli, Garia — biryani, chaap and more.",
      },
    ],
    listHeading: "Featured projects",
    list: [
      "55 keys · 3-star hotel",
      "Restaurant & banquet",
      "200-cover multi-cuisine resto-bar",
      "92-cover Bengali restaurant",
      "54-cover Bengali restaurant",
      "Multi-cuisine restaurant & 500-cover banquet",
      "Cloud kitchen",
      "54 keys · Premium 3-star hotel",
      "Cloud kitchen",
      "Island resort",
      "40-cover Bengali restaurant · 20-cover Bengali café",
      "60-cover restaurant with 150-cover banquet",
    ],
    moreCta: "See the full gallery",
  },
  clients: {
    label: "Professional association",
    title: "Brands we've worked with.",
    intro:
      "From four-star hotels and Asia's largest lounge to bakery chains with 180+ outlets — the hospitality names we've partnered with.",
    groupTitles: [
      "Hotels & resorts",
      "Restaurants, lounges & bars",
      "Bakery & patisserie",
      "Cloud kitchens & FMCG",
    ],
    otherSectors:
      "Beyond hospitality, our clients include salon, kitchen-appliance and fashion brands — EyeCatcher, Häfele, Maaya, Adore India and many others.",
  },
  wall: {
    label: "Kitchens, people & press",
    title: "From our kitchens to the front page.",
    cta: "View the gallery",
    pressTag: "In the press",
    pressTitle: "Our work, across print and TV",
    aashirvaadTitle: "Food styling for Aashirvaad Mishti Doi",
    shootsTag: "Press shoots",
    shootsQuote:
      "Shoots for ABP (Anandabazar Patrika) at Monotel and Howard Johnson, Kolkata.",
    trainingTag: "Training",
    trainingTitle: "Training the floor team before opening",
    statTag: "Since 2011",
    statCaption: "projects delivered across India and Bangladesh.",
    bhojTitle: "First look: the fourth Bhoj Company outlet",
    afraaTitle: "Ambuja Neotia's Afraa Lounge",
    kitchensTag: "Kitchens",
    kitchensTitle: "A kitchen line, ready for service",
    brunchTitle: "Celebration cakes for 180+ outlets",
  },
  cta: {
    title: "Planning a restaurant, hotel or cloud kitchen? Let's talk.",
    body: "Tell us what you're building and we'll take it from there.",
    button: "Book a consultation",
  },
  pages: {
    about: {
      label: "About",
      title: "A passionate team of food & beverage consultants.",
      intro:
        "Since 2011 we've helped owners turn an idea, a site and a budget into a running restaurant, hotel or kitchen.",
    },
    services: {
      label: "Services",
      title: "From kitchen layout to handover.",
      intro:
        "Restaurant set-up, kitchen operations, staffing, franchise and brand support — planned, budgeted and documented as SOPs your team can follow.",
    },
    projects: {
      label: "Projects",
      title: "Our work, in kitchens, dining rooms and the press.",
      intro:
        "Projects completed since 2011, plus photos from the kitchens we've set up, the teams we've trained and the brands we've worked with.",
    },
    contact: {
      label: "Contact",
      title: "Tell us what you're building.",
      intro:
        "A new restaurant, a hotel F&B outlet, a banquet or a cloud kitchen — ask us anything and we'll get back to you.",
    },
  },
  contact: {
    askHeading: "Ask Resto",
    detailsHeading: "Reach us",
    detailsPending: "Phone, email and office address will be published here shortly.",
    stepsHeading: "What happens next",
    steps: [
      "We read your question and look at the property, concept and budget.",
      "We suggest the right scope — layout, menu, SOPs, staffing or a full set-up.",
      "We plan, budget and work with your architects through to handover.",
    ],
  },
  gallery: {
    label: "Gallery",
    title: "Photos from our projects and partners.",
    kitchen: "Kitchens we've set up",
    interior: "Dining rooms & interiors",
    training: "Training & teams",
    team: "Our people",
    creative: "Food styling & creatives for our clients",
    press: "In the press",
  },
  notFound: {
    label: "404",
    title: "This table isn't on the floor plan.",
    intro: "The page you're looking for has moved or never existed.",
    cta: "Back to home",
  },
  /* -------------------------------------------------------------- */
  /* Business areas (vision, opportunities, buy & sell, management, */
  /* licensing, manpower, why us, motto)                            */
  /* -------------------------------------------------------------- */
  biz: {
    nav: {
      opportunities: "Opportunities",
    },
    page: {
      label: "Opportunities",
      title: "Buy, sell, invest and grow in hospitality.",
      intro:
        "Franchise brands, restaurants and cafés for sale, acquisitions and partnerships — connecting the right opportunities with the right people across India.",
    },
    vision: {
      label: "Founder's vision",
      title: "Building a Connected Hospitality Ecosystem Across India",
      body: "To establish RestoMate Easy as a unified, technology-driven hospitality ecosystem that bridges the gap between business aspirations and successful execution. Our vision is to connect café owners, restaurant entrepreneurs, hospitality professionals and industry service providers on one integrated platform, providing accessible expertise, strategic business guidance and reliable support to empower sustainable operations, long-term growth and success across India's hospitality industry.",
      hub: "RestoMate Easy",
      nodes: [
        "Café owners",
        "Restaurant entrepreneurs",
        "Hospitality professionals",
        "Industry service providers",
      ],
      pillars: [
        "Accessible expertise",
        "Strategic business guidance",
        "Reliable support",
      ],
    },
    opportunities: {
      label: "Business & franchise opportunities",
      verbs: ["Buy", "Sell", "Invest", "Partner", "Grow"],
      title:
        "Connecting Hospitality Entrepreneurs with the Right Business Opportunities.",
      intro: [
        "At Resto Consultancy, we provide a professional platform for entrepreneurs, investors and hospitality business owners to explore, acquire, sell and expand opportunities across India's hospitality industry.",
        "Whether you are planning to invest in a franchise, acquire an existing restaurant, sell your café or bar, or explore strategic business partnerships, we help connect the right opportunities with the right people.",
      ],
      servicesLabel: "Our business services",
      services: [
        {
          title: "Franchise Opportunities",
          body: "Explore established franchise brands and discover opportunities to start and expand your hospitality business.",
        },
        {
          title: "Restaurant & Café for Sale",
          body: "Connect with potential buyers and sellers for existing restaurants, cafés and food businesses.",
        },
        {
          title: "Bar & Restaurant Acquisition",
          body: "Explore business acquisition, ownership transfers and opportunities to acquire operational hospitality establishments.",
        },
        {
          title: "Business Investment & Partnerships",
          body: "Connect with investors, business owners and potential partners to explore strategic collaborations and business expansion.",
        },
        {
          title: "Business Expansion & Development",
          body: "Explore new locations, business opportunities and expansion possibilities across India.",
        },
      ],
      approachLabel: "Our approach",
      approach:
        "We aim to simplify hospitality business transactions by connecting entrepreneurs, investors, buyers, sellers and franchise brands through a trusted professional network.",
      tagline: [
        "Your Business Vision.",
        "Our Industry Connections.",
        "Endless Opportunities.",
      ],
    },
    buySell: {
      label: "Restaurant & café buying and selling",
      title: "Across India",
      verbs: ["Buy", "Sell", "Connect"],
      intro:
        "A dedicated business platform by Resto Consultancy, connecting restaurant, café, bar and hotel owners with potential buyers across India.",
      intro2:
        "Whether you want to buy an existing hospitality business or sell your restaurant, café, bar or hotel, submit your complete requirements through our inquiry form.",
      formTitle: "Submit your inquiry",
      options: [
        {
          title: "Buy a business",
          body: "Looking to purchase a restaurant, café, bar or hotel? Share your requirements and preferred location.",
        },
        {
          title: "Sell your business",
          body: "Want to sell your existing restaurant, café, bar or hotel? Submit your business details and expected selling price.",
        },
      ],
      form: {
        fullName: "Full name",
        phone: "Contact number",
        email: "Email address",
        type: "Inquiry type",
        typeBuy: "Buy",
        typeSell: "Sell",
        category: "Business category",
        categories: ["Restaurant", "Café", "Bar", "Hotel", "Cloud kitchen", "Other"],
        choose: "Choose…",
        businessName: "Business name (if applicable)",
        city: "City & location",
        budgetBuy: "Expected budget",
        budgetSell: "Expected selling price",
        notes: "Additional requirements",
        submit: "Submit your inquiry",
        mailHint:
          "Submitting opens your email app with these details filled in — just press send.",
      },
      emailLabel: "Official inquiry email",
      reviewNote:
        "Our team will review your inquiry and contact you for further discussion.",
      footer: "Connecting Buyers & Sellers Across India's Hospitality Industry.",
    },
    management: {
      label: "Resto business management",
      title: "From Small Businesses to Established Hospitality Brands",
      types: [
        "Hotels",
        "Restaurants",
        "Cafés",
        "Bars",
        "Pubs",
        "Cloud Kitchens",
        "Bakeries",
        "Sweet Shops",
        "Food Courts",
        "QSRs",
        "Catering & More",
      ],
      tagline: ["Your Business.", "Our Management.", "Your Growth."],
      body: "Complete hospitality business management & operational support by Resto Consultancy.",
    },
    licensing: {
      label: "Pan-India business licensing & compliance",
      kicker: ["License", "Registration", "Documentation", "Approval assistance"],
      title: "Professional Licensing & Regulatory Support Across India",
      body: "Resto Consultancy provides professional assistance to entrepreneurs, startups, restaurants, cafés, hotels, bars, bakeries and other businesses across India for business licensing, statutory registrations, regulatory documentation and government application processes.",
      servicesLabel: "Our services",
      services: [
        "FSSAI Licensing & Registration",
        "GST Registration",
        "Trade License",
        "Shop & Establishment Registration",
        "Fire Safety NOC Assistance",
        "Liquor License Assistance",
        "Pollution Control Permissions",
        "Other Business Licenses & Regulatory Registrations",
      ],
      coverage: "Service coverage: All India",
      tagline: "Simplifying Business Compliance. Supporting Entrepreneurs Across India.",
    },
    manpower: {
      label: "Manpower & staffing solutions",
      verbs: ["Hire", "Recruit", "Deploy"],
      body: "Providing skilled, trained and experienced hospitality professionals for hotels, restaurants, cafés, bars, pubs, bakeries, cloud kitchens and other hospitality businesses across India.",
      categoriesLabel: "Our staffing categories",
      categories: [
        "Executive Chefs & Head Chefs",
        "Sous Chefs & CDPs",
        "Commis Chefs & Kitchen Helpers",
        "Restaurant & Café Staff",
        "Hotel Management Staff",
        "F&B Service Professionals",
        "Bar Staff & Bartenders",
        "Housekeeping Staff",
        "Supervisors & Managers",
        "Skilled & Unskilled Hospitality Manpower",
      ],
      coverage: "Service coverage: Pan India",
      tagline: "The Right People. The Right Place. The Right Hospitality Team.",
    },
    turnkey: {
      label: "Turnkey projects & kitchen solutions",
    },
    why: {
      label: "Why Resto Consultancy?",
      title:
        "Running a Restaurant? Congratulations! You Have 99 Problems. Let Us Handle 98!",
      problemsLeft: "Problems left",
      items: [
        {
          emoji: "🇮🇳",
          title: "Pan India",
          body: "From Kashmir to Kanyakumari, we bring the Hospitality Ki Taiyaari!",
        },
        {
          emoji: "💸",
          title: "Affordable prices, not owner's surprises!",
          body: "Great professional services without making your bank balance cry! 😜",
        },
        {
          emoji: "👨‍🍳",
          title: "We know hospitality — not just how to Google it!",
          body: "Real kitchen experience, real business knowledge and zero textbook drama!",
        },
        {
          emoji: "🤝",
          title: "6 months free handholding support!",
          body: "We don't just shake hands and disappear. Your project is done, but our support isn't gone! 😉",
        },
        {
          emoji: "🔥",
          title: "Your kitchen is on fire? Don't panic!",
          body: "Before calling the fire brigade, call Resto! We help turn operational chaos into organised business!",
        },
        {
          emoji: "📊",
          title: "Less wastage, more profit — that's the real magic!",
          body: "Because throwing food away is not a business strategy!",
        },
        {
          emoji: "🎯",
          title: "You own the dream. We handle the scheme!",
          body: "From planning to operations, we help keep your hospitality business moving.",
        },
      ],
    },
    motto: {
      label: "Our motto",
      lines: ["You Bring the Dream.", "We Bring the Team."],
      slogan: "Restaurant Made Easy.",
      joke: "We Take Hospitality Seriously. Ourselves? Not Always! 😂",
    },
    more: {
      label: "More ways we help",
      title: "One partner for the whole journey.",
      explore: "Explore",
      cards: [
        {
          title: "Business & franchise opportunities",
          line: "Buy • Sell • Invest • Partner • Grow",
        },
        {
          title: "Restaurant & café buying and selling",
          line: "Buy • Sell • Connect — across India",
        },
        {
          title: "Resto business management",
          line: "Your Business. Our Management. Your Growth.",
        },
        {
          title: "Pan-India licensing & compliance",
          line: "License • Registration • Documentation • Approval",
        },
        { title: "Manpower & staffing solutions", line: "Hire • Recruit • Deploy" },
      ],
    },
    lead: {
      startProject: "Start Your Project",
      freeConsultation: "Free Consultation",
      languagesLead: "We consult in",
      languagesNote: "English, Hindi and regional languages — wherever you need us.",
      project: {
        title: "Start your project",
        intro:
          "Tell us what you're planning. Our team will review it and get back to you with the next steps.",
      },
      consult: {
        badge: "Free · No obligation",
        title: "Book a free consultation",
        intro:
          "A free first conversation with our consultant about your business idea and plans — in the language you're most comfortable with.",
      },
      fields: {
        name: "Full name",
        phone: "Phone / WhatsApp",
        email: "Email address",
        city: "City",
        language: "Preferred language",
        time: "Best time to call",
        times: ["Morning", "Afternoon", "Evening"],
        projectType: "What are you planning?",
        types: [
          "Restaurant",
          "Café",
          "Hotel / Resort",
          "Bar / Lounge",
          "Cloud kitchen",
          "Bakery / Sweet shop",
          "Other",
        ],
        budget: "Approximate budget",
        idea: "Tell us about your idea",
        choose: "Choose…",
      },
      submit: "Send request",
      mailHint: "Your email app opens with these details — just press send.",
      consent: "By sending, you agree to our",
      privacy: "Privacy Policy",
      whatsapp: "Chat on WhatsApp",
      call: "Call us",
      close: "Close",
    },
    interiors: {
      nav: "Interiors & Exterior",
      brand: "RESTO",
      name: "Interiors & Exterior",
      tagline: "Premium design for your restaurant",
      disciplines: [
        "Construction",
        "Interior Design",
        "Commercial Kitchen Setup",
        "Layout & Workflow",
      ],
      promise: "From concept to opening — one coordinated partner.",
      explore: "Explore Interiors & Exterior",
      who: {
        label: "Who we are",
        title: "Design, construction and setup — together.",
        body: [
          "RESTO INTERIORS & EXTERIOR brings restaurant design, construction and setup services together for cafés, restaurants, cloud kitchens and hospitality spaces. We focus on the connection between guest experience, practical operations and a distinctive brand environment.",
          "From the first concept discussion to kitchen planning, interior fit-out and project coordination, our aim is to help clients shape spaces that look professional and work efficiently.",
        ],
        highlights: [
          {
            title: "End-to-End Support",
            body: "Concept, planning, construction, interiors and kitchen setup.",
          },
          {
            title: "Hospitality Focus",
            body: "Guest comfort, staff movement and operational workflow.",
          },
        ],
      },
      foundation: {
        label: "Our foundation",
        title: "Vision, Mission & Core Values",
        visionLabel: "Vision",
        vision:
          "To be a trusted restaurant design and build partner, creating inspiring, efficient and memorable hospitality spaces.",
        missionLabel: "Mission",
        mission:
          "To deliver practical and premium restaurant solutions through thoughtful design, quality-focused execution and coordinated project support.",
        values: [
          { title: "Quality", body: "Thoughtful materials and workmanship." },
          { title: "Integrity", body: "Clear communication and coordination." },
          { title: "Innovation", body: "Fresh ideas shaped around each concept." },
          {
            title: "Customer Focus",
            body: "Decisions centred on client and guest needs.",
          },
        ],
      },
      servicesLabel: "What we build",
      services: [
        {
          label: "Kitchen solutions",
          title: "Commercial Kitchen Setup",
          intro:
            "A professional kitchen is the operational heart of every restaurant. We help plan kitchen spaces around menu requirements, equipment, service volume, hygiene and safe movement.",
          points: [
            {
              title: "Kitchen Planning",
              body: "Section-wise zoning for receiving, storage, preparation, cooking, plating and wash-up.",
            },
            {
              title: "Equipment Selection",
              body: "Planning for cooking ranges, refrigeration, preparation and washing equipment.",
            },
            {
              title: "Ventilation & Utilities",
              body: "Coordination considerations for exhaust, HVAC, power, water and drainage.",
            },
            {
              title: "Workflow & Hygiene",
              body: "Layouts designed to support clean, logical and efficient operations.",
            },
          ],
        },
        {
          label: "Construction & fit-out",
          title: "Restaurant Construction",
          intro:
            "From site preparation to finishing, restaurant construction requires careful sequencing and coordination. We support project planning and execution across key civil and fit-out activities.",
          points: [
            {
              title: "Civil & Structural Work",
              body: "Site preparation and construction coordination.",
            },
            {
              title: "MEP Coordination",
              body: "Electrical, plumbing, drainage and HVAC interfaces.",
            },
            {
              title: "Interior Fit-Out",
              body: "Partitions, ceilings, flooring, finishes and installation.",
            },
            {
              title: "Site Supervision",
              body: "Progress reviews, coordination and quality checks.",
            },
          ],
        },
        {
          label: "Interior design",
          title: "Restaurant Interiors & Dining Spaces",
          intro:
            "Create a welcoming atmosphere that reflects the restaurant's identity. We consider layout, lighting, furniture, finishes and details as one connected guest experience.",
          points: [
            {
              title: "Dining Layout",
              body: "Comfortable seating, table spacing and circulation.",
            },
            {
              title: "Lighting & Ambience",
              body: "Mood-setting and functional lighting.",
            },
            {
              title: "Walls & Finishes",
              body: "Feature walls, panels and durable surfaces.",
            },
            {
              title: "Furniture & Décor",
              body: "Furniture and styling aligned to the concept.",
            },
          ],
        },
        {
          label: "Planning",
          title: "Kitchen Layout & Space Planning",
          intro:
            "A well-planned restaurant balances front-of-house ambience with back-of-house performance. Layouts should support efficient movement, smart space use and clear service flow.",
          points: [
            {
              title: "Front of House",
              body: "Entrance, waiting, dining, counter and guest circulation.",
            },
            {
              title: "Back of House",
              body: "Kitchen sections, storage, wash-up and staff movement.",
            },
            {
              title: "Service Flow",
              body: "Clear routes for food dispatch, clearing and replenishment.",
            },
            {
              title: "Space Utilisation",
              body: "Practical zoning that makes the most of the available area.",
            },
          ],
        },
      ],
      process: {
        label: "Delivery",
        title: "Our Project Process",
        steps: [
          {
            title: "Consultation",
            body: "Understand the concept, requirements, site and budget.",
          },
          {
            title: "Design & Planning",
            body: "Prepare space plans, kitchen workflow and design direction.",
          },
          {
            title: "Selection",
            body: "Review materials, finishes and kitchen equipment.",
          },
          {
            title: "Construction & Fit-Out",
            body: "Coordinate site work, installation and execution.",
          },
          {
            title: "Quality Review",
            body: "Review workmanship, safety and agreed scope.",
          },
          {
            title: "Handover",
            body: "Final walkthrough, completion review and handover.",
          },
        ],
      },
      why: {
        label: "Partnership",
        title: "Why Choose Resto",
        intro:
          "Restaurant projects bring together design, construction, kitchen equipment and operational requirements. A coordinated approach helps keep these elements aligned from planning through execution.",
        points: [
          {
            title: "Hospitality Understanding",
            body: "Solutions shaped around restaurants, cafés and cloud kitchens.",
          },
          {
            title: "Integrated Services",
            body: "Construction, interiors, kitchen setup and layout planning.",
          },
          {
            title: "Practical Execution",
            body: "A focus on function, durability and guest experience.",
          },
          {
            title: "Coordinated Project Support",
            body: "Communication and review through key project stages.",
          },
        ],
      },
      cta: {
        title: ["Let's build your next", "restaurant."],
        body: "Whether you are opening a new restaurant, upgrading an existing space or planning a commercial kitchen, Resto is ready to discuss your project.",
        contactLabel: "Contact Resto Consultancy",
        locationsLabel: "Service locations",
        call: "Call",
        whatsapp: "WhatsApp",
        email: "Email us",
      },
    },
    solutions: {
      nav: "Buy & Sell",
      label: "Restaurant Business Solutions",
      title: "Buy & Sell",
      intro:
        "Whether your business needs a turnaround, a partner, a buyer or the right equipment — choose what you need and we'll connect you with the right people.",
      steps: ["Choose a category", "Share basic details", "We connect you"],
      categoriesLabel: "What do you need?",
      categories: [
        {
          title: "Business Running at a Loss",
          body: "Get professional guidance to improve your business.",
        },
        {
          title: "Looking for a Business Partner",
          body: "Connect with potential investors or business partners.",
        },
        {
          title: "Want to Sell Your Restaurant?",
          body: "List your restaurant for sale and connect with interested buyers.",
        },
        {
          title: "Looking to Buy a Restaurant?",
          body: "Explore available restaurant businesses for purchase.",
        },
        {
          title: "Sell Your Kitchen Equipment",
          body: "List new or used kitchen equipment for sale.",
        },
        {
          title: "Buy Kitchen Equipment",
          body: "Find equipment available for purchase.",
        },
        {
          title: "Business Investment & Takeover",
          body: "Explore investment and business takeover opportunities.",
        },
      ],
      enquire: "Enquire",
      plansLabel: "Subscription Plans & Support",
      plansTitle: "Affordable plans for every stage",
      plansIntro:
        "Paid plans for business listings, buyer–seller connections and professional consultancy support.",
      plans: [
        {
          name: "Listing",
          tagline: "Get your business or equipment seen.",
          features: [
            "Business or equipment listing",
            "Shared with interested buyers",
            "Email & WhatsApp support",
          ],
        },
        {
          name: "Connect",
          tagline: "Meet the right buyers, sellers and partners.",
          features: [
            "Everything in Listing",
            "Featured placement",
            "Buyer–seller & investor matching",
            "Dedicated relationship manager",
          ],
        },
        {
          name: "Consult",
          tagline: "Expert support from start to deal.",
          features: [
            "Everything in Connect",
            "Professional consultancy sessions",
            "Business review & improvement plan",
            "Help with negotiation & handover",
          ],
        },
      ],
      popular: "Most popular",
      priceOnRequest: "Price on request",
      askPrice: "Ask for price",
      enquiryLabel: "Enquiry & WhatsApp Support",
      enquiryTitle: "Tell us what you need",
      enquiryIntro:
        "Share a few basic details and our team will get back to you — or message us on WhatsApp for a quicker reply.",
      whatsappTitle: "Business Solutions WhatsApp",
      whatsappCta: "Chat on WhatsApp",
      fields: {
        category: "Category",
        name: "Full name",
        phone: "Phone / WhatsApp",
        email: "Email address",
        city: "City",
        business: "About your business",
        budget: "Budget / expected price",
        requirements: "Your requirements",
      },
      submit: "Send enquiry",
    },
    hospiverse: {
      label: "Resto Hospiverse",
      tagline: "Connecting Hospitality Beyond Borders",
      marketsLabel: "Explore Our International Markets",
      countries: [
        "Maldives",
        "Thailand",
        "Bangladesh",
        "Nepal",
        "Dubai",
        "Saudi Arabia",
        "Qatar",
        "Denmark",
        "Indonesia",
      ],
      otherCountry: "India / Other",
      localTime: "Local time",
      selectHint: "Tap a country to start your enquiry",
      formTitle: "Have a Project in Mind?",
      formNote:
        "Select your country and share your details, business plans and requirements with us. Our team will review your enquiry and coordinate with you to provide the right hospitality solutions.",
      fields: {
        name: "Full Name",
        country: "Country",
        email: "Email Address",
        phone: "Contact Number",
        businessType: "Business Type",
        plan: "Your Project Plan & Requirements",
      },
      submit: "Submit Your Enquiry",
    },
    videos: {
      label: "On video",
      title: "Meet the people behind Resto",
      intro:
        "Hear from our founder and see our team at work — the kitchens, the training and the openings.",
      founder: {
        title: "A message from our founder",
        caption: "Why we started Resto and how we work with every client.",
      },
      team: {
        title: "Our team at work",
        caption: "Behind the scenes — kitchens, training and launch days.",
      },
      play: "Play video",
      comingSoon: "Video coming soon",
      close: "Close",
    },
    partners: {
      label: "Our trusted brand partners",
      title: "Brands that trust Resto.",
      intro:
        "From hotels and resorts to neighbourhood cafés, bakeries and quick-service chains — names we're proud to work alongside.",
      yourBrand: "Your brand, next?",
      cta: "Let's talk",
    },
    ui: {
      backToTop: "Back to top",
      view: "View",
      followUs: "Follow us",
      whatsappTitle: "Chat with us on WhatsApp",
      whatsappNote:
        "Tap to open WhatsApp and tell us about your idea — our team will get back to you.",
      chatNow: "Chat now",
      online: "Online",
    },
    heroChips: [
      "Kitchen design",
      "Menu engineering",
      "Licensing",
      "Staffing",
      "Interiors",
      "Franchise",
    ],
    chef: {
      label: "In the kitchen",
      title: "Live from our kitchen",
      intro:
        "Our Corporate Chef, Chef Sukhmanpreet Kaur, at work — from a plated sushi and sashimi showcase to a busy live counter at an event.",
      showcase: "Sushi & sashimi showcase",
      counter: "Event live counter",
      soundOn: "Sound on",
      soundOff: "Sound off",
      play: "Play",
      pause: "Pause",
    },
    support: {
      badge: "6 months free support",
      heroLine: "Every project includes 6 months of free handholding after launch",
      label: "Our promise",
      title: "We stay with you for 6 months after opening — free.",
      body: "Most consultants leave on opening day. We don't. Every set-up project includes six months of free handholding support, so your team, your menu and your numbers settle in properly.",
      sealNumber: "6",
      sealUnit: "months",
      sealText: "free support",
      monthLabel: "Month",
      months: [
        { title: "Opening weeks", body: "Regular check-ins while service settles in." },
        { title: "Team & SOPs", body: "Staff refreshers and SOP audits." },
        { title: "Menu & costing", body: "Menu engineering and food-cost review." },
        { title: "Stock & wastage", body: "Purchase, inventory and wastage control." },
        { title: "Sales & marketing", body: "Footfall, delivery and promotion review." },
        { title: "Health check", body: "A full review and a plan for the year ahead." },
      ],
      cta: "Ask about free support",
      footer: "6 months free handholding support with every project",
    },
    focus: {
      label: "What we're known for",
      title: "Restaurant, cloud kitchen & hotel F&B consultants",
      items: [
        {
          title: "Restaurant consultants in Kolkata",
          body: "Since 2011 we have planned, built and launched restaurants, cafés and banquets across Kolkata and West Bengal — concept, kitchen layout, licences, menu, staffing and SOPs.",
        },
        {
          title: "Cloud kitchen setup in India",
          body: "Delivery-first kitchens across India: location and aggregator strategy, compact kitchen design, equipment, FSSAI licensing, menu engineering and packaging.",
        },
        {
          title: "Hotel F&B consultancy",
          body: "Food & beverage planning for hotels and resorts — restaurants, bars, banquets and in-room dining, with kitchen design, outlet concepts, costing and staff training.",
        },
      ],
      cta: "Talk to a consultant",
    },
    launches: {
      label: "Launch diary",
      title: "From training day to handover.",
      intro:
        "Behind the scenes of our recent launches — kitchen training, recipe trials, food shoots and the day we hand over a ready-to-run business.",
      projects: [
        {
          name: "FloraForge Vegan Kitchen",
          type: "Vegan restaurant · Full set-up",
          summary: "From the coming-soon board to a trained kitchen team and a project-completion certificate.",
        },
        {
          name: "Café opening",
          type: "Café · Launch & handover",
          summary: "Opening day — welcoming the owner and handing over a café ready to run.",
        },
      ],
      stages: {
        brand: "Coming-soon branding",
        training: "Kitchen team training",
        trials: "Recipe trials & tasting",
        shoot: "Food photography",
        handover: "Project handover",
        opening: "Opening day",
      },
      next: "Then: 6 months of free support",
      nextBody: "Handover isn't goodbye. Every launch is followed by six months of free handholding.",
      photos: "photos",
    },
    dahi: {
      label: "Resto Team",
      title: "Team Dimaag Ka Dahi",
      intro:
        "The crew behind every opening — chefs, service teams and the people who make it happen, from Kolkata to the Gulf.",
      close: "Close",
      prev: "Previous photo",
      next: "Next photo",
      open: "Open photo",
    },
    team: {
      label: "Our team",
      title: "The faces behind Resto",
      intro:
        "Real chefs and seasoned operators — the people who'll stand in your kitchen with you, from the first plan to a packed opening night.",
      roles: {
        cofounder: "Resto Co-founder",
        corporateChef: "Resto Corporate Chef",
        director: "Director",
      },
    },
  },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;

/** Shape every translation must follow. */
export type Messages = Widen<typeof en>;
