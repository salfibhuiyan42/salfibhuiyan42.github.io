/* =========================================================
   EDIT THIS FILE TO UPDATE YOUR PORTFOLIO
   Everything on the site comes from here.
   After editing, bump the ?v= numbers in index.html.
   ========================================================= */

const PORTFOLIO = {
  firstName: "Salfi",
  lastName: "Bhuiyan",
  logo: "SALFI",
  greeting: "Hello, I'm",
  heroLabel: ["MIS · Data analysis", "& reporting"],
  role: "BBA (MIS) · Former Branch Manager",
  tagline:
    "BBA in Management Information Systems at North South University, all coursework completed. Hands-on in e-commerce operations and branch management; I turn business data into clear, reliable reports with Python, Excel, MySQL and Power BI.",
  portrait: "portrait-c455e21c.webp",
  location: "Dhaka, Bangladesh",
  availability: "Available to join immediately",

  stats: [
    { value: "4", label: "Academic projects delivered" },
    { value: "11", label: "Certifications completed" },
    { value: "83", label: "Automated checks in my web app" }
  ],

  // each project's category must match one of these ids
  filters: [
    { id: "all", label: "All" },
    { id: "data", label: "Data" },
    { id: "database", label: "Database" },
    { id: "web", label: "Web" },
    { id: "research", label: "Research" }
  ],

  projects: [
    {
      title: "Memo Management System",
      category: "web",
      preview: "memo",
      meta: "Web application · CSE226",
      description:
        "Multi-tenant web app where organizations manage internal memos through ordered approval workflows, with role-based access, audit log, notifications, reports and PDF export. Verified with 83 automated end-to-end checks.",
      tech: ["Node.js", "Express", "SQLite", "RBAC"],
      live: "https://memo-system-6hhj.onrender.com/",
      github: ""
    },
    {
      title: "Data Cleaning & Analysis",
      category: "data",
      preview: "data",
      meta: "Python · MIS 210",
      description:
        "Cleaned 1,200 records and removed 85 duplicate or missing entries with a pandas validation workflow, cutting the error rate from 7% to under 1%. Exploratory analysis surfaced 3 patterns behind the final recommendation.",
      tech: ["Python", "pandas", "EDA"],
      live: "",
      github: ""
    },
    {
      title: "Relational Database",
      category: "database",
      preview: "database",
      meta: "MySQL · MIS 310",
      description:
        "Designed a 5-table, 500-record database with zero integrity errors in testing by enforcing keys and constraints. Replaced manual lookups with 8 reusable SQL queries that produce KPI-style reports in seconds.",
      tech: ["MySQL", "Schema design", "Joins"],
      live: "",
      github: ""
    },
    {
      title: "The Growth of Online Shopping in Bangladesh",
      category: "research",
      preview: "research",
      meta: "Research paper · ENG105, North South University",
      description:
        "Surveyed 30 online shoppers and interviewed a small online business owner, combined with secondary reports on e-commerce in Bangladesh. Found convenience to be the main driver and product quality the biggest concern, and recommended better quality control, returns and delivery.",
      tech: ["Survey", "Interview", "Market research"],
      live: "https://drive.google.com/file/d/18oeBqwywnXWdlc0DOfT4hANYJmm_pEz0/view?usp=sharing",
      liveLabel: "Read the paper",
      github: ""
    }
  ],

  tools: ["Excel", "Power BI", "MySQL", "Python", "pandas", "Google Sheets", "PowerPoint", "Node.js", "Express", "SQLite"],

  about: {
    intro:
      "I'm Salfi, an MIS student at North South University with all academic coursework completed. I've worked in order processing and customer support at an e-commerce brand, then as a Branch Manager leading staff and keeping accurate daily records, so I know how operations run day to day. I add the technical side: analysing data, building databases and reporting it clearly. I'm also a member of the NSU HR Club.",
    skills: [
      { group: "Analysis & reporting", items: ["Accuracy checking", "Discrepancy identification", "Report preparation", "Record keeping", "Coordination", "Meeting deadlines"] },
      { group: "Software", items: ["Advanced Excel", "Word", "PowerPoint", "Google Sheets", "Power BI", "MySQL", "Python (pandas)"] },
      { group: "Core", items: ["Analytical thinking", "Attention to detail", "Multitasking", "Time management", "Problem-solving"] },
      { group: "Languages", items: ["English (professional)", "Bangla (native)"] }
    ],
    process: [
      { title: "Collect", text: "Gather the records, surveys and sources that matter." },
      { title: "Validate", text: "Check accuracy, remove duplicates, flag discrepancies." },
      { title: "Analyze", text: "Find the patterns with SQL, Python and Excel." },
      { title: "Report", text: "Turn findings into clear reports and dashboards." },
      { title: "Improve", text: "Recommend the next step and track the result." }
    ],
    quote: "Accurate data is the quiet engine behind every good decision.",
    signature: "Salfi"
  },

  // Journey timeline (newest first). Items with a detail expand; open: true shows them expanded.
  education: [
    {
      when: "Jul 2026 – Nov 2026",
      title: "Branch Manager",
      place: "Wave Trends · South Banasree, Dhaka",
      detail: "Scheduled staff across 2 daily shifts and managed the shop floor. Kept daily cash, procurement and stock records, and handled customer queries and complaints.",
      open: true
    },
    {
      when: "Jul 2025 – Jul 2026",
      title: "E-commerce Operations Executive",
      place: "SOLORA · Dhaka",
      detail: "Processed and placed customer orders and managed inventory for a leather footwear, accessories and clothing brand. Handled customer support and reported to the managers and owners.",
      open: true
    },
    {
      when: "2023 – Present",
      current: true,
      title: "Bachelor of Business Administration (MIS)",
      place: "North South University",
      detail:
        "All academic coursework completed. Coursework: Management Information Systems, Python for Data Analysis, Database Management (MySQL), ERP, Project Management.",
      open: true
    },
    { when: "Club", title: "Member, NSU HR Club", place: "North South University", detail: "" },
    { when: "2021 – 2023", title: "Higher Secondary Certificate (HSC)", place: "Govt. Tolaram College", detail: "" },
    { when: "2019 – 2021", title: "Secondary School Certificate (SSC)", place: "B.M Union School and College", detail: "" }
  ],

  // "Live. In use." list next to the education timeline
  live: [
    { name: "Memo Management System", meta: "Web app · live demo", url: "https://memo-system-6hhj.onrender.com/" },
    { name: "SOLORA", meta: "E-commerce brand I worked for", url: "https://solorabd.com/" },
    { name: "Online shopping research paper", meta: "Research · read the paper", url: "https://drive.google.com/file/d/18oeBqwywnXWdlc0DOfT4hANYJmm_pEz0/view?usp=sharing" },
    { name: "Power BI certification", meta: "Data · certified", url: "https://drive.google.com/file/d/1v7ObXDoduvUW18gz3tn65uDEjPrUUBZ-/view?usp=sharing" },
    { name: "AWS Cloud Computing", meta: "Cloud · in progress", url: "" }
  ],

  certifications: [
    { name: "Power BI Essentials and Sustainability Reporting", tag: "Data & Cloud", url: "https://drive.google.com/file/d/1v7ObXDoduvUW18gz3tn65uDEjPrUUBZ-/view?usp=sharing" },
    { name: "AWS Cloud Computing", tag: "In progress", url: "" },
    { name: "Expert AI Generalist", tag: "Automation & digital tools", url: "https://www.grameenphone.academy/cert/c45b5d50668c" },
    { name: "AI Workflows and Agents", tag: "Automation & digital tools", url: "https://www.grameenphone.academy/cert/a7a902ce9d15" },
    { name: "Zero-Code App @ Vibe Coding", tag: "Automation & digital tools", url: "https://www.grameenphone.academy/cert/ebc011133781" },
    { name: "AI-Powered Communication", tag: "Communication", url: "https://www.grameenphone.academy/cert/a39347e63ea7" },
    { name: "From Insights to Influence", tag: "Communication", url: "https://www.grameenphone.academy/cert/31a4ec104ddb" },
    { name: "AI+Superpresentations", tag: "Communication", url: "https://www.grameenphone.academy/cert/e730f0c4c68a" },
    { name: "AI Career Edge", tag: "Career", url: "https://www.grameenphone.academy/cert/f02455957030" },
    { name: "AI-Pro Aptitude Hacks", tag: "Career", url: "https://www.grameenphone.academy/cert/6f81ce73a740" },
    { name: "Network Smarter with AI", tag: "Career", url: "https://www.grameenphone.academy/cert/f7c7f7e50c35" },
    { name: "Personal Branding in AI Era", tag: "Career", url: "https://www.grameenphone.academy/cert/c1c00633fc21" }
  ],

  contact: {
    email: "salfibhuiyan42@gmail.com",
    phone: "01719425813",
    linkedin: "https://www.linkedin.com/in/salfi-bhuiyan-806951189/",
    github: "https://github.com/salfibhuiyan42",
    resume: "Salfi_Bhuiyan_CV.pdf"
  }
};
