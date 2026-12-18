import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Layout,
  Server,
  Bot,
  Workflow,
  Layers,
  Cpu,
  Code2,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import CharRevealLabel from '../animations/CharRevealLabel.jsx'
import MagneticButton from '../animations/MagneticButton.jsx'
import { coreDisciplines, techStackItems } from '../data/skills.js'
import { projectsData } from '../data/projects.js'

/**
 * ============================================================================
 * DANIAL® — Skills & Architecture Route (/skills)
 * ============================================================================
 *
 * Interactive Sunset Prism & Dark Velvet Technical Arsenal:
 * 1. Core Engineering Disciplines (Frontend, Backend, AI Chatbots,
 *    AI Automation, Full Stack, AI Engineer)
 * 2. Interactive Filterable Tech Stack & Languages Matrix
 *    (HTML, CSS, Bootstrap, Tailwind CSS, JavaScript, React.js, TypeScript,
 *    Next.js, Express.js, Node.js, MongoDB, Python, n8n, System Design)
 * 3. Architectural Callout Banner
 */

const iconMap = {
  Layout,
  Server,
  Bot,
  Workflow,
  Layers,
  Cpu,
  Code2,
}

const FILTER_TABS = ['All', 'Frontend', 'Backend & DB', 'AI & Automation', 'Architecture']

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredTech =
    activeFilter === 'All'
      ? techStackItems
      : techStackItems.filter((item) => item.group === activeFilter)

  return (
    <PageTransition className="relative pt-28 pb-24 md:pt-36 md:pb-32 overflow-hidden">
      {/* Subtle Architectural Grid Overlay matching Hero Design 4 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-65"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '58px 58px',
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 20%, black 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 20%, black 35%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 md:px-12 w-full">
        {/* 1. Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="border-b border-white/[0.08] pb-10 mb-14"
        >
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5757] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5757] shadow-[0_0_10px_#FF5757]" />
            </span>
            <CharRevealLabel
              text="04 // TECHNICAL ARSENAL & CAPABILITIES"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9CA3AF]"
              useScrollTrigger={false}
            />
          </div>

          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-[-0.03em] text-[#F9FAFB] leading-[1.03]">
            SKILLS &amp;{' '}
            <span className="text-shimmer-prism">ARCHITECTURE.</span>
          </h1>

          <p className="mt-5 max-w-2xl font-display text-sm sm:text-base md:text-[17px] text-[#9CA3AF] leading-relaxed">
            Full-stack engineering meets autonomous AI systems — spanning modern frontend craft, scalable backend APIs, intelligent chatbots, n8n workflow automation, and production system design.
          </p>

          {/* Compact Metric Pills */}
          <div className="mt-7 flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#9CA3AF]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#111422]/90 px-3.5 py-1.5 text-[#F9FAFB]">
              <Sparkles size={13} className="text-[#FF884B]" />
              {coreDisciplines.length} Core Disciplines
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#111422]/90 px-3.5 py-1.5">
              <Code2 size={13} className="text-[#A855F7]" />
              {techStackItems.length} Languages &amp; Technologies
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#111422]/90 px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              Production Ready
            </span>
          </div>
        </motion.div>

        {/* 2. Core Engineering Disciplines (6 Animated Bento Cards) */}
        <section className="mb-20" aria-labelledby="disciplines-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF884B]">
                CORE SPECIALIZATIONS
              </span>
              <h2
                id="disciplines-heading"
                className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F9FAFB]"
              >
                Engineering Disciplines
              </h2>
            </div>
            <p className="font-mono text-[11px] text-[#6B7280]">
              Click any discipline to filter technologies below
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreDisciplines.map((item, idx) => {
              const Icon = iconMap[item.iconName] || Code2
              const isSelected = activeFilter !== 'All' && activeFilter === item.filterGroup

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveFilter(item.filterGroup)}
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{
                    y: -7,
                    scale: 1.015,
                    transition: { type: 'spring', stiffness: 320, damping: 24 },
                  }}
                  className={`group relative text-left rounded-2xl border p-6 sm:p-7 backdrop-blur-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#141829]/95 border-[#FF5757]/60 shadow-[0_12px_40px_rgba(255,87,87,0.18)]'
                      : 'bg-[#0E111D]/90 border-white/[0.08] hover:border-[#FF5757]/45 hover:shadow-[0_14px_45px_rgba(255,87,87,0.14),0_0_24px_rgba(168,85,247,0.12)]'
                  }`}
                >
                  {/* Top Animated Gradient Sweep */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF884B] to-[#A855F7] transition-opacity duration-400 ${
                      isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />

                  {/* Subtle Corner Aura */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-14 -right-14 h-36 w-36 rounded-full opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle, ${item.accent}2E, transparent 70%)`,
                    }}
                  />

                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#161A2B] border border-white/[0.08] transition-transform duration-300 group-hover:scale-110"
                        style={{ color: item.accent }}
                      >
                        <Icon size={20} />
                      </div>
                      <span className="font-mono text-[11px] tracking-widest text-[#6B7280] group-hover:text-[#FF884B] transition-colors">
                        {item.num} // ROLE
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F9FAFB] group-hover:text-[#FF884B] transition-colors">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#9CA3AF]">
                      {item.description}
                    </p>
                  </div>

                  {/* Mini Tags */}
                  <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.07] bg-[#141826] px-2.5 py-1 font-mono text-[10px] text-[#D1D5DB] group-hover:border-white/[0.14] transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.button>
              )
            })}
          </div>
        </section>

        {/* 3. Languages, Frameworks & System Design Matrix */}
        <section className="mb-20" aria-labelledby="stack-heading">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A855F7]">
                LANGUAGES, FRAMEWORKS &amp; TOOLS
              </span>
              <h2
                id="stack-heading"
                className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F9FAFB]"
              >
                Core Technology Stack
              </h2>
            </div>

            {/* Interactive Category Filter Bar */}
            <div
              role="tablist"
              aria-label="Filter technologies by category"
              className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-[#0D101B]/90 p-1.5 backdrop-blur-xl"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab
                const count =
                  tab === 'All'
                    ? techStackItems.length
                    : techStackItems.filter((t) => t.group === tab).length

                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab)}
                    className={`relative rounded-xl px-3.5 py-2 font-mono text-[11px] font-medium transition-colors ${
                      active ? 'text-white' : 'text-[#9CA3AF] hover:text-[#F9FAFB]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skillsFilterPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FF5757] to-[#FF884B] shadow-[0_0_18px_rgba(255,87,87,0.35)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{tab}</span>
                      <span
                        className={`text-[10px] ${
                          active ? 'text-white/90' : 'text-[#6B7280]'
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Animated Grid of All 14 Languages & Technologies */}
          <motion.div
            layout
            className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredTech.map((tech, idx) => (
                <motion.div
                  key={tech.name}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.035,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{
                    y: -5,
                    scale: 1.02,
                    transition: { type: 'spring', stiffness: 340, damping: 22 },
                  }}
                  className="group relative rounded-2xl border border-white/[0.08] bg-[#0F1320]/90 hover:border-white/[0.18] p-4 sm:p-5 backdrop-blur-xl overflow-hidden transition-shadow duration-300 hover:shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
                >
                  {/* Subtle Brand-Tinted Glow on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 rounded-full opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle, ${tech.color}38, transparent 70%)`,
                    }}
                  />

                  <div className="relative z-10 flex items-center gap-3.5">
                    {/* Authentic Brand-Colored Tech Monogram Badge */}
                    <div
                      className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border bg-[#161B2C] font-mono text-xs font-bold tracking-tight transition-transform duration-300 group-hover:scale-110"
                      style={{
                        color: tech.color,
                        borderColor: `${tech.color}40`,
                        boxShadow: `inset 0 0 14px ${tech.color}18`,
                      }}
                    >
                      {tech.short}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-[15px] font-bold text-[#F9FAFB] truncate group-hover:text-white">
                          {tech.name}
                        </h3>
                        <span
                          className="h-2 w-2 rounded-full flex-shrink-0 transition-transform duration-300 group-hover:scale-125"
                          style={{
                            backgroundColor: tech.color,
                            boxShadow: `0 0 10px ${tech.color}`,
                          }}
                        />
                      </div>
                      <p className="mt-0.5 text-[11.5px] text-[#9CA3AF] truncate">
                        {tech.role}
                      </p>
                    </div>
                  </div>

                  {/* Subtle Bottom Metadata Strip */}
                  <div className="relative z-10 mt-4 pt-3 border-t border-white/[0.05] flex items-center justify-between font-mono text-[10px]">
                    <span className="uppercase tracking-wider text-[#6B7280]">
                      {tech.group}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 font-medium"
                      style={{ color: tech.color }}
                    >
                      Production
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* 4. Bottom Glowing Gradient-Rimmed Architectural CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[22px] p-[1.5px]"
          style={{
            background:
              'linear-gradient(135deg, rgba(255, 136, 75, 0.65) 0%, rgba(255, 87, 87, 0.45) 45%, rgba(168, 85, 247, 0.65) 100%)',
          }}
        >
          <div className="rounded-[20.5px] bg-[#0B0E18]/95 backdrop-blur-2xl p-7 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF884B]">
                PUTTING THE STACK IN MOTION
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#F9FAFB]">
                See These Technologies Live in {projectsData.length}+ Projects
              </h3>
              <p className="mt-2 max-w-xl text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                From full-stack MERN platforms and Next.js interfaces to autonomous AI chatbots and n8n automation pipelines — explore real production builds.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
              <MagneticButton
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5757] to-[#FF884B] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,87,87,0.35)] hover:brightness-105 transition-all"
              >
                <span>Explore Work</span>
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </MagneticButton>
              <MagneticButton
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2B3046] bg-[#131624] px-6 py-3 text-xs sm:text-sm font-semibold text-[#F9FAFB] hover:border-[#FF5757]/55 transition-all"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={14} className="text-[#FF884B]" />
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  )
}
