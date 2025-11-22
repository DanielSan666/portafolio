import { Code2, Palette, Rocket } from "lucide-react"
import { Card } from "@/components/ui/card"

const skills = [
  {
    icon: Code2,
    title: "Desarrollo",
    description: "Experiencia en React, Next.js, TypeScript, Node.js, Python y bases de datos modernas.",
  },
  {
    icon: Palette,
    title: "Diseño",
    description: "Creación de interfaces intuitivas con Tailwind CSS y principios de UX/UI.",
  },
  {
    icon: Rocket,
    title: "Optimización",
    description: "Enfoque en rendimiento y mejores prácticas para aplicaciones escalables.",
  },
]

export function About() {
  return (
    <section id="about" className="min-h-screen px-6 lg:px-12 py-20">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-sm font-medium text-primary mb-4">SOBRE MÍ</h3>
        <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-balance">Transformando ideas en realidad</h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-3xl leading-relaxed text-pretty">
          Soy un desarrollador full stack con más de 3 años de experiencia creando aplicaciones web modernas. Me
          apasiona resolver problemas complejos y crear experiencias de usuario excepcionales que marquen la diferencia.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <Card key={skill.title} className="p-6 hover:border-primary transition-colors">
              <skill.icon className="h-10 w-10 text-primary mb-4" />
              <h4 className="text-xl font-semibold mb-2">{skill.title}</h4>
              <p className="text-muted-foreground leading-relaxed text-pretty">{skill.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
