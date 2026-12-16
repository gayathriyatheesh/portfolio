/**
 * PORTFOLIO_DATA — Single source of truth for all page content and links.
 * Edit values in this file without touching index.html, styles.css, or app.js.
 *
 * Rule for links:
 * - Leave any optional URL as "" (empty string) to automatically hide its button.
 */
window.PORTFOLIO_DATA = {
  /**
   * ---------------------------------------------------------------------------
   * LINKS BLOCK — Swap all URLs & asset paths here in ~30 seconds
   * ---------------------------------------------------------------------------
   */
  links: {
    email: "gayathriyatheesh2@gmail.com",
    linkedin: "https://www.linkedin.com/in/gayathri-yatheesh/",
    github: "https://github.com/gayathriyatheesh",
    resumePdf: "assets/resume.pdf",
    portraitImg: "assets/portrait.jpg",
    projects: {
      multimodalRag: {
        github: "https://github.com/gayathriyatheesh/multimodal_rag_agent",
        live: ""
      },
      supplyshield: {
        github: "https://github.com/JahnaviSri23/supplyshield-",
        live: ""
      },
      recommender: {
        github: "https://github.com/gayathriyatheesh/MatrixFlow",
        live: ""
      },
      streamcart: {
        github: "https://github.com/gayathriyatheesh/backend-go",
        live: ""
      },
      kisanai: {
        github: "https://github.com/gayathriyatheesh/Smart-Crop-Advisory",
        live: ""
      },
      evGuardian: {
        github: "https://github.com/gayathriyatheesh/EV-Guardian",
        live: ""
      },
      alumniNetwork: {
        github: "https://github.com/gayathriyatheesh/College-Alumni-Network",
        live: ""
      },
      travelAi: {
        github: "https://github.com/gayathriyatheesh/Travel-Ai",
        live: ""
      }
    }
  },

  meta: {
    title: "GAYATHRI YATHEESH — AI Engineering & Backend Portfolio",
    description:
      "Personal portfolio of Gayathri Yatheesh, B.Tech CSE (AI/ML with DevOps) student at SRM University AP (2024-2028). Building LLM-powered systems, optimization models and production-style Go backends.",
    buildBadge: "SIMULATED BUILD",
    initials: "GY"
  },

  hero: {
    name: "GAYATHRI YATHEESH",
    brandShort: "GAYATHRI YATHEESH",
    outlineWord: "PORTFOLIO",
    systemTag: "// SYS_INIT: AI_ENGINEERING + BACKEND",
    tagline: "AI engineering & backend student.",
    subline:
      "Building LLM-powered systems, optimization models and production-style Go backends. B.Tech CSE (AI/ML with DevOps), SRM University AP.",
    primaryCta: "VIEW PROJECTS",
    secondaryCta: "RESUME"
  },

  stats: [
    {
      value: "90% hit@1",
      label: "(RAG eval)",
      meta: "MULTIMODAL RAG // GEMINI + STREAMLIT"
    },
    {
      value: "~95%",
      label: "closure-cost cut (SupplyShield, simulated)",
      meta: "MULTI-COMMODITY FLOW LP // SCIPY + HIGHS"
    },
    {
      value: "0.846",
      label: "AUC-ROC",
      meta: "HYBRID RECOMMENDER // MOVIELENS"
    },
    {
      value: "8.98",
      label: "CGPA",
      meta: "THROUGH 4TH SEM // 9.65 SGPA"
    }
  ],

  about: {
    indexLabel: "//01.00 SEC_ABOUT  INDEX [01/04]",
    heading: "ENGINEERING PROFILE",
    paragraphs: [
      "CS undergrad who started building in early 2026 by learning Git and shipping real projects to GitHub. Focused on backend engineering, applied ML, and entrepreneurship.",
      "Currently going deep on Go and exploring LLM/RAG engineering. Practical and logical; prefers building things with real value.",
      "Practices C++ competitive programming alongside backend and AI system development."
    ],
    pullQuote:
      "I prefer building systems you can inspect end to end—clear interfaces, measurable outputs, and software that solves an actual problem.",
    portrait: {
      caption: "SUBJECT: GAYATHRI YATHEESH // SRM_AP 2024-2028",
      alt: "Portrait of Gayathri Yatheesh, B.Tech CSE student at SRM University AP"
    },
    metadata: [
      { key: "DEGREE", val: "B.Tech CSE (AI/ML with DevOps)" },
      { key: "MINOR", val: "Marketing" },
      { key: "INSTITUTION", val: "SRM University AP" },
      { key: "COHORT", val: "2024–2028 (Expected May 2028)" },
      { key: "LOCATION", val: "Andhra Pradesh, India" },
      { key: "TARGET", val: "AI Engineering / Backend Internships" }
    ]
  },

  projects: {
    indexLabel: "//02.00 SEC_SYSTEMS  INDEX [02/04]",
    heading: "SYSTEMS MATRIX",
    filters: ["All", "Backend", "ML", "Optimization", "Hackathon"],
    items: [
      {
        id: "#SYS-01",
        slug: "multimodal-rag-agent",
        category: "AI / LLM",
        filterGroup: ["ML"],
        title: "Multimodal RAG Agent",
        description:
          "Retrieval-augmented agent that answers questions over PDFs using text chunks and page images (searched via generated captions), orchestrated by a Gemini-powered agent, delivered as a Streamlit app. Evaluated with hit@k: 90% hit@1, 90% hit@3, 100% hit@5. Oct 2026.",
        tags: ["Python", "Gemini API", "Streamlit"],
        linkKey: "multimodalRag",
        hasDetail: true,
        detail: {
          timeframe: "Oct 2026",
          role: "AI / LLM Systems Developer",
          metrics: ["90% hit@1", "90% hit@3", "100% hit@5"],
          problem:
            "Standard text-only PDF RAG pipelines miss charts, diagrams, and visual tables embedded across document pages.",
          whatIBuilt: [
            "Multimodal retrieval pipeline indexing both PDF text chunks and page images searched via generated captions.",
            "Gemini-powered agent orchestration layer to route queries across retrieved text and visual context.",
            "Streamlit web app interface and hit@k retrieval evaluation suite measuring 90% hit@1, 90% hit@3, and 100% hit@5."
          ],
          keyDecisions: [
            "Indexed generated captions for page images so visual pages participate directly in text-based retrieval alongside document chunks.",
            "Evaluated retrieval quality explicitly with hit@k across k=1, 3, and 5 instead of relying on qualitative spot checks."
          ],
          stack: ["Python", "Gemini API", "Streamlit", "RAG", "hit@k evaluation"]
        }
      },
      {
        id: "#SYS-02",
        slug: "supplyshield",
        category: "ML / Optimization",
        filterGroup: ["Optimization", "ML"],
        title: "SupplyShield: Uncertainty-Aware Recovery Planning for E-Commerce Logistics",
        description:
          "Owned the optimization and recovery module: a multi-commodity flow LP (SciPy/HiGHS) that reroutes parcel flows after lane closures on a 100-hub, 292-lane core of public Delhivery data (144,867 records). Cut extra cost from 539 to 25 leg-hours/day (~95%) vs do-nothing.",
        tags: ["Python", "SciPy (HiGHS)", "pandas", "NetworkX", "XGBoost", "Streamlit", "Git"],
        linkKey: "supplyshield",
        hasDetail: true,
        detail: {
          timeframe: "Oct–Nov 2026 · Team of 3",
          role: "Optimization & Recovery Module Owner",
          metrics: [
            "539 → 25 leg-hours/day (~95% cut)",
            "100 hubs · 292 lanes",
            "144,867 Delhivery records",
            "~1s LP solve · 0 validator errors"
          ],
          problem:
            "When a lane in an e-commerce logistics network closes, parcel flows must be rerouted quickly under hub capacity limits and uncertain travel times.",
          whatIBuilt: [
            "Owned the optimization and recovery module: a multi-commodity flow LP (SciPy/HiGHS) with hub capacity limits and a penalty for undelivered legs (solves in about one second).",
            "Built the Streamlit frontend with a live single-lane LP what-if.",
            "Designed the versioned JSON plan format (SHA-256 hash) used by the team's queue simulator, which passed the automated validator with 0 errors."
          ],
          results:
            "Compared four strategies over 10 closures. The LP cut extra cost from 539 to 25 leg-hours/day (~95%) vs do-nothing, and led the greedy baseline by ~3 on average after baseline adjustment.",
          keyFinding:
            "CVaR planning (alpha = 0.80) over travel-time scenarios from conformal prediction intervals added little: it moved under 7% of lane flow and changed cost by under 0.4%. Reported honestly as a negative result.",
          stack: ["Python", "SciPy (HiGHS)", "pandas", "NetworkX", "XGBoost", "Streamlit", "Git"]
        }
      },
      {
        id: "#SYS-03",
        slug: "recommender",
        category: "ML / Research",
        filterGroup: ["ML"],
        title: "Hybrid Recommendation System",
        description:
          "Faculty-mentored research project, team of 5, ~10 weeks (May–Jul 2026). SVD collaborative filtering + content-based filtering + CTR ranking in a retrieve-and-rank design on MovieLens. AUC-ROC 0.846, log loss 0.483.",
        tags: ["Python", "FastAPI", "React", "scikit-learn", "SVD", "CTR ranking"],
        linkKey: "recommender",
        hasDetail: true,
        detail: {
          timeframe: "May–Jul 2026 · 10 weeks · Faculty-mentored research · Team of 5",
          role: "ML & API Pipeline Contributor",
          metrics: ["AUC-ROC: 0.846", "Log Loss: 0.483", "Dataset: MovieLens"],
          problem:
            "Pure collaborative filtering struggles with sparse interactions and cold-start items, while standalone content matching misses collaborative preference signals.",
          whatIBuilt: [
            "Co-developed a retrieve-and-rank recommender combining SVD collaborative filtering, content-based filtering, and CTR ranking on the MovieLens dataset, reaching 0.846 AUC-ROC and 0.483 log loss.",
            "Deployed the model through a FastAPI backend and React frontend as an end-to-end web application in 10 weeks."
          ],
          keyDecisions: [
            "Separated retrieval from CTR ranking so candidate recall (SVD + content) and final ordering could be tuned and evaluated independently.",
            "Paired offline ranking evaluation (AUC-ROC and log loss) with a FastAPI + React interface for interactive inspection."
          ],
          stack: ["Python", "FastAPI", "React", "scikit-learn", "SVD", "CTR ranking", "MovieLens", "Codex"]
        }
      },
      {
        id: "#SYS-04",
        slug: "streamcart",
        category: "Backend",
        filterGroup: ["Backend"],
        title: "StreamCart",
        description:
          "Production-style Go backend covering database modeling, JWT authentication, a cart system, and a complete order and checkout flow with GORM and PostgreSQL, delivered in a self-directed 68-day sprint (May–Jul 2026). Rewrote the authentication module from scratch, taking ownership of the complete token and session logic.",
        tags: ["Go", "GORM", "PostgreSQL", "JWT", "REST APIs"],
        linkKey: "streamcart",
        hasDetail: true,
        detail: {
          timeframe: "May–Jul 2026 · 68-day self-directed sprint",
          role: "Sole Backend Developer",
          problem:
            "Design and build a production-style e-commerce backend in Go covering database modeling, JWT authentication, persistent carts, and a complete order and checkout flow against PostgreSQL.",
          whatIBuilt: [
            "REST APIs in Go covering user registration/login, database modeling, cart state management, and complete order and checkout flow.",
            "Rewrote the authentication module from scratch, taking ownership of the complete token and session logic with JWT.",
            "Relational data layer using GORM and PostgreSQL delivered across a self-directed 68-day sprint."
          ],
          keyDecisions: [
            "Rewrote the authentication module from scratch to own the complete token issuance, validation, and session lifecycle rather than relying on opaque boilerplate.",
            "Paired Go with GORM and PostgreSQL so relational cart and order state transitions remain consistent."
          ],
          stack: ["Go", "GORM", "PostgreSQL", "JWT", "REST APIs"]
        }
      },
      {
        id: "#SYS-05",
        slug: "kisanai",
        category: "ML",
        filterGroup: ["ML"],
        title: "KisanAI",
        description:
          "Multilingual assistant across 8 Indian languages. ResNet50 handles image-based soil/crop input; Random Forest vs XGBoost compared across 12 crops for fertilizer and pesticide advice with automated PDF reports.",
        tags: ["Flask", "Random Forest", "XGBoost", "ResNet50"],
        linkKey: "kisanai",
        hasDetail: false
      },
      {
        id: "#SYS-06",
        slug: "ev-guardian",
        category: "Hackathon / IoT",
        filterGroup: ["Hackathon"],
        title: "EV Guardian",
        description:
          "Flask + Random Forest with Arduino hardware integration. Built for the Mahindra Hackathon.",
        tags: ["Flask", "Random Forest", "Arduino"],
        linkKey: "evGuardian",
        hasDetail: false
      },
      {
        id: "#SYS-07",
        slug: "alumni-network",
        category: "Full-stack",
        filterGroup: ["All"],
        title: "College Alumni Network Platform",
        description:
          "Full-stack alumni networking platform connecting students and graduates with React, Node.js, and MongoDB.",
        tags: ["React", "Node.js", "MongoDB"],
        linkKey: "alumniNetwork",
        hasDetail: false
      },
      {
        id: "#SYS-08",
        slug: "travel-ai",
        category: "Backend",
        filterGroup: ["Backend"],
        title: "Travel AI",
        description:
          "Backend application built with Node.js, Express, and MySQL as a DBMS course project.",
        tags: ["Node.js", "Express", "MySQL"],
        linkKey: "travelAi",
        hasDetail: false
      }
    ]
  },

  stack: {
    indexLabel: "//03.00 SEC_STACK  INDEX [03/04]",
    heading: "STACK & CREDENTIALS",
    groups: [
      {
        code: "MOD_01 // AI / LLM",
        items: ["RAG", "Gemini API", "agent orchestration", "retrieval evaluation (hit@k)", "Streamlit"]
      },
      {
        code: "MOD_02 // LANGUAGES",
        items: ["Python", "Go", "C++", "JavaScript", "SQL", "HTML/CSS"]
      },
      {
        code: "MOD_03 // BACKEND & DATABASES",
        items: [
          "REST APIs",
          "JWT Auth",
          "GORM",
          "FastAPI",
          "Flask",
          "Node.js",
          "Express.js",
          "PostgreSQL",
          "MongoDB",
          "MySQL"
        ]
      },
      {
        code: "MOD_04 // ML / DATA",
        items: [
          "scikit-learn",
          "Pandas",
          "NumPy",
          "SVD",
          "Random Forest",
          "XGBoost",
          "SciPy",
          "NetworkX",
          "linear programming"
        ]
      },
      {
        code: "MOD_05 // TOOLS & FRONTEND",
        items: ["Git", "GitHub", "React"]
      },
      {
        code: "MOD_06 // AI CODING TOOLS",
        items: ["Codex", "Cursor"]
      }
    ],
    certifications: [
      {
        title: "MongoDB Associate Developer Certification",
        issuer: "MongoDB University"
      },
      {
        title: "Getting Started with Go",
        issuer: "University of California, Irvine (Coursera), Oct 2026"
      },
      {
        title: "Java Development with Databases",
        issuer: "SkillUp (Coursera), Oct 2026"
      }
    ],
    achievements: [
      "Special Appreciation Certificate for NightLight, a women's safety solution built at a hackathon",
      "Built EV Guardian (Flask, Random Forest, Arduino hardware integration) for the Mahindra Hackathon"
    ],
    education: {
      degree: "B.Tech, Computer Science & Engineering (Specialization: AI/ML with DevOps; Minor: Marketing)",
      institution: "SRM University AP",
      location: "Andhra Pradesh",
      period: "Expected May 2028",
      cgpa: "8.98 / 10 through 4th semester",
      sgpa: "4th semester SGPA 9.65",
      coursework: "Data Structures & Algorithms, Database Management Systems, Full-Stack Web Development"
    }
  },

  contact: {
    indexLabel: "//04.00 SEC_CONTACT  INDEX [04/04]",
    heading: "DIRECT CHANNELS",
    note: "Andhra Pradesh, India · Open to backend and AI engineering internships.",
    footerIndex: "// SEC_DEPLOY",
    footerCopy: "BUILD COMPLETE. DEPLOYED."
  }
};
