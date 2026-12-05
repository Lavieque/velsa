import { profile } from "./entities";
import type { Content } from "./types";

export const en: Content = {
  profile: {
    tagline: "Technology & Digital Solutions",
    founderRole: "Founder & Software Developer",
    availability: "Available for new projects since 2024",
    location: "Portugal — working with companies nationwide",
  },

  nav: [
    { key: "services", label: "Services" },
    { key: "projects", label: "Projects" },
    { key: "products", label: "Products" },
    { key: "about", label: "About" },
    { key: "contact", label: "Contact" },
  ],

  ctaLabel: "Get in touch",

  hero: {
    headline: "Technology that solves real problems.",
    subhead:
      "Websites, software, APIs, integrations and automation, built around what your business actually needs.",
    ctaPrimary: "Discuss a project",
    ctaSecondary: "See projects",
  },

  problems: {
    headline: "I don't start with the technology. I start with the problem.",
    items: [
      {
        problem: "We spend far too long doing this by hand.",
        solution: "Process automation.",
      },
      {
        problem: "Our systems don't talk to each other.",
        solution: "APIs and integrations.",
      },
      {
        problem: "We need a system that fits how we actually work.",
        solution: "Custom software.",
      },
      {
        problem: "Our information is scattered everywhere.",
        solution: "Databases and centralisation.",
      },
      {
        problem: "We need a stronger presence online.",
        solution: "Website or web platform.",
      },
    ],
  },

  services: {
    headline: "I build custom digital solutions.",
    intro:
      "Every business has different needs. I develop technology that fits the processes, systems and goals of each project.",
    cta: "Explore the services",
    items: {
      websites: {
        title: "Websites & Applications",
        description: "Company websites, web platforms and custom applications.",
        detail:
          "From company websites to full web platforms, I design and build around what the business actually needs — not around a generic template. The result is fast, easy to maintain and ready to grow.",
        includes: [
          "Interface and user experience design",
          "Frontend and backend development",
          "Performance and technical SEO optimisation",
          "Integration with your existing systems and tools",
        ],
        benefits: [
          "Modern design, focused on the user experience",
          "Technical SEO handled from day one",
          "Fully responsive, on any device",
          "Built to grow with the business",
        ],
      },
      apis: {
        title: "APIs & Integrations",
        description: "APIs and connections between different systems, services and platforms.",
        detail:
          "When a company's systems don't talk to each other, work gets duplicated and data goes missing. I build custom APIs and third-party integrations so information flows one way, with no manual steps.",
        includes: [
          "REST API design and documentation",
          "Integration with payment, invoicing and CRM services",
          "Data synchronisation between systems",
          "Authentication and access control",
        ],
        benefits: [
          "Data always in sync across systems",
          "Less duplicated manual work",
          "Clearer information flows",
          "Easy to extend to new systems",
        ],
      },
      automation: {
        title: "Automation",
        description: "Automation of repetitive tasks and processes.",
        detail:
          "Repetitive tasks eat the time that should go into work that matters. I map the manual processes in your day-to-day and build reliable automation around them, with clear alerts and a record of what ran.",
        includes: [
          "Review of your existing manual processes",
          "Automation of repetitive tasks and approval flows",
          "Automatic alerts and notifications",
          "Logging and audit trail of every run",
        ],
        benefits: [
          "Fewer repetitive tasks for the team",
          "Faster responses to clients and partners",
          "A clear record of what was automated",
          "Less room for human error",
        ],
      },
      data: {
        title: "Data & Databases",
        description: "Structuring, integrating and building data-driven solutions.",
        detail:
          "Data spread across spreadsheets and disconnected systems slows every decision down. I structure solid databases and centralise the information, so it stays accurate and available to the people who need it.",
        includes: [
          "Database modelling",
          "Migration and clean-up of existing data",
          "Custom reports and dashboards",
          "Backup and data security policies",
        ],
        benefits: [
          "Information centralised in one place",
          "Reports that are always up to date",
          "Faster, better-informed decisions",
          "Secure, well-structured data",
        ],
      },
      "custom-software": {
        title: "Custom Software",
        description: "Systems built specifically around the needs of the business.",
        detail:
          "Not every problem is solved by an off-the-shelf tool. I design and build systems around how the business actually works, instead of forcing your processes to bend to generic software.",
        includes: [
          "Requirements gathered directly with your team",
          "Architecture sized for real-world usage",
          "Incremental development, with visible deliveries",
          "Technical documentation for the delivered system",
        ],
        benefits: [
          "Processes that fit the business, not the other way round",
          "Architecture sized for real-world usage",
          "Visible deliveries throughout the project",
          "Clear documentation of what was delivered",
        ],
      },
      maintenance: {
        title: "Maintenance & Support",
        description: "Fixing, improving and evolving existing applications.",
        detail:
          "A system in production needs ongoing care: bug fixes, small improvements and adapting to new needs. I act as that system's long-term technical partner, not only as the person who first built it.",
        includes: [
          "Bug fixing and monitoring",
          "Small improvements and one-off requests",
          "Dependency and security updates",
          "A direct, dependable technical contact",
        ],
        benefits: [
          "A system that stays current and secure",
          "Fast turnaround on one-off requests",
          "A direct, dependable technical contact",
          "Continuous evolution, without starting over",
        ],
      },
      consulting: {
        title: "Technology Consulting",
        description:
          "Strategy and support in choosing the right technology for each project.",
        detail:
          "Before choosing a technology, you need to understand the problem properly. I help identify the approach that fits the business — architecture, stack, priorities — and support the technical transition, without over-engineering the answer.",
        includes: [
          "Review of technical needs and priorities",
          "Architecture and technology stack recommendations",
          "Code review and technical audits",
          "Support for your team through the transition",
        ],
        benefits: [
          "Technical decisions grounded in reasoning, not trends",
          "Less risk in technology investments",
          "An independent, impartial technical partner",
          "Close support throughout the process",
        ],
      },
    },
  },

  process: {
    headline: "From idea to solution.",
    steps: [
      { number: "01", title: "Discover", description: "Understand the business, the problem and the goals." },
      { number: "02", title: "Plan", description: "Define requirements, architecture and technical approach." },
      { number: "03", title: "Build", description: "Develop and integrate the solution." },
      { number: "04", title: "Test", description: "Validate functionality, performance and behaviour." },
      { number: "05", title: "Deliver", description: "Put the solution into production." },
      { number: "06", title: "Evolve", description: "Maintenance, improvements and new features." },
    ],
  },

  projects: {
    headline: "Selected projects",
    cta: "See all projects",
    items: {
      "real-stiles": {
        category: "Website · E-commerce",
        summary:
          "A Mozambican online store spanning fashion, electronics, beauty, sport and homeware, run from Chimoio and shipping nationwide.",
        description:
          "An e-commerce platform in Mozambique, with a category-based catalogue, local payment methods (M-Pesa, e-Mola, mKesh and card) and a delivery estimate before checkout.",
        clientIntro:
          "Real Stiles Multi Service is a Mozambican online store based in Chimoio, in Manica province, with a catalogue across several categories — fashion, electronics, beauty, sport, kids and homeware — built to reach customers across the whole country.",
        challengeHeading: "One store, every category",
        problem:
          "The brand needed an online store that could present a very broad catalogue in an organised way, with payment methods suited to the Mozambican market. Because the goods are imported, customers also had to see how long delivery takes and what it costs before confirming an order, and have a direct support channel.",
        solution:
          "I built the store in Next.js with Firebase: category-based navigation, featured promotions, new arrivals and best sellers, and product filtering and sorting. Payment runs through M-Pesa, e-Mola, mKesh or Visa and Mastercard, and an order can be completed without creating an account. A delivery calculator estimates the cost from the province, the method — collection in Chimoio, terminal pickup or delivery to the door — and the parcel weight, with an estimated 15 to 30 working days covering sourcing, import and delivery; after checkout, customers follow the order by reference. The catalogue is imported from international suppliers (Temu, Shein, AliExpress, Zara, H&M, AboutYou) through TradeFlow, my own product import engine, and customer support runs through WhatsApp.",
        responsibilities: [
          "Frontend development of the store in Next.js",
          "Database and authentication on Firebase",
          "Navigation structure and category-based catalogue",
          "Supplier catalogue import via TradeFlow",
          "Payment integration (M-Pesa, e-Mola, mKesh and card)",
          "Delivery calculator and order tracking",
          "WhatsApp support integration",
        ],
        result:
          "Live in production at realstiles.co.mz, with an active catalogue across several categories, local payments, and delivery from Chimoio to the whole country.",
      },
      "agro-trades": {
        category: "Corporate website · CMS",
        summary:
          "A bilingual corporate site for a Mozambican farming company, with content the client edits themselves.",
        description:
          "A corporate website in Next.js for AGRO TRADES, LDA, with Portuguese and English content managed through a CMS and a contact form delivered by email.",
        clientIntro:
          "AGRO TRADES, LDA is a Mozambican farming company based in Nampula, growing in the Moma district, working in rice, cereals and vegetables, agricultural mechanisation and industrial processing.",
        challengeHeading: "An online presence the company controls",
        problem:
          "The company had no online presence and needed to present its services and farming campaign to partners and institutions, in Portuguese and English, without depending on a developer every time the content changed.",
        solution:
          "I built the site in Next.js, with content held in Zod-validated files and edited by the client through TinaCMS, so they can change copy, services and images on their own. Every page exists in Portuguese and English, the contact form sends email through Resend, and direct contact runs through WhatsApp. The site is hosted on Vercel, with a JavaScript budget checked at build time.",
        responsibilities: [
          "Website development in Next.js",
          "Bilingual content structure validated with Zod",
          "TinaCMS integration for client-side editing",
          "Contact form with email delivery via Resend",
          "Technical SEO and a JavaScript budget checked at build time",
          "Deployment and hosting on Vercel",
        ],
        result:
          "Live in production at agrotrades.co.mz, bilingual and maintained by the client themselves.",
      },
      "ml-transport": {
        category: "Corporate website · Quote requests",
        summary:
          "A site for a Mozambican chauffeur-hire company, where a quote goes out by email or WhatsApp.",
        description:
          "A single-page site for ML Transport, in Marracuene, with the vehicle's journey as a scroll-driven video and a quote form that either sends an email or opens WhatsApp with the request already written.",
        clientIntro:
          "ML Transport is a company in Marracuene, Mozambique, renting out vehicles with a driver for trips and excursions, weddings, special events and tourism.",
        challengeHeading: "Asking for a quote, without the friction",
        problem:
          "The company worked over the phone and WhatsApp, with no online presence. It needed to show the vehicle and the services to people looking for transport, and to receive requests that already carried the essentials — date, route and number of passengers — without putting a long form in the way.",
        solution:
          "I built a single-page site in HTML, CSS and JavaScript, with no framework, so it loads quickly over mobile connections. The vehicle's journey is a scroll-driven video, and the gallery shows the outside and the inside of the Nissan NV350. The quote form offers two paths: send it by email, through a dedicated endpoint with a honeypot field and a send limit, or open WhatsApp with the request already written. The site is hosted on Vercel.",
        responsibilities: [
          "Design and development of the site in HTML, CSS and JavaScript",
          "Scroll-driven video of the vehicle's journey",
          "Gallery of the vehicle inside and out",
          "Quote form that sends by email or hands off to WhatsApp",
          "Bot protection and a send limit on the quote endpoint",
          "Technical SEO and deployment on Vercel",
        ],
        result:
          "Live in production at mltransport.co.mz, with quote requests arriving by email or WhatsApp.",
      },
    },
  },

  products: {
    headline: "Products.",
    intro:
      "Alongside client work, I build my own digital products to solve specific problems.",
    cta: "See all products",
    items: {
      tradeflow: {
        category: "Product import engine",
        headline: "Automatic product extraction from marketplaces, via API.",
        problem:
          "Importing products from marketplaces into your own store by hand — title, price, images, variants — is slow and repetitive, and every supplier structures their pages differently.",
        valueProposition:
          "TradeFlow takes a product URL and returns normalised data — title, price, images and variants — extracted straight from the source page. It isn't an ERP: it extracts and returns data, it doesn't store or manage products afterwards.",
        features: [
          "Product extraction via API, with its own processing queue",
          "Direct support for Shein, with Temu, AliExpress and Zara in development",
          "Connection to a satellite service for additional brands (Zara, H&M, Zalando, Amazon, Pull&Bear, Bershka, AboutYou, AliExpress)",
          "Licensing per account/store, with credits per operation (import, price/stock sync, translation)",
        ],
      },
      domios: {
        category: "Household shopping and recipe management",
        headline: "Prices, pantry and recipes, under one digital roof.",
        problem:
          "Households track prices, promotions, pantry and meals in completely separate places — with no tool that knows what is already at home or what usually gets bought.",
        valueProposition:
          "DomiOS brings together a product catalogue, pantry, recipes, shopping lists and prices from several Portuguese chains (Continente, Pingo Doce, Lidl, Auchan) on one platform, to help decide what to buy, where to buy it and what to cook with what is already at home.",
        features: [
          "Pantry and product catalogue organised per household",
          "Recipes suggested from what is already in the pantry",
          "Shopping lists integrated with the catalogue",
          "Prices, promotions and history across several Portuguese chains",
        ],
      },
      simen: {
        category: "Routines and play for families",
        headline: "The evening routine and the day's activity, ready on the way in.",
        problem:
          "At 6pm, tired and with a child on your arm, every decision costs something: when the bath starts, what to do until dinner, which activity doesn't send you to the shops. The creche plan is forgotten on a piece of paper, and the ideas online call for materials the house doesn't have.",
        valueProposition:
          "For children aged 0 to 6, Simen proposes the evening routine with a duration on every step and anchored on bedtime, and one short activity a day, made with the materials already at home and aligned with the creche plan. When the day runs short it cuts optional steps instead of pushing sleep back: a calm companion, with no percentiles, scores or comparisons.",
        features: [
          "Evening routine with a duration per step, anchored on bedtime",
          "One activity a day, step by step, built from the materials already at home",
          "Creche plan read from text, a PDF or a photo, and confirmed by the family",
          "Weekly plan proposed on Sunday, from the season, the forecast and the daylight",
          "History of notes, milestones and screen-time trend, exportable for the paediatrician",
          "Multitenant from day one: each family isolated, with row-level security on PostgreSQL",
        ],
      },
    },
  },

  about: {
    brandHeadline: "Technology with a purpose.",
    brandParagraphs: [
      `${profile.brand} was founded to build technology that solves real problems and helps companies move forward digitally.`,
      "I develop websites, applications, APIs, integrations, automation and custom software — always understanding the problem first, and choosing the technology second.",
      "Alongside client work, I build and run my own digital products.",
    ],
    founderParagraphs: [
      `I'm ${profile.founderName}, founder of ${profile.brand}. I develop software, specialising in backend and custom digital solutions.`,
      "I have experience building APIs, web applications, system integrations, databases and process automation.",
      "My work is about turning business needs into technology that works, balancing simplicity, performance, maintainability and room to grow.",
      `${profile.brand} is an extension of that path: building solutions for companies and creating my own technology products.`,
    ],
    timelineHeadline: "Professional experience",
    timeline: [
      {
        period: "2022 — Present",
        role: "Backend Developer",
        org: "InovaDigital",
        description:
          "Development of APIs, enterprise systems, databases, integrations and automation.",
      },
      {
        period: "2025 — Present",
        role: "Founder & Software Developer",
        org: profile.brand,
        description:
          "Development of digital solutions, technology services and own products.",
      },
    ],
    stackHeadline: "Technologies",
    technologies: [
      { category: "Backend", items: ["C#", ".NET", "Node.js", "Python", "Spring Boot"] },
      { category: "Databases", items: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB"] },
      { category: "Web", items: ["JavaScript", "Vue", "React", "Nuxt"] },
      { category: "Infrastructure", items: ["Docker", "IIS", "Windows Services"] },
      { category: "Integration", items: ["REST APIs", "Webhooks", "n8n", "Primavera"] },
    ],
  },

  contact: {
    headline: "Got a problem that needs solving?",
    subhead:
      "Tell me what you want to build, improve or automate. I'll work through the best approach with you.",
    phoneNote: "(Call to a national mobile network)",
    projectTypes: [
      "Website",
      "Web application",
      "API",
      "Integration",
      "Automation",
      "Database",
      "Custom software",
      "Other",
    ],
    form: {
      name: "Name",
      company: "Company",
      email: "Email",
      phone: "Phone (optional)",
      projectType: "Project type",
      message: "Message",
      messagePlaceholder: "Tell me what you want to build, improve or automate.",
      submit: "Send request",
      sending: "Sending…",
      success: "Request sent. I'll get back to you soon.",
      errors: {
        invalid: "Please check the fields. The message must be at least 10 characters.",
        captcha: "The anti-spam check could not be validated. Please try again.",
        rateLimit: "Too many requests in a row. Wait a few minutes and try again.",
        server: "Your request could not be sent. Try again or write to",
        network: "No connection. Check your internet and try again.",
      },
    },
  },

  ctaFinal: {
    headline: "Got a problem that needs solving?",
    subhead:
      "Tell me what you want to build, improve or automate — I answer every enquiry personally.",
    cta: "Get in touch",
  },

  sectionLabels: {
    stack: "Stack",
    founder: "Who is on the other side",
    problems: "The starting point",
    services: "What I do",
    process: "How I work",
    work: "Selected work",
    products: "Own products",
    faq: "Frequently asked",
    contact: "Start a project",
  },

  faq: {
    headline: "Straight answers.",
    intro: "What people ask before we go ahead.",
    items: [
      {
        question: "How does a project start?",
        answer:
          "It starts with a conversation about the problem, not about technology. Requirements, architecture and the technical approach are only defined once the business, the problem and the goals are clear.",
      },
      {
        question: "Do you work with systems that are already running?",
        answer:
          "Yes. Much of the work is integration between systems that already exist, process automation and the evolution of applications in production — nothing has to be thrown away to improve what you have.",
      },
      {
        question: "What happens after delivery?",
        answer:
          "Delivery is not the end. The last step of the process is to evolve: maintenance, improvements and new features as the business changes.",
      },
      {
        question: "Who will be working on the project?",
        answer:
          "I will. I answer every enquiry personally and I am the one who builds the solution, so nothing is lost between the person who hears the problem and the person who writes the code.",
      },
    ],
  },

  ui: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLanguage: "Change language",
    scrollCue: "Scroll",
    backToServices: "All services",
    backToProjects: "All projects",
    backToProducts: "All products",
    whatsIncluded: "What's included",
    advantages: "Benefits",
    caseStudy: "Case study",
    viewCaseStudy: "Read the case study",
    theProblem: "The problem",
    theSolution: "The solution",
    valueProposition: "Value proposition",
    keyFeatures: "Key features",
    technologies: "Technologies",
    responsibility: "My role",
    result: "Outcome",
    usedInProduction: "Used in production",
    ownProductUsedHere: "My own product, used on this project",
    viewProductLive: "View the live product",
    viewProjectLive: "View the live project",
    discover: (name) => `Explore ${name}`,
    needHelpWith: (service) => `Need help with ${service.toLowerCase()}?`,
    interestedIn: (product) => `Want to know more about ${product}?`,
    footerCompany: "Company",
    footerSocials: "Social",
    alt: {
      projectScreenshot: (title) => `Screenshot of the ${title} project`,
      projectVideo: (title) => `Demo video of the ${title} project`,
      serviceBanner: (title) => `Photograph representing the ${title} service`,
      productLogo: (name) => `${name} logo`,
      visualComposition: (title) => `Visual composition for ${title}`,
    },
  },

  legal: {
    privacyTitle: "Privacy Policy",
    privacyParagraphs: [
      `This page describes, in general terms, how ${profile.brand} handles the personal data collected through this website — in particular through the contact form.`,
      "Data submitted through the contact form (name, company, email, phone and message) is used solely to respond to your enquiry and is not shared with third parties for any other purpose. Delivery runs through Resend (email delivery) and spam protection through Cloudflare Turnstile, which process the data only as service providers.",
      `Data is kept only for as long as it takes to answer the enquiry. You can request access to, correction of, or deletion of your data by emailing ${profile.email}.`,
    ],
    cookiesTitle: "Cookies",
    cookiesParagraphs: [
      `The ${profile.brand} website does not currently use third-party cookies for analytics or advertising.`,
      "To understand how many people visit the website and which pages they read, Cloudflare Web Analytics is used. It uses no cookies or on-device storage, builds no visitor profiles and produces only aggregate statistics, so your consent is not required.",
      "If tools that use analytics or advertising cookies are introduced in future, this page will be updated and an appropriate consent mechanism will be shown, in line with the GDPR.",
    ],
  },

  meta: {
    home: {
      title: `${profile.brand} — Technology & Digital Solutions`,
      description:
        "I build custom digital solutions that help companies improve processes, connect systems, automate work and turn ideas into working products.",
    },
    services: {
      title: "Services",
      description:
        "Custom-built digital solutions: websites, APIs, automation, data and bespoke software.",
    },
    projects: {
      title: "Projects",
      description:
        "Selected projects: websites, software, APIs and automation, all custom built.",
    },
    products: {
      title: "Products",
      description: "My own digital products: TradeFlow, DomiOS and Simen.",
    },
    about: {
      title: "About",
      description: "Technology with a purpose — the brand, and the person behind it.",
    },
    contact: {
      title: "Contact",
      description: "Got a problem that needs solving? Get in touch.",
    },
    privacy: {
      title: "Privacy Policy",
      description: `How ${profile.brand} handles the personal data collected through this website.`,
    },
    cookies: {
      title: "Cookies",
      description: `Use of cookies on the ${profile.brand} website.`,
    },
  },
};
