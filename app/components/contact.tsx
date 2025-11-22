"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica para enviar el formulario
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="min-h-screen px-6 lg:px-12 py-20">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-sm font-medium text-primary mb-4">CONTACTO</h3>
        <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-balance">Trabajemos juntos</h2>
        <p className="text-lg text-muted-foreground mb-12 leading-relaxed text-pretty">
          ¿Tienes un proyecto en mente? Me encantaría escuchar tus ideas y ayudarte a hacerlas realidad. No dudes en
          contactarme.
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Nombre
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Tu nombre"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Mensaje
                </label>
                <Textarea
                  id="message"
                  placeholder="Cuéntame sobre tu proyecto..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                <Send className="h-4 w-4 mr-2" />
                Enviar mensaje
              </Button>
            </form>
          </Card>

          <div className="space-y-6">
            <Card className="p-6">
              <Mail className="h-8 w-8 text-primary mb-4" />
              <h4 className="text-xl font-semibold mb-2">Email</h4>
              <p className="text-muted-foreground">daniel.sanchez170298@gmail.com</p>
            </Card>

            <Card className="p-6 bg-primary/5 border-primary/20">
              <h4 className="text-xl font-semibold mb-2">¿Prefieres una llamada?</h4>
              <p className="text-muted-foreground mb-4 leading-relaxed text-pretty">
                También puedes agendar una videollamada para discutir tu proyecto en detalle.
              </p>
              <Button variant="outline">Agendar llamada</Button>
            </Card>
          </div>
        </div>

        <div className="mt-20 text-center text-muted-foreground">
          <p>© 2025 Daniel Sanchez. Todos los derechos reservados.</p>
        </div>
      </div>
    </section>
  )
}
