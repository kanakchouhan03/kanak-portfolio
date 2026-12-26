export type Project = {
  id: number;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  outcome: string;
  technologies: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Jyoti – AI Office",
    category: "AI Application",
    description:
      "A personal AI office where a manager agent, Jyoti, plans tasks and hands them to a team of AI employees you can watch working in a 3D office.",
    problem:
      "Ordinary AI chat answers one question at a time. Larger jobs such as research, writing a report, building a chart or preparing a presentation need several steps, and it is hard to see what the AI is doing while it works.",
    solution:
      "Built a TypeScript app with a React and Three.js office and a Node WebSocket server. Jyoti splits each task among specialist agents (researcher, writer, developer, designer, data analyst, assistant), streams their progress live, and gives them voices. The agents can produce Word documents, PowerPoint decks and charts, and they ask for approval before risky actions.",
    outcome:
      "One chat request becomes a coordinated multi-agent workflow, and the office shows each agent's real status as it happens.",
    technologies: [
      "TypeScript",
      "React",
      "Three.js",
      "Node.js",
      "WebSocket",
      "Claude API",
      "Vite",
    ],
    image: "",
    githubUrl: "https://github.com/kanakchouhan03/jyoti-ai-office",
  },
  {
    id: 2,
    title: "FollowUp Tracker",
    category: "Web Application",
    description:
      "A lead management tool for health coaches who get leads from Instagram ads on WhatsApp.",
    problem:
      "Coaches were losing leads because calls, follow-up dates and appointments were tracked by memory or in scattered notes, and each follow-up message was typed by hand.",
    solution:
      "Built a multi-user Express app with admin and coach logins, a lead dashboard (new, today, overdue, upcoming, converted), automatic BMI calculation, call logging, and ten ready WhatsApp message templates in Hinglish, Hindi and English. An AI assistant (Claude or Gemini, with a free offline mode) writes custom messages, and a WhatsApp Cloud API webhook creates leads automatically.",
    outcome:
      "Every lead has a clear next step, overdue follow-ups stand out, and a personalised WhatsApp message is one click away.",
    technologies: [
      "Node.js",
      "Express",
      "JavaScript",
      "WhatsApp Cloud API",
      "Claude API",
      "Gemini API",
    ],
    image: "",
    githubUrl: "https://github.com/kanakchouhan03/followup-tracker",
  },
  {
    id: 3,
    title: "Notify – Notes App",
    category: "Full-Stack Web App",
    description:
      "A secure notes application with user accounts and password recovery.",
    problem:
      "Users needed a private place to save notes that only they could open.",
    solution:
      "Built a Node and Express REST API with MongoDB, JWT authentication in cookies, bcrypt password hashing, and a forgot-password and reset flow that sends email through Nodemailer.",
    outcome:
      "Each user can sign up, log in and manage their own notes securely.",
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Nodemailer",
    ],
    image: "",
    githubUrl: "https://github.com/kanakchouhan03/Note-Project",
  },
];
