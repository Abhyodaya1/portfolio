export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  badge: string;
  shortDesc: string;
  techStack: string;
  fullDesc: string;
  repoUrl: string;
  surfaceClass: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  tag: string;
  company: string;
  roleAndStack: string;
  summary: string;
  footerLeft: string;
  footerLink?: string;
  footerRight: string;
  surfaceClass: string;
  revealDir: "left" | "right";
  expDir: -1 | 1;
}

export interface StackLayer {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  shortLabel: string;
  previewText: string;
  fullText: string;
  surfaceClass: string;
}

export interface ThoughtComment {
  name: string;
  text: string;
  time: string;
}

export interface ThoughtPost {
  id: string;
  title: string;
  category: "Engineering" | "Life & Detours" | "Football" | "Random 2 AM Thoughts";
  date: string;
  readTime: string;
  tooltip: string;
  excerpt: string;
  body: string;
  likes: number;
  likedByMe: boolean;
  comments: ThoughtComment[];
}

export const IDENTITY = {
  brand: "abhyodaya.",
  name: "Abhyodaya Pratap Singh",
  title: "Full-Stack, Mobile & Applied AI Engineer",
  kanjiMotto: "何でも作ります",
  mottoTranslation: "“I’ll build anything.”",
  education:
    "B.Tech in Computer Science & Engineering, MMMUT Gorakhpur (2022–2026) | CGPA: 7.98/10.0",
  pitch:
    "Shipped production Android & iOS apps (47% faster launch, 99.9% crash-free), built <120 ms p95 legal-tech data pipelines, and engineered multi-agent AI & real-time WebRTC systems.",
  resumeUrl:
    "https://drive.google.com/file/d/1glFF7GsmOOamzEKDX0_gYIg7v_q2bH3o/view?usp=sharing",
  githubUrl: "https://github.com/Abhyodaya1",
  linkedinUrl:
    "https://www.linkedin.com/in/abhyodaya-pratap-singh-895190258/",
  email: "abhyodayasingh00@gmail.com",
  phone: "+91 7037205858",
  location: "India",
} as const;

export const HERO_ORBIT_ITEMS = [
  { label: "Shortify", detail: "Shortify · AI Video Pipeline", angle: 0 },
  { label: "ORbit", detail: "ORbit · WebRTC & Multiplayer", angle: 90 },
  { label: "FrameFlow", detail: "FrameFlow · Mobile Short-Video", angle: 180 },
  { label: "ISL CV", detail: "ISLTranslator · 98.22% Accuracy", angle: 270 },
] as const;

export const HERO_METRICS = [
  {
    id: "claw-launch",
    target: 47,
    decimals: 0,
    suffix: "%",
    display: "47%",
    label: "Faster app launch at CLAW LegalTech",
    circled: true,
  },
  {
    id: "crash-free",
    target: 99.9,
    decimals: 1,
    suffix: "%",
    display: "99.9%",
    label: "Crash-free Android & iOS releases",
    circled: false,
  },
  {
    id: "isl-accuracy",
    target: 98.22,
    decimals: 2,
    suffix: "%",
    display: "98.22%",
    label: "ISL classifier accuracy (~18 ms)",
    circled: false,
  },
  {
    id: "dsa-solved",
    target: 400,
    decimals: 0,
    suffix: "+",
    display: "400+",
    label: "DSA problems solved",
    circled: false,
  },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "shortify",
    index: "01",
    name: "Shortify",
    category: "AI VIDEO",
    badge: "7-ROLE LLM PIPELINE",
    shortDesc:
      "Autonomous AI video-repurposing & 9:16 Shorts engine with 7-role LLM editorial pipeline.",
    techStack:
      "Python · FastAPI · Next.js · Groq · Whisper · OpenCV · SQLite · FFmpeg",
    fullDesc:
      "Full-stack generative AI pipeline turning long-form YouTube videos and raw media into publish-ready 9:16 Shorts via a 7-role LLM agentic editorial pipeline, Groq Whisper ASR, YuNet ONNX face tracking, kinetic ASS subtitles, Edge-TTS, and automated YouTube publishing.",
    repoUrl: "https://github.com/Abhyodaya1/Shortify",
    surfaceClass: "bg-light-surface-container-lowest",
  },
  {
    id: "meetmind",
    index: "02",
    name: "MeetMind",
    category: "RAG + EVALS",
    badge: "ACTION-ITEM EXTRACTOR",
    shortDesc:
      "Multimodal AI meeting assistant extracting action items, owners, and precision-benchmarked RAG Q&A.",
    techStack: "Python · LLMs · RAG · Transcription · Evaluation Pipelines",
    fullDesc:
      "Multimodal meeting intelligence system that processes recordings, chunks long transcripts, extracts structured action items, owners, and deadlines, and benchmarks precision/recall across extraction runs.",
    repoUrl: "https://github.com/Abhyodaya1/MeetMind",
    surfaceClass: "bg-light-surface-container-low",
  },
  {
    id: "orbit",
    index: "03",
    name: "ORbit",
    category: "WEBRTC",
    badge: "REAL-TIME P2P",
    shortDesc:
      "P2P real-time WebRTC audio/video, live chat & synchronized multiplayer gaming on OCI.",
    techStack:
      "Next.js · Node.js · WebRTC · WebSockets · Socket.IO · PostgreSQL · Docker · OCI",
    fullDesc:
      "Peer-to-peer WebRTC audio/video rooms paired with Socket.IO live chat and synchronized multiplayer gaming, containerized with Docker and deployed on Oracle Cloud Infrastructure.",
    repoUrl: "https://github.com/Abhyodaya1/ORbit",
    surfaceClass: "bg-light-surface-container",
  },
  {
    id: "intel-engine",
    index: "04",
    name: "Intel_Engine",
    category: "CRAWL + LLM",
    badge: "INTELLIGENCE SCORING",
    shortDesc:
      "Automated domain route discovery & intelligence-scoring pipeline over Vercel AI Gateway and Groq.",
    techStack: "TypeScript · Vercel AI Gateway · Groq LLMs",
    fullDesc:
      "Automated domain route discovery and intelligence-scoring pipeline orchestrated in TypeScript using Vercel AI Gateway and Groq LLMs for rapid structured extraction.",
    repoUrl: "https://github.com/Abhyodaya1/Intel_Engine",
    surfaceClass: "bg-light-surface-container-lowest",
  },
  {
    id: "isl-translator",
    index: "05",
    name: "ISLTranslator.app",
    category: "VISION",
    badge: "98.22% ACCURACY · ~18 MS",
    shortDesc:
      "Real-time Indian Sign Language translator (98.22% accuracy, ~18 ms latency) with MediaPipe & MobileNetV2.",
    techStack: "Python · MediaPipe · OpenCV · MobileNetV2 · Flask · React",
    fullDesc:
      "Real-time Indian Sign Language recognition web application achieving 98.22% validation accuracy and ~18 ms inference latency using MediaPipe hand landmarks, OpenCV, MobileNetV2, Flask, and React.",
    repoUrl: "https://github.com/Abhyodaya1/ISLTranslator.app",
    surfaceClass: "bg-light-surface-container-low",
  },
  {
    id: "flightops",
    index: "06",
    name: "FlightOps",
    category: "BACKEND",
    badge: "MICROSERVICES",
    shortDesc:
      "Microservices airline ticketing & reservation backend with Redis, JWT, MySQL & MongoDB.",
    techStack: "Node.js · Express.js · MySQL · MongoDB · Redis · JWT",
    fullDesc:
      "Microservices airline ticketing and reservation backend featuring hybrid MySQL and MongoDB persistence, Redis caching/rate-limiting, and JWT authentication.",
    repoUrl: "https://github.com/Abhyodaya1/flightops",
    surfaceClass: "bg-light-surface-container",
  },
  {
    id: "frameflow",
    index: "07",
    name: "FrameFlow",
    category: "MOBILE",
    badge: "EXPO + SUPABASE",
    shortDesc:
      "Cross-platform React Native short-video app with Cloudinary transcoding & Supabase sync.",
    techStack: "React Native · Expo · TypeScript · Supabase · Cloudinary",
    fullDesc:
      "Mobile short-video sharing application engineered with React Native, Expo, and TypeScript, backed by Supabase real-time sync and Cloudinary media pipelines.",
    repoUrl: "https://github.com/Abhyodaya1/FrameFlow",
    surfaceClass: "bg-light-surface-container-lowest",
  },
  {
    id: "flappybird",
    index: "08",
    name: "FlappyBIRD",
    category: "NEUROEVOLUTION",
    badge: "SELF-LEARNING AI",
    shortDesc:
      "Neuroevolution self-learning AI game agent trained via generational neural networks in Python.",
    techStack: "Python · PyGame · Scikit-learn · Neural Networks",
    fullDesc:
      "Autonomous AI game agent trained from scratch using generational neural networks and evolutionary selection in Python and PyGame.",
    repoUrl: "https://github.com/Abhyodaya1/FlappyBIRD",
    surfaceClass: "bg-light-surface-container-low",
  },
  {
    id: "coffeehouse",
    index: "09",
    name: "CoffeeHouse",
    category: "FRONTEND",
    badge: "EDITORIAL STOREFRONT",
    shortDesc:
      "Editorial café storefront & interactive web app built with React, TypeScript & Motion.",
    techStack: "React · TypeScript · Tailwind CSS · Motion",
    fullDesc:
      "Minimalist, responsive café commerce and menu experience engineered with clean typography, tactile motion micro-interactions, and streamlined browsing.",
    repoUrl: "https://github.com/Abhyodaya1/coffee_house",
    surfaceClass: "bg-light-surface-container",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "claw-legaltech",
    period: "MAY 2025 – MAR 2026 · REMOTE",
    tag: "₹12 LPA PPO",
    company: "CLAW LegalTech",
    roleAndStack:
      "Software Engineer Intern — App & Backend Developer · React Native · Next.js · TypeScript · Express · SQL · Firebase",
    summary:
      "Reduced React Native app launch time by 47% with 99.9% crash-free rate (FlashList, lazy loading, Redux); built automated High Court JSON cron pipelines achieving <120 ms p95 lookup latency; boosted contract categorization by 30%; automated weekly mailers for 200+ advocates/firms; shipped live Android & iOS apps; earned ₹12 LPA PPO.",
    footerLeft: "Play Store ↗",
    footerLink: "https://play.google.com/store/apps/details?id=com.clawlegal",
    footerRight: "-47% LAUNCH · <120 MS",
    surfaceClass: "bg-light-surface-container-lowest",
    revealDir: "left",
    expDir: -1,
  },
  {
    id: "snapesage",
    period: "OCT – NOV 2025 · REMOTE",
    tag: "CONTRACT",
    company: "SnapeSage",
    roleAndStack:
      "Freelance Software Engineer · React Native · Node.js · PostgreSQL · Redis · Razorpay",
    summary:
      "Built and shipped a cross-platform React Native application and web admin dashboard end-to-end with Node.js, PostgreSQL persistence, Redis caching, and Razorpay payment gateway integration.",
    footerLeft: "02 // FULL STACK",
    footerRight: "MOBILE + ADMIN",
    surfaceClass: "bg-light-surface-container-low",
    revealDir: "right",
    expDir: 1,
  },
  {
    id: "stappubox",
    period: "SEPT – OCT 2025 · REMOTE",
    tag: "CONTRACT",
    company: "StappuBox (StepUp Box)",
    roleAndStack:
      "Full-Stack Developer · React Native · React.js · Node.js · WebSockets",
    summary:
      "Built 1:1 & group real-time WebSocket chat interface and engineered a native React Native phone contacts sync & one-tap deep invite pipeline.",
    footerLeft: "03 // REAL-TIME",
    footerRight: "WEBSOCKETS + SYNC",
    surfaceClass: "bg-light-surface-container-lowest",
    revealDir: "left",
    expDir: -1,
  },
];

export const STACK_LAYERS: StackLayer[] = [
  {
    id: "ai-ml",
    index: "01 / 04",
    eyebrow: "01 // AI & ML",
    title: "AI & ML Pipelines",
    shortLabel: "AI & ML",
    previewText:
      "LLM Pipelines · RAG · LangChain · LangGraph · Agentic AI · Whisper ASR · OpenCV · MediaPipe",
    fullText:
      "LLM Integration · RAG · Model Fine-Tuning · LangChain · LangGraph · Agentic AI Workflows · Prompt Engineering · Whisper ASR · OpenCV · MediaPipe · MobileNetV2 · Scikit-learn",
    surfaceClass: "bg-light-surface-container-lowest",
  },
  {
    id: "mobile",
    index: "02 / 04",
    eyebrow: "02 // MOBILE",
    title: "Mobile / React Native",
    shortLabel: "Mobile / RN",
    previewText:
      "React Native · Expo · FlashList · Redux Toolkit · TypeScript · Firebase · Razorpay · Offline Sync",
    fullText:
      "React Native · Expo · FlashList · Redux Toolkit · TypeScript · Firebase · iOS & Android Builds · Razorpay · Offline Caching",
    surfaceClass: "bg-light-surface-container-low",
  },
  {
    id: "fullstack",
    index: "03 / 04",
    eyebrow: "03 // FULL-STACK",
    title: "Full-Stack Web & APIs",
    shortLabel: "Full-Stack Web",
    previewText:
      "React · Next.js · Node.js · Express.js · FastAPI · PostgreSQL · Redis · WebRTC · WebSockets",
    fullText:
      "React · Next.js · Node.js · Express.js · FastAPI · Flask · REST APIs · WebSockets · Socket.IO · WebRTC · Microservices · PostgreSQL · Redis · MySQL · MongoDB · Supabase",
    surfaceClass: "bg-light-surface-container",
  },
  {
    id: "systems",
    index: "04 / 04",
    eyebrow: "04 // SYSTEMS",
    title: "Systems / C++ & Infra",
    shortLabel: "Systems / C++",
    previewText:
      "C++ · Python · TypeScript · SQL · Docker · Oracle Cloud (OCI) · SQLite · FFmpeg · Git",
    fullText:
      "C++ · Python · TypeScript · JavaScript · SQL · Docker · Oracle Cloud (OCI) · SQLite · FFmpeg · Cloudinary · Git · Jira · Linux",
    surfaceClass: "bg-light-surface-container-lowest",
  },
];

export interface TechTile {
  name: string;
  group: "Frontend & Mobile" | "Backend & Data" | "AI & Vision" | "Systems & Cloud";
}

export const TECH_TILES_ROW_1: TechTile[] = [
  { name: "React Native", group: "Frontend & Mobile" },
  { name: "Next.js", group: "Frontend & Mobile" },
  { name: "React", group: "Frontend & Mobile" },
  { name: "TypeScript", group: "Frontend & Mobile" },
  { name: "Redux Toolkit", group: "Frontend & Mobile" },
  { name: "FlashList", group: "Frontend & Mobile" },
  { name: "Expo", group: "Frontend & Mobile" },
  { name: "Firebase", group: "Frontend & Mobile" },
  { name: "Tailwind CSS", group: "Frontend & Mobile" },
  { name: "Node.js", group: "Backend & Data" },
  { name: "Express.js", group: "Backend & Data" },
  { name: "FastAPI", group: "Backend & Data" },
  { name: "PostgreSQL", group: "Backend & Data" },
  { name: "Redis", group: "Backend & Data" },
  { name: "MySQL", group: "Backend & Data" },
  { name: "MongoDB", group: "Backend & Data" },
  { name: "SQLite", group: "Backend & Data" },
  { name: "Supabase", group: "Backend & Data" },
];

export const TECH_TILES_ROW_2: TechTile[] = [
  { name: "WebRTC", group: "Backend & Data" },
  { name: "WebSockets", group: "Backend & Data" },
  { name: "Socket.IO", group: "Backend & Data" },
  { name: "Microservices", group: "Backend & Data" },
  { name: "Razorpay", group: "Backend & Data" },
  { name: "LangChain", group: "AI & Vision" },
  { name: "LangGraph", group: "AI & Vision" },
  { name: "RAG", group: "AI & Vision" },
  { name: "Agentic AI", group: "AI & Vision" },
  { name: "Groq LLMs", group: "AI & Vision" },
  { name: "Whisper ASR", group: "AI & Vision" },
  { name: "OpenCV", group: "AI & Vision" },
  { name: "MediaPipe", group: "AI & Vision" },
  { name: "MobileNetV2", group: "AI & Vision" },
  { name: "Python", group: "Systems & Cloud" },
  { name: "C++", group: "Systems & Cloud" },
  { name: "Docker", group: "Systems & Cloud" },
  { name: "Oracle Cloud (OCI)", group: "Systems & Cloud" },
  { name: "FFmpeg", group: "Systems & Cloud" },
  { name: "Git", group: "Systems & Cloud" },
];

export const CAMPUS_LEADERSHIP = [
  {
    id: "uic-iic",
    eyebrow: "DESIGN & INNOVATION HEAD · EXECUTIVE",
    title: "UIC → IIC (MMMUT)",
    description:
      "Design & Innovation Head and Executive Member at UIC → IIC; organized the flagship innovation fest Innovision 2 times and led design systems & visual identity.",
    surfaceClass: "bg-light-surface-container-lowest/90",
  },
  {
    id: "cultural-synod",
    eyebrow: "CULTURAL EXECUTIVE · 3 YEARS",
    title: "Cultural Synod",
    description:
      "Cultural Executive at Cultural Synod for 3 years; organized MMMUT’s flagship cultural fest Abhyuday 3 times across cross-team operations and live stage execution.",
    surfaceClass: "bg-light-surface-container-low/90",
  },
  {
    id: "fine-arts",
    eyebrow: "ACTIVE MEMBER · 4 YEARS",
    title: "Fine Arts Club",
    description:
      "Four years of sketching, visual composition, and hand-drawn craft—the direct reason my UIs refuse to look like generic templates.",
    surfaceClass: "bg-light-surface-container-lowest/90",
  },
] as const;

export const SEED_POSTS: ThoughtPost[] = [
  {
    id: "post-afcat-latency",
    title: "From Mach 2 cockpits to 2 AM production latency.",
    category: "Life & Detours",
    date: "DEC 2026",
    readTime: "3 MIN READ",
    tooltip: "Fuel for strawberry milk",
    excerpt:
      "Cleared AFCAT twice, recommended by 1 AFSB Dehradun with AIR 33—and then medicals said otherwise. Here is how I stopped sulking and started shipping.",
    body: "Cleared AFCAT written twice and CDS written, then walked out of 1 AFSB Dehradun recommended with All India Rank 33. Then medicals grounded the plan.\n\nAt first it felt like a hard 404 on a route I had spent years building. Turns out my eyes and nervous system just preferred debugging production latency at 2 AM with strawberry milk over Mach 2 cockpits.\n\nThe discipline carried over untouched: show up before the sun, keep checklists honest, and never panic when things catch fire in prod.",
    likes: 18,
    likedByMe: false,
    comments: [
      {
        name: "Rohan",
        text: "AIR 33 is absurd, glad you are shipping systems now.",
        time: "2d ago",
      },
    ],
  },
  {
    id: "post-midfield-arch",
    title: "Why a CDM and a backend router are the exact same job.",
    category: "Football",
    date: "DEC 2026",
    readTime: "2 MIN READ",
    tooltip: "Approve this rant",
    excerpt:
      "Box-to-box midfielders do not get the highlight reels, and neither does Redis rate limiting—until El Clásico or Black Friday traffic hits.",
    body: "On the pitch I play Central Defensive Midfielder. Nobody clips a clean recovery tackle or a five-yard progressive pass that breaks a press—until you take the CDM off and the whole shape collapses in six minutes.\n\nBackend architecture is identical. When I built FlightOps with hybrid SQL/NoSQL and Redis rate limiting, the goal was boring reliability: press high at the edge, recover fast on retries, and never lose possession of an idempotent booking.",
    likes: 14,
    likedByMe: false,
    comments: [],
  },
  {
    id: "post-2am-ffmpeg",
    title: "FFmpeg flags at 2:14 AM: a Yorozuya odd-job.",
    category: "Random 2 AM Thoughts",
    date: "DEC 2026",
    readTime: "2 MIN READ",
    tooltip: "Fuel for strawberry milk",
    excerpt:
      'Every time I think a video pipeline is "just one filter_complex string," FFmpeg humbles me into questioning my career choices.',
    body: "Writing Shortify taught me one universal truth: FFmpeg is less of a CLI tool and more of an ancient wooden bokuto—simple on the surface, lethal if you swing it without reading the docs.\n\nHalf of engineering is refusing to ship generic templates, and the other half is staring at audio-sync drift until your eyes glaze over like Gin-chan on a slow Tuesday.",
    likes: 23,
    likedByMe: false,
    comments: [],
  },
];
