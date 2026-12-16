import { SITE_CONFIG } from "@/data/site-config";
import { Button } from "../../button";
import Link from "next/link";
import { ArrowRight, FileDown } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section
      id="home"
      className="grid-bg relative flex min-h-screen items-center overflow-hidden border-b-2 border-foreground pt-16"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 md:grid-cols-[1.2fr_0.8fr] md:px-6">
        <div className="order-2 md:order-1">
          <div className="md-6 flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="font-mono text-xs uppercase  tracking-[0.2em] text-primary">
              00 // {SITE_CONFIG.role}
            </span>
          </div>
          <h1 className="font-heading text-4xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {SITE_CONFIG.name}
          </h1>
          <p className="mt-6 max-w-xl font-heading text-xl font-medium text-foreground/90 sm:text-2xl">
            {SITE_CONFIG.tagline}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {SITE_CONFIG.heroDescription}
          </p>
          <div className="mt-8 flex flex-wrap">
            <Button
              size="lg"
              nativeButton={false}
              className="clip-corner rounded-none font-mono text-xs uppercase tracking-wider"
              render={
                <Link href="#projects">
                  Lihat Proyek
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              }
            ></Button>
            <Button
              variant="outline"
              size="lg"
              nativeButton={false}
              className="rounded-none border-2 font-mono text-xs border- uppercase tracking-wider hover:bg-foreground hover:text-background"
              render={
                <Link
                  href={SITE_CONFIG.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileDown className="mr-2 h-4 w-4" />
                  Unduh CV
                </Link>
              }
            ></Button>
          </div>
          <div className="hazard-stripe mt-10 h-1.5 w-32" />
        </div>
        {/*  photo */}
        <div className="order-1 flex justify-center md:order-2 md:justify-end">
          <div className="relative">
            <div className="clip-corner relative h-64 w-64 overflow-hidden border-2 border-foreground bg-secondary sm:h-80 sm:w-80">
              <Image
                src={SITE_CONFIG.profileImage}
                alt={SITE_CONFIG.name}
                fill
                priority
                className="object-cover grayscale-20"
                sizes="(max-width: 640px) 256px, 320px"
              />
            </div>

            <div className="absolute -bottom-4 -left-4 border-2 border-foreground bg-primary px-3 py-1.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                Status: Available
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
