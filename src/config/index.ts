import { TECH_STACK } from "../constant/tech-stack";

/**
 * Portfolio Configuration
 * Central place to manage personal details, bio, socials, tech stack, and projects.
 */
export const CONFIG = {
  name: {
    first: "Ahtesham",
    last: "Khan",
  },
  email: "ahteshamkhan5235@gmail.com",
  role: "Full-stack Web Developer",
  location: "Kottayam, Kerala, India",
  // Update your bio, highlights, and education details below
  about: {
    summary:
      "I'm an Engineering undergraduate and self-taught developer who enjoys turning ideas into practical web applications — combining clean UI craft with dependable server-side logic.",
    availability: "Open to Full-Stack / Frontend Internships & Junior Roles",
    highlights: [
      {
        title: "Frontend & UI",
        description:
          "Crafting responsive, accessible interfaces with component-driven architecture and smooth interactions.",
      },
      {
        title: "Backend & APIs",
        description:
          "Designing RESTful APIs, authentication flows, and structured database schemas for reliable applications.",
      },
      {
        title: "Workflow & Deployment",
        description:
          "Managing version control, API testing, and production cloud deployments with clean engineering habits.",
      },
    ],
    education: [
      {
        degree: "B.E. in Electrical & Electronics Engineering",
        institution: "PSN College of Engineering and Technology",
        period: "2024 – 2028",
        details:
          "8+ CGPA — building strong analytical and problem-solving fundamentals alongside active software development.",
      },
      {
        degree: "Self-Taught Full-Stack Web Development",
        institution: "Hands-on Projects & Continuous Practice",
        period: "Ongoing",
        details:
          "Building end-to-end web projects covering responsive UI design, server logic, database modeling, and deployment.",
      },
    ],
  },
  socials: {
    github: "https://github.com/AhteshamKhan-86",
    linkedin: "https://www.linkedin.com/in/ahtesham-khan-511290375/",
    instagram: "https://www.instagram.com/ahteshamkhan86/",
    x: "https://x.com/AhteshamKh19152",
  },
  quotes: {
    text1:
      "True progress begins the moment you push past comfort and keep building.",
    author1: "Muhammad Ali",
    text: "This portfolio was made with heart and soul, pouring passion and creativity into every detail to bring it to life. It's not just a portfolio, it's a labor of love.",
    author: "Ahtesham Khan",
  },
  techStacks: [
    ...Object.values(TECH_STACK),
    // you can add tech stack one by one if you don't want to use all registered tech stack
    // TECH_STACK.reactjs,
    // TECH_STACK.tailwindcss,
    // TECH_STACK.nodejs,
  ],
  resume: {
    fileName: "Resume.pdf",
    downloadUrl: "/files/sample.pdf",
  },
  projects: [
    {
      title: "StorageApp — Full-Stack Cloud Drive",
      summary:
        "A MERN stack cloud file storage app with user authentication, nested directories, file uploads, inline viewing, streaming downloads, renaming, and recursive deletion — built with Express v5 and Mongoose.",
      image: "/projects/VFS.png",
      techStack: [
        TECH_STACK.reactjs,
        TECH_STACK.nodejs,
        TECH_STACK.expressjs,
        TECH_STACK.mongodb,
        TECH_STACK.mongoose,
        TECH_STACK.aws,
        TECH_STACK.github,
      ],
      urls: {},
      category: "Full Stack",
      status: "Launch Soon — In Development",
    },
    {
      title: "Focus on Today",
      summary:
        "A daily goal-tracking web app built with vanilla JavaScript to set up to three key priorities, track completion progress visually, and save tasks persistently using LocalStorage.",
      image: "/projects/Focus-on-Today.png",
      techStack: [
        TECH_STACK.html5,
        TECH_STACK.tailwindcss,
        TECH_STACK.javascript,
        TECH_STACK.github,
      ],
      urls: {
        demo: "https://ahteshamkhan-86.github.io/Javascript_first_project/",
        github: "https://github.com/AhteshamKhan-86/Javascript_first_project",
      },
      category: "Web App",
    },
    {
      title: "REST Countries API",
      summary:
        "A responsive React web application that fetches and displays live country data using the REST Countries API, with search, region filtering, and detailed country views.",
      image: "/projects/Rest-contries.png",
      techStack: [
        TECH_STACK.reactjs,
        TECH_STACK.tailwindcss,
        TECH_STACK.javascript,
        TECH_STACK.github,
      ],
      urls: {
        demo: "https://ahteshamkhan-86.github.io/React-first-project-Countries-api/",
        github:
          "https://github.com/AhteshamKhan-86/React-first-project-Countries-api/",
      },
      category: "Web App",
    },

    {
      title: "Amazon UI Clone",
      summary:
        "A responsive Amazon homepage UI clone built with HTML5, CSS3, and Tailwind CSS, featuring a navigation header, search bar, product category grids, and promotional banners.",
      image: "/projects/Amazon-clone.png",
      techStack: [
        TECH_STACK.tailwindcss,
        TECH_STACK.html5,
        TECH_STACK.css3,
        TECH_STACK.github,
      ],
      urls: {
        demo: "https://ahteshamkhan-86.github.io/Amazon-clone-tailwind/",
        github: "https://github.com/AhteshamKhan-86/Amazon-clone-tailwind",
      },
      category: "Web App",
    },
    {
      title: "Twitter Clone",
      summary:
        "A responsive front-end UI clone of Twitter (X) built with Tailwind CSS, featuring a modern three-column layout, sidebar navigation, interactive feed cards, and a trending panel.",
      image: "/projects/Twitter-Clone.png",
      techStack: [TECH_STACK.html5, TECH_STACK.tailwindcss, TECH_STACK.github],
      urls: {
        demo: "https://ahteshamkhan-86.github.io/Twitter-clone-tailwind/",
        github: "https://github.com/AhteshamKhan-86/Twitter-clone-tailwind",
      },
      category: "Web App",
    },
    {
      title: "Notion Clone",
      summary:
        "A clean Notion-inspired workspace UI clone built with HTML5 and Tailwind CSS, featuring sidebar navigation, block-style content layout, and responsive sections.",
      image: "/projects/Notion-Clone.png",
      techStack: [TECH_STACK.html5, TECH_STACK.tailwindcss, TECH_STACK.github],
      urls: {
        demo: "https://ahteshamkhan-86.github.io/Notion-ai-clone/",
        github: "https://github.com/AhteshamKhan-86/Notion-ai-clone",
      },
      category: "Web App",
    },
  ],
} satisfies Config;
