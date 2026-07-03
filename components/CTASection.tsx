"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export default function CTASection() {
  return (
    <section className="w-full border-t border-border bg-card py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mx-auto max-w-6xl px-4 text-center md:px-8"
      >
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Let&apos;s build something together
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          I&apos;m open to frontend, full-stack, and freelance opportunities.
          If you have a project or role in mind, I&apos;d love to hear from you.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg">
            <Link href="#contact">Contact Me</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="mailto:hejidev19@gmail.com" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              hejidev19@gmail.com
            </a>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
