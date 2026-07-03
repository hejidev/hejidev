export type Skill = {
  name: string;
  level: number;
};

export type SkillCategory = {
  title: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React", level: 92 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 90 },
      { name: "JavaScript", level: 92 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 85 },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", level: 78 },
      { name: "MongoDB", level: 89 },
      { name: "Supabase", level: 78 },
      { name: "PostgreSQL", level: 80 },
      { name: "Firebase", level: 80 },
    ],
  },
  {
    title: "Tools & Cloud",
    skills: [
      { name: "Git", level: 90 },
      { name: "Vercel", level: 90 },
      { name: "Cloudinary", level: 89 },
      { name: "Figma", level: 80 },
      { name: "Docker", level: 50 },
    ],
  },
];

export const outcomes = [
  "Built full-stack e-commerce platforms with secure payments and authentication",
  "Delivered property management and streaming applications from design to deployment",
  "Developed reusable UI systems that improved frontend development efficiency",
];
