import { PROJECT } from "@/data/project";
import { ProjectCard } from "../shared/project-card";

export function Projects() {
  return (
    <section
      id="projects"
      className="border-b-2 border-foreground bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 flex items-center gap-3">
          <span className="h-px w-10 bg-primary" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            02 // Projects
          </span>
        </div>

        <h2 className="mb-12 font-heading text-3xl font-bold uppercase tracking-tight sm:text-4xl">
          Proyek Terpilih
        </h2>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECT.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
