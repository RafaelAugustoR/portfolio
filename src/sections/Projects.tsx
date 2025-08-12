import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { Helmet } from "react-helmet-async";

const projects = [
  {
    slug: "flash-work",
    name: "flash-work",
    repoUrl: "https://github.com/rafaelaugustor/flash-work",
    description:
      "Orquestrador de tarefas de curta duração com filas, workers e APIs para integração.",
    challenge:
      "Executar muitos jobs em paralelo com confiabilidade, garantindo idempotência, retries e visibilidade fim-a-fim.",
    techs: ["Node.js", "TypeScript", "Express/Fastify", "Redis (BullMQ)", "PostgreSQL", "Docker", "OpenTelemetry"],
    decisions: [
      "Arquitetura baseada em filas para desacoplar produtores e consumidores",
      "Idempotência por chaves de deduplicação e controle de retries com backoff",
      "Métricas e tracing para identificar gargalos (latência por fila, taxa de erro)",
    ],
    learnings: [
      "Trade-offs entre throughput e consistência ao escalar workers",
      "Importância de contratos claros de payload e versionamento de jobs",
      "Observabilidade acelerando o MTTR em incidentes",
    ],
  },
  {
    slug: "automacao-consultas",
    name: "automacao-consultas",
    repoUrl: "https://github.com/rafaelaugustor/automacao-consultas",
    description:
      "Robô RPA para consultas em portais públicos com scraping resiliente e orquestração via n8n.",
    challenge:
      "Contornar instabilidades dos portais, captchas ocasionais e mudanças de layout mantendo baixa taxa de falhas.",
    techs: ["Python", "Playwright/Selenium", "n8n", "APIs REST", "PostgreSQL", "Docker", "Retry/Backoff"],
    decisions: [
      "Playwright headless com heurísticas de detecção de falha e reexecução",
      "N8n para orquestrar etapas, notificar erros e registrar evidências",
      "Exposição de API para consumo por outros serviços",
    ],
    learnings: [
      "Estratégias anti-fragilidade para scraping em ambientes não determinísticos",
      "Padronização de logs e storage de evidências simplifica suporte",
      "Testes end-to-end capturam quebras de layout cedo",
    ],
  },
] as const;

const Projects = () => {
  const jsonLd = projects.map((p) => ({
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: p.name,
    author: { "@type": "Person", name: "Rafael Augusto" },
    programmingLanguage: p.techs.join(", "),
    codeRepository: p.repoUrl,
    description: p.description,
  }));

  return (
    <section id="projetos" className="section bg-secondary/50">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <div className="container-responsive">
        <h2 className="font-display text-3xl md:text-4xl mb-6">Projetos em destaque</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <Card key={p.slug} className="hover-scale shadow-[var(--shadow-elev)]">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{p.name}</span>
                  <a
                    href={p.repoUrl}
                    className="text-xs text-muted-foreground story-link"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Abrir ${p.name} no GitHub`}
                  >
                    <span className="inline-flex items-center gap-1"><Github className="size-3.5" /> Código</span>
                  </a>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{p.description}</p>

                <div>
                  <h3 className="text-sm font-medium mb-2">Desafio</h3>
                  <p className="text-sm text-muted-foreground">{p.challenge}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Tecnologias</h3>
                  <div className="flex flex-wrap gap-2">
                    {p.techs.map((t) => (
                      <Badge key={t} variant="secondary" className="text-xs px-2 py-0.5">{t}</Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Decisões técnicas</h3>
                  <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                    {p.decisions.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Aprendizados</h3>
                  <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                    {p.learnings.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <a href={p.repoUrl} target="_blank" rel="noreferrer" aria-label={`Abrir ${p.name} no GitHub`}>
                    <Button variant="outline" size="sm">
                      Ver no GitHub <ExternalLink className="ml-2" />
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
