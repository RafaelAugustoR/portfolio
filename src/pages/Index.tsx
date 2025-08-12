import { Helmet } from "react-helmet-async";
import CursorGlow from "@/components/CursorGlow";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import Skills from "@/sections/Skills";
import Contact from "@/sections/Contact";
import { Button } from "@/components/ui/button";

const Index = () => {
  const siteTitle = "Rafael Augusto | Desenvolvedor Back-end";
  const siteDesc = "Portfólio de Rafael Augusto — projetos, habilidades e contato.";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rafael Augusto",
    jobTitle: "Desenvolvedor Back-end",
    url: "https://github.com/rafaelaugustor",
    sameAs: [
      "https://github.com/rafaelaugustor",
      "https://www.linkedin.com/in/rafaelaugustorodrigues/"
    ]
  };

  return (
    <>
      <Helmet>
        <title>{siteTitle}</title>
        <meta name="description" content={siteDesc} />
        <link rel="canonical" href="/" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <CursorGlow />
      <nav className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b">
        <div className="container-responsive flex items-center justify-between h-14">
          <a href="#" className="font-display text-lg">RA</a>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#sobre" className="story-link">Sobre</a>
            <a href="#projetos" className="story-link">Projetos</a>
            <a href="#skills" className="story-link">Skills</a>
            <a href="#contato" className="story-link">Contato</a>
          </div>
          <a href="#contato" className="md:block hidden">
            <Button variant="hero" size="sm">Contato</Button>
          </a>
        </div>
      </nav>
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="py-10 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Rafael Augusto · Construído com React e Tailwind
      </footer>
    </>
  );
};

export default Index;
