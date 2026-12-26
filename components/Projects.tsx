
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";

export default function Projects() {
  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">

        <div className="mb-10 grid gap-6 md:mb-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Selected Work
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Projects built around real problems.
            </h2>
          </div>

          <p className="max-w-lg self-end leading-7 text-muted-foreground md:justify-self-end">
            A selection of websites, applications, and technical
            projects focused on practical solutions and thoughtful
            user experiences.
          </p>
        </div>

        <div>
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={Math.min(index * 0.1, 0.3)}
            >
              <ProjectCard
                project={project}
                number={String(index + 1).padStart(2, "0")}
              />
          </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
