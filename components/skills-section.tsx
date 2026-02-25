"use client"

import { useEffect, useRef, useState } from "react"
import {
  Monitor,
  Database,
  Code,
  FileCode,
  GitBranch,
  PaintBucket,
  Briefcase,
  Sparkles,
} from "lucide-react"
import type { ReactNode } from "react"

interface SkillCategory {
  title: string
  icon: ReactNode
  items: string[]
}

const skillCategories: SkillCategory[] = [
  {
    title: "Sistemas Informaticos",
    icon: <Monitor size={20} />,
    items: ["Linux", "Windows Server", "VirtualBox"],
  },
  {
    title: "Bases de Datos",
    icon: <Database size={20} />,
    items: ["MySQL", "PostgreSQL", "DBeaver"],
  },
  {
    title: "Programacion",
    icon: <Code size={20} />,
    items: ["Python", "C", "C#"],
  },
  {
    title: "Lenguaje de Marcas",
    icon: <FileCode size={20} />,
    items: ["HTML", "CSS", "JSON"],
  },
  {
    title: "Entornos de Desarrollo",
    icon: <GitBranch size={20} />,
    items: ["Git", "GitHub"],
  },
  {
    title: "Diseno y Frameworks",
    icon: <PaintBucket size={20} />,
    items: ["Figma", "React", "Node.js", "WordPress"],
  },
  {
    title: "Gestion Empresarial",
    icon: <Briefcase size={20} />,
    items: ["Odoo"],
  },
  {
    title: "Otros",
    icon: <Sparkles size={20} />,
    items: ["IA", "Vercel"],
  },
]

export function SkillsSection() {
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
      id="skills"
      ref={ref}
      className="mx-auto max-w-4xl px-6 py-24 md:py-32"
    >
      <h2
        className={`flex items-center gap-4 text-2xl font-bold text-foreground transition-all duration-700 md:text-3xl ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <span className="font-mono text-lg text-primary md:text-xl">04.</span>
        Tecnologias y Herramientas
        <span className="h-px flex-1 bg-border" />
      </h2>

      <p
        className={`mt-4 max-w-2xl text-muted-foreground leading-relaxed transition-all duration-700 delay-100 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        Asignaturas y tecnologias cursadas en el CFGS de Desarrollo de
        Aplicaciones Multiplataforma (Grado Superior).
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skillCategories.map((category, catIndex) => (
          <div
            key={category.title}
            className={`group rounded-lg border border-border/60 bg-card/50 p-5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:bg-card/70 hover:shadow-lg hover:shadow-primary/5 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: `${200 + catIndex * 80}ms` }}
          >
            <div className="flex items-center gap-3">
              <div className="text-primary">{category.icon}</div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
                {category.title}
              </h3>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary transition-colors group-hover:bg-primary/15"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
