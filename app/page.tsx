import { Navigation } from "@/components/ui/navigation"
import { About } from "./components/about"
import { Contact } from "./components/contact"
import { Experience } from "./components/experience"
import { Hero } from "./components/hero"
import { Projects } from "./components/projects"


export default function Home() {
  return (
    <div className="flex min-h-screen">
      <Navigation />
      <main className="flex-1 lg:ml-80">
        <Hero />
       <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}
