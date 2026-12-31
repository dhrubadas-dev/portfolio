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
  photoUrl: string | null;
  resumeUrl: string | null;
  socials: SocialLink[];
};

// TODO: Replace the placeholder values below with your real details.
export const profile: Profile = {
  name: "Dhruba Das",
  role: "Full-Stack Developer",
  bio: "I build fast, accessible web applications from the database up. Replace this text with a short introduction about yourself, what you work on, and what you enjoy building.",
  email: "hello@example.com",
  whatsapp: {
    number: "919000000000",
    display: "+91 90000 00000",
  },
  location: "Basirhat, West Bengal, India",
  photoUrl: null, // e.g. "/profile.jpg" after adding the file to public/
  resumeUrl: null, // e.g. "/resume.pdf" after adding the file to public/
  socials: [
    {
      platform: "github",
      label: "GitHub",
      href: "https://github.com/dhrubadas-dev",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/your-username",
    },
    {
      platform: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/your-username",
    },
    {
      platform: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/your-username",
    },
  ],
};

// TODO: Replace these skill groups with your own.
export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React", "Next.js", "Tailwind CSS", "Node.js"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Prisma", "Docker"],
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
