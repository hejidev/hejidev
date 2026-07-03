"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

interface HeroSectionProps {
  imageUrl?: string;
}

export default function HeroSection({ imageUrl }: HeroSectionProps) {
  return (
    <section className="relative w-full overflow-hidden py-24 md:py-32">
      <div className="absolute right-0 top-1/4 h-96 w-96 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-12 px-4 md:flex-row md:gap-16 md:px-8">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-sm font-medium uppercase tracking-widest text-muted-foreground"
          >
            Full-Stack Developer · Nigeria
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl"
          >
            I build production-ready web products that{" "}
            <span className="text-primary">scale.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            React, Next.js, and TypeScript specialist crafting performant
            full-stack applications — from polished interfaces to robust backend
            systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 md:justify-start"
          >
            <Button asChild size="lg">
              <Link href="#projects" className="flex items-center gap-2">
                View My Work
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href="/hejidev-resume.docx"
                download
                className="flex items-center gap-2"
              >
                Download Resume
                <Download className="h-4 w-4" />
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground md:justify-start"
          >
            <span>12+ projects shipped</span>
            <span className="hidden text-border md:inline">·</span>
            <span>3+ years building</span>
            <span className="hidden text-border md:inline">·</span>
            <span className="text-primary">Open to work</span>
          </motion.div>
        </div>

        {imageUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative shrink-0"
          >
            <div className="relative h-64 w-64 overflow-hidden rounded-2xl ring-1 ring-border shadow-2xl md:h-80 md:w-80">
              <Image
                src={imageUrl}
                alt="HejiDev — Full-Stack Developer"
                width={400}
                height={400}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
