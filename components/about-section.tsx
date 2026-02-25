"use client"

import { useEffect, useRef, useState } from "react"

export function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={ref}
      className="mx-auto max-w-4xl px-6 py-24 md:py-32"
    >
      <h2
        className={`flex items-center gap-4 text-2xl font-bold text-foreground transition-all duration-700 md:text-3xl ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <span className="font-mono text-lg text-primary md:text-xl">01.</span>
        Sobre mi
        <span className="h-px flex-1 bg-border" />
      </h2>

      <div
        className={`mt-8 grid gap-10 md:grid-cols-[3fr_2fr] transition-all duration-700 delay-200 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            Soy un desarrollador de aplicaciones multiplataforma apasionado por
            crear soluciones de software funcionales y atractivas. Actualmente
            estoy cursando{" "}
            <span className="text-foreground font-medium">
              2o de Desarrollo de Aplicaciones Multiplataforma (DAM)
            </span>{" "}
            y ya he completado mis practicas profesionales.
          </p>
          <p>
            He tenido la oportunidad de trabajar durante{" "}
            <span className="text-foreground font-medium">5 meses</span> en{" "}
            <a
              href="#experience"
              className="text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
            >
              Anuart SL
            </a>
            , donde me centre en desarrollo web trabajando con HTML, CSS y
            WordPress, ademas de familiarizarme con el entorno profesional del
            sector tecnologico.
          </p>
          <p>
            Mi objetivo es complementar mis estudios con trabajo por la tarde, y
            una vez finalice el curso, incorporarme a{" "}
            <span className="text-foreground font-medium">
              jornada completa
            </span>{" "}
            para seguir creciendo profesionalmente en el mundo del desarrollo de
            software.
          </p>
          <p>
            Estas son algunas de las tecnologias con las que he trabajado
            durante mis estudios y practicas:
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 font-mono text-sm">
            {[
              "Python / C / C#",
              "HTML / CSS / JSON",
              "MySQL / PostgreSQL",
              "React / Node.js",
              "Linux / Windows Server",
              "Git / GitHub",
              "WordPress / Figma",
              "Odoo / Vercel",
            ].map((tech) => (
              <li key={tech} className="flex items-start gap-2">
                <span className="mt-1.5 text-primary text-xs">{">"}</span>
                <span>{tech}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-start justify-center">
          <div className="group relative">
            <div className="relative overflow-hidden rounded-md">
              <div className="aspect-square w-56 rounded-md bg-secondary/50 backdrop-blur-sm md:w-64">
                <div className="flex h-full w-full items-center justify-center">
                  <div className="text-center">
                    <div className="font-mono text-6xl font-bold text-primary">
                      MF
                    </div>
                    <div className="mt-2 font-mono text-xs text-muted-foreground">
                      DAM Developer
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 rounded-md bg-primary/10 transition-opacity group-hover:opacity-0" />
            </div>
            <div className="absolute -bottom-3 -right-3 h-full w-full rounded-md border-2 border-primary transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>
      </div>
    </section>
  )
}
