"use client"

import { ArrowDown, Github, Linkedin, Mail, Phone } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6">
      {/* Central glow behind hero text */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(50,110,255,0.12)_0%,rgba(40,90,220,0.04)_40%,transparent_70%)]" />

      <div className="relative mx-auto max-w-3xl">
        <p className="animate-fade-up font-mono text-sm text-primary md:text-base">
          Hola, mi nombre es
        </p>

        <h1 className="animate-fade-up animation-delay-100 mt-4 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="text-balance">Miquel Fontana Vicente.</span>
        </h1>

        <h2 className="animate-fade-up animation-delay-200 mt-2 text-3xl font-bold leading-tight tracking-tight text-muted-foreground sm:text-4xl md:text-5xl lg:text-6xl">
          <span className="text-balance">Construyo aplicaciones multiplataforma.</span>
        </h2>

        <p className="animate-fade-up animation-delay-300 mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Soy un desarrollador de aplicaciones multiplataforma cursando{" "}
          <span className="text-foreground">2o de DAM</span> con{" "}
          <span className="text-foreground">5 meses de experiencia</span> en{" "}
          <a
            href="#experience"
            className="text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
          >
            Anuart SL
          </a>
          , donde trabaje en desarrollo web con HTML, CSS y WordPress.
          Me apasiona crear soluciones de software para multiples plataformas.
        </p>

        {/* Social Links */}
        <div className="animate-fade-up animation-delay-400 mt-8 flex items-center gap-5">
          <a
            href="https://github.com/miquel06"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="GitHub"
          >
            <Github size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/miquel-fontana-vicente-677053353/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="LinkedIn"
          >
            <Linkedin size={22} />
          </a>
          <a
            href="mailto:miquelfontana08@gmail.com"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Email"
          >
            <Mail size={22} />
          </a>
          <a
            href="tel:+34677016875"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Telefono"
          >
            <Phone size={22} />
          </a>
        </div>

        {/* CTA */}
        <div className="animate-fade-up animation-delay-500 mt-10">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md border border-primary px-8 py-3 font-mono text-sm text-primary transition-all hover:bg-primary/10"
          >
            Ver mis proyectos
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="animate-fade-in animation-delay-800 absolute bottom-8 left-1/2 -translate-x-1/2">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
          aria-label="Scroll down"
        >
          <ArrowDown size={18} className="animate-bounce" />
        </a>
      </div>
    </section>
  )
}
