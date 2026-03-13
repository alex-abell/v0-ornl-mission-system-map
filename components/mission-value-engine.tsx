"use client"

import { useEffect, useRef, useState } from "react"
import { Microscope, Zap, Shield, Search, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

// Value Systems data
const existentialSystems = [
  { name: "Mission & Research", pempGoal: "PEMP Goals 1.0-8.0" },
  { name: "Enterprise Stewardship", pempGoal: "PEMP Goal 6.0" },
  { name: "Operations & Infrastructure", pempGoal: "PEMP Goal 7.0" },
  { name: "Trust, Identity & Protection", pempGoal: "PEMP Goal 8.0" },
]

const forceMultiplierSystems = [
  { name: "Enterprise Stewardship", pempGoal: "PEMP Goal 6.0" },
  { name: "Trust, Identity & Protection", pempGoal: "PEMP Goal 6.5.0" },
]

const digitalProducts = [
  { name: "Knowledge Discovery" },
  { name: "Workforce & Financial Mgmt" },
  { name: "Procurement" },
  { name: "Identity Management" },
]

const applications = [
  { name: "SEEK", icon: Search },
  { name: "ServiceNow", icon: null },
  { name: "SAP", icon: null },
  { name: "ServiceNow", icon: null },
  { name: "Fractal", icon: null },
]

export function MissionValueEngine() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a1f0f] via-[#0d2818] to-[#061a0b] text-white overflow-hidden">
      {/* Background grid pattern */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(4, 104, 42, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(4, 104, 42, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <header className="text-center space-y-3">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
            <span className="text-white">THE MISSION-DRIVEN </span>
            <span className="text-emerald-400">VALUE ENGINE</span>
          </h1>
          <p className="text-emerald-200/70 text-lg max-w-2xl mx-auto">
            How Application Development Connects Digital Products to ORNL's Mission Outcomes
          </p>
        </header>

        {/* Mission Outcomes - Top */}
        <MissionOutcomesSection />

        {/* Flow indicator */}
        <FlowIndicator label="MISSION VALUE FLOW" />

        {/* Main Value Systems + Force Multipliers Section */}
        <div className="relative">
          {/* Glowing border effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-emerald-500/20 blur-xl" />
          
          <div className="relative bg-gradient-to-br from-[#0d2818]/90 to-[#0a1f0f]/90 backdrop-blur-sm rounded-2xl border border-emerald-500/30 overflow-hidden">
            {/* Header bar */}
            <div className="flex">
              <div className="flex-1 bg-gradient-to-r from-emerald-900/50 to-emerald-800/30 px-6 py-3 border-r border-emerald-500/20">
                <h2 className="text-sm font-bold tracking-wider text-emerald-300 uppercase">Value Systems</h2>
              </div>
              <div className="flex-1 bg-gradient-to-l from-cyan-900/50 to-cyan-800/30 px-6 py-3">
                <h2 className="text-sm font-bold tracking-wider text-cyan-300 uppercase text-right">Value Systems</h2>
              </div>
            </div>

            <div className="grid md:grid-cols-[1fr,auto,1fr] gap-0">
              {/* Left: Existential Systems */}
              <div className="p-6 space-y-4">
                <div className="text-xs text-emerald-400/80 font-medium">
                  <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full mr-2" />
                  Existential Systems — How DOE Measures Value
                </div>
                <div className="space-y-2">
                  {existentialSystems.map((system, i) => (
                    <ValueSystemCard key={i} {...system} variant="existential" />
                  ))}
                </div>
              </div>

              {/* Center: Force Multipliers / Flux Capacitor */}
              <div className="flex items-center justify-center py-8 px-4">
                <FluxCapacitor />
              </div>

              {/* Right: Force Multipliers Description + Example */}
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-cyan-300 uppercase tracking-wide">Force Multipliers</h3>
                  <p className="text-sm text-cyan-100/70 leading-relaxed">
                    Automation & information sharing making the existential value systems faster, cheaper, and effective.
                  </p>
                </div>

                {/* Force Multiplier Systems */}
                <div className="space-y-2">
                  {forceMultiplierSystems.map((system, i) => (
                    <ValueSystemCard key={i} {...system} variant="multiplier" compact />
                  ))}
                </div>

                {/* Example Box */}
                <ExampleKnowledgeDiscovery />
              </div>
            </div>
          </div>
        </div>

        {/* Digital Products Flow */}
        <FlowIndicator label="DIGITAL PRODUCTS" />

        {/* Digital Products Carousel */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0d2818] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#0d2818] to-transparent z-10 pointer-events-none" />
          
          <div className="flex items-center justify-center gap-4 py-4">
            {digitalProducts.map((product, i) => (
              <div key={i} className="flex items-center gap-2 text-emerald-200/80 text-sm whitespace-nowrap">
                <span className="font-medium">{product.name}</span>
                {i < digitalProducts.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-emerald-500/50" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Applications Section */}
        <section className="relative">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 via-emerald-500/10 to-cyan-500/10 blur-lg" />
          
          <div className="relative bg-gradient-to-br from-[#0a1f2f]/80 to-[#0d2818]/80 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
            <h3 className="text-center text-sm font-bold tracking-wider text-cyan-300 uppercase mb-4">Digital Products</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {applications.map((app, i) => (
                <ApplicationBadge key={i} name={app.name} icon={app.icon} />
              ))}
            </div>
            <div className="text-center mt-4 text-xs text-emerald-400/60 uppercase tracking-widest">
              Delivers Digital Products
            </div>
          </div>
        </section>

        {/* Flow to Mission Outcomes */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-0.5 h-16 bg-gradient-to-b from-emerald-500/50 via-emerald-400 to-emerald-500/50" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
          </div>
        </div>

        {/* Mission Outcomes - Bottom */}
        <MissionOutcomesSection variant="bottom" />

        {/* Footer Statement */}
        <footer className="text-center py-8 space-y-4">
          <p className="text-xl md:text-2xl font-bold text-emerald-100 max-w-3xl mx-auto leading-relaxed tracking-wide">
            <span className="text-emerald-400">APPLICATION DEVELOPMENT</span> BUILDS AND OPERATES,
            <br />
            DIGITAL PRODUCTS THAT ENABLE ORNL'S <span className="text-cyan-400">VALUE SYSTEMS</span>.
          </p>
        </footer>
      </div>
    </div>
  )
}

function MissionOutcomesSection({ variant = "top" }: { variant?: "top" | "bottom" }) {
  const isBottom = variant === "bottom"
  
  return (
    <section className={cn(
      "relative rounded-xl overflow-hidden",
      isBottom ? "bg-gradient-to-t" : "bg-gradient-to-b",
      "from-[#0d2818]/60 to-transparent"
    )}>
      <div className="absolute inset-0 rounded-xl border border-emerald-500/20" />
      
      <div className="relative p-6">
        <h2 className="text-center text-sm font-bold tracking-wider text-emerald-300/80 uppercase mb-6">
          Mission Outcomes
        </h2>
        <div className="flex justify-center items-center gap-12 md:gap-20">
          <MissionIcon icon={Microscope} label="Scientific Discovery" />
          <MissionIcon icon={Zap} label="Energy Innovation" />
          <MissionIcon icon={Shield} label="National Security" />
        </div>
      </div>
    </section>
  )
}

function MissionIcon({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="flex flex-col items-center gap-3 group">
      <div className="relative">
        <div className="absolute inset-0 bg-emerald-400/20 rounded-full blur-xl group-hover:bg-emerald-400/30 transition-all" />
        <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-emerald-900/80 to-[#0d2818] border border-emerald-500/40 flex items-center justify-center group-hover:border-emerald-400/60 transition-all">
          <Icon className="w-6 h-6 md:w-7 md:h-7 text-emerald-300" />
        </div>
      </div>
      <span className="text-xs md:text-sm font-medium text-emerald-200/80 text-center">{label}</span>
    </div>
  )
}

function ValueSystemCard({ 
  name, 
  pempGoal, 
  variant,
  compact = false 
}: { 
  name: string
  pempGoal: string
  variant: "existential" | "multiplier"
  compact?: boolean
}) {
  const isExistential = variant === "existential"
  
  return (
    <div className={cn(
      "group relative rounded-lg border transition-all cursor-pointer",
      isExistential 
        ? "bg-gradient-to-r from-emerald-900/40 to-emerald-800/20 border-emerald-500/30 hover:border-emerald-400/50"
        : "bg-gradient-to-r from-cyan-900/40 to-cyan-800/20 border-cyan-500/30 hover:border-cyan-400/50",
      compact ? "p-2" : "p-3"
    )}>
      <div className="flex items-center justify-between gap-2">
        <div>
          <h4 className={cn(
            "font-semibold",
            isExistential ? "text-emerald-200" : "text-cyan-200",
            compact ? "text-xs" : "text-sm"
          )}>
            {name}
          </h4>
          <span className="text-[10px] text-white/50">{pempGoal}</span>
        </div>
        <ChevronRight className={cn(
          "flex-shrink-0 transition-transform group-hover:translate-x-0.5",
          isExistential ? "text-emerald-500/50" : "text-cyan-500/50",
          compact ? "w-3 h-3" : "w-4 h-4"
        )} />
      </div>
    </div>
  )
}

function FluxCapacitor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height
    const centerX = width / 2
    const centerY = height / 2

    let animationFrame: number
    let time = 0

    const particles: Array<{
      angle: number
      radius: number
      speed: number
      size: number
      opacity: number
    }> = []

    // Initialize particles
    for (let i = 0; i < 30; i++) {
      particles.push({
        angle: Math.random() * Math.PI * 2,
        radius: 40 + Math.random() * 50,
        speed: 0.005 + Math.random() * 0.01,
        size: 1 + Math.random() * 2,
        opacity: 0.3 + Math.random() * 0.7,
      })
    }

    function draw() {
      ctx.clearRect(0, 0, width, height)
      time += 0.016

      // Outer glow
      const glowGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 100)
      glowGradient.addColorStop(0, "rgba(16, 185, 129, 0.15)")
      glowGradient.addColorStop(0.5, "rgba(6, 182, 212, 0.08)")
      glowGradient.addColorStop(1, "rgba(0, 0, 0, 0)")
      ctx.fillStyle = glowGradient
      ctx.fillRect(0, 0, width, height)

      // Draw rotating rings
      for (let ring = 0; ring < 4; ring++) {
        const ringRadius = 30 + ring * 18
        const ringRotation = time * (0.3 + ring * 0.15) * (ring % 2 === 0 ? 1 : -1)
        
        ctx.save()
        ctx.translate(centerX, centerY)
        ctx.rotate(ringRotation)
        
        // Ring arc
        ctx.beginPath()
        ctx.arc(0, 0, ringRadius, 0, Math.PI * 1.5)
        ctx.strokeStyle = `rgba(16, 185, 129, ${0.3 - ring * 0.05})`
        ctx.lineWidth = 2
        ctx.stroke()

        // Ring dots
        for (let dot = 0; dot < 4; dot++) {
          const dotAngle = (dot / 4) * Math.PI * 2
          const dotX = Math.cos(dotAngle) * ringRadius
          const dotY = Math.sin(dotAngle) * ringRadius
          
          ctx.beginPath()
          ctx.arc(dotX, dotY, 2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(6, 182, 212, ${0.5 + Math.sin(time * 3 + dot) * 0.3})`
          ctx.fill()
        }
        
        ctx.restore()
      }

      // Draw energy particles
      particles.forEach((particle) => {
        particle.angle += particle.speed * (isHovered ? 2 : 1)
        
        const x = centerX + Math.cos(particle.angle) * particle.radius
        const y = centerY + Math.sin(particle.angle) * particle.radius
        
        const particleGlow = ctx.createRadialGradient(x, y, 0, x, y, particle.size * 3)
        particleGlow.addColorStop(0, `rgba(16, 185, 129, ${particle.opacity})`)
        particleGlow.addColorStop(1, "rgba(16, 185, 129, 0)")
        
        ctx.beginPath()
        ctx.arc(x, y, particle.size * 3, 0, Math.PI * 2)
        ctx.fillStyle = particleGlow
        ctx.fill()
        
        ctx.beginPath()
        ctx.arc(x, y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`
        ctx.fill()
      })

      // Center core
      const coreGlow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 25)
      coreGlow.addColorStop(0, "rgba(255, 255, 255, 0.9)")
      coreGlow.addColorStop(0.2, "rgba(16, 185, 129, 0.8)")
      coreGlow.addColorStop(0.6, "rgba(6, 182, 212, 0.4)")
      coreGlow.addColorStop(1, "rgba(6, 182, 212, 0)")
      
      ctx.beginPath()
      ctx.arc(centerX, centerY, 25, 0, Math.PI * 2)
      ctx.fillStyle = coreGlow
      ctx.fill()

      // Pulsing inner core
      const pulseSize = 8 + Math.sin(time * 4) * 3
      const innerGlow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, pulseSize)
      innerGlow.addColorStop(0, "rgba(255, 255, 255, 1)")
      innerGlow.addColorStop(0.5, "rgba(16, 185, 129, 0.8)")
      innerGlow.addColorStop(1, "rgba(16, 185, 129, 0)")
      
      ctx.beginPath()
      ctx.arc(centerX, centerY, pulseSize, 0, Math.PI * 2)
      ctx.fillStyle = innerGlow
      ctx.fill()

      // Energy beams going outward (top/bottom/left/right)
      const beamDirections = [
        { x: 0, y: -1 }, // up
        { x: 0, y: 1 },  // down
        { x: -1, y: 0 }, // left
        { x: 1, y: 0 },  // right
      ]

      beamDirections.forEach((dir, i) => {
        const beamLength = 60 + Math.sin(time * 2 + i) * 10
        const beamGradient = ctx.createLinearGradient(
          centerX,
          centerY,
          centerX + dir.x * beamLength,
          centerY + dir.y * beamLength
        )
        beamGradient.addColorStop(0, "rgba(16, 185, 129, 0.6)")
        beamGradient.addColorStop(0.5, "rgba(6, 182, 212, 0.3)")
        beamGradient.addColorStop(1, "rgba(6, 182, 212, 0)")

        ctx.beginPath()
        ctx.moveTo(centerX, centerY)
        ctx.lineTo(centerX + dir.x * beamLength, centerY + dir.y * beamLength)
        ctx.strokeStyle = beamGradient
        ctx.lineWidth = 3
        ctx.stroke()
      })

      animationFrame = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animationFrame)
    }
  }, [isHovered])

  return (
    <div 
      className="relative flex flex-col items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Canvas for animations */}
      <canvas
        ref={canvasRef}
        width={200}
        height={200}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      />
      
      {/* Text overlay */}
      <div className="relative z-10 text-center pointer-events-none">
        <div className="text-xs font-bold tracking-wider text-white/90 uppercase">Force</div>
        <div className="text-sm font-bold tracking-wider text-emerald-300 uppercase">Multipliers</div>
      </div>
    </div>
  )
}

function ExampleKnowledgeDiscovery() {
  return (
    <div className="bg-gradient-to-br from-[#0a1f2f]/80 to-[#0d2818]/60 rounded-lg border border-cyan-500/20 p-4 space-y-3">
      <div className="text-[10px] font-bold tracking-wider text-cyan-400 uppercase">
        Example: Knowledge Discovery
      </div>
      
      <div className="space-y-1.5 text-xs">
        <div className="flex justify-between">
          <span className="text-white/50">Value System</span>
          <span className="text-cyan-200 font-medium">Data & Knowledge</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/50">Value Stream</span>
          <span className="text-white/80">Knowledge Discovery</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/50">Capability</span>
          <span className="text-white/80">Enterprise Search</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-white/50">Product</span>
          <span className="inline-flex items-center gap-1.5 bg-cyan-900/50 px-2 py-0.5 rounded text-cyan-200">
            <Search className="w-3 h-3" />
            SEEK
          </span>
        </div>
      </div>
      
      <div className="border-t border-cyan-500/20 pt-3 space-y-1.5">
        <BenefitRow icon="search" text="Researchers find prior work faster" />
        <BenefitRow icon="file" text="Employees locate policies & procedures quickly" />
        <BenefitRow icon="clock" text="Auditors retrieve records instantly" />
      </div>
    </div>
  )
}

function BenefitRow({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex items-center gap-2 text-[11px] text-emerald-200/70">
      <div className="w-4 h-4 rounded bg-emerald-500/20 flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
      </div>
      {text}
    </div>
  )
}

function ApplicationBadge({ name, icon: Icon }: { name: string; icon: React.ElementType | null }) {
  return (
    <div className="flex items-center gap-2 bg-gradient-to-r from-cyan-900/60 to-emerald-900/40 border border-cyan-500/30 rounded-full px-4 py-2 text-sm font-medium text-white hover:border-cyan-400/50 transition-all cursor-pointer group">
      {Icon ? (
        <Icon className="w-4 h-4 text-cyan-300 group-hover:text-cyan-200" />
      ) : (
        <div className="w-4 h-4 rounded bg-cyan-500/30 flex items-center justify-center">
          <div className="w-2 h-2 bg-cyan-400 rounded-sm" />
        </div>
      )}
      {name}
    </div>
  )
}

function FlowIndicator({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 py-2">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-emerald-500/30" />
      <div className="flex items-center gap-2">
        <ChevronRight className="w-4 h-4 text-emerald-500/50" />
        <span className="text-xs font-bold tracking-wider text-emerald-400/80 uppercase whitespace-nowrap">
          {label}
        </span>
        <ChevronRight className="w-4 h-4 text-emerald-500/50" />
      </div>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-emerald-500/50 to-emerald-500/30" />
    </div>
  )
}
