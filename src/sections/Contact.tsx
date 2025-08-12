import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/constants/profile";

const Contact = () => {
  return (
    <section id="contato" className="section">
      <div className="container-responsive">
        <div className="rounded-xl border bg-card p-8 text-center shadow-[var(--shadow-elev)]">
          <h2 className="font-display text-3xl md:text-4xl mb-3">Vamos conversar</h2>
          <p className="text-muted-foreground mb-6">Aberto para oportunidades, colaborações e freelas.</p>
          <div className="flex items-center justify-center gap-3">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub de Rafael">
              <Button variant="outline"><Github /> GitHub</Button>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn de Rafael">
              <Button variant="hero"><Linkedin /> Fale comigo</Button>
            </a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Enviar e-mail profissional">
              <Button variant="secondary"><Mail /> E-mail</Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
