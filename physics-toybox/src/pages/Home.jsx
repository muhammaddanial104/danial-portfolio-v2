import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDownRight, Sparkles, Waves, Compass, Terminal, Layers, CheckCircle2 } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import WordRevealHero from '../animations/WordRevealHero.jsx'
import CharRevealLabel from '../animations/CharRevealLabel.jsx'
import MagneticButton from '../animations/MagneticButton.jsx'
import ScrollTextReveal from '../animations/ScrollTextReveal.jsx'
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
      {/* 1. Cinematic Hero Section */}
      <section className="relative min-h-[95vh] flex flex-col justify-between w-full pt-28 pb-12 md:pt-40 md:pb-16 overflow-hidden">
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 md:px-12 w-full flex-1 flex flex-col justify-between">
          {/* Top Editorial Eyebrow & Status Tag */}
          <div className="flex items-center justify-between gap-2 border-b border-[#34443B] pb-4 md:pb-6 font-mono text-[9px] sm:text-[10px] md:text-[11px] uppercase tracking-widest text-[#78877E]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#91A99A] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#91A99A]" />
              </span>
              <CharRevealLabel text="DANIAL" className="text-[#A9B2AA] truncate font-semibold" delay={0.25} useScrollTrigger={false} />
            </div>

            <div className="flex items-center gap-4 flex-shrink-0">
              <span className="hidden md:inline-block">FULL-STACK & AI DEVELOPER</span>
            </div>
          </div>

          {/* Hero Central Editorial Statement */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="my-auto py-10 md:py-16 max-w-5xl z-10 relative"
          >
            {/* Subtle, soft ambient dark vignette for maximum text contrast against 3D WebGL waves */}
            <div
              className="pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(16,26,24,0.75)_0%,rgba(16,26,24,0.4)_55%,transparent_80%)] blur-2xl"
              aria-hidden="true"
            />

            {/* Subtitle Badge */}
            <motion.div
              variants={itemVariants}
              className="mb-5 md:mb-7 inline-flex items-center gap-2 rounded-full border border-[#34443B] bg-[#1C2925] px-3.5 py-1.5 backdrop-blur-md"
            >
              <Sparkles size={13} className="text-[#91A99A] animate-pulse flex-shrink-0" />
              <span className="font-mono text-[9px] sm:text-[11px] uppercase tracking-wider text-[#A9B2AA]">
                Full-Stack Web <span className="text-[#91A99A]">•</span> MERN Architecture <span className="text-[#91A99A]">•</span> AI Automation
              </span>
            </motion.div>

            {/* Cinematic Word-by-Word Reveal Headline */}
            <WordRevealHero delay={0.5} className="text-[clamp(2.35rem,8.6vw,8.4rem)]" />

            {/* Descriptive Editorial Paragraph */}
            <motion.p
              variants={itemVariants}
              className="mt-6 md:mt-8 max-w-2xl font-display text-sm sm:text-base md:text-xl leading-relaxed text-[#A9B2AA]"
            >
              Developing full-stack MERN applications, client-side web utilities, and interactive digital experiences. 
              Crafting software that combines clean engineering with memorable visual presence.
            </motion.p>

            {/* Action Buttons: True page routing */}
            <motion.div
              variants={itemVariants}
              className="mt-8 md:mt-11 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <MagneticButton
                to="/projects"
                className="group flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-mono text-xs uppercase tracking-wider font-semibold btn-primary"
              >
                <span>Explore {projectsData.length} Projects</span>
                <ArrowDownRight
                  size={15}
                  className="transition-transform duration-300 group-hover:rotate-[-45deg]"
                />
              </MagneticButton>

              <MagneticButton
                to="/about"
                className="group flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono text-xs uppercase tracking-wider btn-secondary"
              >
                <span>The Philosophy</span>
                <ArrowUpRight
                  size={14}
                  className="text-[#91A99A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </MagneticButton>

              {/* Interactive hint */}
              <div className="hidden lg:flex items-center gap-2 ml-4 font-mono text-[10px] uppercase tracking-widest text-[#78877E]">
                <Waves size={14} className="text-[#91A99A] animate-pulse" />
                <span>Move cursor to ripple liquid energy waves</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom Editorial Specs Bar */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-3 gap-2 sm:gap-6 border-t border-[#34443B] pt-5 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-[#78877E] z-10"
          >
            <div>
              <span className="block text-[#91A99A] font-semibold text-[8px] sm:text-[10px]">01 / DISCIPLINES</span>
              <span className="mt-1 block text-[#A9B2AA] truncate">Full-Stack & AI Automation</span>
            </div>
            <div>
              <span className="block text-[#91A99A] font-semibold text-[8px] sm:text-[10px]">02 / CORE STACK</span>
              <span className="mt-1 block text-[#A9B2AA] truncate">MERN • Next.js • Python</span>
            </div>
            <div>
              <span className="block text-[#91A99A] font-semibold text-[8px] sm:text-[10px]">03 / AESTHETIC</span>
              <span className="mt-1 block text-[#A9B2AA] truncate">Midnight Forest & Sage</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Featured Projects Teaser Section */}
      <section className="border-t border-[#34443B] py-24 md:py-32 w-full overflow-hidden bg-[#141F1C]/40 backdrop-blur-sm">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-12 w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#91A99A] flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#91A99A]" />
                <CharRevealLabel text="CURATED PORTFOLIO HIGHLIGHTS" />
              </span>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-[#E8E5DC]">
                FEATURED <span className="text-shimmer-forest italic font-display">WORKS.</span>
              </h2>
            </div>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#91A99A] hover:text-[#E8E5DC] transition-colors"
            >
              <span>View All {projectsData.length} Projects</span>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((proj, idx) => (
              <div
                key={proj.id}
                className="group relative rounded-2xl card-glow-border bg-[#1C2925] p-6 md:p-8 backdrop-blur-xl shadow-glass transition-all duration-300 hover:shadow-[0_0_25px_rgba(145,169,154,0.15)] hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[#91A99A] font-mono text-[10px]">
                    <span className="text-[#91A99A] font-semibold">PROJECT // {proj.num}</span>
                    <span className="rounded-full border border-[#34443B] bg-[#141F1C] px-2.5 py-0.5 text-[#E8E5DC]">{proj.category}</span>
                  </div>

                  <h3 className="mt-5 font-editorial text-2xl font-bold text-[#E8E5DC] group-hover:text-[#B2C5B5] transition-colors">
                    {proj.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#A9B2AA] font-display">
                    {proj.shortDesc}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {proj.tech.slice(0, 3).map((t) => (
                      <span key={t} className="rounded-md border border-[#34443B] bg-[#141F1C] px-2 py-0.5 font-mono text-[9px] text-[#A9B2AA]">
                        {t}
                      </span>
                    ))}
                    {proj.tech.length > 3 && (
                      <span className="rounded-md border border-[#34443B] bg-[#25342E] px-1.5 py-0.5 font-mono text-[9px] text-[#91A99A]">
                        +{proj.tech.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#29382F] flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${
                    proj.status === 'Completed'
                      ? 'text-emerald-400'
                      : proj.status === 'Under Development'
                        ? 'text-[#A9B2AA]'
                        : 'text-[#91A99A]'
                  }`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${
                      proj.status === 'Completed'
                        ? 'bg-emerald-400'
                        : proj.status === 'Under Development'
                          ? 'bg-[#91A99A] animate-pulse'
                          : 'bg-[#91A99A]/70'
                    }`} />
                    {proj.status}
                  </span>

                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#91A99A] group-hover:text-[#B2C5B5] transition-colors"
                  >
                    <span>Details</span>
                    <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Callout Banner */}
          <div className="mt-12 rounded-2xl card-glow-border bg-[#1C2925] border border-[#34443B] p-6 sm:p-8 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <h4 className="font-editorial text-lg sm:text-xl font-bold text-[#E8E5DC]">
                Discover All {projectsData.length} Engineered Projects
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-[#A9B2AA] font-display">
                Explore MERN stack client deliverables, AI guidance engines, developer utilities, and real-time systems with complete architecture breakdowns.
              </p>
            </div>
            <MagneticButton
              to="/projects"
              className="flex-shrink-0 rounded-full px-6 py-3 font-mono text-xs uppercase tracking-wider font-semibold btn-primary"
            >
              View Full Archive ({projectsData.length})
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* 3. Narrative Portal Teaser */}
      <section className="border-t border-[#34443B] py-20 md:py-28 w-full overflow-hidden bg-gradient-to-b from-transparent to-[#141F1C]/60">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-12 w-full text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-[#91A99A] flex items-center justify-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#91A99A] animate-pulse" />
            <CharRevealLabel text="THE DANIAL® ARCHITECTURE" />
          </span>
          <h2 className="mt-4 font-editorial text-3xl sm:text-4xl md:text-6xl font-bold text-[#E8E5DC] max-w-3xl mx-auto leading-tight">
            NOT JUST A DEVELOPER. <br />
            <span className="text-shimmer-forest">AN EXPLORER OF WHAT IS POSSIBLE.</span>
          </h2>
          <p className="mt-6 font-display text-sm sm:text-base md:text-lg text-[#A9B2AA] max-w-xl mx-auto leading-relaxed">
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
