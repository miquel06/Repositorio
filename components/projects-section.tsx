"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, Github, Folder } from "lucide-react"

interface Project {
  title: string
  description: string
  technologies: string[]
  liveUrl: string
  githubUrl?: string
  featured: boolean
}

const featuredProjects: Project[] = [
  {
    title: "AI Arena - Ollama vs OpenAI",
    description:
      "Plataforma interactiva de debate filosofico entre dos modelos de IA. Un 'filosofo sabio' se enfrenta a un 'esceptico agudo' sobre el futuro de la inteligencia artificial. Sistema de puntuacion y exportacion de conversaciones.",
    technologies: ["React", "Next.js", "OpenAI API", "Ollama", "Vercel"],
    liveUrl: "https://ollamavsopenia.vercel.app/",
    featured: true,
  },
  {
    title: "MikiFace - Reconocimiento Facial",
    description:
      "Aplicacion de reconocimiento facial con interfaz biometrica estilo cyberpunk. Incluye sistema de enrolamiento, autenticacion facial en tiempo real, y base de datos de rostros registrados con coordenadas GPS y grabacion en vivo.",
    technologies: ["Next.js", "Face API", "Canvas API", "WebRTC", "Vercel"],
    liveUrl: "https://face-api-brown.vercel.app/",
    featured: true,
  },
  {
    title: "Cajas de Arte 999",
    description:
      "E-commerce de arte original con cajas sorpresa. Incluye catalogo de productos por categorias (pintura, escultura, fotografia), mapa de artistas por continente, carrito de compras, y sistema de seleccion de tamanos. Diseno completo responsive.",
    technologies: ["React", "Next.js", "E-commerce", "CSS", "Vercel"],
    liveUrl: "https://cajasdearte999-com.vercel.app/",
    featured: true,
  },
]

const otherProjects: Project[] = [
  {
    title: "First Deployment",
    description:
      "Primer proyecto desplegado en Vercel. Aplicacion web que marca el inicio de mi trayectoria en el despliegue de aplicaciones en la nube.",
    technologies: ["Next.js", "React", "Vercel"],
    liveUrl: "https://first-deployment-eosin.vercel.app/",
    featured: false,
  },
]

function FeaturedProjectCard({
  project,
  index,
  visible,
}: {
  project: Project
  index: number
  visible: boolean
}) {
  const isEven = index % 2 === 0

  return (
    <div
      className={`relative transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: `${200 + index * 150}ms` }}
    >
      <div className="group relative overflow-hidden rounded-lg border border-border/60 bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-card/70 hover:shadow-xl hover:shadow-primary/5 md:p-8">
        {/* Project label */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-sm text-primary">
            Proyecto Destacado
          </span>
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
                aria-label={`GitHub - ${project.title}`}
              >
                <Github size={20} />
              </a>
            )}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label={`Ver proyecto - ${project.title}`}
            >
              <ExternalLink size={20} />
            </a>
          </div>
        </div>

        <h3 className="mt-3 text-xl font-bold text-foreground transition-colors group-hover:text-primary md:text-2xl">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.title}
          </a>
        </h3>

        <p className="mt-4 leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Decorative corner */}
        <div
          className={`absolute ${
            isEven ? "right-0 top-0" : "left-0 top-0"
          } h-16 w-16 opacity-5`}
        >
          <div className="h-full w-full bg-primary" />
        </div>
      </div>
    </div>
  )
}

function OtherProjectCard({
  project,
  visible,
  delay,
}: {
  project: Project
  visible: boolean
  delay: number
}) {
  return (
    <div
      className={`group relative flex flex-col rounded-lg border border-border/60 bg-card/50 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:bg-card/70 hover:shadow-lg hover:shadow-primary/5 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between">
        <Folder className="text-primary" size={36} />
        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label={`GitHub - ${project.title}`}
            >
              <Github size={18} />
            </a>
          )}
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label={`Ver proyecto - ${project.title}`}
          >
            <ExternalLink size={18} />
          </a>
        </div>
      </div>

      <h3 className="mt-5 text-lg font-bold text-foreground transition-colors group-hover:text-primary">
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
          {project.title}
        </a>
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="font-mono text-xs text-muted-foreground"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="projects"
      ref={ref}
      className="mx-auto max-w-4xl px-6 py-24 md:py-32"
    >
      <h2
        className={`flex items-center gap-4 text-2xl font-bold text-foreground transition-all duration-700 md:text-3xl ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <span className="font-mono text-lg text-primary md:text-xl">03.</span>
        Proyectos
        <span className="h-px flex-1 bg-border" />
      </h2>

      {/* Featured Projects */}
      <div className="mt-12 space-y-8">
        {featuredProjects.map((project, i) => (
          <FeaturedProjectCard
            key={project.title}
            project={project}
            index={i}
            visible={visible}
          />
        ))}
      </div>

      {/* Other Projects */}
      {otherProjects.length > 0 && (
        <>
          <h3
            className={`mt-20 text-center text-xl font-bold text-foreground transition-all duration-700 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            Otros proyectos
          </h3>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project, i) => (
              <OtherProjectCard
                key={project.title}
                project={project}
                visible={visible}
                delay={600 + i * 100}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
