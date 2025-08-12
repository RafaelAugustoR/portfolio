import { PROFILE } from "@/constants/profile";

const About = () => {
  return (
    <section id="sobre" className="section">
      <div className="container-responsive">
        <h2 className="font-display text-3xl md:text-4xl mb-4">Sobre mim</h2>
        <div className="space-y-4 text-base leading-relaxed text-muted-foreground max-w-3xl">
          <p>
            Olá! Sou o Rafael, desenvolvedor Back-end com foco em automações — RPA, integrações
            e orquestração de fluxos (n8n). Gosto de construir serviços confiáveis, com filas,
            idempotência e boa observabilidade.
          </p>
          <p>
            Formação: técnico em informática e cursando Sistemas de Informação. Interesses:
            sistemas distribuídos, scraping/extração de dados, integrações com APIs, mensageria
            e infra conteinerizada.
          </p>
          <p>
            O que busco: oportunidades de trabalho (CLT/PJ), freelas e desafios que gerem impacto
            real.
          </p>
          <p className="pt-2">
            Vamos conversar? <a className="story-link" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a> ·{" "}
            <a className="story-link" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> ·{" "}
            <a className="story-link" href={`mailto:${PROFILE.email}`}>E-mail profissional</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
