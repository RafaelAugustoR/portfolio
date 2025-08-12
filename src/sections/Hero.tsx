import { Button } from "@/components/ui/button";
import { Github, Linkedin } from "lucide-react";

const AVATAR_URL = "https://avatars.githubusercontent.com/u/143976925?v=4";

const Hero = () => {
  return (
    <header className="relative overflow-hidden">
      <div className="container-responsive section">
        <div className="grid md:grid-cols-2 items-center gap-10">
          <div className="text-left animate-fade-in">
            <p className="mb-3 text-sm text-muted-foreground">Olá, eu sou</p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight mb-4">
              Rafael Augusto
              <span className="block text-lg md:text-xl font-normal text-muted-foreground mt-2">Desenvolvedor Back-end e Automação (RPA, n8n)</span>
            </h1>
            <p className="text-muted-foreground mb-6 max-w-prose">
              Construo serviços e automações confiáveis — APIs, filas, scraping e orquestração de
              fluxos — com foco em performance, resiliência e observabilidade.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#projetos" aria-label="Ver projetos">
                <Button variant="hero" size="lg">Ver Projetos</Button>
              </a>
              <a href="https://github.com/rafaelaugustor" target="_blank" rel="noreferrer" aria-label="GitHub de Rafael">
                <Button variant="outline" size="lg"><Github /> GitHub</Button>
              </a>
              <a href="https://www.linkedin.com/in/rafaelaugustorodrigues/" target="_blank" rel="noreferrer" aria-label="LinkedIn de Rafael">
                <Button variant="ghost" size="lg"><Linkedin /> LinkedIn</Button>
              </a>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <img
              src={AVATAR_URL}
              alt="Foto de perfil de Rafael Augusto, desenvolvedor back-end"
              loading="eager"
              className="w-48 h-48 md:w-64 md:h-64 rounded-full border border-border shadow-glow object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
