import { ExternalLink, PlayCircle } from "lucide-react";
import { GithubIcon } from "./brand-icon";
import { Project } from "@/data/project";
import Image from "next/image";
import { Button } from "../ui/button";
import { line } from "framer-motion/client";
import Link from "next/link";

const LINK_ICON = {
  github: GithubIcon,
  demo: ExternalLink,
  video: PlayCircle,
};

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="group border-2 border-foreground bg-card">
      <div className="relative aspect-video overflow-hidden border-b-2 border-foreground">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px), 100vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-0 top-0 border-b-2 border-r-2 border-foreground bg-primary px-3 py-1">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {project.category}
          </span>
        </div>
        <h3 className="mb-3 font-heading text-xl font-bold uppercase tracking-tight">
          {project.title}
        </h3>
        <p className="mb-4 text-2m leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <ul className="mb-5 space-y-1.5">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex gap-2 text-xs leading-relaxed text-foreground/80"
            >
              <span className="mt-1 text-primary">▸</span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="mb-5 flex flex-wrap gap-2">
          {project.stack.map((tect) => (
            <span
              key={tect}
              className="border border-border px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-muted-foreground"
            >
              {tect}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 border-t border-border pt-5">
          {project.links.map((link) => {
            const Icon = LINK_ICON[link.type];
            return (
              <Button
                key={link.url}
                nativeButton={false}
                variant="outline"
                size="sm"
                className="rounded-none border-border font-mono text-[11px] uppercase tracking-wider hover:border-primary hover:bg-primary hover:text-primary-foreground"
                render={
                  <Link
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="mr-1.5 h-3.5 w-3.5" /> {link.label}
                  </Link>
                }
              />
            );
          })}
        </div>
      </div>
    </article>
  );
}
