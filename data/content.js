/**
 * ============================================================
 * SITE CONTENT DATA
 * ============================================================
 * Edit this file to update your portfolio website content.
 * The frontend reads from this object and renders automatically.
 * No HTML editing required for content changes.
 * ============================================================
 */

window.SITE_DATA = {

  /* ----------------------------------------------------------
   * META & SEO
   * ---------------------------------------------------------- */
  meta: {
    siteTitle: "Manvirender Singh Rawat — Data & AI Consultant, Trainer & Practitioner",
    siteDescription: "Independent Data & AI Consultant with 18+ years of experience in analytics strategy, AI/LLM implementation, business intelligence, and enterprise digital transformation. Corporate trainer with 10,000+ professionals trained.",
    siteUrl: "https://msrawat78.github.io",  // UPDATE with your actual GitHub Pages URL
    ogImage: "assets/images/og-card.png",     // Social share preview image
    faviconPath: "assets/icons/favicon.ico",
    language: "en",
    author: "Manvirender Singh Rawat",
  },

  /* ----------------------------------------------------------
   * PERSONAL INFO & HERO
   * ---------------------------------------------------------- */
  hero: {
    name: "Manvirender Singh Rawat",
    shortName: "Manu",
    title: "MANVIRENDER SINGH RAWAT · DATA & AI PRACTITIONER & EDUCATOR",
    headline: "I Teach Data & AI the Way I Build It in Practice.",
    credentials: "MBA · B.Tech | 18+ Yrs Practitioner | 10,000+ Trained | Founder, Klaymatrix",
    subtext: "Over 18 years in analytics consulting, enterprise data, and postgraduate teaching (TISS Mumbai, SCMHRD Pune, WHO/MoHFW) — bringing real workflows into live workshops.",
    availability: "Remote / Hybrid / Fractional / Full-time",
    ctaButtons: [
      { label: "Discuss a Session With Me", link: "#contact", icon: "calendar", style: "primary" },
      { label: "How We Can Work Together", link: "#training", icon: "education", style: "outline" },
    ],
    // Photo / headshot — add path when available
    photo: "assets/images/profile-photo.jpg", // UPDATE: add your professional photo
  },

  /* ----------------------------------------------------------
   * NAVIGATION
   * ---------------------------------------------------------- */
  nav: {
    logo: "MSR",  // Short logo text (or path to logo image)
    links: [
      { label: "Training Areas", href: "#training" },
      { label: "Who I Partner With", href: "#partners" },
      { label: "How I Teach", href: "#approach" },
      { label: "Live Demos", href: "#demos" },
      { label: "Pedigree", href: "#pedigree" },
      { label: "Contact", href: "#contact" },
    ],
  },

  /* ----------------------------------------------------------
   * SECTION: WHAT I DO (SERVICES)
   * ---------------------------------------------------------- */
  services: {
    sectionTitle: "How We Can Work Together",
    sectionIntro: "Looking for a senior practitioner without the layers of a traditional agency? I partner directly with teams for rapid advisory sprints, custom data/AI architecture, and hands-on corporate training.",
    engagementPaths: [
      {
        title: "Data & BI Architecture Audit - 1 Week",
        description: "Review your stack, bottlenecks, and spreadsheet-heavy workflows; receive a prioritized architecture roadmap and cost-efficiency plan.",
      },
      {
        title: "AI Automation & LLM Jumpstart - 2 Weeks",
        description: "Scope and build a working LLM or automation prototype inside your environment, with a clear path to production.",
      },
      {
        title: "Fractional CDO / Analytics Leadership",
        description: "Ongoing part-time data leadership: strategy, team direction, governance, architecture decisions, and delivery oversight.",
      },
    ],
    items: [
      {
        title: "Data Analytics & Business Intelligence",
        description: "KPI dashboards, MIS reporting, Power BI, SAP Analytics Cloud, Tableau. Building a single source of truth your org actually believes.",
        icon: "chart-bar",
        audiences: ["startup", "enterprise", "technical"], solutions: ["analytics"],
        keywords: ["Power BI", "Tableau", "SAP Analytics Cloud", "Spotfire", "KPI Dashboards"],
      },
      {
        title: "Data Engineering & Integration",
        description: "ETL pipelines, Azure Data Factory, medallion architecture, API integrations. Migrating fragile Excel dependencies into structured, automated BI.",
        icon: "database",
        audiences: ["enterprise", "technical"], solutions: ["analytics", "ai"],
        keywords: ["Azure Data Factory", "ETL Pipelines", "Medallion Architecture", "PostgreSQL", "MySQL"],
      },
      {
        title: "Data Science & Predictive Modeling",
        description: "Regression, classification, neural networks, time series, statistical modelling. Turning data into decisions with rigorous methodology.",
        icon: "brain",
        audiences: ["startup", "enterprise", "technical"], solutions: ["analytics", "ai"],
        keywords: ["Scikit-learn", "Python", "R", "Statistical Modelling", "Time Series"],
      },
      {
        title: "AI-Enabled Automation & Applications",
        description: "LLM orchestration, ChatGPT API and Claude API integration, prompt engineering, Power BI + Claude automation for intelligent reporting.",
        icon: "robot",
        audiences: ["startup", "enterprise", "technical"], solutions: ["ai"],
        keywords: ["LLM Orchestration", "ChatGPT API", "Claude API", "Prompt Engineering"],
      },
      {
        title: "Advisory & Project Support",
        description: "Solution architecture, technical proposals, effort estimation, pre-sales support, and fractional CDO engagements for growing companies.",
        icon: "handshake",
        audiences: ["startup", "enterprise"], solutions: ["ai", "analytics"],
        keywords: ["Solution Architecture", "Pre-sales", "Fractional CDO", "Agile Delivery"],
      },
    ],
  },

  /* ----------------------------------------------------------
   * SECTION: TRAINING & WORKSHOPS
   * ---------------------------------------------------------- */
  training: {
    sectionTitle: "Workshops & Programmes I Lead",
    sectionIntro: "Practical sessions I personally design and deliver around real datasets, live tools, and actual workplace problems — never generic slide decks.",
    highlights: [
      "10,000+ professionals trained across corporate, academic, and government settings",
      "Visiting faculty at TISS Mumbai for 7+ years — Data Science curriculum for postgraduate cohorts",
      "Visiting Faculty at SCMHRD Pune",
      "Lead Trainer for national-level government workshops (MoHFW / WHO / FHI 360)",
      "Corporate hackathon design and facilitation",
    ],
    offerings: [
      {
        title: "Power BI & Business Intelligence",
        description: "I coach analysts and business teams on DAX, clean data modeling, and dashboards that drive decisions.",
        format: "Workshop / Bootcamp",
        duration: "1–5 days",
      },
      {
        title: "Python for Data Analysis",
        description: "I guide career switchers and analysts through hands-on pandas, NumPy, and data visualization workflows.",
        format: "Bootcamp / Cohort",
        duration: "2–8 weeks",
      },
      {
        title: "Data Science & Machine Learning",
        description: "I walk learners through regression, classification, evaluation, and practical ML workflows without fluff.",
        format: "Bootcamp / Cohort",
        duration: "4–12 weeks",
      },
      {
        title: "Applied AI & Prompt Engineering",
        description: "I teach teams how to structure prompts, memory, and LLM APIs into reliable, real-world workflows.",
        format: "Workshop / Masterclass",
        duration: "1–3 days",
      },
      {
        title: "Analytics Strategy for Leaders",
        description: "I advise leaders and managers on KPI design, data maturity, and building capable analytics teams.",
        format: "Leadership Workshop",
        duration: "Half-day / Full-day",
      },
    ],
    institutions: ["TISS Mumbai", "SCMHRD Pune", "JIPMER Puducherry", "Various Corporate Clients"],
    institutionalHighlights: ["TISS Mumbai", "SCMHRD Pune", "WHO / MoHFW"],
    pastTraining: [
      { image: "Past trainings/DSC_0049.JPG", alt: "Participants attending a past training session" },
      { image: "Past trainings/IMG_1509.jpg", alt: "A past training session in progress" },
      { image: "Past trainings/IMG_7653.JPG", alt: "Participants at a past training event" },
      { image: "Past trainings/trng_4.jpg", alt: "A past workshop with participants" },
    ],
  },

  /* ----------------------------------------------------------
   * SECTION: SELECTED PROJECTS
   * ---------------------------------------------------------- */
  projects: {
    sectionTitle: "Selected Projects",
    sectionIntro: "Selected hands-on engagements framed around the challenge, delivery, and outcome. Tools and platforms are listed on every project.",
    items: [
      {
        title: "Enterprise BI Infrastructure & Analytics Function",
        client: "PPN Solutions",
        role: "Fractional Head of Data Analytics",
        period: "2023 – 2026",
        problem: "Organization needed a complete data analytics function — from architecture to BI infrastructure to delivery governance.",
        contribution: "Owned end-to-end analytics: designed Azure-based pipelines, built Power BI reporting on medallion architecture, created SAP Analytics Cloud reports, and implemented Power BI + Claude API automation.",
        tech: ["Azure Data Factory", "Power BI", "SAP Analytics Cloud", "SAP SuccessFactors", "Claude API", "Medallion Architecture"],
        audiences: ["enterprise", "technical"], solutions: ["analytics", "ai"],
        type: "consulting",
        // demoUrl: "",  // Add if available
        // repoUrl: "",  // Add if available
      },
      {
        title: "Analytics Practice — Multi-Client Consulting",
        client: "Klaymatrix Data Labs",
        role: "Founder & Head of Data Science",
        period: "2017 – Present",
        problem: "Multiple organizations needed analytics capabilities — from data engineering to production AI deployments — without hiring full teams.",
        contribution: "Built analytics practice from scratch. Led technical pre-sales, designed solution architectures, developed Python + ChatGPT API orchestration pipelines, deployed production AWS environments. Clients included Ernst & Young India, Microsave Consulting, Mergermarkets/Acuris, ORATS (USA).",
        tech: ["Python", "ChatGPT API", "AWS EC2", "Load Balancer", "Route 53", "Power BI"],
        audiences: ["startup", "enterprise", "technical"], solutions: ["analytics", "ai"],
        type: "consulting",
      },
      {
        title: "National Health Accounts for India",
        client: "NHSRC, MoHFW, Govt. of India",
        role: "Data Consultant (Core Team)",
        period: "2015 – 2016",
        problem: "India needed its first national health accounts — requiring configuration of WHO's global data production tool, massive data aggregation, and policy dashboards for government decision-makers.",
        contribution: "Configured WHO global data production tool for India. Designed automated aggregation pipelines and validation frameworks. Built policy dashboard. Contributed to flagship published Government of India reports.",
        tech: ["Python", "Data Pipelines", "Dashboard Design", "WHO Data Tools"],
        audiences: ["enterprise", "technical"], solutions: ["analytics"],
        type: "consulting",
        publications: [
          "National Health Accounts Estimates for India 2013–14",
          "National Health Accounts Guidelines for India 2016",
          "Health Insurance Expenditures in India 2013–14",
        ],
      },
      {
        title: "Strategic Information System — WHO",
        client: "World Health Organization",
        role: "Independent Consultant",
        period: "2016 – 2017",
        problem: "A national strategic information program needed data collection systems, automated file generation, dashboards, and data triangulation to strengthen cluster-level information systems.",
        contribution: "Designed data collection system, automated data file generation, built dashboards, and led data triangulation and situation analysis.",
        tech: ["Data Architecture", "Dashboard Design", "Automated Reporting"],
        audiences: ["enterprise", "technical"], solutions: ["analytics"],
        type: "consulting",
      },
      {
        title: "National-Scale M&E Database Architecture",
        client: "FHI 360",
        role: "Data Consultant",
        period: "2012 – 2015",
        problem: "National program needed database architecture covering 600+ geographic units with automated state-level reporting — replacing entirely manual processes.",
        contribution: "Designed national-scale database architecture and automated state-level report generation across 600+ geographic units, replacing entirely manual processes. Delivered national-level training for government M&E officers and epidemiologists.",
        tech: ["Database Architecture", "Python", "Automated Reporting", "Training"],
        audiences: ["enterprise", "technical"], solutions: ["analytics", "training"],
        type: "consulting",
      },
      {
        title: "Quantitative Options Research Tools",
        client: "ORATS (USA)",
        role: "Quantitative Analyst",
        period: "2013 – 2016",
        problem: "A premier options analytics vendor needed quantitative tools for index-based research and dividend computation.",
        contribution: "Developed quantitative tools for index options research, designed dividend computation algorithm, set up cloud VM environments.",
        tech: ["Python", "Quantitative Finance", "Cloud VMs", "Algorithm Design"],
        audiences: ["startup", "technical"], solutions: ["analytics", "ai"],
        type: "consulting",
      },
    ],
  },

  /* ----------------------------------------------------------
   * SECTION: THINGS I'VE BUILT
   * ---------------------------------------------------------- */
  built: {
    sectionTitle: "Things I've Built",
    sectionIntro: "Tools and prototypes I built myself to test ideas in practice — and bring straight into my workshops.",
    items: [
      {
        title: "AI Resume Builder",
        description: "Create a resume from scratch or upload an existing one to refine it with AI. The app uses conversational assistance to help shape experience into a clear, polished resume.",
        label: "Production App",
        image: "project snippets/ai resume builder.png",
        tech: ["Python", "Streamlit", "ChatGPT API", "Claude API"],
        demoUrl: "https://ai-resume-builder-manu.streamlit.app/",
        repoUrl: "https://github.com/msrawat78",  // UPDATE with specific repo URL if different
      },
      {
        title: "Content Creator",
        description: "Turn ideas into ready-to-share content in formats such as social carousels, cheatsheets, and learning roadmaps, using reusable HTML templates.",
        label: "AI Content Tool",
        image: "project snippets/content creator.png",
        tech: ["Python", "HTML", "Jinja2 Templates"],
      },
      {
        title: "DataVet",
        description: "A lightweight data cleaning and transformation tool for preparing messy data. Regex-powered bulk cleaning helps apply consistent fixes across many values at once.",
        label: "Data Tool",
        image: "project snippets/datavet.png",
        tech: ["Python", "Regular Expressions"],
      },
      {
        title: "SportOps",
        description: "A sports club booking app that helps manage member reservations and coordinate access to club activities.",
        label: "Web App",
        image: "project snippets/sportops.png",
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
      },
    ],
  },

  /* ----------------------------------------------------------
   * SECTION: EXPERIENCE & EXPERTISE
   * ---------------------------------------------------------- */
  experience: {
    sectionTitle: "Experience & Expertise",
    sectionIntro: "18+ years across consulting, enterprise, government, and academia — with a consistent thread of turning messy data into trusted decisions.",

    timeline: [
      {
        role: "Founder & Head of Data Science",
        org: "Klaymatrix Data Labs",
        period: "Apr 2017 – Present",
        type: "founder",
      },
      {
        role: "Head of Data Analytics (Fractional)",
        org: "PPN Solutions",
        period: "Sep 2023 – May 2026",
        type: "fractional",
      },
      
      {
        role: "Head of Data Science",
        org: "Cynoteck Technology Solutions",
        period: "May 2023 – Mar 2024",
        type: "leadership",
      },
      {
        role: "Data Science Practitioner Faculty",
        org: "Tata Institute of Social Sciences (TISS)",
        period: "Mar 2018 – May 2025",
        type: "academic",
      },
      {
        role: "Visiting Faculty",
        org: "SCMHRD Pune",
        period: "Jul 2021 – Sep 2021",
        type: "academic",
      },
      {
        role: "Independent Consultant",
        org: "World Health Organization (WHO)",
        period: "Nov 2016 – Mar 2017",
        type: "consulting",
      },
      {
        role: "Quantitative Analyst",
        org: "ORATS (USA)",
        period: "Dec 2013 – Oct 2016",
        type: "consulting",
      },
      {
        role: "Data Consultant",
        org: "NHSRC, MoHFW, Govt. of India",
        period: "Aug 2015 – Aug 2016",
        type: "consulting",
      },
      {
        role: "Data Consultant",
        org: "FHI 360",
        period: "Dec 2012 – May 2015",
        type: "consulting",
      },
      {
        role: "Business Analyst (reporting to Group CTO)",
        org: "Bharti Airtel Ltd.",
        period: "Nov 2009 – Sep 2012",
        type: "corporate",
      },
      {
        role: "Research Associate, Investment Research",
        org: "Evalueserve Pvt. Ltd.",
        period: "Mar 2007 – Sep 2009",
        type: "corporate",
      },
    ],

    education: [
      {
        degree: "PGDM (Finance)",
        institution: "Symbiosis Institute of Management Studies, Pune",
        period: "2005 – 2007",
      },
      {
        degree: "B.Tech. — Production Engineering",
        institution: "College of Technology, G.B. Pant University, Pantnagar",
        period: "1999 – 2003",
      },
    ],

    certifications: [
      "Kaggle Competitions",
      "Python for Data Analysis",
      "Six Sigma (Project-based)",
      "Agile / Scrum",
    ],

    industries: [
      "Finance & Investment Research",
      "Healthcare & Public Health",
      "Telecom",
      "HR & SuccessFactors",
      "Government & Development Sector",
      "Manufacturing",
    ],

    coreSkills: [
      { category: "Leadership", skills: "Fractional CDO, Analytics Vertical Building, Team Building, P&L Management, Agile Delivery" },
      { category: "AI & LLM", skills: "LLM Orchestration, ChatGPT API, Claude API, Power BI + Claude, Prompt Engineering" },
      { category: "Cloud", skills: "AWS (EC2, Load Balancer, Route 53), Azure (ADF, Pipelines), GCP" },
      { category: "Data Engineering", skills: "ETL Pipelines, Azure Data Factory, Medallion Architecture, API Integration, MySQL, PostgreSQL" },
      { category: "BI & Visualization", skills: "Power BI, SAP Analytics Cloud, Tableau, Spotfire, KPI Dashboards" },
      { category: "ML & Analytics", skills: "Scikit-learn, Regression, Classification, Neural Networks, Time Series" },
      { category: "Programming", skills: "Python, R, VBA/Macros, Advanced Excel, Process Automation" },
      { category: "Commercial", skills: "Solution Architecture, Technical Proposals, Effort Estimation, Pre-sales, Client Management" },
    ],

    publications: [
      {
        title: "UN-Water Synthesis Report on Water and Sanitation (SDG Goal 6)",
        publisher: "United Nations",
        year: "2018",
      },
      {
        title: "National Health Accounts Estimates for India 2013–14",
        publisher: "NHSRC, MoHFW, Govt. of India",
        year: "2016",
        note: "Core Team",
      },
      {
        title: "National Health Accounts Guidelines for India 2016",
        publisher: "NHSRC, MoHFW, Govt. of India",
        year: "2016",
        note: "Core Team",
      },
      {
        title: "Health Insurance Expenditures in India 2013–14",
        publisher: "NHSRC, MoHFW, Govt. of India",
        year: "2016",
        note: "Core Team",
      },
    ],

    tickerText: "⚡ Fractional CDO and Director of Analytics  ·  🤝 Mentorship, Leadership training, workshops, bootcamps  ·  📈 10,000+ professionals trained  ·  🌐 UN and Govt. of India report contributor  ·  ⚙️ Built analytics functions end-to-end  ·  🚀 AI, BI, cloud, and enterprise transformation  ·  ⏳ 18+ years data and AI leadership",
  },

  /* ----------------------------------------------------------
   * SECTION: IDEAS & CONTENT
   * ---------------------------------------------------------- */
  ideas: {
    sectionTitle: "Videos & Tutorials",
    sectionIntro: "Short walkthroughs and practical demos from my channel, Data Science with Manu.",
    youtube: {
      channelName: "Data Science with Manu",
      channelUrl: "https://youtube.com/@DatasciencewithManu",
      // Featured videos — add YouTube video IDs or full URLs
      featuredVideos: [
        {
          title: "Project Demo",
          videoId: "QvMDDkiLDVE",
          videoUrl: "https://youtu.be/QvMDDkiLDVE?si=9rnA2YbR3f5Nvpi5",
          thumbnail: "https://img.youtube.com/vi/QvMDDkiLDVE/hqdefault.jpg",
        },
        {
          title: "Video 2",
          videoId: "DAEererizrE",
          videoUrl: "https://youtu.be/DAEererizrE?si=mdweAZejxrXVlr1F",
          thumbnail: "https://img.youtube.com/vi/DAEererizrE/hqdefault.jpg",
        },
        {
          title: "Video 3",
          videoId: "hN5Q2bve3n4",
          videoUrl: "https://youtu.be/hN5Q2bve3n4?si=1SDihtn1NTybPi1O",
          thumbnail: "https://img.youtube.com/vi/hN5Q2bve3n4/hqdefault.jpg",
        },
        {
          title: "Video 4",
          videoId: "ia8azRsoOfo",
          videoUrl: "https://youtu.be/ia8azRsoOfo?si=sSJH55lUaS6nbOTI",
          thumbnail: "https://img.youtube.com/vi/ia8azRsoOfo/hqdefault.jpg",
        },
        {
          title: "Video 5",
          videoId: "_QE4mAaq2Uo",
          videoUrl: "https://youtu.be/_QE4mAaq2Uo?si=buUn6wJGCdFuVBCK",
          thumbnail: "https://img.youtube.com/vi/_QE4mAaq2Uo/hqdefault.jpg",
        },
        {
          title: "Video 6",
          videoId: "ZFytH3X6jo8",
          videoUrl: "https://youtu.be/ZFytH3X6jo8?si=qIWmK01SyIF0B3N1",
          thumbnail: "https://img.youtube.com/vi/ZFytH3X6jo8/hqdefault.jpg",
        },
        {
          title: "Video 7",
          videoId: "gIzFjxrmkrM",
          videoUrl: "https://youtu.be/gIzFjxrmkrM?si=IDjRuVgTPeGnZGYA",
          thumbnail: "https://img.youtube.com/vi/gIzFjxrmkrM/hqdefault.jpg",
        },
        {
          title: "Video 8",
          videoId: "iUq0RgNmeBE",
          videoUrl: "https://youtu.be/iUq0RgNmeBE?si=KW4GwUOUR6oeT_sv",
          thumbnail: "https://img.youtube.com/vi/iUq0RgNmeBE/hqdefault.jpg",
        },
        {
          title: "Video 9",
          videoId: "0Az75NvkpPc",
          videoUrl: "https://youtu.be/0Az75NvkpPc?si=H2qP-grZWDmCYrgV",
          thumbnail: "https://img.youtube.com/vi/0Az75NvkpPc/hqdefault.jpg",
        },
      ],
    },
    // Articles, blog posts, or other content
    articles: [
      // {
      //   title: "Article Title",
      //   url: "https://...",
      //   description: "Brief description.",
      //   platform: "Medium",  // or "LinkedIn", "Blog", etc.
      // },
    ],
  },

  /* ----------------------------------------------------------
   * SECTION: CONTACT
   * ---------------------------------------------------------- */
  contact: {
    sectionTitle: "Start a conversation with me",
    sectionIntro: "Share your goals and preferred format — I'll personally get back to you to see how I can help.",
    email: "msrawat78@gmail.com",
    phone: "+91-9971796261",  // Set to null if you don't want phone displayed on site
    calendly: "https://calendly.com/klaymatrix-support/30min",
    calendlyLabel: "Book a Free 20-min Discussion",
    socialLinks: [
      { platform: "LinkedIn",  url: "https://linkedin.com/in/manvirender-singh-rawat", icon: "linkedin" },
      { platform: "GitHub",    url: "https://github.com/msrawat78",                    icon: "github" },
      { platform: "YouTube",   url: "https://youtube.com/@DatasciencewithManu",         icon: "youtube" },
    ],
    companyLink: {
      label: "Klaymatrix Data Labs",
      url: "https://www.klaymatrix.com",
      description: "For company-led consulting and structured training offerings",
    },
    academyLink: {
      label: "Klaymatrix Academy",
      url: "https://www.klaymatrix.com",  // UPDATE with actual academy URL if different
      description: "Self-paced training courses",
    },
  },

  /* ----------------------------------------------------------
   * FOOTER
   * ---------------------------------------------------------- */
  footer: {
    copyright: "Manvirender Singh Rawat",
    tagline: "Built with care, not with frameworks.",
    // Additional footer links
    links: [
      { label: "Klaymatrix Data Labs", url: "https://www.klaymatrix.com" },
    ],
  },
};

