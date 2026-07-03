"use client";

import { motion } from "framer-motion";
import { skillCategories, outcomes } from "@/lib/skills";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center md:text-left"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-foreground">
            About
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Building with purpose
          </h2>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              Based in Osogbo, Nigeria, I specialize in modern web development
              — turning complex requirements into clean, scalable applications
              that users love and teams can maintain.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              I work across the stack with React, Next.js, TypeScript, Node.js,
              and cloud services. Every project I take on is optimized for
              performance, accessibility, and long-term maintainability.
            </p>

            <ul className="space-y-3 border-l-2 border-primary/30 pl-4">
              {outcomes.map((outcome, i) => (
                <li
                  key={i}
                  className="text-sm leading-relaxed text-muted-foreground md:text-base"
                >
                  {outcome}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm"
              >
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
                  {category.title}
                </h3>
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1 flex justify-between text-sm">
                        <span className="text-foreground">{skill.name}</span>
                        <span className="text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-700"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
