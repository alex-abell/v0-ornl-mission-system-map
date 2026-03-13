"use client"

import { useState } from "react"
import { Microscope, Zap, Shield, ChevronDown, ChevronRight, Search, Users, FileText, Database } from "lucide-react"
import { cn } from "@/lib/utils"

interface ValueSystem {
  id: string
  name: string
  description: string
  pempGoal?: string
  valueStreams?: string[]
  isExistential: boolean
}

const valueSystemsData: ValueSystem[] = [
  {
    id: "mission-research",
    name: "Mission & Research",
    description: "Generate scientific knowledge and national security capabilities.",
    pempGoal: "PEMP Goals 1.0-3.0",
    valueStreams: ["Research Execution", "Scientific Discovery", "National Security Programs"],
    isExistential: true,
  },
  {
    id: "enterprise-stewardship",
    name: "Enterprise Stewardship",
    description: "Ensure the lab operates as a financially sound, legally compliant institution.",
    pempGoal: "PEMP Goal 6.0",
    valueStreams: ["Financial Management", "Legal Compliance", "Contract Administration"],
    isExistential: true,
  },
  {
    id: "operations-infrastructure",
    name: "Operations & Infrastructure",
    description: "Maintain the physical facilities and operational environment required for research.",
    pempGoal: "PEMP Goal 7.0",
    valueStreams: ["Facility Management", "Utilities & Maintenance", "Space Planning"],
    isExistential: true,
  },
  {
    id: "trust-identity",
    name: "Trust, Identity & Protection",
    description: "Protect people, information, and assets across cyber, physical, and identity domains.",
    pempGoal: "PEMP Goal 8.0",
    valueStreams: ["Identity Management", "Cybersecurity", "Physical Security"],
    isExistential: true,
  },
  {
    id: "data-knowledge",
    name: "Data & Knowledge",
    description: "Transform information into durable, discoverable institutional knowledge.",
    valueStreams: ["Knowledge Discovery", "Knowledge Publishing", "Knowledge Preservation"],
    isExistential: false,
  },
  {
    id: "digital-enablement",
    name: "Digital & Automation Enablement",
    description: "Reduce friction and manual work through automation, platforms, and integrated digital services.",
    valueStreams: ["Process Automation", "Platform Services", "Digital Integration"],
    isExistential: false,
  },
]

const products = [
  { name: "SEEK", icon: Search, color: "bg-[var(--ornl-green)]" },
  { name: "ServiceNow", icon: Users, color: "bg-[var(--ornl-blue)]" },
  { name: "SAP", icon: FileText, color: "bg-[var(--ornl-blue-light)]" },
  { name: "Fractal", icon: Database, color: "bg-[var(--ornl-slate)]" },
]

export function MissionSystemMap() {
  const [expandedSystem, setExpandedSystem] = useState<string | null>(null)
  const [activeView, setActiveView] = useState<"before" | "after">("after")

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header */}
        <header className="text-center space-y-2 pb-4">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
            The <span className="text-[var(--ornl-green)]">ORNL</span> Mission System Map
          </h1>
          <p className="text-muted-foreground text-lg">
            How the Lab creates <span className="font-semibold text-foreground">Value</span> — and Where IT Enables It
          </p>
        </header>

        {/* Mission Outcomes */}
        <section className="rounded-lg overflow-hidden shadow-sm border">
          <div className="bg-[var(--ornl-green-dark)] text-white px-4 py-3">
            <h2 className="text-sm font-semibold tracking-wider uppercase text-center">Mission Outcomes</h2>
          </div>
          <div className="bg-gradient-to-b from-[var(--ornl-green-dark)]/5 to-transparent p-6">
            <div className="flex flex-wrap justify-center gap-8 md:gap-16">
              <MissionOutcome icon={Microscope} label="Scientific Discovery" />
              <MissionOutcome icon={Zap} label="Energy" />
              <MissionOutcome icon={Shield} label="Security" />
            </div>
          </div>
        </section>

        {/* Arrow */}
        <FlowArrow />

        {/* Value Systems */}
        <section className="rounded-lg overflow-hidden shadow-sm border">
          <div className="bg-[var(--ornl-green)] text-white px-4 py-3">
            <h2 className="text-sm font-semibold tracking-wider uppercase text-center">Value Systems</h2>
          </div>
          <div className="p-4 md:p-6 space-y-6">
            {/* Existential Systems */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-1 w-1 rounded-full bg-[var(--ornl-green)]" />
                <span className="text-sm font-medium text-muted-foreground">
                  Existential Systems — how DOE measures value
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {valueSystemsData
                  .filter((s) => s.isExistential)
                  .map((system) => (
                    <ValueSystemCard
                      key={system.id}
                      system={system}
                      isExpanded={expandedSystem === system.id}
                      onToggle={() => setExpandedSystem(expandedSystem === system.id ? null : system.id)}
                      variant="existential"
                    />
                  ))}
              </div>
            </div>

            {/* Compounding Systems */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-1 w-1 rounded-full bg-[var(--ornl-blue)]" />
                <span className="text-sm font-medium text-muted-foreground">
                  Compounding Systems — make existential ones faster, cheaper, better
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {valueSystemsData
                  .filter((s) => !s.isExistential)
                  .map((system) => (
                    <ValueSystemCard
                      key={system.id}
                      system={system}
                      isExpanded={expandedSystem === system.id}
                      onToggle={() => setExpandedSystem(expandedSystem === system.id ? null : system.id)}
                      variant="compounding"
                    />
                  ))}
              </div>
            </div>
          </div>
        </section>

        {/* Arrow */}
        <FlowArrow />

        {/* Value Stream Model */}
        <section className="rounded-lg overflow-hidden shadow-sm border">
          <div className="flex">
            <div className="bg-[var(--ornl-blue)] text-white px-4 py-3 flex-1">
              <h2 className="text-sm font-semibold tracking-wider uppercase text-center">Value Systems</h2>
            </div>
            <div className="bg-[var(--ornl-blue-light)] text-white px-4 py-3 flex-1">
              <h2 className="text-sm font-semibold tracking-wider uppercase text-center">Value Streams Model</h2>
            </div>
          </div>
          <div className="p-4 md:p-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Flow Diagram */}
              <div className="space-y-2">
                <FlowItem label="Value System" description="The outcome domain the lab must deliver" isFirst />
                <FlowItem label="Value Stream" description="The flow of work that produces that outcome" />
                <FlowItem label="Capability" description="The specific ability required to perform that work" />
                <FlowItem label="Product" description="The digital platform that delivers the capability" />
                <FlowItem label="Applications" description="The software components that make up the product" isLast />
              </div>

              {/* Example */}
              <div className="bg-muted/50 rounded-lg p-4 space-y-4">
                <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                  Success Systems Example
                </h3>
                <p className="text-sm text-muted-foreground">After we aligned to the value system...</p>

                {/* Toggle */}
                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => setActiveView("before")}
                    className={cn(
                      "px-3 py-1.5 text-xs font-medium rounded-md transition-colors",
                      activeView === "before"
                        ? "bg-[var(--ornl-blue)] text-white"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    )}
                  >
                    Before
                  </button>
                  <button
                    onClick={() => setActiveView("after")}
                    className={cn(
                      "px-3 py-1.5 text-xs font-medium rounded-md transition-colors",
                      activeView === "after"
                        ? "bg-[var(--ornl-green)] text-white"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    )}
                  >
                    After
                  </button>
                </div>

                {activeView === "before" ? (
                  <div className="space-y-2 text-sm animate-in fade-in duration-300">
                    <div className="flex gap-3">
                      <span className="text-muted-foreground w-24">Team requests</span>
                      <span className="text-foreground">A search tool</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-muted-foreground w-24">IT action</span>
                      <span className="text-foreground">Installs software</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-muted-foreground w-24">Owner</span>
                      <span className="text-foreground">None</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-muted-foreground w-24">Metrics</span>
                      <span className="text-foreground">None</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 text-sm animate-in fade-in duration-300">
                    <div className="flex gap-3">
                      <span className="text-muted-foreground w-24">Value System</span>
                      <span className="font-medium text-[var(--ornl-green)]">Data & Knowledge</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-muted-foreground w-24">Value Stream</span>
                      <span className="text-foreground">Knowledge Discovery</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-muted-foreground w-24">Capability</span>
                      <span className="text-foreground">Enterprise Search</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-muted-foreground w-24">Product</span>
                      <span className="text-foreground">Knowledge Platform</span>
                    </div>
                  </div>
                )}

                {/* SEEK highlight */}
                <div className="mt-4 bg-[var(--ornl-blue)] text-white rounded-lg p-3 flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded flex items-center justify-center">
                    <Search className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold">SEEK</div>
                    <div className="text-xs text-white/80">Enterprise Search Engine</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products & Applications */}
        <section className="rounded-lg overflow-hidden shadow-sm border">
          <div className="flex">
            <div className="bg-[var(--ornl-slate)] text-white px-4 py-3 flex-1">
              <h2 className="text-sm font-semibold tracking-wider uppercase text-center">Products</h2>
            </div>
            <div className="bg-[var(--ornl-blue)] text-white px-4 py-3 flex-1">
              <h2 className="text-sm font-semibold tracking-wider uppercase text-center">Applications</h2>
            </div>
          </div>
          <div className="p-4 md:p-6">
            <div className="flex flex-wrap justify-center gap-4">
              {products.map((product) => (
                <div
                  key={product.name}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-medium",
                    product.color
                  )}
                >
                  <product.icon className="w-4 h-4" />
                  {product.name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Scaling Test */}
        <section className="rounded-lg overflow-hidden shadow-sm border">
          <div className="bg-[var(--ornl-slate)] text-white px-4 py-3">
            <h2 className="text-sm font-semibold tracking-wider uppercase text-center">Scaling Test</h2>
          </div>
          <div className="p-4 md:p-6 space-y-4">
            <p className="text-center font-medium text-lg text-balance">
              If the lab doubled tomorrow, <span className="text-[var(--ornl-green)]">would our costs double?</span>
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Expected scaling */}
              <div className="space-y-3">
                <h3 className="font-semibold text-sm text-muted-foreground">Operational Costs</h3>
                <div className="space-y-2">
                  <ScalingRow label="Payroll" scaling="doubles" trend="up" />
                  <ScalingRow label="Procurement" scaling="doubles" trend="up" />
                  <ScalingRow label="Research" scaling="doubles" trend="up" />
                </div>
              </div>

              {/* Knowledge systems */}
              <div className="space-y-3">
                <h3 className="font-semibold text-sm text-[var(--ornl-green)]">Knowledge Systems</h3>
                <div className="space-y-2">
                  <ScalingRow label="Search time" scaling="stays flat" trend="flat" />
                  <ScalingRow label="Policy lookup time" scaling="stays flat" trend="flat" />
                  <ScalingRow label="Audit response time" scaling="stays flat" trend="flat" />
                </div>
              </div>
            </div>

            <p className="text-center text-sm text-muted-foreground pt-2 border-t">
              The difference between those lines is the <span className="font-semibold text-foreground">value</span>.
            </p>
          </div>
        </section>

        {/* Application Development Role */}
        <section className="rounded-lg overflow-hidden shadow-sm border bg-gradient-to-br from-[var(--ornl-blue)]/5 to-transparent">
          <div className="bg-[var(--ornl-blue)] text-white px-4 py-3">
            <h2 className="text-sm font-semibold tracking-wider uppercase text-center">Application Development</h2>
          </div>
          <div className="p-6 space-y-4 text-center">
            <p className="text-muted-foreground">
              Application Development does not deliver <span className="font-semibold text-foreground">mission outcomes</span> directly.
            </p>
            <p className="text-muted-foreground">
              It delivers <span className="font-semibold text-[var(--ornl-green)]">products</span> that enable these{" "}
              <span className="font-semibold text-[var(--ornl-blue)]">value systems</span>.
            </p>
          </div>
        </section>

        {/* Footer Message */}
        <footer className="text-center py-6 border-t space-y-2">
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto text-balance">
            Mission outcomes depend on value systems. Value systems depend on digital products. 
            Application Development builds and operates those products.
          </p>
        </footer>
      </div>
    </div>
  )
}

function MissionOutcome({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2 group">
      <div className="w-16 h-16 rounded-full bg-white border-2 border-[var(--ornl-green-dark)]/20 flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:border-[var(--ornl-green)] transition-all">
        <Icon className="w-7 h-7 text-[var(--ornl-green-dark)]" />
      </div>
      <span className="text-sm font-medium text-foreground">{label}</span>
    </div>
  )
}

function ValueSystemCard({
  system,
  isExpanded,
  onToggle,
  variant,
}: {
  system: ValueSystem
  isExpanded: boolean
  onToggle: () => void
  variant: "existential" | "compounding"
}) {
  const bgColor = variant === "existential" ? "bg-[var(--ornl-green)]/5" : "bg-[var(--ornl-blue)]/5"
  const borderColor = variant === "existential" ? "border-[var(--ornl-green)]/20" : "border-[var(--ornl-blue)]/20"
  const accentColor = variant === "existential" ? "text-[var(--ornl-green)]" : "text-[var(--ornl-blue)]"

  return (
    <div
      className={cn(
        "rounded-lg border p-3 cursor-pointer transition-all hover:shadow-md",
        bgColor,
        borderColor,
        isExpanded && "ring-2 ring-offset-2",
        isExpanded && (variant === "existential" ? "ring-[var(--ornl-green)]" : "ring-[var(--ornl-blue)]")
      )}
      onClick={onToggle}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1">
          <h3 className={cn("font-semibold text-sm", accentColor)}>{system.name}</h3>
          {system.pempGoal && (
            <span className="text-xs text-muted-foreground">{system.pempGoal}</span>
          )}
        </div>
        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        ) : (
          <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        )}
      </div>

      {isExpanded && (
        <div className="mt-3 pt-3 border-t border-border/50 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <p className="text-xs text-muted-foreground">{system.description}</p>
          {system.valueStreams && (
            <div className="space-y-1">
              <span className="text-xs font-medium text-muted-foreground">Value Streams:</span>
              <ul className="text-xs space-y-0.5">
                {system.valueStreams.map((stream) => (
                  <li key={stream} className="flex items-center gap-1.5">
                    <div className="w-1 h-1 rounded-full bg-current opacity-50" />
                    {stream}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function FlowArrow() {
  return (
    <div className="flex justify-center">
      <div className="w-0.5 h-6 bg-gradient-to-b from-[var(--ornl-green)] to-[var(--ornl-blue)]" />
    </div>
  )
}

function FlowItem({
  label,
  description,
  isFirst,
  isLast,
}: {
  label: string
  description: string
  isFirst?: boolean
  isLast?: boolean
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col items-center">
        {!isFirst && <div className="w-0.5 h-2 bg-border" />}
        <div className="w-3 h-3 rounded-full bg-[var(--ornl-blue)] border-2 border-white shadow-sm" />
        {!isLast && <div className="w-0.5 h-2 bg-border" />}
      </div>
      <div>
        <div className="font-medium text-sm">{label}</div>
        <div className="text-xs text-muted-foreground">{description}</div>
      </div>
    </div>
  )
}

function ScalingRow({
  label,
  scaling,
  trend,
}: {
  label: string
  scaling: string
  trend: "up" | "flat"
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <div className="flex items-center gap-2">
        <span className={trend === "flat" ? "text-[var(--ornl-green)] font-medium" : "text-foreground"}>
          {scaling}
        </span>
        <div
          className={cn(
            "w-8 h-0.5 rounded",
            trend === "up" ? "bg-muted-foreground/30" : "bg-[var(--ornl-green)]"
          )}
          style={{
            transform: trend === "up" ? "rotate(-15deg)" : "none",
          }}
        />
      </div>
    </div>
  )
}
