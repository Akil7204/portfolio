// Everything the site says lives here. Edit text and links in this file only.

export const profile = {
  name: "Akil A",
  first: "Akil",
  role: "Full stack developer",
  location: "Coimbatore, India",
  timeZone: "Asia/Kolkata",
  email: "akilakil6874@gmail.com",
  links: {
    github: "https://github.com/Akil7204",
    linkedin: "https://www.linkedin.com/in/akil-aki01/",
    leetcode: "https://leetcode.com/u/Akil01/",
  },
};

/** Technologies used to tag and filter work on the page. */
export const tech = {
  react: "React",
  next: "Next.js",
  redux: "Redux",
  tailwind: "Tailwind CSS",
  node: "Node.js",
  express: "Express",
  mongodb: "MongoDB",
  socket: "Socket.IO",
  jwt: "JWT",
  firebase: "Firebase",
  aws: "AWS",
  payments: "Payment gateways",
  actions: "GitHub Actions",
} as const;
export type Tech = keyof typeof tech;


/** The four layers of the stack explorer in the hero. */
export const layers = [
  {
    id: "client",
    name: "Client",
    title: "React · Next.js",
    tools: ["React", "Next.js", "Redux Toolkit", "Tailwind CSS", "Material UI"],
    usedIn: ["Jewellery ERP", "N-Loan", "Travelie", "User Management", "Netflix clone", "OLX clone"],
  },
  {
    id: "api",
    name: "API",
    title: "Node.js · Express",
    tools: ["Node.js", "Express", "REST APIs", "Socket.IO", "JWT"],
    usedIn: ["Jewellery ERP", "N-Loan", "Travelie", "Hloom", "User Management"],
  },
  {
    id: "data",
    name: "Data",
    title: "MongoDB",
    tools: ["MongoDB", "Firebase", "AWS S3"],
    usedIn: ["Jewellery ERP", "N-Loan", "Travelie", "Hloom", "OLX clone"],
  },
  {
    id: "ship",
    name: "Ship",
    title: "CI/CD · Cloud",
    tools: ["GitHub Actions", "AWS EC2", "Azure VM", "NGINX"],
    usedIn: ["ATTS Technology releases", "Travelie", "Hloom"],
  },
];

export const work = {
  company: "ATTS Technology",
  role: "Full stack developer",
  period: "Apr 2025 to now",
  place: "Coimbatore, India",
  erp: {
    title: "Jewellery ERP",
    tags: ["MERN stack", "Large-scale", "Team project"],
    tech: ["react", "node", "express", "mongodb"] as Tech[],
    summary:
      "A large ERP that runs a jewellery business end to end, from the sales counter to the books. I work across the React frontend and the Node.js and Express backend: schema design, APIs and the business logic behind each module.",
    modules: [
      { name: "Sales estimation", desc: "Build customer estimates at the counter before billing, with live pricing for metal, stones and charges." },
      { name: "Tag management", desc: "Create and retire the tags that identify every piece in stock, with a safe delete flow." },
      { name: "Purchase flow", desc: "Raise purchase orders and bring supplier stock into inventory." },
      { name: "Inventory", desc: "Track stock by item, weight and purity, kept in step with the ledgers." },
      { name: "Metal rates", desc: "Maintain the gold and silver rates that every price depends on." },
      { name: "Stone cost sheets", desc: "Cost the stones set in each piece so pricing stays accurate." },
      { name: "Accounts", desc: "Ledgers and manual journal entries that keep the books balanced." },
      { name: "Gold saving schemes", desc: "Instalment plans that customers save into towards a purchase." },
      { name: "Reports", desc: "Sales, stock and account reports with filters for day-to-day decisions." },
    ],
    points: [
      "Modelled jewellery rules such as purity and wastage in MongoDB schemas and Express APIs.",
      "Built rich React screens with reusable components, advanced forms, dynamic tables, filters and validation.",
      "Kept data consistent across the sales, stock, purchase and accounts modules.",
    ],
  },
  nloan: {
    title: "N-Loan",
    tags: ["MERN stack", "Built individually"],
    tech: ["react", "node", "express", "mongodb"] as Tech[],
    summary: "A loan management platform in the style of gold-loan systems. I built it on my own, frontend and backend.",
    steps: [
      { name: "Create", desc: "Open a loan with customer, pledge and terms captured in one guided form." },
      { name: "Repay", desc: "Record repayments and keep balances and history correct at every step." },
      { name: "Passbook", desc: "Print a clean passbook of every transaction for the customer." },
    ],
  },
  cicd: {
    title: "CI/CD",
    tech: ["actions"] as Tech[],
    summary: "I worked on CI/CD with GitHub Actions, automating builds and versioned releases.",
    log: ["Checkout code", "Install dependencies", "Build frontend and API", "Run checks", "Tag the release"],
  },
};

export type Project = {
  id: string;
  name: string;
  kind: string;
  blurb: string;
  features: string[];
  stack: string[];
  tech: Tech[];
  live?: { label: string; url: string };
  repo: string;
  visual: "travel" | "shop";
};

export const projects: Project[] = [
  {
    id: "travelie",
    name: "Travelie",
    kind: "Tour booking platform",
    blurb:
      "Book seats on buses and tour travellers, chat live with operators and get instant notifications. A fast Next.js frontend on a Node.js, Express and MongoDB backend.",
    features: [
      "Real-time chat and notifications with Socket.IO",
      "Google sign-in with Firebase authentication",
      "PayU payments for promoting posts",
      "Image storage on AWS S3",
      "Global state with Redux Toolkit",
    ],
    stack: ["Next.js", "React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Socket.IO", "Firebase", "AWS S3", "PayU", "Tailwind CSS", "Material UI", "Azure VM"],
    tech: ["next", "react", "redux", "tailwind", "node", "express", "mongodb", "socket", "firebase", "aws", "payments"],
    live: { label: "travelie.vercel.app", url: "https://travelie.vercel.app/" },
    repo: "https://github.com/Akil7204/Travelie",
    visual: "travel",
  },
  {
    id: "hloom",
    name: "Hloom",
    kind: "E-commerce store",
    blurb: "A secure online store with smooth browsing across categories, reliable checkout and a full admin panel to run the shop.",
    features: [
      "Sign-up, login and password reset with email OTPs and JWT",
      "Razorpay checkout and downloadable PDF invoices",
      "Admin dashboard with Chart.js charts for users, orders and products",
      "Banner management with image cropping",
      "Products, categories, coupons and offers with image uploads",
      "Sales reports with date filters, exported to Excel",
    ],
    stack: ["Node.js", "Express", "EJS", "MongoDB", "Razorpay", "JWT", "Nodemailer", "PDFKit", "Chart.js", "Cropper.js", "Multer", "exceljs", "AWS EC2"],
    tech: ["node", "express", "mongodb", "jwt", "payments", "aws"],
    repo: "https://github.com/Akil7204/H_loom---Ecommerce-website",
    visual: "shop",
  },
];

export const facts = [
  { value: 2, label: "Business platforms at ATTS Technology" },
  { value: 5, label: "Personal projects on GitHub" },
  { value: projects.filter((p) => p.live).length, label: "Live product demos" },
];

export const miniProjects = [
  {
    name: "User Management System",
    blurb: "A React app on a Node.js and Express REST API with JWT role-based access, admin tools to create, edit and delete users, and profile image uploads.",
    stack: ["React", "Node.js", "Express", "REST API", "JWT"],
    tech: ["react", "node", "express", "jwt"] as Tech[],
    repo: "https://github.com/Akil7204/User-Management-System",
  },
  {
    name: "Netflix clone",
    blurb: "A Netflix-style browser with movie search powered by Gemini AI, live posters and titles from the TMDB API, and Firebase sign-in.",
    stack: ["React", "Firebase", "Gemini AI", "TMDB API"],
    tech: ["react", "firebase"] as Tech[],
    repo: "https://github.com/Akil7204/Netflix-clone",
  },
  {
    name: "OLX clone",
    blurb: "A classifieds marketplace where people post, browse and manage ads, with Firebase authentication and ad images in Firebase Storage.",
    stack: ["React", "Firebase Auth", "Firebase Storage"],
    tech: ["react", "firebase"] as Tech[],
    repo: "https://github.com/Akil7204/Olx-Clone",
  },
];

/** Skills from the resume. `tag` links a skill to the work filter. */
export const skills: { group: string; items: { name: string; tag?: Tech }[] }[] = [
  { group: "Languages", items: [{ name: "JavaScript" }, { name: "TypeScript" }, { name: "Python" }] },
  {
    group: "Frontend",
    items: [{ name: "React", tag: "react" }, { name: "Next.js", tag: "next" }, { name: "Redux", tag: "redux" }, { name: "Tailwind CSS", tag: "tailwind" }, { name: "Material UI" }, { name: "HTML" }, { name: "CSS" }],
  },
  {
    group: "Backend",
    items: [{ name: "Node.js", tag: "node" }, { name: "Express.js", tag: "express" }, { name: "REST APIs" }, { name: "Socket.IO", tag: "socket" }, { name: "JWT", tag: "jwt" }],
  },
  { group: "Databases", items: [{ name: "MongoDB", tag: "mongodb" }, { name: "PostgreSQL" }, { name: "Firebase", tag: "firebase" }] },
  { group: "Integrations", items: [{ name: "Razorpay", tag: "payments" }, { name: "PayU", tag: "payments" }, { name: "AWS S3", tag: "aws" }, { name: "Nodemailer" }, { name: "Multer" }] },
  {
    group: "Deploy and tools",
    items: [{ name: "GitHub Actions", tag: "actions" }, { name: "AWS EC2", tag: "aws" }, { name: "Azure VM" }, { name: "NGINX" }, { name: "Git" }, { name: "Postman" }, { name: "Figma" }],
  },
];

/** How many pieces of work on the page use each tech. */
export function techCount(tag: Tech) {
  const all = [work.erp.tech, work.nloan.tech, work.cicd.tech, ...projects.map((p) => p.tech), ...miniProjects.map((m) => m.tech)];
  return all.filter((t) => t.includes(tag)).length;
}

export const path: { when: string; what: string; where: string; note: string; link?: { label: string; url: string } }[] = [
  { when: "2025 to now", what: "Full stack developer", where: "ATTS Technology, Coimbatore", note: "Jewellery ERP, N-Loan and CI/CD with the MERN stack." },
  {
    when: "2023 to 2025",
    what: "MERN stack development",
    where: "Brototype, Coimbatore",
    note: "Certificate in full stack MERN development.",
    link: { label: "View certificate", url: "https://v2-app.brototype.com/portfolio?id=97105a4c-e559-4b35-9f65-7ff62f92a218" },
  },
  { when: "2022 to 2023", what: "Site engineer", where: "T&I Construction, Saudi Arabia", note: "Supervised on-site work to spec and safety standards, working with managers, vendors and teams." },
  { when: "2017 to 2021", what: "B.E. Mechanical Engineering", where: "CMS College of Engineering, Anna University", note: "Coimbatore." },
];

/** Entries in the command menu (Ctrl K or ⌘K). */
export const commands = [
  { group: "Go to", label: "Work at ATTS Technology", action: "#work" },
  { group: "Go to", label: "Projects", action: "#projects" },
  { group: "Go to", label: "Skills", action: "#skills" },
  { group: "Go to", label: "About", action: "#about" },
  { group: "Go to", label: "Contact", action: "#contact" },
  { group: "Actions", label: "Copy email address", action: "copy-email" },
  { group: "Links", label: "GitHub", action: profile.links.github },
  { group: "Links", label: "LinkedIn", action: profile.links.linkedin },
  { group: "Links", label: "LeetCode", action: profile.links.leetcode },
  { group: "Links", label: "Travelie live site", action: "https://travelie.vercel.app/" },
  { group: "Links", label: "Brototype certificate", action: "https://v2-app.brototype.com/portfolio?id=97105a4c-e559-4b35-9f65-7ff62f92a218" },
];
