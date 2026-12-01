export interface Project {
  name: string;
  description: string;
  technologies: string[];
  github?: string;
  liveDemo?: string;
  liveDemos?: Array<{ label: string; url: string }>;
  videoDemo?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    name: "Patient Companion",
    description:
      "I wanted to practice RAG, and there's no harder test for accuracy than medical docs. Demo app that walks patients through dense medical documents in kind, plain language, then answers questions only from a vetted ALS knowledge base, with every claim checked against its source. The RAG pipeline I promised, finally here!",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "Anthropic Claude API", "OpenAI Embeddings", "Vercel"],
    github: "https://github.com/HelenHighwater1/patient-companion",
    liveDemo: "https://patient-companion-teal.vercel.app/",
    image: "/assets/projects/patient-companion.png",
  },
  {
    name: "Inn-to-Inn Planner",
    description:
      "My other half and I are doing inn-to-inn trekking in the Scottish Highlands next year, just a little tool to help us plan it. Distillery layer included ;) ",
    technologies: ["React", "TypeScript", "Vite", "MapLibre GL", "OpenStreetMap", "Vercel"],
    github: "https://github.com/HelenHighwater1/inn-to-inn-planner",
    liveDemo: "https://inn-to-inn.com",
    image: "/assets/projects/inn-to-inn.png",
  },
  {
    name: "GrooveVault",
    description:
      "I have a lot of vinyl, and I want to change how its organized, but it seemed like a big ask... so I automated it!! Fun way to try out Clerk for the first time.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Clerk", "Supabase", "Fly.io"],
    github: "https://github.com/HelenHighwater1/GrooveVault",
    liveDemo: "https://mygroovevault.com",
    image: "/assets/projects/mygroovevault.png",
  },
  {
    name: "Plain Language Medical Records",
    description:
      "Demo that explores LLMs in healthcare. App turns clinical medical documents into plain-language summaries with staged cards and suggested questions for your next appointment. Users can ask questions related to medical documents. RAG pipeline coming soon.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Anthropic Claude API", "pdf-parse", "mailparser", "jsPDF"],
    github: "https://github.com/HelenHighwater1/medical-ai-assistent",
    liveDemo: "https://medical-ai-assistent.vercel.app/",
    image: "/assets/projects/medical-ai-assistant.png",
  },
  {
    name: "Presidio Vibes",
    description:
      "Interactive ambient dashboard for the Presidio: lofi beats, live weather, tides, surf conditions, and a community workspace board.",
    technologies: ["JavaScript", "HTML", "CSS", "Supabase", "Netlify"],
    github: "https://github.com/HelenHighwater1/presidio-vibes",
    liveDemo: "https://presidio-vibes.com/",
    image: "/assets/projects/presidio-vibes.png",
  },
  {
    name: "PourFolio",
    description:
      "A wine cellar tracking app for managing aging schedules, tasting notes, and historical tasting data. Built to solve a real problem — keeping track of which anniversary wines to open and when.",
    technologies: ["Python", "Flask", "SQLAlchemy", "PostgreSQL", "React", "JavaScript", "Bootstrap"],
    github: "https://github.com/HelenHighwater1/pourfolio",
    liveDemo: "https://pourfolio.io",
    videoDemo: "https://www.youtube.com/watch?v=FUDEdX5lmZ0",
    image: "/assets/projects/pourfolio.png",
  },
  {
    name: "What If Machine",
    description:
      "Inspired by Professor Farnsworth's What If Machine from Futurama — ask hypothetical questions and get AI-generated answers powered by AI.",
    technologies: ["React", "JavaScript", "OpenAI API", "React Router", "Bootstrap"],
    github: "https://github.com/HelenHighwater1/FarnsworthsWhatIf",
    liveDemos: [
      { label: "v1 (2022 - hand-crafted and locally sourced, baby)", url: "https://farnsworthswhatif-production.up.railway.app" },
      { label: "v2 (2026 - one-shot with cursor)", url: "https://whatifv2-git-main-helenhighwaters-projects.vercel.app/" },
    ],
    image: "/assets/projects/what-if-machine.png",
  },
  {
    name: "Olaf's Escape",
    description:
      "A browser-based side-scrolling game based on the Lost Vikings, built with vanilla JavaScript and HTML Canvas. Navigate Olaf through obstacles to escape.",
    technologies: ["JavaScript", "HTML Canvas", "SCSS"],
    github: "https://github.com/HelenHighwater1/Olafs-Escape/",
    image: "/assets/projects/olafs-escape.png",
  },
  {
    name: "UNTAPPD Vintage",
    description:
      "A full-stack clone of Untappd with a vintage aesthetic for discovering, rating, and logging craft beers. Features user auth, search, and filtering.",
    technologies: ["React", "Redux", "Ruby on Rails", "PostgreSQL", "AWS S3"],
    github: "https://github.com/HelenHighwater1/untappedVintage/",
    image: "/assets/projects/untapped-vintage.png",
  },
  {
    name: "Flip Up",
    description:
      "A collaborative card-flipping memory game with user authentication, styled-components, and a carousel UI. Built as a team project with a MERN stack.",
    technologies: ["React", "Redux", "Node.js", "Express", "MongoDB", "Passport"],
    github: "https://github.com/amandac3600/Flip_Up/",
    image: "/assets/projects/flip-up.png",
  },
];
