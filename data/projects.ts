export type ProjectStatus =
  | "building"
  | "complete"
  | "experiment"
  | "learning";

export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  href?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "PulseWire",
    category: "Developer Observability",
    description:
      "A developer observability and debugging platform for React Native applications, focused on runtime events, network activity, logs, navigation, and device state.",
    technologies: [
      "React Native",
      "TypeScript",
      "WebSockets",
      "Node.js",
      "PostgreSQL",
    ],
    status: "building",
    href: "https://github.com/Abhyodaya1/Pulsewire",
    featured: true,
  },

  {
    number: "02",
    title: "ORbit",
    category: "Realtime Systems",
    description:
      "A private 1:1 realtime experience combining peer-to-peer video, synchronized multiplayer games, chat, and resilient reconnect handling.",
    technologies: [
      "Next.js",
      "WebRTC",
      "Socket.IO",
      "PostgreSQL",
      "Prisma",
    ],
    status: "complete",
    href: "https://github.com/Abhyodaya1/ORbit",
    featured: true,
  },

  {
    number: "03",
    title: "FlightOps",
    category: "Backend Architecture",
    description:
      "An airline ticketing and seat reservation backend exploring microservice boundaries, booking workflows, concurrency, APIs, and distributed backend architecture.",
    technologies: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Microservices",
    ],
    status: "complete",
    href: "https://github.com/Abhyodaya1/node_js_project",
    featured: true,
  },

  {
    number: "04",
    title: "FrameFlow",
    category: "Mobile Product",
    description:
      "A full-stack video-sharing application built around React Native, mobile-first product design, authentication, media handling, and social interactions.",
    technologies: [
      "React Native",
      "Expo",
      "Supabase",
      "TypeScript",
    ],
    status: "complete",
    href: "https://github.com/Abhyodaya1/FrameFlow",
    featured: true,
  },

  {
    number: "05",
    title: "ISL Translator",
    category: "Computer Vision",
    description:
      "A real-time Indian Sign Language recognition system using hand detection, neural-network classification, and voice feedback.",
    technologies: [
      "Python",
      "Computer Vision",
      "Machine Learning",
      "Neural Networks",
    ],
    status: "complete",
    href: "https://github.com/Abhyodaya1/ISLTranslator.app",
    featured: true,
  },

  {
    number: "06",
    title: "Concord",
    category: "Distributed Systems",
    description:
      "A from-scratch C++20 Raft consensus engine exploring leader election, log replication, persistence, fault injection, and replicated state.",
    technologies: [
      "C++20",
      "Raft",
      "Distributed Systems",
      "Asio",
    ],
    status: "building",
    featured: true,
  },

  {
    number: "07",
    title: "CoffeeHouse",
    category: "React Native UI",
    description:
      "A React Native application built while exploring mobile UI composition, reusable components, layouts, navigation, and polished interaction patterns.",
    technologies: [
      "React Native",
      "JavaScript",
      "UI/UX",
    ],
    status: "learning",
    href: "https://github.com/Abhyodaya1/coffee_house",
  },

  {
    number: "08",
    title: "ADmyBrand",
    category: "Frontend UI",
    description:
      "A modern digital advertising and marketing platform interface built with clean responsive UI components and state management.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "UI/UX",
    ],
    status: "complete",
    href: "https://github.com/Abhyodaya1/ADmyBrand_project",
  },

  {
    number: "09",
    title: "Flappy Bird",
    category: "Game Experiment",
    description:
      "A little Flappy Bird clone where the bird teaches itself to play — no manual controls, no hardcoded rules. I built this to actually understand how neuroevolution works instead of just reading about it.",
    technologies: [
      "Python",
      "Pygame",
      "Game Development",
    ],
    status: "learning",
    href: "https://github.com/Abhyodaya1/FlappyBIRD",
  },
];