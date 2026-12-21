import {
  SiAmazonwebservices,
  SiCanva,
  SiCss3,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMongoose,
  SiNodedotjs,
  SiNotion,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiUbuntu,
  SiVercel,
} from "react-icons/si";

/**
 * Register your tech stack used in your projects here.
 * Make sure the key is the same as the one used in the project config.
 */
export const TECH_STACK = {
  html5: {
    name: "HTML5",
    icon: <SiHtml5 />,
    color: "text-orange-500",
    siteUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  },
  css3: {
    name: "CSS3",
    icon: <SiCss3 />,
    color: "text-blue-500",
    siteUrl: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  reactjs: {
    name: "React JS",
    icon: <SiReact />,
    color: "text-blue-500",
    siteUrl: "https://react.dev/",
  },
  tailwindcss: {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
    color: "text-cyan-500",
    siteUrl: "https://tailwindcss.com/",
  },
  javascript: {
    name: "JavaScript",
    icon: <SiJavascript />,
    color: "text-yellow-400",
    siteUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  nodejs: {
    name: "Node JS",
    icon: <SiNodedotjs />,
    color: "text-green-600",
    siteUrl: "https://nodejs.org/",
  },
  expressjs: {
    name: "Express JS",
    icon: <SiExpress />,
    color: "text-black",
    siteUrl: "https://expressjs.com/",
  },
  mongodb: {
    name: "MongoDB",
    icon: <SiMongodb />,
    color: "text-green-500",
    siteUrl: "https://www.mongodb.com/",
  },
  mongoose: {
    name: "Mongoose",
    icon: <SiMongoose />,
    color: "text-red-700",
    siteUrl: "https://mongoosejs.com/",
  },
  aws: {
    name: "AWS",
    icon: <SiAmazonwebservices />,
    color: "text-orange-500",
    siteUrl: "https://aws.amazon.com/",
  },
  ubuntu: {
    name: "Ubuntu Linux",
    icon: <SiUbuntu />,
    color: "text-orange-600",
    siteUrl: "https://ubuntu.com/",
  },
  git: {
    name: "Git",
    icon: <SiGit />,
    color: "text-orange-600",
    siteUrl: "https://git-scm.com/",
  },
  github: {
    name: "GitHub",
    icon: <SiGithub />,
    color: "text-gray-900",
    siteUrl: "https://github.com/",
  },
  postman: {
    name: "Postman",
    icon: <SiPostman />,
    color: "text-orange-500",
    siteUrl: "https://www.postman.com/",
  },
  figma: {
    name: "Figma",
    icon: <SiFigma />,
    color: "text-purple-500",
    siteUrl: "https://www.figma.com/",
  },
  canva: {
    name: "Canva",
    icon: <SiCanva />,
    color: "text-cyan-500",
    siteUrl: "https://www.canva.com/",
  },
  notion: {
    name: "Notion",
    icon: <SiNotion />,
    color: "text-black dark:text-white",
    siteUrl: "https://www.notion.so/",
  },
  vercel: {
    name: "Vercel",
    icon: <SiVercel />,
    color: "text-black dark:text-white",
    siteUrl: "https://vercel.com/",
  },
} satisfies Record<string, TechStack>;
