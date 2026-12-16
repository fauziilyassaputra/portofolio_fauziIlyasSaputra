import { SITE_CONFIG, TECH_STACK } from "@/data/site-config";
import { p, span } from "framer-motion/client";

export function About() {
  return (
    <section
      id="about"
      className="border-b-2 border-foreground bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/*  */}
        <div className="mb-12 flex items-center gap-3">
          <span className="h-px w-10 bg-primary" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            01 // About
          </span>
        </div>
        <div className="grid grid-cols-1 gap-16 md:grid-cols-[1fr_1fr]">
          {/* Bio */}
          <div>
            <h2 className="mb-6 font-heading text-3xl font-bold uppercase tracking-tight sm:text-4xl">
              Siapa Saya
            </h2>
            <div className="space-y-4">
              {SITE_CONFIG.bio.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-sm leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Tech Stack
            </h3>
            <div className="space-y-8">
              {TECH_STACK.map((group) => (
                <div key={group.category}>
                  <p className="mb-3 font-heading text-sm font-semibold uppercase tracking-wide text-foreground">
                    / {group.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="border border-border px-3 py-1.5 font-mono text-xs uppercase tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
