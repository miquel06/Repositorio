"use client"

import { useEffect, useRef, useState } from "react"

export function ContactSection() {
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
      id="contact"
      ref={ref}
      className="mx-auto max-w-2xl px-6 py-24 text-center md:py-32"
    >
      <span
        className={`font-mono text-sm text-primary transition-all duration-700 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        05. Y ahora...
      </span>

      <h2
        className={`mt-4 text-balance text-3xl font-bold text-foreground transition-all duration-700 delay-100 md:text-5xl ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        Contacta conmigo
      </h2>

      <p
        className={`mt-5 text-base leading-relaxed text-muted-foreground transition-all duration-700 delay-200 md:text-lg ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        Estoy buscando activamente oportunidades para complementar mis estudios
        con trabajo por la tarde. Si tienes una oferta, una pregunta o
        simplemente quieres saludar, no dudes en escribirme.
      </p>

      <div
        className={`mt-10 flex flex-col items-center gap-4 transition-all duration-700 delay-300 sm:flex-row sm:justify-center ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <a
          href="mailto:miquelfontana08@gmail.com"
          className="inline-flex items-center gap-2 rounded-md border border-primary px-10 py-4 font-mono text-sm text-primary transition-all hover:bg-primary/10"
        >
          Escríbeme
        </a>
        <a
          href="tel:+34677016875"
          className="inline-flex items-center gap-2 rounded-md border border-border px-10 py-4 font-mono text-sm text-foreground transition-all hover:border-primary hover:text-primary"
        >
          677 016 875
        </a>
      </div>
    </section>
  )
}
