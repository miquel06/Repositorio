"use client"

import { useEffect, useRef, useCallback } from "react"

interface Particle {
  x: number
  y: number
  baseX: number
  baseY: number
  vx: number
  vy: number
  size: number
  color: string
  alpha: number
  alphaDir: number
  pulse: number
  pulseSpeed: number
}

interface Ripple {
  x: number
  y: number
  radius: number
  maxRadius: number
  alpha: number
}

const COLORS = [
  [60, 130, 255],   // blue
  [100, 180, 255],  // light blue
  [70, 100, 220],   // indigo
  [50, 200, 220],   // cyan
  [120, 140, 255],  // periwinkle
]

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const ripplesRef = useRef<Ripple[]>([])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current = { x: e.clientX, y: e.clientY }
  }, [])

  const handleClick = useCallback((e: MouseEvent) => {
    ripplesRef.current.push({
      x: e.clientX,
      y: e.clientY,
      radius: 0,
      maxRadius: 250,
      alpha: 0.4,
    })
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let particles: Particle[] = []
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const createParticle = (w: number, h: number): Particle => {
      const colorArr = COLORS[Math.floor(Math.random() * COLORS.length)]
      const x = Math.random() * w
      const y = Math.random() * h
      return {
        x,
        y,
        baseX: x,
        baseY: y,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2.2 + 0.6,
        color: `${colorArr[0]}, ${colorArr[1]}, ${colorArr[2]}`,
        alpha: Math.random() * 0.6 + 0.15,
        alphaDir: (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 0.008 + 0.002),
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
      }
    }

    const init = () => {
      resize()
      const count = Math.min(
        Math.floor((canvas.width * canvas.height) / 8000),
        180
      )
      particles = Array.from({ length: count }, () =>
        createParticle(canvas.width, canvas.height)
      )
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 130) {
            const avg = (particles[i].alpha + particles[j].alpha) / 2
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(100, 160, 255, ${avg * 0.15 * (1 - dist / 130)})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }

      // Mouse connections
      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      for (let i = 0; i < particles.length; i++) {
        const dx = particles[i].x - mx
        const dy = particles[i].y - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 200) {
          ctx.beginPath()
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(mx, my)
          ctx.strokeStyle = `rgba(100, 190, 255, ${0.25 * (1 - dist / 200)})`
          ctx.lineWidth = 0.8
          ctx.stroke()
        }
      }
    }

    const drawRipples = () => {
      const ripples = ripplesRef.current
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        r.radius += 4
        r.alpha *= 0.97
        ctx.beginPath()
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(100, 180, 255, ${r.alpha})`
        ctx.lineWidth = 1.5
        ctx.stroke()
        if (r.radius > r.maxRadius || r.alpha < 0.01) {
          ripples.splice(i, 1)
        }
      }
    }

    const drawAuroraOrbs = () => {
      const w = canvas.width
      const h = canvas.height

      // Orb 1 - top left, drifting
      const x1 = w * 0.2 + Math.sin(time * 0.0003) * w * 0.08
      const y1 = h * 0.2 + Math.cos(time * 0.0004) * h * 0.06
      const grad1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, w * 0.3)
      grad1.addColorStop(0, "rgba(50, 120, 255, 0.07)")
      grad1.addColorStop(0.5, "rgba(70, 100, 220, 0.03)")
      grad1.addColorStop(1, "transparent")
      ctx.fillStyle = grad1
      ctx.fillRect(0, 0, w, h)

      // Orb 2 - bottom right
      const x2 = w * 0.75 + Math.cos(time * 0.00035) * w * 0.1
      const y2 = h * 0.65 + Math.sin(time * 0.00045) * h * 0.08
      const grad2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, w * 0.35)
      grad2.addColorStop(0, "rgba(40, 180, 220, 0.06)")
      grad2.addColorStop(0.5, "rgba(60, 130, 255, 0.025)")
      grad2.addColorStop(1, "transparent")
      ctx.fillStyle = grad2
      ctx.fillRect(0, 0, w, h)

      // Orb 3 - center, very subtle
      const x3 = w * 0.5 + Math.sin(time * 0.00025) * w * 0.12
      const y3 = h * 0.45 + Math.cos(time * 0.0003) * h * 0.1
      const grad3 = ctx.createRadialGradient(x3, y3, 0, x3, y3, w * 0.25)
      grad3.addColorStop(0, "rgba(100, 140, 255, 0.05)")
      grad3.addColorStop(0.6, "rgba(80, 100, 240, 0.02)")
      grad3.addColorStop(1, "transparent")
      ctx.fillStyle = grad3
      ctx.fillRect(0, 0, w, h)

      // Orb 4 - top right accent
      const x4 = w * 0.85 + Math.cos(time * 0.0002) * w * 0.05
      const y4 = h * 0.1 + Math.sin(time * 0.0003) * h * 0.05
      const grad4 = ctx.createRadialGradient(x4, y4, 0, x4, y4, w * 0.2)
      grad4.addColorStop(0, "rgba(120, 100, 255, 0.05)")
      grad4.addColorStop(1, "transparent")
      ctx.fillStyle = grad4
      ctx.fillRect(0, 0, w, h)
    }

    const animate = () => {
      time++
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw aurora orbs first (behind everything)
      drawAuroraOrbs()

      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      // Update and draw particles
      for (const p of particles) {
        // Mouse interaction: attract gently
        const dx = mx - p.x
        const dy = my - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 250 && dist > 0) {
          const force = (250 - dist) / 250
          p.vx += (dx / dist) * force * 0.015
          p.vy += (dy / dist) * force * 0.015
        }

        // Ripple interaction
        for (const r of ripplesRef.current) {
          const rdx = p.x - r.x
          const rdy = p.y - r.y
          const rDist = Math.sqrt(rdx * rdx + rdy * rdy)
          if (Math.abs(rDist - r.radius) < 40 && rDist > 0) {
            const pushForce = r.alpha * 2
            p.vx += (rdx / rDist) * pushForce
            p.vy += (rdy / rDist) * pushForce
          }
        }

        // Drift back gently to base position
        p.vx += (p.baseX - p.x) * 0.0003
        p.vy += (p.baseY - p.y) * 0.0003

        // Damping
        p.vx *= 0.985
        p.vy *= 0.985

        p.x += p.vx
        p.y += p.vy

        // Pulse alpha
        p.pulse += p.pulseSpeed
        p.alpha += p.alphaDir
        if (p.alpha > 0.75 || p.alpha < 0.1) p.alphaDir *= -1

        const pulseFactor = 1 + Math.sin(p.pulse) * 0.3
        const drawSize = p.size * pulseFactor

        // Glow effect
        ctx.beginPath()
        ctx.arc(p.x, p.y, drawSize * 3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha * 0.08})`
        ctx.fill()

        // Core dot
        ctx.beginPath()
        ctx.arc(p.x, p.y, drawSize, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`
        ctx.fill()

        // Wrap around edges
        if (p.x < -20) p.x = canvas.width + 20
        if (p.x > canvas.width + 20) p.x = -20
        if (p.y < -20) p.y = canvas.height + 20
        if (p.y > canvas.height + 20) p.y = -20
      }

      drawConnections()
      drawRipples()

      // Mouse glow cursor
      if (mx > 0 && my > 0) {
        const glow = ctx.createRadialGradient(mx, my, 0, mx, my, 120)
        glow.addColorStop(0, "rgba(80, 160, 255, 0.06)")
        glow.addColorStop(0.5, "rgba(60, 130, 255, 0.02)")
        glow.addColorStop(1, "transparent")
        ctx.fillStyle = glow
        ctx.fillRect(mx - 120, my - 120, 240, 240)
      }

      animationId = requestAnimationFrame(animate)
    }

    init()
    animate()

    window.addEventListener("resize", init)
    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("click", handleClick)

    return () => {
      window.removeEventListener("resize", init)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("click", handleClick)
      cancelAnimationFrame(animationId)
    }
  }, [handleMouseMove, handleClick])

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {/* Canvas for particles + orbs + interactions */}
      <canvas
        ref={canvasRef}
        className="pointer-events-auto absolute inset-0 h-full w-full"
      />

      {/* Subtle noise texture overlay for depth */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Vignette for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(8,10,25,0.6)_100%)]" />
    </div>
  )
}
