
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  number: string;
};

export default function ProjectCard({
  project,
  number,
}: ProjectCardProps) {
  return (
    <article className="grid gap-6 border-t border-border py-8 md:grid-cols-[1fr_1.4fr] md:gap-12 md:py-12">

      {/* Project information */}
      <div>
        <div className="mb-5 flex items-center gap-4">
          <span className="font-mono text-xs text-muted-foreground">
            {number}
          </span>

          <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {project.category}
          </span>
        </div>

        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
          {project.title}
        </h3>

        <p className="mt-4 max-w-md leading-7 text-muted-foreground">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project links */}
        {(project.liveUrl && project.liveUrl !== "#" ||
          project.githubUrl && project.githubUrl !== "#") && (
          <div className="mt-6 flex flex-wrap gap-5">
            {project.liveUrl && project.liveUrl !== "#" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-muted-foreground"
              >
                Live Demo
                <ArrowUpRight className="size-4" />
              </a>
            )}

            {project.githubUrl && project.githubUrl !== "#" && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-muted-foreground"
              >
                GitHub
                <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Problem, Solution and Outcome */}
      <div className="rounded-xl border border-border bg-muted/30 p-5 sm:p-6">
        <div className="space-y-6">

          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Problem
            </p>
            <p className="leading-7">
              {project.problem}
            </p>
          </div>

          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Solution
            </p>
            <p className="leading-7">
              {project.solution}
            </p>
          </div>

          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Outcome
            </p>
            <p className="leading-7">
              {project.outcome}
            </p>
          </div>

        </div>
      </div>

    </article>
  );
}
