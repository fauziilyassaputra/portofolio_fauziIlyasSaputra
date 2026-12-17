import { TIMELINE } from "@/data/site-config";
import { Award, GraduationCap } from "lucide-react";

const TYPE_ICON = {
  education: GraduationCap,
  training: Award,
};

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b-2 border-foreground bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 flex items-center gap-3">
          <span className="h-px w-10 bg-primary" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            03 // Experience
          </span>
        </div>
        <h2 className="mb-12 font-heading text-3xl font-bold uppercase tracking-tight sm:text-4xl">
          Pendidikan & Pelatihan
        </h2>
        <div className="relative space-y-10 border-1-2 border-border pl-8 sm:pl-10">
          {TIMELINE.map((item, index) => {
            const Icon = TYPE_ICON[item.type];
            return (
              <div key={index} className="relative">
                <span className="absolute -left-10.25 top-1 flex h-6 w-6 items-center justify-center border-2 border-foreground bg-primary sm:-left-12.25">
                  <Icon className="h-3.5 w-3.5 text-primary-foreground" />
                </span>

                <span className="font-mono text-xs uppercase tracking-widest text-primary">
                  {item.period}
                </span>
                <h3 className="mt-1 font-heading text-lg font-bold uppercase tracking-tight sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs uppercase tracking-wide text-muted-foreground">
                  {item.subtitle}
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/80">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
