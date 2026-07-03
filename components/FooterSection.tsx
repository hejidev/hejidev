"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, Phone, Facebook } from "lucide-react";

const PHONE = "+234 813 069 3571";
const EMAIL = "hejidev19@gmail.com";

export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <h3 className="font-display text-xl font-semibold">
            Heji<span className="text-primary">Dev</span>
          </h3>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Full-Stack Developer focused on building clean, scalable, and
            user-friendly applications.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="text-muted-foreground transition-colors hover:text-primary">
                Home
              </Link>
            </li>
            <li>
              <Link href="#projects" className="text-muted-foreground transition-colors hover:text-primary">
                Projects
              </Link>
            </li>
            <li>
              <Link href="#about" className="text-muted-foreground transition-colors hover:text-primary">
                About
              </Link>
            </li>
            <li>
              <Link href="#contact" className="text-muted-foreground transition-colors hover:text-primary">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider">
            Connect
          </h4>
          <div className="flex flex-col gap-3 text-sm">
            <Link
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="h-4 w-4" />
              {EMAIL}
            </Link>
            <Link
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
            >
              <Phone className="h-4 w-4" />
              {PHONE}
            </Link>
            <div className="mt-2 flex gap-4">
              <Link
                href="https://github.com/lhurdb19"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Github className="h-4 w-4" />
              </Link>
              <Link
                href="https://linkedin.com/in/hejidev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link
                href="https://facebook.com/haryomidey15"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Facebook className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-primary">HejiDev</span>. All rights
        reserved.
      </div>
    </footer>
  );
}
