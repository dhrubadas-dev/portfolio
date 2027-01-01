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

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
};

export type Education = {
  program: string;
  institution: string;
  period: string;
  status: string;
};

export type Profile = {
  name: string;
  role: string;
  bio: string[];
  availability: string;
  focus: string[];
  experience: Experience[];
  education: Education;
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

export const profile: Profile = {
  name: "Dhruba Das",
  role: "Full-Stack Developer",
  bio: [
    "I build fast, user-friendly full-stack web applications with responsive interfaces using React, Node.js, and databases like PostgreSQL and SQLite.",
    "I am currently studying Full-Stack Web Development at Central Institute of Technology. Most of what I know comes from building practical projects from scratch, from clean, mobile-friendly interfaces to reliable backends and user authentication.",
  ],
  availability:
    "Open to internships, freelance projects, and junior developer roles",
  focus: [
    "Full-stack web applications",
    "Responsive, mobile-friendly interfaces",
    "Backends, APIs, and user authentication",
  ],
  experience: [
    {
      role: "Full-Stack Web Developer (Internship)",
      company: "YAVAYU INDIA PVT. LTD.",
      period: "October 2026 – Present",
      description:
        "Designed and developed a full-stack e-commerce web application featuring user authentication (Better Auth), product catalog filtering, cart and multi-option checkout (UPI/Cards/COD), GST-compliant invoicing, order tracking, customer support hub, and an admin analytics dashboard using React, Node.js, TypeScript, and PostgreSQL.",
      tags: ["React", "Node.js", "TypeScript", "PostgreSQL", "Better Auth"],
    },
  ],
  education: {
    program: "Full-Stack Web Development",
    institution: "Central Institute of Technology",
    period: "2024 – 2027",
    status: "Currently studying",
  },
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
