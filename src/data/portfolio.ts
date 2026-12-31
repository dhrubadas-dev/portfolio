export type SocialPlatform = "github" | "linkedin" | "facebook" | "instagram";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
};

export type Profile = {
  name: string;
  role: string;
  bio: string;
  email: string;
  whatsapp: {
    number: string; // digits only, with country code
    display: string;
  };
  location: string;
  mapLocation: string;
  photoUrl: string | null;
  resumeUrl: string | null;
  socials: SocialLink[];
};

// TODO: Replace the placeholder values below with your real details.
export const profile: Profile = {
  name: "Dhruba Das",
  role: "Full-Stack Developer",
  bio: "Hi, I'm Dhruba Das. I build fast, user-friendly full-stack web applications with responsive designs using React, Node.js, and databases like PostgreSQL and SQLite. I am currently learning Full-Stack Web Development at Central Institute of Technology, and I spend most of my time solving real-world problems by building practical projects from scratch. From designing clean, mobile-friendly interfaces to setting up reliable backends and user authentication, I enjoy handling the whole process. Check out some of my work below, or feel free to message me if you want to build something together.",
  email: "dhrubadas.dev@gmail.com",
  whatsapp: {
    number: "916297781575",
    display: "+91 62977 81575",
  },
  location: "Basirhat, West Bengal, India",
  mapLocation: "22.6760833, 88.7930833", // 22°40'33.9"N 88°47'35.1"E
  photoUrl: "/unnamed.jpg", // files in public/ are served from the root URL
  resumeUrl: "/resume.pdf",
  socials: [
    {
      platform: "github",
      label: "GitHub",
      href: "https://github.com/dhrubadas-dev",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dhrubadas-dev",
    },
    {
      platform: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/dhrubadas.dev",
    },
    {
      platform: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/developer_dhruba",
    },
  ],
};

// TODO: Replace these skill groups with your own.
export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["TypeScript", "HTML", "CSS", "JavaScript", "PostgreSQL", "SQLite"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React", "Next.js", "Node.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Prisma", "Figma"],
  },
];

// TODO: Replace these projects with your own.
export const projects: Project[] = [
  {
    title: "Project One",
    description:
      "A short summary of what this project does, the problem it solves, and what makes it worth a look.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    repoUrl: "https://github.com/dhrubadas-dev",
    liveUrl: "https://example.com",
  },
  {
    title: "Project Two",
    description:
      "Another project card waiting for your words. Mention the stack, your role, and one result you are proud of.",
    tags: ["React", "Node.js", "Prisma"],
    repoUrl: "https://github.com/dhrubadas-dev",
    liveUrl: "https://example.com",
  },
  {
    title: "Project Three",
    description:
      "Use this slot for an experiment, a hackathon build, or an open-source contribution you want to show off.",
    tags: ["Python", "SQL", "Docker"],
    repoUrl: "https://github.com/dhrubadas-dev",
    liveUrl: "https://example.com",
  },
];
