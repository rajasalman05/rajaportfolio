// Single place for the portfolio content. Edit here, the sections update.

const CLOUD = "https://res.cloudinary.com/g2lyu9lw/image/upload/";
export const img = (id, w = 900) => `${CLOUD}w_${w},q_auto,f_auto/v1/${id}`;

export const SITE = {
  name: "Raja Salman Nadeem",
  email: "rajasalman044164@gmail.com",
  whatsapp: "https://wa.me/923710282405",
  phone: "+92 371 0282405",
  github: "https://github.com/rajasalman05",
  linkedin: "https://www.linkedin.com/in/rajasalmannadeem/",
  cv: "/Raja_Salman_Nadeem_CV.pdf",
  photo: img("media/profile/sir-salman_rr4i32", 700),
  location: "Karachi, Pakistan",
};

export const ROLES = ["Full-Stack Developer", "UI/UX Designer", "Graphic Designer", "Data Science Student"];

export const STATS = [
  { target: 3, suffix: "+", label: "Years experience" },
  { target: 4, suffix: "+", label: "Projects built" },
  { target: 22, suffix: "", label: "Skills & tools" },
];

export const MARQUEE = [
  "Django", "Python", "React", "Flutter", "PostgreSQL", "Supabase", "Figma", "Tailwind CSS",
  "REST APIs", "Firebase", "Shopify", "WordPress", "Git & GitHub", "Render", "Cloudinary", "Data Science",
];

export const PROJECTS = [
  {
    category: "Web",
    title: "EGC Educational Guidance Center",
    kind: "Website · Django",
    desc: "A modern educational platform with a student portal, digital resources and centralized academic management, live at egccenter.site.",
    tags: ["Python", "Django", "PostgreSQL", "Supabase Storage", "Bootstrap"],
    image: img("media/projects/egc_logo_kylmgd"),
    live: "https://egccenter.site/",
    code: "https://github.com/rajasalman05/egc-website",
    color: "#2dd4c4",
  },
  {
    category: "App",
    title: "WaterLink Water Supply App",
    kind: "Mobile app · Flutter",
    desc: "A water supply platform that connects customers with water vendors through one convenient digital marketplace.",
    tags: ["Flutter", "Dart", "Firebase", "REST API", "UI/UX"],
    image: img("media/projects/IMG-20260119-WA0013_p6x5m9"),
    code: "https://github.com/rajasalman05",
    color: "#22d3ee",
  },
  {
    category: "Web",
    title: "Sparkle & Shine",
    kind: "Website · Bootstrap",
    desc: "A modern cleaning services website built to showcase professional services and generate customer inquiries.",
    tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "UI/UX"],
    image: img("media/projects/Sparkle_and_shine_standee_mockup_grkf3m"),
    code: "https://github.com/rajasalman05",
    color: "#e23fd1",
  },
  {
    category: "E-commerce",
    title: "Raja Store",
    kind: "Online store · Shopify",
    desc: "An e-commerce store designed for product discovery, shopping and customer engagement.",
    tags: ["Shopify", "Liquid", "HTML5", "CSS3", "JavaScript"],
    image: img("media/projects/OIP_xtk9ig"),
    code: "https://github.com/rajasalman05",
    color: "#a855f7",
  },
];

export const FILTERS = ["All", "Web", "App", "E-commerce"];

export const SKILLS = {
  Coding: [
    ["Django", 95], ["Python", 85], ["Render", 90], ["WordPress", 90], ["Backend Development", 80],
    ["SQL / PostgreSQL", 80], ["Supabase", 80], ["Frontend Development", 80], ["Git / GitHub", 80], ["HTML5", 75],
  ],
  Professional: [
    ["IT & Web Development", 95], ["Figma", 90], ["MS Office", 90], ["AI Chatbots", 85], ["Data Science", 85],
    ["UI/UX Designing", 80], ["Graphic Designing", 80], ["Responsive Web Design", 80], ["Problem-Solving", 80], ["Communication", 80],
  ],
};

export const EXPERIENCE = [
  {
    when: "Aug 2025 — Present", title: "UI/UX Designer", where: "Self-employed · Pakistan",
    desc: "Creating modern, user-focused digital experiences in Figma: website interfaces, user flows, wireframes and responsive layouts.",
    tags: ["Figma", "Wireframing", "Prototyping", "Design Systems"],
  },
  {
    when: "Aug 2025 — Present", title: "Web Design & IT Instructor", where: "Self-employed · Pakistan",
    desc: "Practical training in modern digital and technology skills, guiding students from fundamentals to real-world project development.",
    tags: ["Teaching", "Web Design", "IT Skills"],
  },
  {
    when: "Aug 2024 — Present", title: "Full-Stack Web Developer · RSN Designer", where: "Freelance · Pakistan",
    desc: "Designing and developing responsive, scalable websites and web apps for businesses, educational organizations and personal brands.",
    tags: ["Django", "Python", "JavaScript", "Deployment"],
  },
  {
    when: "Apr 2024 — Present", title: "Web Designer & Developer", where: "Freelance · Pakistan",
    desc: "Websites and digital platforms for education, business services, e-commerce and personal portfolios: EGC, WaterLink, Sparkle & Shine, Raja Store.",
    tags: ["HTML", "CSS", "WordPress", "Shopify"],
  },
];

export const EDUCATION = [
  {
    when: "2026 — 2030", title: "B.Sc in Data Science", where: "DHA Suffa University",
    desc: "Software engineering principles, database architectures, user-centric interface design, and AI / data science applications.",
  },
  {
    when: "2024 — 2026", title: "HSSC in Pre-Engineering", where: "Allama Iqbal Govt Boys Science College",
    desc: "Intermediate education with a focus on mathematics and physics.",
  },
];

export const PROCESS_STEPS = [
  { num: "01", title: "Discover", desc: "We map goals, users, and constraints before any design work starts." },
  { num: "02", title: "Design", desc: "Wireframes move to full Figma screens using real content, reviewed together." },
  { num: "03", title: "Develop", desc: "Build in short cycles with staging links so you see progress every week." },
  { num: "04", title: "Launch & support", desc: "Deploy, monitor, and stay on for fixes and iteration after launch." },
];

export const SERVICES = [
  { title: "Websites and web apps", desc: "Django and React sites for schools, shops and services. Fast to load, easy to update, deployed and looked after." },
  { title: "Interface design", desc: "Screens designed in Figma with your real content, then built to match what you approved." },
  { title: "Online stores", desc: "Storefronts, checkout and inventory dashboards that hold up on a busy day." },
  { title: "Brand and graphics", desc: "Logo, colours and type that stay consistent from a business card to the web app." },
];

export const TOOLBOX = [
  { label: "Build", text: "Django, Python, PostgreSQL, Supabase, React, JavaScript, Flutter, Firebase, Shopify, WordPress, Git and GitHub, Render" },
  { label: "Design", text: "Figma, UI and UX design, wireframes and prototypes, responsive layouts, graphic design" },
  { label: "Also", text: "Data science, AI chatbots, SQL, MS Office, and teaching web design and IT" },
];

export const TECH = [
  "Django", "Python", "React", "Flutter", "PostgreSQL", "Supabase",
  "Figma", "Firebase", "Shopify", "Tailwind", "Git", "WordPress",
];
