import { Github, Linkedin, Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/50 bg-background/40 px-6 py-8 backdrop-blur-sm">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4">
        {/* Social Icons */}
        <div className="flex items-center gap-5 md:hidden">
          <a
            href="https://github.com/miquel06"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/miquel-fontana-vicente-677053353/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:miquelfontana08@gmail.com"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
          <a
            href="tel:+34677016875"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Telefono"
          >
            <Phone size={18} />
          </a>
        </div>

        <p className="text-center font-mono text-xs text-muted-foreground">
          Diseñado y construido por{" "}
          <a
            href="https://www.linkedin.com/in/miquel-fontana-vicente-677053353/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary transition-colors hover:text-primary/80"
          >
            Miquel Fontana Vicente
          </a>
        </p>

        <p className="font-mono text-xs text-muted-foreground/60">
          Hecho con Next.js, Tailwind CSS y desplegado en Vercel
        </p>
      </div>
    </footer>
  )
}
