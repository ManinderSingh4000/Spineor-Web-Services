export const durationPrograms = {
  "6-weeks": {
    slug: "6-weeks",
    label: "6 Weeks",
    title: "Industrial Training",
    tagline: "Fast-track foundation with a portfolio-ready capstone",
    accent: "from-cyan-500 to-[#184a88]",
    hours: "~120 contact hours",
    overview:
      "A focused six-week sprint that builds core professional habits—version control, debugging, and shipping small features—while you complete one guided capstone aligned to your chosen stack.",
    idealFor: "Summer breaks, pre-final-year students, and quick skill refresh before internships.",
    modules: [
      {
        phase: "Week 1",
        title: "Orientation & toolchain",
        topics: [
          "Program roadmap, agile basics, and team communication",
          "Git, GitHub, IDE setup, and code style conventions",
          "Introduction to your chosen track (Web, Python, Java, or Mobile)",
        ],
      },
      {
        phase: "Week 2",
        title: "Core fundamentals",
        topics: [
          "Syntax, data structures, and problem-solving patterns",
          "HTML/CSS or language-specific UI basics (track-dependent)",
          "Writing clean, readable code with peer review",
        ],
      },
      {
        phase: "Week 3",
        title: "Applied labs",
        topics: [
          "Mini-labs: APIs, forms, CRUD, or mobile screens",
          "Debugging, logging, and basic testing",
          "Mentor feedback sessions twice per week",
        ],
      },
      {
        phase: "Week 4–5",
        title: "Capstone build",
        topics: [
          "Scope a real-world mini product with milestones",
          "Daily stand-ups and code reviews",
          "Documentation and demo preparation",
        ],
      },
      {
        phase: "Week 6",
        title: "Demo & career prep",
        topics: [
          "Final presentation and portfolio GitHub README",
          "Resume walkthrough and LinkedIn optimization",
          "Mock technical interview (30 minutes)",
        ],
      },
    ],
    outcomes: [
      "One deployable or demo-ready capstone project",
      "Git portfolio employers can review",
      "Certificate of completion from Spineor",
      "Interview-ready talking points for your stack",
    ],
  },
  "3-months": {
    slug: "3-months",
    label: "3 Months",
    title: "Industrial Training",
    tagline: "Balanced depth—two modules plus industry mentorship",
    accent: "from-[#184a88] to-indigo-600",
    featured: true,
    hours: "~280 contact hours",
    overview:
      "Three months of structured learning: foundations, intermediate patterns, and a substantial team-style project. You choose a primary specialization while exposure to adjacent tools keeps you versatile.",
    idealFor: "BCA/MCA semesters, diploma placements, and graduates targeting their first IT role.",
    modules: [
      {
        phase: "Month 1",
        title: "Foundation & specialization pick",
        topics: [
          "Software lifecycle, SDLC, and requirement gathering",
          "Deep dive: Web (React/HTML), Python, Java/Spring basics, Mobile, or .NET",
          "SQL fundamentals and data modeling",
          "Weekly assessments and lab submissions",
        ],
      },
      {
        phase: "Month 2",
        title: "Intermediate & integrations",
        topics: [
          "REST APIs, authentication basics, and error handling",
          "MERN / Java EE / Django / Flutter track modules (as selected)",
          "Cloud intro: hosting, environments, and CI basics",
          "Code quality: linting, unit tests, and refactoring",
        ],
      },
      {
        phase: "Month 3",
        title: "Team project & DevOps touch",
        topics: [
          "Agile sprint: design → build → test → release",
          "Peer programming and merge conflict resolution",
          "Optional: Data Science/AI intro labs or Digital Marketing campaign project",
          "Staging deployment and monitoring overview",
        ],
      },
    ],
    trackOptions: [
      "Web Development (HTML, CSS, JavaScript, React)",
      "MERN Stack (MongoDB, Express, React, Node.js)",
      "Python & Django / automation scripts",
      "Java & Spring Boot essentials",
      ".NET Core Web APIs",
      "Mobile (Android / cross-platform intro)",
      "Data Science foundations (Python, pandas, visualization)",
      "AI & ML awareness (models, datasets, ethics)",
      "Cloud & AWS/GCP fundamentals",
      "Digital Marketing (SEO, ads, analytics)",
    ],
    outcomes: [
      "Two graded projects + one team capstone",
      "Mentorship notes and progress report for college/industry",
      "Industry-recognized training certificate",
      "Placement workshop: aptitude + technical Q&A",
    ],
  },
  "6-months": {
    slug: "6-months",
    label: "6 Months",
    title: "Industrial Training",
    tagline: "Full specialization path with placement focus",
    accent: "from-indigo-600 to-violet-600",
    hours: "~560 contact hours",
    overview:
      "Our most comprehensive track: become job-ready in one primary domain, contribute to a production-style group project, and graduate with mock interviews, internship referrals, and a polished professional profile.",
    idealFor: "Final-year B.Tech/B.E., career switchers, and candidates targeting product companies or service firms.",
    modules: [
      {
        phase: "Months 1–2",
        title: "Core engineering & CS refresh",
        topics: [
          "Programming mastery in your primary language",
          "DSA essentials for interviews (arrays, trees, OOP)",
          "Databases: SQL, indexing, and NoSQL overview",
          "System design vocabulary for juniors",
        ],
      },
      {
        phase: "Months 3–4",
        title: "Specialization depth",
        topics: [
          "Advanced framework modules (React/Node, Spring, .NET, Flutter, etc.)",
          "Security basics: OWASP top risks, secrets, HTTPS",
          "Cloud: IAM, compute, storage, and cost awareness",
          "Data/AI track: ML pipelines, model evaluation, or analytics dashboards",
        ],
      },
      {
        phase: "Month 5",
        title: "Enterprise simulation",
        topics: [
          "Multi-developer Git workflow and code reviews",
          "API documentation (OpenAPI/Postman collections)",
          "Automated tests and CI pipeline setup",
          "Performance profiling and bug bash week",
        ],
      },
      {
        phase: "Month 6",
        title: "Capstone, certification & placement",
        topics: [
          "Client-style capstone with weekly stakeholder demos",
          "Portfolio site + case study write-ups",
          "Full-day mock interviews (technical + HR)",
          "Internship/placement coordination with Spineor network",
        ],
      },
    ],
    trackOptions: [
      "Full-stack Web (React + Node + MongoDB)",
      "Enterprise Java / Spring Boot microservices",
      ".NET enterprise applications",
      "Mobile app engineering (native or hybrid)",
      "Data Science & analytics engineering",
      "AI / Machine Learning practitioner path",
      "Cloud & DevOps (AWS/GCP, Docker, Kubernetes intro)",
      "Digital Marketing & growth analytics",
    ],
    outcomes: [
      "Production-quality capstone with README, tests, and demo video",
      "Six months of documented mentor feedback",
      "Advanced training certificate + project recommendation letter (merit-based)",
      "Priority placement support and alumni community access",
    ],
  },
};

export const durationSlugs = Object.keys(durationPrograms);

export const getDurationProgram = (slug) => durationPrograms[slug] ?? null;
