import { Footer } from "@/components/ui/components/layout/footer";
import { Navbar } from "@/components/ui/components/layout/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section id="home" className="min-h-screen">
          {/* Hero */}
        </section>
        <section id="about" className="min-h-screen">
          {/* About */}
        </section>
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
