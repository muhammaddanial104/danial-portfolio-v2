import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Sparkles, Compass, Terminal, Layers, CheckCircle2 } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import CharRevealLabel from '../animations/CharRevealLabel.jsx'
import MagneticButton from '../animations/MagneticButton.jsx'
import ScrollTextReveal from '../animations/ScrollTextReveal.jsx'
import HeroAICommandCard from '../components/HeroAICommandCard.jsx'
import { projectsData } from '../data/projects.js'

/**
 * ============================================================================
 * DANIAL® — Home Page Route (/)
 * ============================================================================
 * 
 * 3D WORLD:
 * - Panel 1: Liquid Chrome Waves (Obsidian #08070D & Electric Violet #8B5CF6).
 * 
 * EDITORIAL LAYOUT SECTIONS:
 * 1. Cinematic Hero:
 *    - Word-by-word reveal: "I CREATE DIGITAL WORLDS."
 *    - Status badge: "DANIAL® ARCHIVE — ISSUE 2026.1"
 *    - Editorial mission statement and interactive CTAs
 * 2. Signature Highlights:
 *    - Featured project previews from 10 verified projects
 *    - Prominent link to complete /projects archive
 * 3. Kinetic Editorial Philosophy:
 *    - ScrollTextReveal illuminating developer vision and craftsmanship
 * 4. Multi-World Navigation Portal:
 *    - Direct entry points to About, Skills, and Contact
 */
export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.45,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
  }

  // Curate 3 featured projects from the verified list (ChatFlow AI, DevMaple, Danix Tools)
  const featuredIds = ['chatflow-ai', 'devmaple', 'danix-tools']
  const featuredProjects = featuredIds.map((id) => projectsData.find((p) => p.id === id)).filter(Boolean)

  return (
    <PageTransition>
      {/* 1. Interactive AI Command Center Hero Section (Design 4) */}
      <section className="relative min-h-[96vh] flex items-center w-full pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden">
        {/* Subtle Architectural Grid Overlay fading at edges (matches Design 4 reference) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-85"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
            backgroundSize: '58px 58px',
            maskImage: 'radial-gradient(ellipse 85% 80% at 55% 45%, black 35%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 85% 80% at 55% 45%, black 35%, transparent 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 md:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Editorial Statement, CTAs & Metrics */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="lg:col-span-6 relative"
            >
              {/* Soft dark vignette behind typography for crisp legibility over 3D waves */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10 bg-[radial-gradient(ellipse_at_left,rgba(9,10,16,0.88)_0%,rgba(9,10,16,0.45)_60%,transparent_85%)] blur-2xl"
              />

              {/* Eyebrow Status Line */}
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-2.5 mb-6"
              >
                <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5757] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF5757] shadow-[0_0_12px_rgba(255,87,87,0.9)]" />
                </span>
                <span className="font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-[#9CA3AF]">
                  FULL-STACK &amp; AGENTIC AI ARCHITECT
                </span>
              </motion.div>

              {/* Monumental Crisp White Headline */}
              <motion.h1
                variants={itemVariants}
                className="font-display text-[clamp(2.5rem,5.4vw,4.85rem)] font-black uppercase tracking-[-0.03em] leading-[1.03] text-[#F9FAFB]"
              >
                ENGINEERED FOR
                <br />
                INTELLIGENCE
                <br />
                &amp; DESIGN.
              </motion.h1>

              {/* Concise Editorial Intro */}
              <motion.p
                variants={itemVariants}
                className="mt-6 max-w-[520px] font-display text-[15px] sm:text-base md:text-[17px] leading-[1.68] text-[#9CA3AF]"
              >
                Building production-grade autonomous agents, full-stack MERN architectures, and bespoke generative interfaces. Bridging intelligent AI pipelines with world-class design engineering.
              </motion.p>

              {/* Dual Pill Action Buttons */}
              <motion.div
                variants={itemVariants}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <MagneticButton
                  to="/projects"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF5757] to-[#FF884B] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(255,87,87,0.38)] hover:shadow-[0_0_40px_rgba(255,87,87,0.55)] hover:brightness-105 transition-all duration-300"
                >
                  <span>Explore Work</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </MagneticButton>

                <MagneticButton
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-[#2B3046] bg-[#131624]/90 px-7 py-3.5 text-sm font-semibold text-[#F9FAFB] backdrop-blur-md hover:border-[#FF5757]/55 hover:bg-[#1B1F33] transition-all duration-300"
                >
                  Book a Call
                </MagneticButton>
              </motion.div>

              {/* Inline Credibility Metrics Row */}
              <motion.div
                variants={itemVariants}
                className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-[#9CA3AF]"
              >
                <div className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5757]" />
                  <span>{projectsData.length}+ Projects Shipped</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF884B]" />
                  <span>Full-Stack MERN &amp; AI</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5757]" />
                  <span>99.9% Pipeline Reliability</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column: Glowing Frosted-Glass Live AI Agent Command Card */}
            <div className="lg:col-span-6 w-full">
              <HeroAICommandCard />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Projects Teaser Section */}
      <section className="border-t border-[#232738] py-24 md:py-32 w-full overflow-hidden bg-[#10121C]/40 backdrop-blur-sm">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-12 w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF884B] flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5757]" />
                <CharRevealLabel text="CURATED PORTFOLIO HIGHLIGHTS" />
              </span>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-[#F9FAFB]">
                FEATURED <span className="text-shimmer-prism italic font-display">WORKS.</span>
              </h2>
            </div>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#FF884B] hover:text-[#F9FAFB] transition-colors"
            >
              <span>View All {projectsData.length} Projects</span>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((proj, idx) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 34, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -8,
                  scale: 1.015,
                  transition: { type: 'spring', stiffness: 320, damping: 24 },
                }}
                className="group relative rounded-2xl card-glow-border bg-[#151826]/90 p-6 md:p-8 backdrop-blur-xl shadow-glass transition-shadow duration-300 hover:shadow-[0_14px_45px_rgba(255,87,87,0.18),0_0_25px_rgba(168,85,247,0.14)] flex flex-col justify-between overflow-hidden"
              >
                {/* Animated Top Gradient Light Sweep on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF884B] to-[#A855F7] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                {/* Subtle Ambient Corner Glow on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,87,87,0.18),rgba(168,85,247,0.12),transparent_70%)] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"
                />
                <div>
                  <div className="flex items-center justify-between text-[#FF884B] font-mono text-[10px]">
                    <span className="text-[#FF884B] font-semibold">PROJECT // {proj.num}</span>
                    <span className="rounded-full border border-[#232738] bg-[#10121C] px-2.5 py-0.5 text-[#F9FAFB] group-hover:border-[#FF5757]/40 transition-colors">{proj.category}</span>
                  </div>

                  <h3 className="mt-5 font-editorial text-2xl font-bold text-[#F9FAFB] group-hover:text-[#FF884B] transition-colors">
                    {proj.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#9CA3AF] font-display">
                    {proj.shortDesc}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {proj.tech.slice(0, 3).map((t) => (
                      <span key={t} className="rounded-md border border-[#232738] bg-[#10121C] px-2 py-0.5 font-mono text-[9px] text-[#9CA3AF] group-hover:border-white/15 transition-colors">
                        {t}
                      </span>
                    ))}
                    {proj.tech.length > 3 && (
                      <span className="rounded-md border border-[#232738] bg-[#1C2033] px-1.5 py-0.5 font-mono text-[9px] text-[#FF884B]">
                        +{proj.tech.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#1C2030] flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${
                    proj.status === 'Completed'
                      ? 'text-emerald-400'
                      : proj.status === 'Under Development'
                        ? 'text-[#FF884B]'
                        : 'text-[#9CA3AF]'
                  }`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${
                      proj.status === 'Completed'
                        ? 'bg-emerald-400'
                        : proj.status === 'Under Development'
                          ? 'bg-[#FF884B] animate-pulse'
                          : 'bg-[#9CA3AF]/70'
                    }`} />
                    {proj.status}
                  </span>

                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#FF884B] group-hover:text-[#FF5757] transition-colors"
                  >
                    <span>Details</span>
                    <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Callout Banner */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -3, transition: { type: 'spring', stiffness: 300, damping: 24 } }}
            className="mt-12 rounded-2xl card-glow-border bg-[#151826]/90 border border-[#232738] hover:border-[#FF5757]/40 p-6 sm:p-8 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left transition-colors duration-300"
          >
            <div>
              <h4 className="font-editorial text-lg sm:text-xl font-bold text-[#F9FAFB]">
                Discover All {projectsData.length} Engineered Projects
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-[#9CA3AF] font-display">
                Explore MERN stack client deliverables, AI guidance engines, developer utilities, and real-time systems with complete architecture breakdowns.
              </p>
            </div>
            <MagneticButton
              to="/projects"
              className="flex-shrink-0 rounded-full px-6 py-3 font-mono text-xs uppercase tracking-wider font-semibold btn-primary"
            >
              View Full Archive ({projectsData.length})
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* 3. Narrative Portal Teaser */}
      <section className="border-t border-[#232738] py-20 md:py-28 w-full overflow-hidden bg-gradient-to-b from-transparent to-[#10121C]/60">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-12 w-full text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF884B] flex items-center justify-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FF5757] animate-pulse" />
            <CharRevealLabel text="THE DANIAL® ARCHITECTURE" />
          </span>
          <h2 className="mt-4 font-editorial text-3xl sm:text-4xl md:text-6xl font-bold text-[#F9FAFB] max-w-3xl mx-auto leading-tight">
            NOT JUST A DEVELOPER. <br />
            <span className="text-shimmer-prism">AN EXPLORER OF WHAT IS POSSIBLE.</span>
          </h2>
          <p className="mt-6 font-display text-sm sm:text-base md:text-lg text-[#9CA3AF] max-w-xl mx-auto leading-relaxed">
            Every digital world in this portfolio is powered by custom WebGL shaders, responsive geometry, and meticulous editorial craft.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <MagneticButton
              to="/about"
              className="rounded-full px-6 py-3 font-mono text-xs uppercase tracking-wider font-semibold btn-primary"
            >
              Read Full Manifesto
            </MagneticButton>
            <MagneticButton
              to="/skills"
              className="rounded-full px-6 py-3 font-mono text-xs uppercase tracking-wider btn-secondary"
            >
              Inspect Core Arsenal
            </MagneticButton>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
