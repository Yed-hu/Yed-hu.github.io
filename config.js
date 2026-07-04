const CONFIG = {

  // ─── Personal details ───────────────────────────────────────────────────────
  name: "Yedhu Prasad",
  title: "Data Analyst · BI Developer · Process Automation",
  tagline: "I Turn Raw Data Into Answers The Business Can Act On",
  quote: "I believe there is a pattern even in randomness. My job is to find it.",
  location: "Dubai, UAE",
  availability: "Open to new opportunities · Immediate start",
  workPreference: "Remote, hybrid, or on-site.",
  openToWork: true,

  // ─── Contact ────────────────────────────────────────────────────────────────
  email: "yedhuprasadofficial27@gmail.com",
  linkedin: "https://www.linkedin.com/in/yedhu-prasad-734425237",
  github: "https://github.com/Yed-hu",
  cvUrl: "./yedhu_prasad_cv.pdf",

  // ─── Target industries ───────────────────────────────────────────────────────
  industries: ["Logistics · Supply Chain", "Retail · E-commerce", "Tech · SaaS"],

  // ─── Target roles ────────────────────────────────────────────────────────────
  roles: ["Data Analyst", "BI Developer", "Data Engineer"],

  // ─── Hero metrics ────────────────────────────────────────────────────────────
  metrics: [
    { number: "30%",  label: "Cut from the weekly reporting cycle",  context: "Manual workflows replaced with a live pipeline" },
    { number: "400+", label: "People served by systems I built",     context: "Automated HR compliance, zero missed reviews" },
    { number: "5",    label: "Departments running on my pipelines",  context: "One source of truth feeding every planner" },
    { number: "50",   label: "Managers using my dashboards daily",   context: "From shop floor to senior leadership" },
  ],

  // ─── About ───────────────────────────────────────────────────────────────────
  about: {
    paragraphs: [
      "It started with one optional module in my Computer Science degree: Big Data Analytics. Up until then, data had been a subject I studied. That module was the first time I saw it as something you could actually do things with, and the curiosity that opened up has been running the show since.",
      "That curiosity got pointed at real work at Next Distribution, where I spent two years finding the answers behind daily operational questions for 30 to 50 managers across five departments. Most of it was the standard analyst job: MI reports, KPIs, forecasting. Some of it wasn't. When the spreadsheets stopped answering fast enough, I taught myself Google Apps Script in evenings and weekends and built OpsDash, a real-time operations dashboard nobody asked me to build. That is roughly how I work: learn what the problem actually needs, then build it.",
    ],
    drivesMe: "I believe there is a pattern even in randomness. The part of the job I would do for free is sitting with a dataset until the shape of it comes into focus and I can hand someone a clear answer.",
    workingStyle: "Give me a vague business question and messy data. I will come back with an answer, and usually a system to keep answering it.",
    workingTowards: "PL-300 is in progress. AWS or Azure data engineering certification comes next. The direction of travel is clear: I want to keep growing into the person who builds the systems the answers come out of.",
  },

  // ─── What I bring to tech/SaaS ───────────────────────────────────────────────
  techSaasValue: [
    {
      title: "Pipelines that run themselves",
      body: "I have built end-to-end automation from raw source data to live dashboards, in production, with real users. It is the same pattern behind any SaaS data platform.",
    },
    {
      title: "Analytics people actually use",
      body: "My BI tools became the daily driver for 30 to 50 non-technical stakeholders. Adoption is the metric I build for.",
    },
    {
      title: "ML pointed at real problems",
      body: "XGBoost, Random Forest, and anomaly detection applied to genuine datasets. The same techniques sit behind churn prediction and risk scoring.",
    },
  ],

  // ─── Skills ─────────────────────────────────────────────────────────────────
  skills: [
    {
      group: "Visualisation & BI",
      items: [
        { name: "Power BI (DAX, Power Query)", level: "Advanced",     pct: 90 },
        { name: "Google Sheets dashboards",    level: "Advanced",     pct: 92 },
        { name: "Tableau",                     level: "Proficient",   pct: 78 },
        { name: "Matplotlib",                  level: "Proficient",   pct: 75 },
      ],
    },
    {
      group: "Web & Apps",
      items: [
        { name: "Google Apps Script (full-stack apps)", level: "Advanced",   pct: 88 },
        { name: "JavaScript",                           level: "Proficient", pct: 78 },
        { name: "HTML",                                 level: "Proficient", pct: 78 },
        { name: "Tailwind CSS",                         level: "Proficient", pct: 74 },
      ],
    },
    {
      group: "Languages",
      items: [
        { name: "SQL (complex queries, joins)",         level: "Advanced", pct: 88 },
        { name: "Python (Pandas, NumPy, Scikit-learn)", level: "Advanced", pct: 86 },
      ],
    },
    {
      group: "Data Engineering",
      items: [
        { name: "ETL workflows",              level: "Proficient",   pct: 78 },
        { name: "Mainframe data extraction",  level: "Proficient",   pct: 76 },
        { name: "Databricks & Apache Spark",  level: "Intermediate", pct: 65 },
        { name: "Hadoop",                     level: "Intermediate", pct: 60 },
      ],
    },
    {
      group: "ML & Analytics",
      items: [
        { name: "Statistical analysis & EDA", level: "Advanced",   pct: 86 },
        { name: "XGBoost & Random Forest",    level: "Proficient", pct: 80 },
        { name: "Predictive modelling",       level: "Proficient", pct: 78 },
        { name: "SVM",                        level: "Proficient", pct: 74 },
      ],
    },
    {
      group: "Platforms",
      items: [
        { name: "Google Workspace",  level: "Advanced",   pct: 90 },
        { name: "Power BI Service",  level: "Advanced",   pct: 85 },
        { name: "GitHub",            level: "Proficient", pct: 76 },
      ],
    },
  ],

  // ─── Projects ────────────────────────────────────────────────────────────────
  projects: [
    {
      title: "OpsDash: real-time operations command centre",
      industry: "Transferable to Warehouse Ops · Retail Tech · SaaS Dashboards",
      tags: ["Google Apps Script", "HTML/JS", "Tailwind CSS", "Real-time"],
      summary: "When a spreadsheet stopped being enough, I built the replacement: a full-stack, real-time operations dashboard that became the daily command centre for site managers. Serverless Apps Script backend, responsive HTML, JavaScript, and Tailwind frontend.",
      problem: "Every hour, site managers were squinting at raw Google Sheets, manually working out output, variance, and shift-to-target numbers. It was slow and error-prone, and the people on the floor never saw any of it.",
      built: "A full-stack web app on a serverless Google Apps Script backend. Department modules sync on their own and calculate hourly outputs, variances, and shift-to-target percentages the moment the data lands.",
      features: "An interactive command-centre view across every department, plus automated employee leaderboards that made performance ranking transparent and fair. Managers open one screen and know exactly where the shift stands.",
      outcome: "Adopted as the daily tool for site managers at Next Doncaster. Floor engagement went up once performance was visible to everyone, and so did productivity.",
      github: null,
    },
    {
      title: "Automated compliance tracking platform",
      industry: "Transferable to HR Tech · Workforce SaaS",
      tags: ["Google Apps Script", "Automation", "Scheduling", "Google Sheets"],
      summary: "Probation reviews across a 400-person workforce were being missed, quietly and at scale. I built the system that made missing one impossible.",
      problem: "Nothing tracked employee review milestones. Managers kept missing 6th, 12th and 24th-week probation deadlines. No single person was at fault, which is exactly why it kept happening.",
      built: "A scheduled Apps Script system that runs weekly, calculates every upcoming review from staff start dates, and routes alerts to the right manager, ASM, and HR contact. Deduplication logic stops anyone from drowning in repeat emails.",
      features: "A senior-manager dashboard for pending and overdue reviews, and a team-manager tab for marking completions and leaving comments. The whole workflow lives in one place.",
      outcome: "Zero missed reviews since deployment. HR and line managers adopted it as the live system of record for 400+ staff.",
      github: null,
    },
    {
      title: "Live headcount & operations data pipeline",
      industry: "Transferable to Operations Tech · Workforce Analytics",
      tags: ["ETL", "Google Sheets", "Pipeline Design", "BI"],
      summary: "Five departments, one weekly ritual of hand-updated planners, and numbers that were always slightly wrong. I replaced it with a live pipeline fed from a single source of truth.",
      problem: "Every week someone manually added starters, removed leavers, and adjusted headcounts across 5 department planners. The work was slow, and the numbers were stale the moment it was finished.",
      built: "A central staff database as the single source of truth, syncing automatically to all 5 department views, with contracted-hours templates layered on top. A staff movement entered once appears everywhere, instantly.",
      features: "30 to 50 senior and team managers rely on these planners every day for deployment planning and cost control, without ever touching the underlying data.",
      outcome: "The reporting cycle shrank by 30% and manual errors disappeared. Along the way I traced a systematic data discrepancy to its root cause and built a verification process that still runs today.",
      github: null,
    },
    {
      title: "Real-time fraudulent transaction detection",
      industry: "Transferable to Fintech · E-commerce · Risk",
      tags: ["Python", "Anomaly Detection", "Statistical Methods", "Pandas"],
      summary: "Fraud leaves statistical fingerprints. I built a Python system that spots anomalous transactions in real time, with no labelled training data.",
      problem: "Fraudulent transactions share detectable statistical signatures, but labelled fraud data is rare. The challenge was catching outliers in real time using nothing but the transactions themselves.",
      built: "An unsupervised anomaly detection pipeline that learns normal transaction distributions and flags statistical deviations as they happen. Outliers get surfaced for human review.",
      features: "Real-time scoring with configurable sensitivity thresholds. The same approach maps directly onto payment fraud and returns abuse.",
      outcome: "A working real-time detection system, directly applicable to fraud prevention in fintech and e-commerce.",
      github: "https://github.com/Yed-hu/Fraudlent-Transaction-Data-Analysis",
    },
    {
      title: "Therapy response prediction using ensemble ML",
      industry: "Transferable to Healthcare · Predictive Analytics · SaaS ML",
      tags: ["XGBoost", "Random Forest", "Scikit-learn", "EDA"],
      summary: "Could a model predict how a patient responds to therapy? I put ensemble ML up against a complex clinical dataset to find out.",
      problem: "Predict clinical outcomes from a high-dimensional patient dataset where features interact in ways no single rule can capture.",
      built: "A full EDA and feature-engineering pipeline feeding XGBoost and Random Forest classifiers, trained, tuned, and benchmarked head to head.",
      features: "Model comparison across accuracy, precision, recall, and F1, plus feature-importance analysis. The pipeline is modular enough to point at any tabular prediction problem.",
      outcome: "Ensemble ML proven on a genuinely messy real-world dataset. The same playbook drives churn prediction and risk scoring in industry.",
      github: "https://github.com/Yed-hu/Predictive-Modelling-of-Therapy-Response-for-Prostate-Cancer-",
    },
    {
      title: "Activity recognition from sensor data",
      industry: "Transferable to IoT Analytics · Logistics Sensing · Wearables",
      tags: ["SVM", "Random Forest", "MLP", "Time-series"],
      summary: "Raw accelerometer and gyroscope streams are about as noisy as data gets. I built a multi-classifier system that reads human activity straight out of the noise.",
      problem: "Classify physical activity from raw smartphone sensor data: high-frequency, noisy time-series signals with no clean structure to lean on.",
      built: "Feature engineering from raw time-series, then three classifiers benchmarked head to head: SVM, Random Forest, and an MLP neural network. Each was evaluated on precision, recall, and F1.",
      features: "A reusable multi-model comparison framework that applies to any IoT sensor classification problem, from logistics asset tracking to warehouse movement monitoring.",
      outcome: "Proof I can pull signal out of noisy, high-frequency real-world data. That carries straight into supply chain tech and IoT analytics.",
      github: "https://github.com/Yed-hu/Activity-Context-Reconition",
    },
    {
      title: "Cargo data analysis",
      industry: "Transferable to Logistics · Supply Chain Analytics",
      tags: ["Python", "EDA", "Pandas", "Data Visualisation"],
      summary: "A deep exploratory dive into cargo movement data, turning raw shipment records into operational insight.",
      problem: "Find the patterns and anomalies hiding in cargo movement data that could change an operational decision.",
      built: "A full EDA pipeline in Python and Pandas: statistical analysis of shipment patterns, with visualisations that put the trends and outliers front and centre.",
      features: "Route performance and delay pattern analysis, plus volume trend visualisation. These are the questions logistics analysts get asked most.",
      outcome: "An end-to-end analysis workflow on logistics domain data, built around the questions supply chain teams actually ask.",
      github: "https://github.com/Yed-hu/Cargo-Data-Analysis-Synthetic-Data-",
    },
  ],

  // ─── Experience ───────────────────────────────────────────────────────────────
  experience: [
    {
      role: "Workflow Information Analyst",
      company: "Next Distribution Ltd",
      location: "Doncaster, UK",
      period: "Oct 2024 - Jun 2026",
      current: false,
      bullets: [
        "Designed and maintained the BI dashboards, KPI trackers, and automated pipelines that 30 to 50 managers across 5 departments used every day",
        "Built and shipped OpsDash, a full-stack real-time operations dashboard (serverless Apps Script backend, HTML/JS/Tailwind frontend) that site managers adopted as their daily tool",
        "Closed a persistent HR compliance gap across a 400-person workforce with an automated milestone tracking system. Zero missed reviews since deployment",
        "Automated rota and headcount reporting, which cut preparation time by 30% and freed analyst capacity for higher-value work",
        "Reported Health & Safety incidents, accidents, and aisle safety breaches in daily MI and weekly summaries as part of site compliance",
        "Extracted and transformed data from a bespoke mainframe (WHRC) to power operational reporting and trend analysis for senior leadership",
        "Produced daily MI, weekly strategic reports, and ad hoc analysis behind volume forecasting and capacity planning decisions",
        "Trained and onboarded new Workflow Analysts: managed task distribution, reviewed their outputs, and gave structured feedback",
      ],
    },
    {
      role: "Data Science Intern",
      company: "Luminar Technolab Pvt Ltd",
      location: "Kochi, India",
      period: "May 2022 - Nov 2022",
      current: false,
      bullets: [
        "Built predictive models and ran EDA in Python (Pandas, Scikit-learn); processed large datasets with Hadoop and Apache Spark",
        "Built Tableau dashboards to surface business trends and presented findings directly to stakeholders",
      ],
    },
  ],

  // ─── Education ────────────────────────────────────────────────────────────────
  education: [
    {
      degree: "MSc Big Data Analytics (Merit)",
      school: "Sheffield Hallam University",
      location: "Sheffield, UK",
      period: "Jan 2023 - Feb 2024",
      modules: ["Advanced Data Management Project", "Data Analytics: Tools and Techniques", "Programming Concepts and Practice", "Study Skills & Project Management (Agile)"],
    },
    {
      degree: "BSc Computer Science (Merit)",
      school: "Mahatma Gandhi University",
      location: "Kerala, India",
      period: "July 2019 - June 2022",
      modules: ["Python", "Big Data: Analytics", "Database Management Systems", "Statistics", "Linux Administration"],
    },
  ],

  // ─── Certifications ───────────────────────────────────────────────────────────
  certifications: [
    { issuer: "Microsoft",                name: "PL-300 Power BI Data Analyst Associate", status: "in-progress" },
    { issuer: "PwC Switzerland · Forage", name: "Power BI Job Simulation",                status: "completed"  },
    { issuer: "JPMorgan Chase · Forage",  name: "Excel Skills Job Simulation",            status: "completed"  },
    { issuer: "LinkedIn Learning",        name: "Power BI Essential Training",            status: "completed"  },
  ],

  // ─── Certification roadmap ────────────────────────────────────────────────────
  certRoadmap: [
    { label: "PwC Power BI",   done: true  },
    { label: "JPMorgan Excel", done: true  },
    { label: "PL-300 ✦ now",   done: false, active: true },
    { label: "AWS / Azure DE", done: false },
    { label: "Cloud DE role",  done: false },
  ],

  // ─── AI Chatbot ───────────────────────────────────────────────────────────────
  // Cloudflare Worker running Workers AI — see chat-worker.js
  chatbotUrl: "https://portfolio-chatbot.ydhu.workers.dev",

  // ─── Contact form → Google Sheet ────────────────────────────────────────────
  // Apps Script web app "exec" URL — see sheet-webapp.gs and SETUP.md
  sheetWebAppUrl: "https://script.google.com/macros/s/AKfycbyQzTxYt0wGTKyc5sq94TuLUmrUZ5fS7csbuUnoogC8KruKs3kBaaXjnWEVLusLQujqHg/exec",
};