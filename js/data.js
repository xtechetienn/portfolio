/* ==========================================================================
   PORTFOLIO CONTENT
   --------------------------------------------------------------------------
   Everything you see on the site comes from this one file.
   Replace the SAMPLE content below with your own details, then redeploy.
   Icons use Font Awesome 6 class names: https://fontawesome.com/icons
   Links set to "" or "#" are hidden automatically.
   ========================================================================== */

window.PORTFOLIO = {
  /* ---------- Identity ---------- */
  name: "James Mitchell",
  firstName: "James",
  initials: "JM",                    // shown in the logo, loader and avatar
  avatar: "",                        // optional: "assets/me.jpg" (square image). Empty = initials
  role: "Full-Stack Developer",
  location: "Remote · Worldwide",
  email: "hello@example.com",        // SAMPLE: your contact email
  resume: "",                        // link to your CV (PDF / Google Drive). Empty = button hidden
  available: true,                   // shows the green "available" badge
  availabilityText: "Available for new projects",

  // Hero headline. Wrap words in *stars* to give them the gradient.
  heroTitle: "*Full-Stack* Developer who builds *AI-Powered* Applications",

  // Words cycled by the typewriter in the hero
  typedRoles: [
    "Full-Stack Developer",
    "AI-Powered App Builder",
    "UI/UX Enthusiast",
    "Problem Solver",
  ],

  heroTagline:
    "I turn ideas into fast, scalable and beautifully crafted web applications — from pixel-perfect interfaces to resilient cloud backends.",

  socials: [
    { label: "GitHub",   icon: "fa-brands fa-github",      url: "https://github.com/" },
    { label: "LinkedIn", icon: "fa-brands fa-linkedin-in", url: "https://linkedin.com/" },
    { label: "X",        icon: "fa-brands fa-x-twitter",   url: "https://x.com/" },
    { label: "Email",    icon: "fa-solid fa-envelope",     url: "mailto:hello@example.com" },
  ],

  /* ---------- Stats (animated counters) ---------- */
  stats: [
    { value: 5,  suffix: "+", label: "Years of coding" },
    { value: 30, suffix: "+", label: "Projects shipped" },
    { value: 20, suffix: "+", label: "Technologies" },
    { value: 15, suffix: "+", label: "Happy clients" },
  ],

  /* ---------- Angled tapes ---------- */
  tapeWords: ["Performant", "Accessible", "Secure", "Interactive", "Scalable", "User Friendly", "Responsive", "Maintainable", "Search Optimized", "Reliable"],

  /* ---------- About ---------- */
  about: [
    "I'm a developer who loves the space where great engineering meets great design. I build products end-to-end: crafting interfaces people enjoy, designing APIs that scale, and wiring in AI where it genuinely helps.",
    "I care about clean, typed, well-tested code, fast load times and accessible experiences. When I'm not shipping, I'm exploring new tools, contributing to open source and mentoring other developers.",
  ],
  aboutHighlights: [
    { icon: "fa-solid fa-location-dot", text: "Remote · Worldwide" },
    { icon: "fa-solid fa-graduation-cap", text: "B.Sc. Computer Science" },
    { icon: "fa-solid fa-language", text: "English" },
    { icon: "fa-solid fa-mug-hot", text: "Powered by coffee" },
  ],

  /* ---------- Education ---------- */
  education: [
    { institute: "State University of Technology", location: "São Paulo, Brazil", degree: "B.Sc. Computer Science", year: "2016 — 2020" },
    { institute: "Online Specialisation", location: "Remote", degree: "Cloud Architecture & Machine Learning", year: "2021" },
  ],

  /* ---------- Skill ecosystem (radial diagram) ---------- */
  // Pick a core skill and show the tools you use with it in production.
  ecosystems: [
    { name: "React",   icon: "fa-brands fa-react",  tools: ["Next.js", "TypeScript", "Tailwind", "Redux", "React Query", "Vitest", "Storybook", "Vercel"] },
    { name: "Node.js", icon: "fa-brands fa-node-js", tools: ["Express", "Prisma", "PostgreSQL", "Redis", "GraphQL", "Jest", "Docker", "AWS"] },
    { name: "Python",  icon: "fa-brands fa-python",  tools: ["FastAPI", "Django", "Celery", "Pandas", "Pytest", "LangChain", "Docker", "GitHub Actions"] },
    { name: "AI",      icon: "fa-solid fa-robot",    tools: ["LLM APIs", "RAG", "Embeddings", "Vector DB", "Prompting", "Evals", "Agents", "Streaming"] },
  ],

  /* ---------- Skill tiles ----------
     A skill can be a string or { name, icon }. Without an icon the tile shows initials. */
  skillGroups: [
    {
      title: "Frontend",
      skills: [
        { name: "React", icon: "fa-brands fa-react" }, "Next.js", { name: "TypeScript", icon: "fa-solid fa-code" },
        { name: "Tailwind CSS", icon: "fa-solid fa-wind" }, { name: "Vue", icon: "fa-brands fa-vuejs" }, { name: "Sass", icon: "fa-brands fa-sass" },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: "fa-brands fa-node-js" }, "Express", { name: "Python", icon: "fa-brands fa-python" },
        "Django", "FastAPI", "GraphQL",
      ],
    },
    {
      title: "Data & Cloud",
      skills: [
        { name: "PostgreSQL", icon: "fa-solid fa-database" }, "MongoDB", "Redis",
        { name: "AWS", icon: "fa-brands fa-aws" }, { name: "Docker", icon: "fa-brands fa-docker" }, { name: "Linux", icon: "fa-brands fa-linux" },
      ],
    },
    {
      title: "AI & Tools",
      skills: [
        { name: "LLM APIs", icon: "fa-solid fa-robot" }, "RAG", { name: "Git", icon: "fa-brands fa-git-alt" },
        { name: "CI/CD", icon: "fa-solid fa-infinity" }, { name: "Figma", icon: "fa-brands fa-figma" }, "Jest",
      ],
    },
  ],

  // Brand logos: 3D tag sphere, logo grid and the second tape
  marquee: [
    { name: "React", icon: "fa-brands fa-react" },
    { name: "Node.js", icon: "fa-brands fa-node-js" },
    { name: "Python", icon: "fa-brands fa-python" },
    { name: "JavaScript", icon: "fa-brands fa-js" },
    { name: "Vue", icon: "fa-brands fa-vuejs" },
    { name: "AWS", icon: "fa-brands fa-aws" },
    { name: "Docker", icon: "fa-brands fa-docker" },
    { name: "Git", icon: "fa-brands fa-git-alt" },
    { name: "Figma", icon: "fa-brands fa-figma" },
    { name: "Sass", icon: "fa-brands fa-sass" },
    { name: "Linux", icon: "fa-brands fa-linux" },
    { name: "Stripe", icon: "fa-brands fa-stripe" },
  ],

  /* ---------- What I offer ---------- */
  services: [
    { icon: "fa-solid fa-layer-group", title: "Full-Stack Power", text: "End-to-end products: responsive frontends, robust APIs and databases that scale with you." },
    { icon: "fa-solid fa-code", title: "Clean Code", text: "Readable, typed and tested code that your team can maintain long after launch." },
    { icon: "fa-solid fa-cloud-arrow-up", title: "Cloud Native", text: "Containerised, CI/CD-driven deployments on AWS, Vercel and beyond." },
    { icon: "fa-solid fa-robot", title: "AI Integration", text: "Chatbots, RAG search and smart automations built on modern LLM APIs." },
    { icon: "fa-solid fa-mobile-screen", title: "Responsive UI/UX", text: "Pixel-perfect, accessible interfaces that feel great on every device." },
    { icon: "fa-solid fa-credit-card", title: "Payments", text: "Secure checkout, subscriptions and billing with Stripe and other gateways." },
  ],

  /* ---------- Experience (timeline) ----------
     The first two points show; the rest appear behind "Show more". */
  experience: [
    {
      role: "Senior Full-Stack Developer",
      company: "Nimbus Labs",
      period: "2024 — Present",
      points: [
        "Led a team of 4 building an AI-assisted analytics platform used by 10k+ users.",
        "Cut page load times by 60% through SSR, caching and bundle optimisation.",
        "Designed the RAG pipeline powering in-app search across 2M documents.",
        "Set up preview deployments and end-to-end tests for every pull request.",
      ],
      tags: ["Next.js", "FastAPI", "AWS"],
    },
    {
      role: "Full-Stack Developer",
      company: "Brightpath Studio",
      period: "2022 — 2024",
      points: [
        "Delivered 15+ client web apps from discovery to deployment.",
        "Introduced TypeScript and automated testing across the agency's stack.",
        "Built a reusable component library that halved new-project setup time.",
      ],
      tags: ["React", "Node.js", "PostgreSQL"],
    },
    {
      role: "Frontend Developer (Freelance)",
      company: "Self-employed",
      period: "2020 — 2022",
      points: [
        "Designed and built landing pages and dashboards for startups.",
        "Maintained a 100% on-time delivery record across 20+ projects.",
      ],
      tags: ["Vue", "Tailwind", "Figma"],
    },
  ],

  /* ---------- Projects ----------
     featured: true  -> large alternating cards (the first one also fills the device frame)
     everything else -> numbered cards with filters
     category must match one of projectFilters (except "All") */
  projectFilters: ["All", "Web App", "AI", "Mobile"],
  projects: [
    {
      title: "Lumen AI Assistant",
      subtitle: "AI · Knowledge search",
      category: "AI",
      description: "A RAG-powered knowledge assistant that answers questions over company docs with cited sources.",
      tags: ["Next.js", "Python", "Vector DB"],
      image: "",                       // optional: "assets/project1.png"
      icon: "fa-solid fa-brain",
      gradient: ["#6366f1", "#06b6d4"],
      live: "#",
      code: "#",
      featured: true,
    },
    {
      title: "Shoply Commerce",
      subtitle: "Web App · E-commerce",
      category: "Web App",
      description: "Headless e-commerce storefront with Stripe checkout, inventory dashboard and real-time order tracking.",
      tags: ["React", "Node.js", "Stripe"],
      image: "",
      icon: "fa-solid fa-bag-shopping",
      gradient: ["#8b5cf6", "#ec4899"],
      live: "#",
      code: "#",
      featured: true,
    },
    {
      title: "PulseFit Mobile",
      subtitle: "Mobile · Health",
      category: "Mobile",
      description: "Cross-platform fitness tracker with workout plans, progress charts and social challenges.",
      tags: ["Flutter", "Firebase"],
      image: "",
      icon: "fa-solid fa-heart-pulse",
      gradient: ["#10b981", "#06b6d4"],
      live: "#",
      code: "#",
      featured: true,
    },
    {
      title: "TaskFlow Boards",
      category: "Web App",
      description: "Collaborative Kanban boards with drag-and-drop, live cursors and Slack integration.",
      tags: ["Vue", "WebSockets", "Redis"],
      icon: "fa-solid fa-table-columns",
      gradient: ["#f59e0b", "#ef4444"],
      live: "#",
      code: "#",
    },
    {
      title: "DocuSense OCR",
      category: "AI",
      description: "Extracts structured data from invoices and receipts using OCR plus an LLM validation layer.",
      tags: ["FastAPI", "OCR", "LLM"],
      icon: "fa-solid fa-file-invoice",
      gradient: ["#0ea5e9", "#6366f1"],
      live: "#",
      code: "#",
    },
    {
      title: "Wanderly Travel",
      category: "Mobile",
      description: "Trip planner that builds day-by-day itineraries with maps, budgets and offline access.",
      tags: ["React Native", "Maps API"],
      icon: "fa-solid fa-plane-departure",
      gradient: ["#14b8a6", "#84cc16"],
      live: "#",
      code: "#",
    },
  ],

  /* ---------- Gallery (3D dome) ----------
     Add screenshots with image: "assets/shot1.png". Without an image a gradient tile is shown. */
  gallery: [
    { title: "API Dashboard", icon: "fa-solid fa-bolt", gradient: ["#6366f1", "#8b5cf6"] },
    { title: "Database Schema", icon: "fa-solid fa-database", gradient: ["#06b6d4", "#3b82f6"] },
    { title: "CI/CD Pipeline", icon: "fa-solid fa-rocket", gradient: ["#10b981", "#14b8a6"] },
    { title: "Auth System", icon: "fa-solid fa-lock", gradient: ["#f43f5e", "#ec4899"] },
    { title: "Real-time Sockets", icon: "fa-solid fa-tower-broadcast", gradient: ["#f59e0b", "#f97316"] },
    { title: "Analytics Charts", icon: "fa-solid fa-chart-line", gradient: ["#6366f1", "#06b6d4"] },
    { title: "Mobile Screens", icon: "fa-solid fa-mobile-screen", gradient: ["#8b5cf6", "#ec4899"] },
    { title: "Design System", icon: "fa-solid fa-swatchbook", gradient: ["#14b8a6", "#84cc16"] },
  ],

  /* ---------- Achievements & coding profiles ---------- */
  achievements: [
    { icon: "fa-solid fa-trophy", text: "Winner, regional hackathon — built an accessibility checker in 36 hours.", link: "" },
    { icon: "fa-solid fa-code-merge", text: "500+ merged pull requests to open-source projects.", link: "" },
    { icon: "fa-solid fa-medal", text: "AWS Certified Solutions Architect — Associate.", link: "" },
    { icon: "fa-solid fa-microphone", text: "Speaker at two local JavaScript meetups on AI-powered UX.", link: "" },
  ],
  codingProfiles: [
    { label: "GitHub", icon: "fa-brands fa-github", url: "https://github.com/" },
    { label: "Stack Overflow", icon: "fa-brands fa-stack-overflow", url: "https://stackoverflow.com/" },
    { label: "HackerRank", icon: "fa-brands fa-hackerrank", url: "https://hackerrank.com/" },
    { label: "CodePen", icon: "fa-brands fa-codepen", url: "https://codepen.io/" },
    { label: "DEV", icon: "fa-brands fa-dev", url: "https://dev.to/" },
  ],

  /* ---------- Testimonials ----------
     SAMPLE quotes: replace with real ones from real clients, or set to [] to hide the section. */
  testimonials: [
    {
      quote: "Delivered our platform ahead of schedule and the code quality was outstanding. Communication was clear at every step.",
      name: "Sarah Johnson",
      title: "Product Lead, Nimbus Labs",
    },
    {
      quote: "A rare developer who understands both design and engineering. Our conversion rate jumped after the redesign.",
      name: "Daniel Kim",
      title: "Founder, Shoply",
    },
    {
      quote: "Reliable, creative and fast. Turned a rough idea into a polished AI product our customers love.",
      name: "Maria Lopez",
      title: "CTO, Brightpath Studio",
    },
  ],

  /* ---------- Pricing ---------- (set to [] to hide) */
  pricing: [
    {
      name: "Starter", price: "$2,500", period: "/month",
      text: "For early-stage startups that need a solid foundation.",
      features: ["20 hours / month", "Frontend or API development", "Code review & architecture advice", "Weekly async updates", "48h response time"],
      cta: "Get Started",
    },
    {
      name: "Professional", price: "$5,500", period: "/month", popular: true,
      text: "For scaling teams with complex product requirements.",
      features: ["45 hours / month", "Full-stack development", "Database design & optimisation", "CI/CD pipeline setup", "Daily async updates", "24h response time"],
      cta: "Choose Professional",
    },
    {
      name: "Enterprise", price: "Custom", period: "",
      text: "A dedicated partnership for mission-critical systems.",
      features: ["Flexible hours", "Dedicated senior developer", "On-call support", "Custom SLA", "Team mentoring"],
      cta: "Contact Me",
    },
  ],

  /* ---------- Footer ---------- */
  footerStack: ["React / Next.js", "Node.js / TypeScript", "Python / FastAPI", "Docker / AWS"],

  /* ---------- Contact form ----------
     Leave formEndpoint empty to open the visitor's mail app (mailto).
     For real form submissions, create a free form at https://formspree.io
     and paste its endpoint, e.g. "https://formspree.io/f/abcdwxyz". */
  formEndpoint: "",
};
