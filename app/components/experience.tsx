import { Card } from "@/components/ui/card";

const experiences = [
    {
    period: "2024-PRESENTE",
    role: "Desarrollador Full Stack",
    description: "Trabajando en el desarrollo de aplicaciones moviles usando Flutter y firebase, implementando nuevas funcionalidades y optimizando el rendimiento.",
    technologies: ["Flutter", "Dart", "Firebase"],
    },
    {
    period: "2023-2024",
    role: "Desarrollador Frontend",
    description: "Desarrollo interfaces de usuario responsivas y optimizadas para aplicaciones web utilizando Python y Django.",
    technologies: ["Python", "Django", "HTML", "CSS"],
    },
    {
    period: "2022-2023",
    role: "Desarrollador Junior",
    description: "Colaboré en el desarrollo de aplicaciones web, implementando funcionalidades y corrigiendo errores bajo la supervisión de desarrolladores senior.",
    technologies: ["JavaScript", "React", "Node.js"],
    }
]

export function Experience() {
  return (
    <section id="experience" className="min-h-screen px-6 lg:px-12 py-20">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-sm font-medium text-primary mb-4">EXPERIENCIA</h3>
        <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-balance">Mi trayectoria profesional</h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className="p-6 lg:p-8 hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="lg:w-48 flex-shrink-0">
                  <p className="text-sm text-primary font-medium">{exp.period}</p>
                </div>
                <div className="flex-1">
                  <h4 className="text-2xl font-semibold mb-1">{exp.role}</h4>
                  <p className="text-muted-foreground mb-4 leading-relaxed text-pretty">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}