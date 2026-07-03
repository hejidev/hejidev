"use client";

import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";

interface Experience {
  role: string;
  company: string;
  date: string;
  location: string;
  achievements: string[];
}

const experiences: Experience[] = [
  {
    role: "Intern – Frontend Developer",
    company: "Smart Trans Express",
    date: "Jun 2024 – Present",
    location: "Osogbo, Nigeria",
    achievements: [
      "Developed reusable UI components improving frontend efficiency",
      "Optimized application performance for faster load times",
      "Collaborated with backend team to integrate APIs seamlessly",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Shopease E-commerce",
    date: "2025",
    location: "Remote",
    achievements: [
      "Built full-featured e-commerce platform with Paystack payments",
      "Integrated NextAuth for secure authentication",
      "Optimized media assets with Cloudinary for faster load times",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Mayor Homeland Property",
    date: "2025",
    location: "Remote",
    achievements: [
      "Delivered property management system with listings and auth",
      "Implemented secure image uploads and client-side interactivity",
      "Built responsive UI focused on user experience",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Plugify Music App",
    date: "2024",
    location: "Remote",
    achievements: [
      "Implemented search and playlist functionality",
      "Optimized backend queries for faster performance",
      "Created responsive UI improving user engagement",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "NitroFlix Streaming",
    date: "2025",
    location: "Remote",
    achievements: [
      "Built streaming platform with auth and subscription management",
      "Integrated secure payment processing",
      "Optimized content delivery across devices",
    ],
  },
];

export default function ProfessionalJourney() {
  return (
    <section id="experience" className="w-full py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center md:text-left"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Experience
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Professional journey
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            Building innovative solutions while mastering modern web technologies.
          </p>
        </motion.div>

        <div className="relative ml-4 border-l border-border md:ml-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="relative mb-10 pl-8 last:mb-0 md:pl-10"
            >
              <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full border-2 border-background bg-primary md:-left-2 md:h-4 md:w-4" />

              <div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/30">
                <h3 className="text-lg font-semibold text-foreground md:text-xl">
                  {exp.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {exp.company}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <FaCalendarAlt className="h-3.5 w-3.5" />
                    {exp.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FaMapMarkerAlt className="h-3.5 w-3.5" />
                    {exp.location}
                  </span>
                </div>
                <ul className="mt-4 space-y-2">
                  {exp.achievements.map((ach, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground md:text-base"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {ach}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
