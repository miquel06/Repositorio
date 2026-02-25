"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink } from "lucide-react"

const experiences = [
  {
    title: "Desarrollador Web",
    company: "Anuart SL",
    companyUrl: "#",
    period: "2025 - Presente",
    duration: "5 meses",
    description: [
      "Desarrollo y mantenimiento de sitios web utilizando HTML y CSS.",
      "Creacion y gestion de sitios web con WordPress, incluyendo personalizacion de temas y plugins.",
      "Colaboracion con el equipo de desarrollo para disenar e implementar soluciones web.",
      "Familiarizacion con el entorno profesional y metodologias de trabajo en equipo.",
    ],
    technologies: [
      "HTML",
      "CSS",
      "WordPress",
    ],
  },
  {
    title: "Estudiante de DAM",
    company: "CFGS Desarrollo de Aplicaciones Multiplataforma",
    period: "2024 - Presente",
    duration: "2o curso (Grado Superior)",
    description: [
      "Formacion integral en desarrollo de aplicaciones para multiples plataformas.",
      "Modulos de Sistemas Informaticos, Bases de Datos, Programacion, Lenguaje de Marcas y Entornos de Desarrollo.",
      "Practicas profesionales completadas con exito en empresa del sector tecnologico.",
      "Aprendizaje de patrones de diseno, estructuras de datos y buenas practicas de desarrollo.",
      "Uso de herramientas como Figma, React, Node.js, Odoo y sistemas de control de versiones con Git.",
    ],
    technologies: [
      "Python",
      "C",
      "C#",
      "MySQL",
      "PostgreSQL",
      "Linux",
      "Git",
      "Odoo",
      "React",
    ],
  },
]

export function ExperienceSection() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [activeTab, setActiveTab] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const active = experiences[activeTab]

  return (
    <section
      id="experience"
      ref={ref}
      className="mx-auto max-w-4xl px-6 py-24 md:py-32"
    >
      <h2
        className={`flex items-center gap-4 text-2xl font-bold text-foreground transition-all duration-700 md:text-3xl ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <span className="font-mono text-lg text-primary md:text-xl">02.</span>
        Experiencia
        <span className="h-px flex-1 bg-border" />
      </h2>

      <div
        className={`mt-10 flex flex-col gap-6 md:flex-row md:gap-10 transition-all duration-700 delay-200 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        {/* Tabs */}
        <div className="flex overflow-x-auto border-b border-border md:flex-col md:border-b-0 md:border-l">
          {experiences.map((exp, i) => (
            <button
              key={exp.company}
              onClick={() => setActiveTab(i)}
              className={`whitespace-nowrap px-5 py-3 text-left font-mono text-sm transition-all ${
                activeTab === i
                  ? "border-b-2 border-primary text-primary md:border-b-0 md:border-l-2 md:-ml-px bg-primary/8"
                  : "border-b-2 border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground md:border-b-0 md:border-l-2"
              }`}
            >
              {exp.company.length > 20
                ? exp.company.substring(0, 20) + "..."
                : exp.company}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="min-h-[320px] flex-1">
          <h3 className="text-lg font-medium text-foreground">
            {active.title}{" "}
            <span className="text-primary">
              @{" "}
              {active.companyUrl ? (
                <a
                  href={active.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
                >
                  {active.company}
                  <ExternalLink size={14} />
                </a>
              ) : (
                active.company
              )}
            </span>
          </h3>
          <p className="mt-1 font-mono text-sm text-muted-foreground">
            {active.period} &middot; {active.duration}
          </p>
          <ul className="mt-5 space-y-3">
            {active.description.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
              >
                <span className="mt-1.5 text-primary text-xs">{">"}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {active.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
