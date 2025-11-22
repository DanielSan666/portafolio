import { ExternalLink, Github } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
     {
    title: "Freearmy",
    description:
      "Plataforma completa de administracion ",
    image: "/modern-ecommerce-dashboard.png",
    technologies: ["Next.js", "Nest.js", "MongoDB", "Tailwind"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    title: "Rancho Natera",
    description:
      "Aplicación mobile de gestion de ranchos con comunicacion en tiempo real",
    image: "/task-management-interface.png",
    technologies: ["Flutter", "Firebase", "Dart"],
    github: "https://github.com/DanielSan666/natera",
    demo: "https://demo.com",
  },
  {
    title: "Colorines",
    description:
      "Sistema de gestión de contenido personalizado para portafolios creativos con editor visual y optimización SEO.",
    image: "/assets/colorines.jpeg",
    technologies: ["Python, Django, MySql"],
    github: "https://github.com/DanielSan666/colorines",
    demo: "https://colorinesmx.vercel.app/",
  }
]

export function Projects() {
  return (
    <section id="projects" className="min-h-screen px-6 lg:px-12 py-20">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-sm font-medium text-primary mb-4">PROYECTOS</h3>
        <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-balance">Trabajos destacados</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/5 group"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h4 className="text-2xl font-semibold mb-2">{project.title}</h4>
                <p className="text-muted-foreground mb-4 leading-relaxed text-pretty">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Código
                    </a>
                  </Button>
                  <Button size="sm" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}