"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import SkeletonShimmer from "@/components/Skeleton";

interface Project {
  id: number;
  title: string;
  description: string;
  github?: string;
  live_url?: string;
  image_url?: string;
  technologies?: string[];
  created_at: string;
}

function ProjectSkeleton() {
  return (
    <Card className="overflow-hidden border-border bg-card">
      <SkeletonShimmer className="aspect-video w-full" />
      <div className="space-y-3 p-6">
        <SkeletonShimmer className="h-5 w-2/3" />
        <SkeletonShimmer className="h-4 w-full" />
        <SkeletonShimmer className="h-4 w-4/5" />
        <div className="flex gap-2 pt-2">
          <SkeletonShimmer className="h-6 w-16 rounded-full" />
          <SkeletonShimmer className="h-6 w-16 rounded-full" />
        </div>
      </div>
    </Card>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <Card className="group overflow-hidden border-border bg-card transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
        <div className="grid md:grid-cols-2">
          {project.image_url && (
            <div className="relative aspect-video overflow-hidden md:aspect-auto md:min-h-[320px]">
              <img
                src={project.image_url}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          )}
          <div className="flex flex-col justify-center p-8 md:p-10">
            <Badge variant="secondary" className="mb-4 w-fit bg-accent-muted text-primary">
              Featured Project
            </Badge>
            <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
              {project.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            {project.technologies && project.technologies.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech, i) => (
                  <Badge key={i} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              {project.github && (
                <Button asChild variant="outline" size="sm">
                  <Link href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" />
                    GitHub
                  </Link>
                </Button>
              )}
              {project.live_url && (
                <Button asChild size="sm">
                  <Link href={project.live_url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
    >
      <Card className="group flex h-full flex-col overflow-hidden border-border bg-card transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
        {project.image_url && (
          <div className="relative aspect-video overflow-hidden">
            <img
              src={project.image_url}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          {project.technologies && project.technologies.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech, i) => (
                <Badge key={i} variant="secondary" className="text-xs">
                  {tech}
                </Badge>
              ))}
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.github && (
              <Button asChild variant="outline" size="sm">
                <Link href={project.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </Link>
              </Button>
            )}
            {project.live_url && (
              <Button asChild size="sm">
                <Link href={project.live_url} target="_blank" rel="noopener noreferrer">
                  Live Demo
                </Link>
              </Button>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export default function PortfolioHome() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) console.error("Error fetching projects:", error.message);
      else if (data) setProjects(data);

      setLoading(false);
    };

    fetchProjects();
  }, []);

  const featuredProject = projects[0];
  const remainingProjects = showAll ? projects.slice(1) : projects.slice(1, 5);

  return (
    <section id="projects" className="w-full py-24 md:py-32">
      <div className="mx-auto max-w-6xl space-y-12 px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center md:text-left"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Portfolio
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Selected work
          </h2>
        </motion.div>

        {loading ? (
          <div className="space-y-8">
            <ProjectSkeleton />
            <div className="grid gap-6 md:grid-cols-2">
              <ProjectSkeleton />
              <ProjectSkeleton />
            </div>
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-12 text-center">
            <p className="text-muted-foreground">
              Projects coming soon. In the meantime, explore my work on GitHub.
            </p>
            <Button asChild className="mt-6" variant="outline">
              <Link href="https://github.com/lhurdb19" target="_blank" rel="noopener noreferrer">
                View GitHub
              </Link>
            </Button>
          </div>
        ) : (
          <>
            {featuredProject && <FeaturedProject project={featuredProject} />}

            {remainingProjects.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2">
                {remainingProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>
            )}

            {!showAll && projects.length > 5 && (
              <div className="flex justify-center pt-4">
                <Button size="lg" variant="outline" onClick={() => setShowAll(true)}>
                  View All Projects
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
