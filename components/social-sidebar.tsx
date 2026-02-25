import { Github, Linkedin, Mail, Phone } from "lucide-react"

export function SocialSidebar() {
  return (
    <>
      {/* Left side - Social icons */}
      <div className="fixed bottom-0 left-6 z-40 hidden flex-col items-center gap-6 md:flex lg:left-10">
        <a
          href="https://github.com/miquel06"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-primary"
          aria-label="GitHub"
        >
          <Github size={20} />
        </a>
        <a
          href="https://www.linkedin.com/in/miquel-fontana-vicente-677053353/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-primary"
          aria-label="LinkedIn"
        >
          <Linkedin size={20} />
        </a>
        <a
          href="mailto:miquelfontana08@gmail.com"
          className="text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-primary"
          aria-label="Email"
        >
          <Mail size={20} />
        </a>
        <a
          href="tel:+34677016875"
          className="text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-primary"
          aria-label="Telefono"
        >
          <Phone size={20} />
        </a>
        <div className="h-24 w-px bg-muted-foreground/40" />
      </div>

      {/* Right side - Email */}
      <div className="fixed bottom-0 right-6 z-40 hidden flex-col items-center gap-6 md:flex lg:right-10">
        <a
          href="mailto:miquelfontana08@gmail.com"
          className="font-mono text-xs tracking-widest text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-primary"
          style={{ writingMode: "vertical-rl" }}
        >
          miquelfontana08@gmail.com
        </a>
        <div className="h-24 w-px bg-muted-foreground/40" />
      </div>
    </>
  )
}
