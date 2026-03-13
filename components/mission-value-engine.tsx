"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { Microscope, Zap, Shield, Search, ChevronRight } from "lucide-react"

// Epic Flux Capacitor with advanced particle physics and energy systems
function FluxCapacitor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0, active: false })
  const [intensity, setIntensity] = useState(1)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    // High DPI support
    const dpr = window.devicePixelRatio || 1
    const size = 380
    canvas.width = size * dpr
    canvas.height = size * dpr
    canvas.style.width = `${size}px`
    canvas.style.height = `${size}px`
    ctx.scale(dpr, dpr)

    let animationId: number
    let time = 0

    // Particle systems
    interface Particle {
      x: number
      y: number
      vx: number
      vy: number
      life: number
      maxLife: number
      size: number
      hue: number
      type: "spark" | "energy" | "orbit"
      angle?: number
      radius?: number
      speed?: number
    }

    const particles: Particle[] = []
    const maxParticles = 150

    // Energy beam state
    const beams = [
      { angle: -Math.PI / 2, power: 0, targetPower: 1 },
      { angle: Math.PI / 2, power: 0, targetPower: 1 },
      { angle: 0, power: 0, targetPower: 1 },
      { angle: Math.PI, power: 0, targetPower: 1 },
      { angle: -Math.PI / 4, power: 0, targetPower: 0.7 },
      { angle: Math.PI / 4, power: 0, targetPower: 0.7 },
      { angle: -3 * Math.PI / 4, power: 0, targetPower: 0.7 },
      { angle: 3 * Math.PI / 4, power: 0, targetPower: 0.7 },
    ]

    // Ring configurations
    const rings = [
      { radius: 55, speed: 0.8, segments: 8, width: 3, glow: 15 },
      { radius: 75, speed: -0.5, segments: 12, width: 2, glow: 12 },
      { radius: 95, speed: 0.35, segments: 16, width: 2, glow: 10 },
      { radius: 115, speed: -0.25, segments: 20, width: 1.5, glow: 8 },
      { radius: 135, speed: 0.15, segments: 24, width: 1, glow: 6 },
    ]

    const cx = size / 2
    const cy = size / 2

    const createParticle = (type: Particle["type"]) => {
      if (particles.length >= maxParticles) return

      if (type === "spark") {
        const angle = Math.random() * Math.PI * 2
        const dist = 20 + Math.random() * 30
        particles.push({
          x: cx + Math.cos(angle) * dist,
          y: cy + Math.sin(angle) * dist,
          vx: Math.cos(angle) * (2 + Math.random() * 4),
          vy: Math.sin(angle) * (2 + Math.random() * 4),
          life: 1,
          maxLife: 40 + Math.random() * 40,
          size: 1 + Math.random() * 2.5,
          hue: 150 + Math.random() * 30,
          type,
        })
      } else if (type === "energy") {
        const angle = Math.random() * Math.PI * 2
        particles.push({
          x: cx + Math.cos(angle) * 140,
          y: cy + Math.sin(angle) * 140,
          vx: -Math.cos(angle) * (1 + Math.random() * 2),
          vy: -Math.sin(angle) * (1 + Math.random() * 2),
          life: 1,
          maxLife: 80 + Math.random() * 40,
          size: 2 + Math.random() * 3,
          hue: 170 + Math.random() * 20,
          type,
        })
      } else if (type === "orbit") {
        const ringIdx = Math.floor(Math.random() * rings.length)
        particles.push({
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          life: 1,
          maxLife: 200 + Math.random() * 100,
          size: 2 + Math.random() * 2,
          hue: 160 + Math.random() * 40,
          type,
          angle: Math.random() * Math.PI * 2,
          radius: rings[ringIdx].radius,
          speed: rings[ringIdx].speed * (0.8 + Math.random() * 0.4),
        })
      }
    }

    // Initialize orbit particles
    for (let i = 0; i < 25; i++) {
      createParticle("orbit")
    }

    const draw = () => {
      const mult = mouseRef.current.active ? 1.8 : 1
      time += 0.016 * mult

      // Clear with fade for trail effect
      ctx.fillStyle = "rgba(10, 31, 26, 0.15)"
      ctx.fillRect(0, 0, size, size)

      // === OUTER ATMOSPHERE ===
      const atmosGrad = ctx.createRadialGradient(cx, cy, 80, cx, cy, 190)
      atmosGrad.addColorStop(0, "rgba(16, 185, 129, 0.08)")
      atmosGrad.addColorStop(0.5, "rgba(6, 182, 212, 0.04)")
      atmosGrad.addColorStop(1, "transparent")
      ctx.fillStyle = atmosGrad
      ctx.fillRect(0, 0, size, size)

      // === ENERGY BEAMS ===
      beams.forEach((beam, i) => {
        beam.power += (beam.targetPower - beam.power) * 0.02
        const pulsePhase = Math.sin(time * 2.5 + i * 0.7) * 0.3 + 0.7
        const beamLength = (100 + i * 8) * beam.power * pulsePhase

        // Beam glow layers (outer to inner)
        for (let g = 4; g >= 0; g--) {
          const glowWidth = 25 - g * 4
          const alpha = 0.04 * (5 - g) * beam.power * pulsePhase

          ctx.beginPath()
          ctx.moveTo(cx, cy)
          ctx.lineTo(
            cx + Math.cos(beam.angle) * beamLength,
            cy + Math.sin(beam.angle) * beamLength
          )
          ctx.strokeStyle = `rgba(52, 211, 153, ${alpha})`
          ctx.lineWidth = glowWidth
          ctx.lineCap = "round"
          ctx.stroke()
        }

        // Core beam with gradient
        const beamGrad = ctx.createLinearGradient(
          cx, cy,
          cx + Math.cos(beam.angle) * beamLength,
          cy + Math.sin(beam.angle) * beamLength
        )
        beamGrad.addColorStop(0, `rgba(236, 253, 245, ${0.9 * beam.power})`)
        beamGrad.addColorStop(0.3, `rgba(110, 231, 183, ${0.7 * beam.power})`)
        beamGrad.addColorStop(0.7, `rgba(52, 211, 153, ${0.4 * beam.power})`)
        beamGrad.addColorStop(1, "transparent")

        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(
          cx + Math.cos(beam.angle) * beamLength,
          cy + Math.sin(beam.angle) * beamLength
        )
        ctx.strokeStyle = beamGrad
        ctx.lineWidth = 3
        ctx.stroke()

        // Beam end sparkle
        if (Math.random() > 0.7) {
          const endX = cx + Math.cos(beam.angle) * beamLength
          const endY = cy + Math.sin(beam.angle) * beamLength
          const sparkGrad = ctx.createRadialGradient(endX, endY, 0, endX, endY, 8)
          sparkGrad.addColorStop(0, `rgba(255, 255, 255, ${0.8 * pulsePhase})`)
          sparkGrad.addColorStop(0.5, `rgba(167, 243, 208, ${0.4 * pulsePhase})`)
          sparkGrad.addColorStop(1, "transparent")
          ctx.fillStyle = sparkGrad
          ctx.fillRect(endX - 8, endY - 8, 16, 16)
        }
      })

      // === ROTATING RINGS ===
      rings.forEach((ring, ri) => {
        const rotation = time * ring.speed
        
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(rotation)

        // Ring arc with varying opacity
        const segments = ring.segments
        for (let s = 0; s < segments; s++) {
          const startAngle = (s / segments) * Math.PI * 2
          const endAngle = ((s + 0.7) / segments) * Math.PI * 2
          const segmentAlpha = 0.15 + 0.15 * Math.sin(time * 3 + s + ri)

          // Ring glow
          ctx.beginPath()
          ctx.arc(0, 0, ring.radius, startAngle, endAngle)
          ctx.strokeStyle = `rgba(52, 211, 153, ${segmentAlpha * 0.5})`
          ctx.lineWidth = ring.width + ring.glow
          ctx.lineCap = "round"
          ctx.stroke()

          // Ring core
          ctx.beginPath()
          ctx.arc(0, 0, ring.radius, startAngle, endAngle)
          ctx.strokeStyle = `rgba(110, 231, 183, ${segmentAlpha})`
          ctx.lineWidth = ring.width
          ctx.stroke()
        }

        // Energy nodes on ring
        const nodeCount = Math.floor(ring.segments / 3)
        for (let n = 0; n < nodeCount; n++) {
          const nodeAngle = (n / nodeCount) * Math.PI * 2
          const nx = Math.cos(nodeAngle) * ring.radius
          const ny = Math.sin(nodeAngle) * ring.radius
          const pulse = 0.5 + 0.5 * Math.sin(time * 4 + n * 2 + ri)
          const nodeSize = (2 + ri * 0.3) * pulse

          // Node glow
          const nodeGlow = ctx.createRadialGradient(nx, ny, 0, nx, ny, nodeSize * 4)
          nodeGlow.addColorStop(0, `rgba(167, 243, 208, ${0.8 * pulse})`)
          nodeGlow.addColorStop(0.5, `rgba(52, 211, 153, ${0.3 * pulse})`)
          nodeGlow.addColorStop(1, "transparent")
          ctx.fillStyle = nodeGlow
          ctx.fillRect(nx - nodeSize * 4, ny - nodeSize * 4, nodeSize * 8, nodeSize * 8)

          // Node core
          ctx.beginPath()
          ctx.arc(nx, ny, nodeSize, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 255, 255, ${0.9 * pulse})`
          ctx.fill()
        }

        ctx.restore()
      })

      // === PARTICLES ===
      // Spawn new particles
      if (Math.random() > 0.85) createParticle("spark")
      if (Math.random() > 0.92) createParticle("energy")
      if (Math.random() > 0.98 && particles.filter(p => p.type === "orbit").length < 30) {
        createParticle("orbit")
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.life--

        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }

        const lifeRatio = p.life / p.maxLife

        if (p.type === "orbit" && p.angle !== undefined && p.radius !== undefined && p.speed !== undefined) {
          p.angle += p.speed * 0.02 * mult
          p.x = cx + Math.cos(p.angle) * p.radius
          p.y = cy + Math.sin(p.angle) * p.radius

          // Draw trail
          for (let t = 0; t < 6; t++) {
            const trailAngle = p.angle - t * 0.05 * p.speed
            const tx = cx + Math.cos(trailAngle) * p.radius
            const ty = cy + Math.sin(trailAngle) * p.radius
            const trailAlpha = lifeRatio * (1 - t / 6) * 0.6

            ctx.beginPath()
            ctx.arc(tx, ty, p.size * (1 - t / 8), 0, Math.PI * 2)
            ctx.fillStyle = `hsla(${p.hue}, 70%, 70%, ${trailAlpha})`
            ctx.fill()
          }
        } else {
          p.x += p.vx
          p.y += p.vy
          p.vx *= 0.98
          p.vy *= 0.98
        }

        // Draw particle with glow
        const pGlow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3)
        pGlow.addColorStop(0, `hsla(${p.hue}, 80%, 75%, ${lifeRatio * 0.9})`)
        pGlow.addColorStop(0.5, `hsla(${p.hue}, 70%, 60%, ${lifeRatio * 0.4})`)
        pGlow.addColorStop(1, "transparent")
        ctx.fillStyle = pGlow
        ctx.fillRect(p.x - p.size * 3, p.y - p.size * 3, p.size * 6, p.size * 6)

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 50%, 95%, ${lifeRatio})`
        ctx.fill()
      }

      // === CENTRAL CORE ===
      // Outer energy shell
      const shellPulse = 0.8 + 0.2 * Math.sin(time * 3)
      for (let s = 3; s >= 0; s--) {
        const shellRadius = 45 - s * 8
        const shellGrad = ctx.createRadialGradient(cx, cy, shellRadius * 0.5, cx, cy, shellRadius)
        
        if (s === 3) {
          shellGrad.addColorStop(0, "rgba(16, 185, 129, 0.1)")
          shellGrad.addColorStop(1, "transparent")
        } else if (s === 2) {
          shellGrad.addColorStop(0, `rgba(52, 211, 153, ${0.2 * shellPulse})`)
          shellGrad.addColorStop(1, "transparent")
        } else if (s === 1) {
          shellGrad.addColorStop(0, `rgba(110, 231, 183, ${0.4 * shellPulse})`)
          shellGrad.addColorStop(0.7, `rgba(52, 211, 153, ${0.2 * shellPulse})`)
          shellGrad.addColorStop(1, "transparent")
        } else {
          shellGrad.addColorStop(0, `rgba(236, 253, 245, ${0.95 * shellPulse})`)
          shellGrad.addColorStop(0.3, `rgba(167, 243, 208, ${0.8 * shellPulse})`)
          shellGrad.addColorStop(0.6, `rgba(52, 211, 153, ${0.4 * shellPulse})`)
          shellGrad.addColorStop(1, "transparent")
        }

        ctx.beginPath()
        ctx.arc(cx, cy, shellRadius, 0, Math.PI * 2)
        ctx.fillStyle = shellGrad
        ctx.fill()
      }

      // Inner hexagonal energy pattern
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(time * 0.3)
      
      for (let h = 0; h < 6; h++) {
        const hAngle = (h / 6) * Math.PI * 2
        const hPulse = 0.5 + 0.5 * Math.sin(time * 4 + h)
        
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(Math.cos(hAngle) * 20, Math.sin(hAngle) * 20)
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.4 * hPulse})`
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Mini nodes at hex points
        const hx = Math.cos(hAngle) * 20
        const hy = Math.sin(hAngle) * 20
        ctx.beginPath()
        ctx.arc(hx, hy, 2 * hPulse, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${0.8 * hPulse})`
        ctx.fill()
      }
      ctx.restore()

      // Bright center point
      const centerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 12)
      centerGlow.addColorStop(0, "rgba(255, 255, 255, 1)")
      centerGlow.addColorStop(0.3, "rgba(236, 253, 245, 0.9)")
      centerGlow.addColorStop(0.6, "rgba(167, 243, 208, 0.5)")
      centerGlow.addColorStop(1, "transparent")
      ctx.fillStyle = centerGlow
      ctx.beginPath()
      ctx.arc(cx, cy, 12, 0, Math.PI * 2)
      ctx.fill()

      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => cancelAnimationFrame(animationId)
  }, [])

  const handleMouseEnter = useCallback(() => {
    mouseRef.current.active = true
    setIntensity(1.5)
  }, [])

  const handleMouseLeave = useCallback(() => {
    mouseRef.current.active = false
    setIntensity(1)
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Layered ambient glows */}
      <div 
        className="absolute w-[320px] h-[320px] rounded-full blur-[100px] transition-opacity duration-700"
        style={{ 
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, rgba(6, 182, 212, 0.15) 50%, transparent 70%)",
          opacity: intensity * 0.7,
        }}
      />
      <div 
        className="absolute w-[200px] h-[200px] rounded-full blur-[60px] animate-pulse"
        style={{ 
          background: "radial-gradient(circle, rgba(52, 211, 153, 0.4) 0%, transparent 70%)",
        }}
      />
      
      <canvas
        ref={canvasRef}
        className="relative z-10"
        style={{ width: 380, height: 380 }}
      />
      
      {/* Center text with glow */}
      <div className="absolute z-20 flex flex-col items-center text-center pointer-events-none select-none">
        <span 
          className="text-[10px] font-black tracking-[0.4em] text-emerald-200/90 uppercase"
          style={{ textShadow: "0 0 10px rgba(167, 243, 208, 0.5)" }}
        >
          Force
        </span>
        <span 
          className="text-xl font-black tracking-[0.15em] text-white uppercase"
          style={{ 
            textShadow: "0 0 20px rgba(52, 211, 153, 0.9), 0 0 40px rgba(52, 211, 153, 0.5), 0 0 60px rgba(52, 211, 153, 0.3)",
          }}
        >
          Multipliers
        </span>
      </div>
    </div>
  )
}

// Animated flowing connection with particles
function EnergyFlow({ className = "", direction = "down" }: { className?: string; direction?: "down" | "up" }) {
  return (
    <div className={`relative flex justify-center ${className}`}>
      <div className="relative w-[2px] h-16 overflow-hidden">
        {/* Base line */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/30 via-emerald-400/50 to-emerald-500/30" />
        
        {/* Animated particles */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute left-1/2 -translate-x-1/2 w-2 h-4 rounded-full"
            style={{
              background: "linear-gradient(to bottom, transparent, rgba(110, 231, 183, 0.9), transparent)",
              animation: `flowParticle${direction === "down" ? "Down" : "Up"} 2s ease-in-out infinite`,
              animationDelay: `${i * 0.6}s`,
            }}
          />
        ))}
      </div>
      
      {/* Side decorations */}
      <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-6 h-6">
        <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-sm animate-ping" style={{ animationDuration: "2s" }} />
        <div className="absolute inset-2 rounded-full bg-emerald-400/40" />
      </div>
    </div>
  )
}

// Glassmorphic card with glow
function GlassCard({ 
  children, 
  className = "", 
  glowColor = "emerald",
  hover = true,
}: { 
  children: React.ReactNode
  className?: string
  glowColor?: "emerald" | "cyan"
  hover?: boolean
}) {
  const glowClasses = glowColor === "emerald" 
    ? "from-emerald-500/30 to-cyan-500/20" 
    : "from-cyan-500/30 to-emerald-500/20"

  return (
    <div className={`group relative ${className}`}>
      {/* Glow effect */}
      <div className={`absolute -inset-[1px] rounded-xl bg-gradient-to-br ${glowClasses} opacity-0 blur-sm transition-opacity duration-500 ${hover ? "group-hover:opacity-100" : "opacity-50"}`} />
      
      {/* Glass surface */}
      <div className="relative rounded-xl bg-white/[0.03] backdrop-blur-xl border border-white/10 overflow-hidden transition-all duration-300 group-hover:border-white/20 group-hover:bg-white/[0.05]">
        {/* Inner highlight */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none" />
        {children}
      </div>
    </div>
  )
}

// Value System interactive card
function ValueSystemCard({ 
  title, 
  subtitle, 
  isActive,
  onClick,
}: { 
  title: string
  subtitle: string
  isActive: boolean
  onClick: () => void
}) {
  return (
    <button onClick={onClick} className="w-full text-left group">
      <div className={`relative rounded-lg overflow-hidden transition-all duration-300 ${isActive ? "scale-[1.02]" : "hover:scale-[1.01]"}`}>
        {/* Background glow when active */}
        <div className={`absolute -inset-px rounded-lg bg-gradient-to-r from-emerald-500/60 via-emerald-400/40 to-cyan-500/60 blur-sm transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50"}`} />
        
        {/* Card */}
        <div className={`relative px-4 py-3 rounded-lg border backdrop-blur-sm transition-all duration-300 ${
          isActive 
            ? "bg-emerald-950/60 border-emerald-400/50" 
            : "bg-white/[0.03] border-white/10 group-hover:bg-emerald-950/30 group-hover:border-emerald-500/30"
        }`}>
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h4 className={`text-sm font-semibold truncate transition-colors ${isActive ? "text-white" : "text-gray-200 group-hover:text-white"}`}>
                {title}
              </h4>
              <p className={`text-[11px] truncate transition-colors ${isActive ? "text-emerald-300" : "text-gray-500 group-hover:text-emerald-400/70"}`}>
                {subtitle}
              </p>
            </div>
            <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-all duration-300 ${
              isActive 
                ? "text-emerald-300 rotate-90" 
                : "text-gray-600 group-hover:text-emerald-400 group-hover:translate-x-0.5"
            }`} />
          </div>
        </div>
      </div>
    </button>
  )
}

// Product badge with animated border
function ProductBadge({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="group relative">
      {/* Animated gradient border */}
      <div 
        className="absolute -inset-[1px] rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
        style={{
          background: "linear-gradient(90deg, #10b981, #06b6d4, #10b981, #06b6d4)",
          backgroundSize: "300% 100%",
          animation: "gradientShift 3s linear infinite",
        }}
      />
      
      {/* Badge content */}
      <div className="relative flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-950/90 backdrop-blur-sm">
        <span className="text-lg">{icon}</span>
        <span className="text-sm font-semibold text-white">{name}</span>
      </div>
    </div>
  )
}

// Mission outcome with icon
function MissionOutcome({ icon: Icon, label }: { icon: typeof Microscope; label: string }) {
  return (
    <div className="group flex flex-col items-center gap-3">
      <div className="relative">
        {/* Glow layers */}
        <div className="absolute -inset-3 rounded-2xl bg-emerald-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
        <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-emerald-500/30 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-all duration-300" />
        
        {/* Icon container */}
        <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-300 group-hover:border-emerald-400/50 group-hover:scale-105">
          <Icon className="w-7 h-7 text-emerald-400 transition-transform group-hover:scale-110" strokeWidth={1.5} />
        </div>
      </div>
      <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{label}</span>
    </div>
  )
}

export function MissionValueEngine() {
  const [activeSystem, setActiveSystem] = useState<number>(0)

  const valueSystems = [
    { title: "Mission & Research", subtitle: "PEMP Goals 1.0 - 8.0" },
    { title: "Enterprise Stewardship", subtitle: "PEMP Goal 6.0" },
    { title: "Operations & Infrastructure", subtitle: "PEMP Goal 7.0" },
    { title: "Trust, Identity & Protection", subtitle: "PEMP Goal 8.0" },
  ]

  const products = [
    { name: "SEEK", icon: "🔍" },
    { name: "ServiceNow", icon: "⚡" },
    { name: "SAP", icon: "📊" },
    { name: "Fractal", icon: "🔷" },
  ]

  return (
    <div className="min-h-screen bg-[#040d0a] relative overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#041210] via-[#051a14] to-[#030a08]" />
        
        {/* Noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }} />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(16, 185, 129, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(16, 185, 129, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        
        {/* Radial glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-emerald-600/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[400px] bg-cyan-600/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px]" />
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-emerald-400/40"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `floatParticle ${8 + Math.random() * 12}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 8}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-4">
            <span className="inline-block">THE MISSION-DRIVEN</span>{" "}
            <span 
              className="inline-block text-transparent bg-clip-text"
              style={{
                backgroundImage: "linear-gradient(90deg, #34d399, #22d3ee, #34d399)",
                backgroundSize: "200% 100%",
                animation: "gradientShift 4s linear infinite",
              }}
            >
              VALUE ENGINE
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            How Application Development Connects Digital Products to ORNL&apos;s Mission Outcomes
          </p>
        </header>

        {/* Mission Outcomes - Top */}
        <GlassCard className="mb-6" hover={false}>
          <div className="p-6">
            <h3 className="text-center text-[11px] font-bold tracking-[0.3em] text-emerald-400/80 uppercase mb-6">
              Mission Outcomes
            </h3>
            <div className="flex justify-center items-center gap-12 md:gap-20">
              <MissionOutcome icon={Microscope} label="Scientific Discovery" />
              <MissionOutcome icon={Zap} label="Energy Innovation" />
              <MissionOutcome icon={Shield} label="National Security" />
            </div>
          </div>
        </GlassCard>

        <EnergyFlow className="my-4" direction="down" />

        {/* Flow label */}
        <div className="flex items-center justify-center gap-4 my-4">
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-emerald-500/40" />
          <span className="text-[11px] font-bold tracking-[0.25em] text-emerald-400/60 uppercase whitespace-nowrap">Mission Value Flow</span>
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-emerald-500/40" />
        </div>

        {/* Main Section - Value Systems + Flux Capacitor */}
        <div className="relative mb-6">
          {/* Outer glow */}
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-cyan-500/5 to-emerald-500/10 blur-2xl" />
          
          <div className="relative rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-950/30 via-slate-950/50 to-cyan-950/30 backdrop-blur-xl overflow-hidden">
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-emerald-500/30 rounded-tl-2xl" />
            <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-cyan-500/30 rounded-tr-2xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 border-b-2 border-l-2 border-emerald-500/30 rounded-bl-2xl" />
            <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-cyan-500/30 rounded-br-2xl" />

            {/* Header */}
            <div className="flex border-b border-white/5">
              <div className="flex-1 px-6 py-3 border-r border-white/5">
                <span className="text-[11px] font-bold tracking-[0.2em] text-white/60 uppercase">Value Systems</span>
              </div>
              <div className="flex-1 px-6 py-3 text-right">
                <span className="text-[11px] font-bold tracking-[0.2em] text-white/60 uppercase">Value Systems</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr,auto,1fr] gap-0 min-h-[450px]">
              {/* Left - Existential Systems */}
              <div className="p-6 flex flex-col">
                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-sm font-semibold text-emerald-400">Existential Systems</span>
                  </div>
                  <p className="text-xs text-gray-500 ml-4">How DOE Measures Value</p>
                </div>
                
                <div className="space-y-2.5 flex-1">
                  {valueSystems.map((system, i) => (
                    <ValueSystemCard
                      key={i}
                      title={system.title}
                      subtitle={system.subtitle}
                      isActive={activeSystem === i}
                      onClick={() => setActiveSystem(i)}
                    />
                  ))}
                </div>
              </div>

              {/* Center - Flux Capacitor */}
              <div className="flex items-center justify-center py-8 px-4 lg:border-x border-white/5">
                <FluxCapacitor />
              </div>

              {/* Right - Force Multipliers Info */}
              <div className="p-6 flex flex-col gap-5">
                <div>
                  <h3 
                    className="text-xl font-black tracking-wider text-transparent bg-clip-text uppercase mb-2"
                    style={{
                      backgroundImage: "linear-gradient(135deg, #a7f3d0, #6ee7b7, #34d399)",
                    }}
                  >
                    Force Multipliers
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Automation & information sharing making the existential value systems{" "}
                    <span className="text-emerald-400 font-semibold">faster</span>,{" "}
                    <span className="text-emerald-400 font-semibold">cheaper</span>, and{" "}
                    <span className="text-emerald-400 font-semibold">effective</span>.
                  </p>
                </div>

                {/* Example panel */}
                <GlassCard glowColor="cyan">
                  <div className="p-5">
                    <div className="text-[10px] font-bold tracking-[0.2em] text-cyan-400 uppercase mb-4">
                      Example: Knowledge Discovery
                    </div>
                    
                    <div className="space-y-2.5 text-sm">
                      {[
                        ["Value System", "Data & Knowledge"],
                        ["Value Stream", "Knowledge Discovery"],
                        ["Capability", "Enterprise Search"],
                      ].map(([label, value], i) => (
                        <div key={i} className="flex justify-between items-center">
                          <span className="text-gray-500">{label}</span>
                          <span className="text-white font-medium">{value}</span>
                        </div>
                      ))}
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500">Product</span>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30">
                          <Search className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-300 font-semibold text-xs">SEEK</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
                      {[
                        "Researchers find prior work faster",
                        "Employees locate policies & procedures quickly",
                        "Auditors retrieve records instantly",
                      ].map((text, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-gray-400">
                          <div className={`w-1.5 h-1.5 rounded-full ${i % 2 === 0 ? "bg-emerald-400" : "bg-cyan-400"}`} />
                          {text}
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </div>
            </div>
          </div>
        </div>

        {/* Digital Products Label */}
        <div className="text-center my-4">
          <span className="text-[11px] font-bold tracking-[0.25em] text-emerald-400/60 uppercase">Digital Products</span>
        </div>

        {/* Product flow */}
        <div className="flex items-center justify-center gap-3 flex-wrap mb-4">
          {["Knowledge Discovery", "Workforce & Financial Mgmt", "Procurement", "Identity Management"].map((name, i, arr) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-sm text-gray-400 font-medium">{name}</span>
              {i < arr.length - 1 && <ChevronRight className="w-4 h-4 text-emerald-500/50" />}
            </div>
          ))}
        </div>

        {/* Products section */}
        <GlassCard className="mb-6" glowColor="cyan">
          <div className="p-6">
            <h3 className="text-center text-[11px] font-bold tracking-[0.2em] text-cyan-400/80 uppercase mb-5">
              Digital Products
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {products.map((product) => (
                <ProductBadge key={product.name} {...product} />
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Flow label */}
        <div className="flex items-center justify-center gap-4 my-4">
          <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-emerald-500/30" />
          <span className="text-[10px] font-bold tracking-[0.2em] text-emerald-400/50 uppercase whitespace-nowrap">Delivers Digital Products</span>
          <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-emerald-500/30" />
        </div>

        <EnergyFlow className="my-4" direction="down" />

        {/* Mission Outcomes - Bottom */}
        <GlassCard className="mb-10" hover={false}>
          <div className="p-6">
            <h3 className="text-center text-[11px] font-bold tracking-[0.3em] text-emerald-400/80 uppercase mb-6">
              Mission Outcomes
            </h3>
            <div className="flex justify-center items-center gap-12 md:gap-20">
              <MissionOutcome icon={Microscope} label="Scientific Discovery" />
              <MissionOutcome icon={Zap} label="Energy Innovation" />
              <MissionOutcome icon={Shield} label="National Security" />
            </div>
          </div>
        </GlassCard>

        {/* Footer */}
        <footer className="text-center">
          <p className="text-xl md:text-2xl lg:text-3xl font-light text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Application Development builds and operates{" "}
            <span 
              className="font-bold text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg, #34d399, #22d3ee)" }}
            >
              digital products
            </span>{" "}
            that enable ORNL&apos;s{" "}
            <span 
              className="font-bold text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg, #22d3ee, #34d399)" }}
            >
              value systems
            </span>.
          </p>
        </footer>
      </div>

      {/* Global animations */}
      <style jsx global>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        @keyframes floatParticle {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
          25% { transform: translate(10px, -20px) scale(1.2); opacity: 0.6; }
          50% { transform: translate(-5px, -40px) scale(0.8); opacity: 0.4; }
          75% { transform: translate(15px, -20px) scale(1.1); opacity: 0.5; }
        }
        @keyframes flowParticleDown {
          0% { top: -16px; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: calc(100% + 4px); opacity: 0; }
        }
        @keyframes flowParticleUp {
          0% { bottom: -16px; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { bottom: calc(100% + 4px); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
