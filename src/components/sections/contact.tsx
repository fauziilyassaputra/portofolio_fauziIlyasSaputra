import { SOCIAL_LINKS } from "@/data/nav";
import { ArrowUpRight, Icon, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../shared/brand-icon";
import { Button } from "../ui/button";
import Link from "next/link";

const CONTACT_LINKS = [
  {
    label: "Email",
    value: "fauziilyassaputra@gmail.com",
    href: SOCIAL_LINKS.email,
    Icon: Mail,
  },
  {
    label: "Github",
    value: "https://github.com/fauziilyassaputra",
    href: SOCIAL_LINKS.github,
    Icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/fauzi-ilyas-saputra",
    href: SOCIAL_LINKS.linkedin,
    Icon: LinkedinIcon,
  },
];

export function Contact() {
  return (
    <section id="contact" className="grid-bg relative  py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 flex items-center gap-3">
          <span className="h-px w-10 bg-primary" />
          <span>04 // Contact</span>
        </div>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-heading text-3xl font-bold uppercase leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Mari Membangun
              <br />
              Sesuatu Bersama
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              Terbuka untuk kesempatan magang, proyek freelance, maupun diskusi
              seputar pengembangan web. Hubungi saya lewat kanal di samping.
            </p>
            <Button
              nativeButton={false}
              size="lg"
              className="clip-corner mt-8  rounded-none font-mono text-xs uppercase tracking-wider"
              render={
                <Link href={SOCIAL_LINKS.email}>
                  Kirim Email <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              }
            />
          </div>

          <div className="flex flex-col divide-y-2 divide-border border-2 border-foreground">
            {CONTACT_LINKS.map(({ label, value, href, Icon }) => (
              <Link
                href={href}
                key={label}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 px-5 py-5  transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <div className="flex items-center gap-4">
                  <Icon className="h-4 w-5" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest opacity-70">
                      {label}
                    </p>
                    <p className="font-heading text-sm font-semibold">
                      {value}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
