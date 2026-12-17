/* =====================================================================
   YOUR PORTFOLIO CONTENT  —  edit this file, nothing else.
   =====================================================================
   This is the ONLY file you need to change for normal edits.
   The page reads everything below and builds itself from it.

   New here? Open the website and read the friendly "Start here" box at
   the top — it walks you through the first steps. (You can hide that box
   later: see GUIDE below.)

   How this file works:
     • Lines starting with //  are comments (notes to you). They are
       ignored by the website. You can read them or delete them.
     • Each setting looks like   key: "value",
       Change the text inside the "quotes". Keep the quotes and the
       comma at the end.
     • A 👉 EDIT marker means "this is a thing you'll probably change".

   If something breaks after an edit, you most likely deleted a quote,
   a comma, or a curly brace { }. Undo your last change and try again.
   (Tip: edit in VS Code — it's free and colours the text, so a missing
   quote is easy to spot.)
   ===================================================================== */


/* =====================================================================
   ⭐ QUICK START — edit these 6 things first (5 minutes)
   ---------------------------------------------------------------------
   1. your name ........... HERO → name
   2. your tagline ........ HERO → tagline
   3. your photo .......... ABOUT → photo  (drop a file in /assets/img)
   4. one project ......... PROJECTS → first item in the list
   5. contact form ........ CONTACT → form (endpoint in .env — see DEPLOY.md)
   6. the accent colour ... THEME → palette   ("slate" "forest" "sunset" "violet" "rose" "ocean" "mono")
      (and try THEME → style  "soft" or "flat"  for a whole different look)

   The example content below is GENERIC on purpose — it fits anyone
   (student, designer, writer, maker, career-changer…). Replace it with
   your own. Everything already looks finished, so take your time.
   ===================================================================== */


const SITE = {

  /* ===================================================================
     ===== THEME (colours & font) =====================================
     ===================================================================
     Pick ONE palette name below. To preview another, change the word
     and refresh — OR just click the colour buttons in the "Start here"
     box on the website. Want fully custom colours? Open css/styles.css
     and edit the variables at the very top — the README shows you how. */
  theme: {
    palette: "burnt",        // 👉 EDIT — colour: "slate" "forest" "sunset" "violet" "rose" "ocean" "mono" "lime" "burnt"
    style: "soft",           // 👉 EDIT — the "look": "soft" (rounded, default) or "flat" (squared/editorial)
    defaultMode: "auto",     // "auto" follows the visitor's device · or force "light" / "dark"
    font: "system",          // "system" (fast, no download) or a Google Font name — see README
  },

  /* ===================================================================
     ===== GUIDE (the "Start here" help box on the website) ===========
     ===================================================================
     A friendly box at the top of your site that teaches you what to do.
     Only YOU really need it. When you're finished setting up, set
     show: false to remove it for good. (Visitors can also click ✕ to
     hide it in their own browser.) */
  guide: {
    show: false,
  },

  /* ===================================================================
     ===== COMMUNITY  (where this template comes from) ================
     ===================================================================
     A friendly link to the portfolio community — a place to find more
     templates, get help, and share the site you build. It appears in
     the "Start here" box while you set up. Set show: false to hide it. */
  community: {
    show: false,
    label: "Portfolio Community",
    url: "https://example.com/portfolio-community",
  },

  /* ===================================================================
     ===== SITE / SEO  (how your site looks in Google & when shared) ==
     ===================================================================
     Fill these in once your site is online. The url is the address
     people will visit (you get it from GitHub Pages — see the README). */
  site: {
    url: "https://johnberroa.github.io/",   // 👉 EDIT — your live web address
    title: "John Berroa — Pilot & Data Scientist",
    description:
      "CPL(A) ME-IR pilot in training toward modular ATPL, and senior data scientist — automation, aviation, and cognitive science.",
    ogImage: "assets/img/og-image.svg",   // 👉 EDIT — the picture shown when your link is shared (1200×630)
    locale: "en",                          // language code, e.g. "en", "pt", "da"
  },

  /* ===================================================================
     ===== NAVBAR  (the bar pinned to the top) ========================
     =================================================================== */
  nav: {
    brand: "John Berroa",
    showThemeToggle: true,   // the light/dark switch
    showDotRail: true,       // the little dots on the right that show which section you're in (set false to hide)
    commandPalette: true,    // the quick search (press Ctrl/⌘ + K or "/") — jump anywhere, switch theme, links
  },

  /* ===================================================================
     ===== HERO  (the big first screen — your headline moment) ========
     =================================================================== */
  hero: {
    statusText: "Looking to join your cockpit",
    statusOpen: true,
    eyebrow: "Hi, my name is",
    name: "John Berroa",
    nameHighlight: "Berroa",
    tagline:
      "I'm a data scientist active in the areas of industrial automation and large language models. I care about precision, safety, and systems that work under real-world pressure.",
    typewriter: false,

    primaryCta:   { label: "Experience", href: "#experience" },
    secondaryCta: { label: "About me",   href: "#about" },

    // CV download buttons. Put PDFs in /assets. Set show: false to hide all.
    cv: {
      show: true,
      items: [
        { label: "CV (English)", file: "assets/john_berroa_cv.pdf" },
        { label: "CV (Deutsch)", file: "assets/john_berroa_cv_deutsch.pdf" },
      ],
    },

    // The "At a glance" card on the right. Each row scrolls to a section.
    // icon names: user · briefcase · graduation · wrench · folder · pen · map-pin · mail
    glanceTitle: "At a glance",
    glance: [
      { icon: "map-pin",    label: "Based in",     value: "Mülheim an der Ruhr, Germany", href: "#about" },
      { icon: "user",  label: "Flight time",  value: "240+ hours",                   href: "#stats" },
      { icon: "graduation", label: "Education",    value: "M.Sc. Cognitive Science",      href: "#education" },
      { icon: "wrench",     label: "Licenses",     value: "CPL(A) ME-IR",                 href: "#skills" },
      { icon: "pen",         label: "Blog",         value: "Latest posts",                 href: "#blog" },
    ],
  },

  /* ===================================================================
     ===== SECTION ORDER & VISIBILITY  (the "section registry") =======
     ===================================================================
     This single list controls which sections appear AND their order.
       • To HIDE a section:    change show: true  →  show: false
       • To REORDER sections:  move a whole line up or down
       • To RENAME a nav link: change the "nav" text
     The "id" must stay the same (the code matches content to it). */
  sections: [
    { id: "about",        nav: "About",        show: true  },
    { id: "now",          nav: "Now",          show: true  },  // safe to delete
    { id: "stats",        nav: "Hours",        show: true },
    { id: "experience",   nav: "Experience",   show: true  },
    { id: "education",    nav: "Education",     show: true  },
    { id: "skills",       nav: "Skills",       show: true  },
    { id: "blog",         nav: "Blog",         show: true  },
    { id: "gallery",      nav: "Gallery",      show: true },
    { id: "writing",      nav: "Writing",      show: false },
    { id: "testimonials", nav: "References",   show: false },
    { id: "contact",      nav: "Contact",      show: true  },
  ],

  /* ===================================================================
     ===== ABOUT ======================================================
     =================================================================== */
  about: {
    intro: "Data scientist, pilot, and lifelong learner",
    photo: "assets/img/portrait.jpg",
    photoAlt: "Photo of John Berroa",
    paragraphs: [
      "I'm a German–American senior data scientist and commercial pilot based in Mülheim an der Ruhr, Germany.",
      "By day I work at PSIORI on safety-critical automation: industrial cranes, material-handling systems, jetways, and rigorous validation before anything moves in the real world. That mindset carries over to flying: disciplined use of checklists, clear procedures, and respect for the machine and the environment.",
      "On the aviation side I hold a CPL(A) with multi-engine instrument rating and ATPL theory credit, trained at FFL. I have logged more than 240 hours across single- and multi-engine piston aircraft, and another 60+ hours in gliders. I am looking for my first cockpit role and hope to join a strong, effective, and professional pilot team.",
      "My academic background is a Master's in Cognitive Science (AI & neuroinformatics, Universität Osnabrück) and a BA in Psychology with a minor in behavioral neuroscience (Stockton University). I tutor and mentor when I can, and off the clock you'll find me riding motorcycles, flying gliders, or botching a new recipe in the kitchen.",
    ],
    interests: ["General Aviation", "Motorcycling", "Photography", "Machine Learning", "Automation", "Cooking", "Gliding", "Reading", "History"],
    quickFacts: [
      { label: "Location",    value: "Mülheim an der Ruhr, Germany" },
      { label: "Nationality", value: "German / American" },
      { label: "Languages",   value: "English · German (B2)" },
      { label: "Contact",     value: "Form below", href: "#contact" },
    ],
  },

  /* ===================================================================
     ===== NOW  (what you're up to right now) — safe to delete ========
     ===================================================================
     A friendly "currently" list. icon names: wrench · pen · folder · user */
  now: {
    intro: "What I'm up to right now",
    items: [
      { icon: "wrench", text: "Diligently looking for my first flying job." },
      { icon: "folder", text: "Senior Data Scientist at PSIORI, remote." },
      { icon: "user",   text: "Always open to expand my network in both the aviation and data science communities." },
    ],
  },

  /* ===================================================================
     ===== HIGHLIGHTS / STATS  ("by the numbers") — safe to delete ====
     ===================================================================
     A row of big numbers that gently count up when scrolled into view.
     OFF by default — set the "stats" line in the section list above to
     show: true to switch it on.
       value · any text — "5+", "100%", "30"
       label · what the number means */
  stats: {
    intro: "Flight time and recency at a glance",
    items: [
      { value: "240+",  label: "Total time" },
      { value: "140+",  label: "Cross country" },
      { value: "136", label: "Dual" },
      { value: "104",  label: "PIC" },     
      { value: "62",   label: "Glider" },
      { value: "31",   label: "IFR" },
      { value: "23", label: "Night" },
    ],
  },

  /* ===================================================================
     ===== EXPERIENCE  (your history — a timeline) ====================
     ===================================================================
     This works for ANY field — jobs, internships, volunteering, clubs.
     Copy a whole { ... } block to add another entry. Each block:
       title  · your role / position
       org    · the place (company, school, group…)
       dates  · any text, e.g. "2022 — Present" (sorted by start date, newest first)
       logo   · OPTIONAL small image path, or "" for none
       bullets· 1–3 short lines about what you did (a list) */
  experience: {
    intro: "Professional experience",
    items: [
      {
        title: "Senior Data Scientist",
        org: "PSIORI GmbH · Hamburg, Germany (remote)",
        dates: "September 2019 — Present",
        logo: "",
        bullets: [
          "Automated a 400-ton industrial crane moving 30-ton wood bundles — safety-first development, deep crane-system understanding, and rigorous validation before operations went live.",
          "Automated an ore distribution shuttle, cutting downtime by 16% and increasing average throughput by 40% under reduced-capacity conditions.",
          "Supervised students on independent technical projects, balancing autonomy with oversight so work stayed safe and high quality.",
        ],
      },
      {
        title: "Data Scientist",
        org: "AIM Agile IT Management GmbH · Osnabrück, Germany",
        dates: "May 2018 — July 2019",
        logo: "",
        bullets: [
          "Built machine learning solutions for diverse client problems, with a strong focus on time series.",
          "Modeled factory performance from endogenous and exogenous variables.",
          "Predicted sales for a major drugstore chain.",
          "Detected rare symbols in a dataset of more than one million images.",
        ],
      },
      {
        title: "Machine Learning Tutor",
        org: "Universität Osnabrück · Osnabrück, Germany",
        dates: "April 2018 — July 2018",
        logo: "",
        bullets: [
          "Tutor for the Machine Learning course.",
          "Graded homework and led Testate (homework debriefs) with groups of students.",
        ],
      },
      {
        title: "Computer Vision Tutor",
        org: "Universität Osnabrück · Osnabrück, Germany",
        dates: "October 2017 — January 2018",
        logo: "",
        bullets: [
          "Tutor for the Computer Vision course.",
          "Graded homework and led Testate (homework debriefs) with groups of students.",
        ],
      },
      {
        title: "Senior Library Assistant",
        org: "Ocean County Library · Tuckerton, NJ, USA",
        dates: "February 2015 — October 2016",
        logo: "",
        bullets: [
          "Provided core library services and helped organize community programming.",
        ],
      },
      {
        title: "Monitor",
        org: "Ocean County Library · Barnegat, NJ, USA",
        dates: "August 2007 — February 2015",
        logo: "",
        bullets: [
          "Shelved books, pulled reserved books, and kept up the appearance of the library.",
        ],
      },
      {
        title: "Teaching Assistant in Neuroscience",
        org: "Stockton University · Galloway, NJ, USA",
        dates: "September 2013 — December 2013",
        logo: "",
        bullets: [
          "Assisted with EEG net application and data-cleaning lessons.",
          "Compiled examples of artifacts into a guide for future students.",
        ],
      },
      {
        title: "EEG Research Assistant",
        org: "Stockton University · Galloway, NJ, USA",
        dates: "April 2013 — June 2013",
        logo: "",
        bullets: [
          "Collected EEG data for a joint neuromarketing study with Stockton University, Temple University, Drexel University, and New York University.",
        ],
      },
    ],
  },

  /* ===================================================================
     ===== EDUCATION  (same timeline pattern, simpler) ================
     =================================================================== */
  education: {
    intro: "Academics and flight training",
    items: [
      {
        title: "Modular ATPL",
        org: "FFL Fachschule für Luftfahrzeugführer · Mülheim an der Ruhr, Germany",
        dates: "May 2024 — July 2026",
        logo: "",
        bullets: [
          "ATPL theory (average 95.7%).",
          "CB-IR, ME-IR, CPL, MEP class rating.",
          "A-UPRT, MCC in A320 FNPT II.",
          "Types: C152, C172, G115D, DA42"
        ],
      },
      {
        title: "Airmanship & Aerobatics Course",
        org: "Patty Wagstaff Aerobatic School · St. Augustine, FL, USA",
        dates: "May 2021",
        logo: "",
        bullets: [
          "Primary aerobatics instruction.",
          "Upset awareness and recovery, including spins.",
          "Energy management.",
        ],
      },
      {
        title: "Ultralicht Lizenz",
        org: "Fahrenkamp Sasse Flugsport · Rinteln, Germany",
        dates: "October 2023 — February 2024",
        logo: "",
        bullets: [
          "Ultralight aircraft license.",
        ],
      },
      {
        title: "SPL",
        org: "LSV Rinteln · Rinteln, Germany",
        dates: "August 2020 — October 2023",
        logo: "",
        bullets: [
          "Sailplane license.",
          "Volunteered as Flugleiter/Betriebsleiter.",
        ],
      },
      {
        title: "M.Sc. Cognitive Science",
        org: "Universität Osnabrück · Osnabrück, Germany",
        dates: "2016 — 2020",
        logo: "",
        bullets: [
          "GPA 1.0 (German scale).",
          "Thesis: 'Self Optimizing Growing Batch Reinforcement Agents'.",
          "Focus: artificial intelligence and neuroinformatics.",
          "Tutor for computer vision and machine learning courses.",
          "Intercultural exchange student mentor.",
        ],
      },
      {
        title: "B.A. Psychology (minor: Behavioral Neuroscience)",
        org: "Stockton University · Galloway, NJ, USA",
        dates: "2010 — 2014",
        logo: "",
        bullets: [
          "GPA 1.1 (3.92 on US scale).",
          "Project for Distinction: 'Resting State EEG and the Propensity for the Disposition Effect'.",
          "Honors program.",
        ],
      },
      {
        title: "PPL",
        org: "Ocean Aire Flight School · Berkeley, NJ, USA",
        dates: "December 2007 — February 2009",
        logo: "",
        bullets: [
          "FAA private pilot license.",
        ],
      },
      {
        title: "High School Diploma",
        org: "Barnegat High School · Barnegat, NJ, USA",
        dates: "September 2006 — June 2010",
        logo: "",
        bullets: [],
      },
    ],
  },

  /* ===================================================================
     ===== SKILLS / TOOLKIT  (grouped tags) ===========================
     ===================================================================
     Group your skills however makes sense for YOU. Rename the groups,
     add your own. Each group has a "name" and a list of "items". */
  skills: {
    intro: "Licenses, ratings & skills",
    groups: [
      {
        name: "Licenses & ratings",
        items: [
          "CPL(A) ME-IR",
          "ATPL theory credit",
          "EASA and FAA Class 1 Medical",
          "ZÜP",
          "AZF",
          "FAA PPL",
          "Glider",
          "Ultralight",
        ],
      },
      {
        name: "Technical",
        items: [
          "Machine learning",
          "Computer vision",
          "Industrial automation",
          "Safety-critical systems",
          "Modeling & prediction",
        ],
      },
      {
        name: "Spoken Languages",
        items: ["English (native)", "German (B2)"],
      },
      {
        name: "Programming Languages and Tools",
        items: [
          "Python",
          "C++",
          "Sklearn",
          "PyTorch",
          "TensorFlow",
          "Pandas",
          "NumPy",
          "Matplotlib",
          "Seaborn",
          "Plotly",
          "SQL",
          "Git",
          "Docker",
          "Azure",
          "LangChain",
        ],
      },
    ],
  },

  /* ===================================================================
     ===== BLOG  (index on the home page + full list at /posts/) =======
     ===================================================================
     Each post needs:
       slug      · filename without .html (must match posts/<slug>.html)
       title, date (YYYY-MM-DD), blurb · card teaser on the index
       tags      · optional
       paragraphs· full post body (one string per paragraph)
       image · optional path under assets/ (e.g. assets/img/blog/photo.jpg)
       imageAlt, imageCaption · optional
       imageLayout · "aside" (right of title, default) or "banner" (full width below title)
     See BLOG.md for how to add a new post page. */
  blog: {
    intro: "Notes on automation, aviation, and things I'm learning along the way.",
    showArchiveLink: true,
    items: [
      {
        slug: "crane-automation",
        title: "Automating logging cranes",
        date: "2025-11-01",
        blurb: "Behaviors, perception, and logging for automated cranes in Florida and Finland, validated on a scale model in Germany.",
        image: "assets/img/blog/crane-automation.jpg",
        imageAlt: "Northern lights over a snowy forest at night",
        imageLayout: "aside",
        tags: ["Automation", "Safety", "Industrial"],
        paragraphs: [
          "At PSIORI I worked on automated logging cranes at sites in Florida and Finland. My focus was developing the behaviors themselves: truck approach and pickup, belt and pocket deposit, and pile interaction. Each motion had to be readable for operators and safe under real yard conditions.",
          "We relied on computer vision, lidar, and classical robotics rather than a single monolithic model. Safety and understandability were paramount, so we tested every behavior on a miniature crane model in Germany before anything ran on the full machines abroad.",
          "I also built a metrics logging system and dashboard to track KPIs and surface errors early. The travel was a highlight of the job: I am grateful to have seen new places on these projects, including the aurora borealis on a cold, wintery Finland trip.",
        ],
      },
      {
        slug: "ore-shuttle",
        title: "Ore distribution at an iron ore plant",
        date: "2020-09-01",
        blurb: "Linear ore spreading without overfilling bins, with 16% less downtime and 40% higher throughput.",
        tags: ["Automation", "Optimization"],
        paragraphs: [
          "A PSIORI project took me to an iron ore plant in Australia. The shuttle had to distribute ore linearly along a row of bins without overfilling any of them, while keeping cut-off bins from starving for material.",
          "I optimized the traversal strategy and added logic to stop the ore feed just in time so the shuttle could move over bins that were getting too full, then resume feeding where capacity remained.",
          "After deployment, downtime dropped by 16% and average throughput increased by 40%, even when the plant ran below full capacity. Being able to stop the ore and reach all bins at all times significantly increased the efficiency of the entire shuttle operation.",
        ],
      },
      {
        slug: "atpl-training",
        title: "My modular ATPL",
        date: "2026-07-01",
        blurb: "Finished ATPL training at FFL: strong theory scores, first-time practical passes, and solo IFR after graduation.",
        image: "assets/img/blog/atpl-training.jpg",
        imageAlt: "John Berroa in a high-visibility vest in the cockpit of a light aircraft",
        imageLayout: "aside",
        tags: ["Aviation", "Training"],
        paragraphs: [
          "I finished my modular ATPL at FFL in Mülheim an der Ruhr, Germany. I chose FFL for its reputation, a friendly yet professional atmosphere, and a modern fleet that made day-to-day training straightforward.",
          "Balancing a full-time data science role meant shifting work to weekends or evenings whenever flight lessons needed the daylight or the sim. Theory came first: ATPL subjects with a 95.7% average, then the fun, practical part: CB-IR, ME-IR, CPL, MEP, advanced upset recovery, and A320 MCC in the FNPT II. I passed every practical test on the first attempt.",
          "After graduating I flew a few trips solo under IFR because I enjoyed it that much and wanted real-world experience beyond the checkride. The same discipline carries over from automation work: know the procedure, respect the system, fly the plan.",
        ],
      },
    ],
  },

  /* ===================================================================
     ===== GALLERY  (album tabs + photo grid) — safe to delete =========
     ===================================================================
     Album tabs switch between grids. Click a photo to enlarge (lightbox).
     Drop images in /assets/img and list them under an album below.
       name    · album label on the tab
       emoji   · OPTIONAL tab icon (defaults to folder)
       items[] · { image, caption } — caption optional */
  gallery: {
    intro: "A peak at my life in squares",
    albums: [
      {
        name: "Flying",
        emoji: "✈️",
        items: [
          { image: "assets/img/gallery/flying/a7r00471.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-2424-2.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-2427-2.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-2448-2.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-2524.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-2656-2.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-2685.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-2747-2.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-3188.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-3243.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-3587.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-3875.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-4479-2.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-4673.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-4926.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-5088-3.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-6597.jpg", caption: "" },
          { image: "assets/img/gallery/flying/img-6627.jpg", caption: "" },
        ],
      },
      {
        name: "Motorcycle",
        emoji: "🏍️",
        items: [
          { image: "assets/img/gallery/bike/cinematic-tunnel-sportbike-portrait-bw-3.jpg", caption: "" },
          { image: "assets/img/gallery/bike/img-0320.jpg", caption: "" },
          { image: "assets/img/gallery/bike/img-0649.jpg", caption: "" },
          { image: "assets/img/gallery/bike/img-2283.jpg", caption: "" },
          { image: "assets/img/gallery/bike/img-2286.jpg", caption: "" },
        ],
      },
      {
        name: "Travel",
        emoji: "🧳",
        items: [
          { image: "assets/img/gallery/travel/img-0098.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-0398-1.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-0837.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-0874.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-0879.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-0889.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-1532.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-1614-1.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-1747.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-1830.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-1946.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-2011.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-2999.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-3326.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-3349.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-3689-1.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-3715.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-3844.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-4033.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-4245.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-4933.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-5478.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-5682.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-5838.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-5931.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-5932.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-5979.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-6126.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-6480.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-6945.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-7086.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-8838.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-8904.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-9003.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-9057.jpg", caption: "" },
          { image: "assets/img/gallery/travel/img-9990.jpg", caption: "" },
        ],
      },
    ],
  },

  /* ===================================================================
     ===== WRITING  (optional blog/notes teasers) — safe to delete ====
     ===================================================================
     These are just static cards for now. The GROWING.md guide explains
     how to load real posts from a blog or notes app later. */
  writing: {
    intro: "Notes & things I've written",
    items: [
      {
        title: "What I learned starting something new",   // 👉 EDIT
        date: "2024-11-02",                                // 👉 EDIT — YYYY-MM-DD
        blurb: "A few honest reflections on beginning a project from scratch — the nerves, the small wins, and what I'd do differently.",
        url: "https://example.com/post-one",               // 👉 EDIT
      },
      {
        title: "On staying motivated",
        date: "2024-08-19",
        blurb: "Simple habits that help me keep going when a project gets hard or the excitement wears off.",
        url: "https://example.com/post-two",
      },
      {
        title: "My favourite tools this year",
        date: "2024-05-30",
        blurb: "A short, friendly round-up of the apps and gear that made my year a little easier.",
        url: "https://example.com/post-three",
      },
    ],
  },

  /* ===================================================================
     ===== TESTIMONIALS / REFERENCES  — safe to delete ================
     =================================================================== */
  testimonials: {
    intro: "Kind words",
    items: [
      {
        quote: "A pleasure to work with — thoughtful, dependable, and always willing to help. I'd happily team up again.", // 👉 EDIT
        name: "Sam Rivera",          // 👉 EDIT
        role: "Colleague",           // 👉 EDIT
      },
      {
        quote: "Brings good energy and real care to everything they do. The kind of person who makes a team better.",
        name: "Jordan Lee",
        role: "Mentor",
      },
    ],
  },

  /* ===================================================================
     ===== CONTACT ====================================================
     =================================================================== */
  contact: {
    intro: "Get in touch",
    heading: "Let's connect",
    text: "I'm open to conversations about flying opportunities, automation and data science work, or mentorship. I'll reply as soon as I can.",

    // Contact form (Formspree or similar). Your inbox stays in Formspree's dashboard.
    // Do NOT put your email address in this file (see GROWING.md).
    // Set CONTACT_FORM_ENDPOINT in .env locally, or as a GitHub Actions secret on deploy.
    form: true,
    formAction: "",   // filled at runtime from js/contact-endpoint.js (see DEPLOY.md)
  },

  /* ===================================================================
     ===== FOOTER =====================================================
     =================================================================== */
  footer: {
    tagline: "Thanks for stopping by.",     // 👉 EDIT
    // A small link in the footer — e.g. a friendly nudge to your GitHub
    // repo so visitors can see the code or give it a ⭐. Set url to "" to hide.
    repo: {
      label: "View the code on GitHub",     // 👉 EDIT
      url: "https://github.com/johnberroa/johnberroa.github.io",  // 👉 EDIT — your repo (or "" to hide)
    },
    showCredit: true,   // the small "Built with the Starter portfolio template" line — set false to remove
  },

  /* ===================================================================
     ===== SOCIAL LINKS  (used in the hero, contact, and footer) ======
     ===================================================================
     Add, remove, or reorder. Set a url to "" to hide that icon.
     Available icon names:
       github · linkedin · x (twitter) · instagram · dribbble · mastodon
       bluesky · youtube · codepen · globe (website) · mail (email)
     For mail, use mailto: — or use the contact form and omit the mail icon. */
  social: [
    { icon: "github",   label: "GitHub",   url: "https://github.com/johnberroa" },
    { icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/johnberroa" },
  ],

};

/* Make the config available to the page. (Leave this line alone.) */
window.SITE = SITE;
