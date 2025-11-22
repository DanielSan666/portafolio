import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"




export const metadata: Metadata = {
  title: "Tu Nombre - Desarrollador Full Stack",
  description:
    "Portafolio personal de desarrollador full stack especializado en React, Next.js y tecnologías modernas.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
