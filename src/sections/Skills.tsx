import { Badge } from "@/components/ui/badge";
import { Boxes, Database, Server } from "lucide-react";

const skills = [
  { name: "Node.js", icon: Server },
  { name: "Python", icon: Boxes },
  { name: "n8n", icon: Boxes },
  { name: "RPA / Scraping", icon: Boxes },
  { name: "Playwright", icon: Boxes },
  { name: "PostgreSQL", icon: Database },
  { name: "Redis / Filas", icon: Database },
  { name: "Docker", icon: Boxes },
];

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container-responsive">
        <h2 className="font-display text-3xl md:text-4xl mb-6">Habilidades</h2>
        <div className="flex flex-wrap gap-3">
          {skills.map(({ name, icon: Icon }) => (
            <Badge key={name} variant="secondary" className="text-sm px-3 py-1">
              <Icon className="mr-2 h-4 w-4" /> {name}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
