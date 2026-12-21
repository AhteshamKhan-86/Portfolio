declare module "*.css";

declare type TechStack = {
  name: string;
  icon: React.ReactNode;
  color: string;
  siteUrl: string;
};

declare type NavigationLink = {
  name: string;
  href: string;
};

declare type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  details: string;
};

declare type AboutConfig = {
  summary: string;
  availability: string;
  highlights: {
    title: string;
    description: string;
  }[];
  education: EducationItem[];
};

declare type Config = {
  name: {
    first: string;
    last: string;
  };
  email: string;
  role: string;
  location: string;
  about: AboutConfig;
  quotes: {
    text1: string;
    author1: string;
    text: string;
    author: string;
  };
  socials: {
    github?: string;
    linkedin?: string;
    instagram?: string;
    x?: string;
    dribbble?: string;
  };
  techStacks: TechStack[];
  resume: {
    fileName: string;
    downloadUrl: string;
  };
  projects: {
    title: string;
    summary: string;
    image: StaticImageData | string;
    techStack: {
      name: string;
      icon: React.ReactNode;
      color: string;
      siteUrl: string;
    }[];
    urls: {
      demo?: string;
      github?: string;
      figma?: string;
    };
    category: string;
    status?: string;
    highlights?: string[];
  }[];
};
