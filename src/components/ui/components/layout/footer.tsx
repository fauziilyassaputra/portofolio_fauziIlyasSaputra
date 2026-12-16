import { SOCIAL_LINKS } from "@/data/nav";
import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../../shared/brand-icon";

export function Footer() {
  return (
    <footer className="border-t-2 border-foreground bg-foreground">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="hazard-stripe mb-8 h-1 w-24" />

        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-heading text-lg font-semibold uppercase">
              Fauzi Ilyas Saputra
            </p>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Fullstack Web Developer
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="nooper noreferrer"
              className="rounded-none border border-border p-2 transition-colors hover:border-primary hover:text-primary"
              aria-label="GitHub"
            >
              <GithubIcon className="h-4 w-4" />
            </Link>
            <Link
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="nooper noreferrer"
              className="rounded-none border border-border p-2 transition-colors hover:border-primary hover:text-primary"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="h-4 w-4" />
            </Link>
            <Link
              href={SOCIAL_LINKS.email}
              target="_blank"
              rel="nooper noreferrer"
              className="rounded-none border border-border p-2 transition-colors hover:border-primary hover:text-primary"
              aria-label="email"
            >
              <Mail className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <p>@ 2026 Fauzi Ilyas Saputra = Built with Next.js & Tailwind CSS</p>
      </div>
    </footer>
  );
}
