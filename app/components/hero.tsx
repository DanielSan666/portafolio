import Image from "next/image"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 lg:px-12">
      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
            Disponible para proyectos
          </div>
          <h2 className="text-5xl lg:text-7xl font-bold mb-6 text-balance">
            Construyendo el futuro digital, una línea de código a la vez
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
            Desarrollador apasionado por crear soluciones web innovadoras que combinan diseño elegante con funcionalidad
            robusta. Especializado en React, Next.js y tecnologías modernas.
          </p>
        </div>

        <div className="relative aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden border border-border/50">
          <Image
            src="/professional-developer-workspace-with-modern-setup.jpg"
            alt="Espacio de trabajo profesional"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        </div>
      </div>
    </section>
  )
}
