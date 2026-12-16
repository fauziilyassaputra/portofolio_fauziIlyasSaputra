import { Footer } from "@/components/ui/components/layout/footer";
import { Navbar } from "@/components/ui/components/layout/navbar";
import { About } from "@/components/ui/components/sections/about";
import { Hero } from "@/components/ui/components/sections/hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <section id="projects" className="min-h-screen">
          {/* Projects */}
        </section>
        <section id="experience" className="min-h-screen">
          {/* Experience */}
        </section>
        <section id="contact" className="min-h-screen">
          {/* Contact */}
        </section>
      </main>
      <Footer />
    </>
  );
}
