import React from 'react'
import { motion } from 'framer-motion'
import {
  Layout,
  Server,
  Database,
  Code2,
  Network,
  Cpu,
  Palette,
  Sparkles,
  Layers,
  ArrowUpRight
} from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import CharRevealLabel from '../animations/CharRevealLabel.jsx'
import MagneticButton from '../animations/MagneticButton.jsx'
import { skillsData } from '../data/skills.js'

/**
 * ============================================================================
 * DANIAL® — Skills Page Route (/skills)
 * ============================================================================
 * 
 * 3D WORLD:
 * - Panel 3: Digital Network & Energy Grid (1,600+ glowing nodes, vertical light streams).
 * 
 * CONTENT:
 * - 15 technical capabilities structured across 7 foundational disciplines:
 *   1. Frontend Development (HTML, CSS, Bootstrap, Tailwind CSS, JavaScript, React.js, Next.js)
 *   2. Backend Development (Node.js, Express.js, Django)
 *   3. Database (MongoDB)
 *   4. Programming (Python)
 *   5. APIs & Integration (REST APIs)
 *   6. AI & Automation (AI Automation)
 *   7. Design (UI/UX Design)
 * 
 * FACTUAL ACCURACY STANDARDS:
 * - Strictly neutral category descriptions.
 * - No arbitrary percentage bars, years of experience, or unverified mastery badges.
 * - Consistent dark obsidian and electric violet aesthetic.
 */

const iconMap = {
  Layout: Layout,
  Server: Server,
  Database: Database,
  Code: Code2,
  Network: Network,
  Cpu: Cpu,
  Palette: Palette,
}

export default function Skills() {
  const totalSkillsCount = skillsData.reduce((acc, cat) => acc + cat.skills.length, 0)

  return (
    <PageTransition className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-12 w-full">
        {/* Editorial Eyebrow & Headline */}
        <div className="border-b border-[#34443B] pb-8 mb-12">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#91A99A] mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#91A99A] animate-pulse" />
            <CharRevealLabel text="04 // TECHNICAL PROFICIENCIES" />
          </div>
          <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#E8E5DC] leading-tight">
            DIGITAL <span className="text-shimmer-forest italic font-display">INTELLIGENCE.</span>
          </h1>
          <p className="mt-4 max-w-2xl font-display text-sm sm:text-base md:text-lg text-[#A9B2AA] leading-relaxed">
            {totalSkillsCount} core technologies structured across {skillsData.length} engineering disciplines — supporting full-stack web platforms, workflow automation, and structured interfaces.
          </p>

          {/* Capability Matrix Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-[10px] uppercase tracking-wider text-[#A9B2AA]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34443B] bg-[#141F1C] px-3 py-1 text-[#91A99A]">
              <Sparkles size={12} className="text-[#91A99A]" />
              {skillsData.length} Engineering Domains
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34443B] bg-[#1C2925] px-3 py-1 text-[#A9B2AA]">
              <Layers size={12} className="text-[#91A99A]" />
              {totalSkillsCount} Core Technologies
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34443B] bg-[#1C2925] px-3 py-1 text-[#A9B2AA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#91A99A]" />
              Full-Stack & Applied AI Focus
            </span>
          </div>
        </div>

        {/* Skill Matrix Categories */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((category, idx) => {
            const IconComponent = iconMap[category.iconName] || Code2
            const isWide = category.skills.length > 4

            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className={`rounded-3xl card-glow-border bg-[#1C2925] p-6 sm:p-8 backdrop-blur-2xl shadow-glass flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_25px_rgba(145,169,154,0.15)] ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                }`}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[#91A99A] font-mono text-xs">
                      <div className="p-2 rounded-xl bg-[#141F1C] border border-[#34443B] text-[#91A99A]">
                        <IconComponent size={18} />
                      </div>
                      <span className="font-semibold text-[#A9B2AA] tracking-wider">
                        CLUSTER // {category.clusterId}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[#78877E] uppercase tracking-widest">
                      {category.skills.length} {category.skills.length === 1 ? 'Skill' : 'Skills'}
                    </span>
                  </div>

                  <h2 className="mt-5 font-editorial text-2xl sm:text-3xl font-bold text-[#E8E5DC]">
                    {category.category}
                  </h2>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#A9B2AA] leading-relaxed font-display">
                    {category.description}
                  </p>

                  {/* Skills Badges Container */}
                  <div className={`mt-6 ${isWide ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : 'space-y-2.5'}`}>
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`group flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-all duration-300 ${
                          skill.highlight
                            ? 'border-[#34443B] bg-[#25342E] hover:border-[#91A99A] hover:bg-[#1C2925]'
                            : 'border-[#29382F] bg-[#141F1C] hover:border-[#34443B]'
                        }`}
                      >
                        <span className={`font-mono text-xs sm:text-sm flex items-center gap-2 ${skill.highlight ? 'text-[#E8E5DC] font-medium' : 'text-[#A9B2AA]'}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${skill.highlight ? 'bg-[#91A99A] shadow-[0_0_8px_#91A99A]' : 'bg-[#78877E]'} group-hover:scale-125 transition-transform`} />
                          {skill.name}
                        </span>
                        <span className="rounded-full border border-[#34443B] bg-[#141F1C] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#A9B2AA] group-hover:text-[#E8E5DC] group-hover:border-[#91A99A] transition-colors">
                          Active
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#29382F] flex items-center justify-between font-mono text-[10px] text-[#78877E] uppercase tracking-widest">
                  <span>Domain // {category.category}</span>
                  <span className="text-[#A9B2AA]">
                    {category.skills.length} {category.skills.length === 1 ? 'Technology' : 'Technologies'}
                  </span>
                </div>
              </motion.div>
            )
          })}

          {/* Architectural Synthesis Overview Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="rounded-3xl card-glow-border bg-[#1C2925] border border-[#34443B] p-6 sm:p-8 backdrop-blur-2xl shadow-glass flex flex-col justify-between col-span-1"
          >
            <div>
              <div className="flex items-center gap-2.5 text-[#91A99A] font-mono text-xs">
                <div className="p-2 rounded-xl bg-[#25342E] border border-[#34443B] text-[#91A99A]">
                  <Sparkles size={18} />
                </div>
                <span className="font-semibold text-[#A9B2AA] tracking-wider">
                  DISCIPLINE // OVERVIEW
                </span>
              </div>

              <h2 className="mt-5 font-editorial text-2xl sm:text-3xl font-bold text-[#E8E5DC]">
                Full-Stack Synergy
              </h2>
              <p className="mt-2.5 text-xs sm:text-sm text-[#A9B2AA] leading-relaxed font-display">
                Connecting React, Next.js, and Node.js with Python scripting, database queries, and UI design to build functional modern web applications.
              </p>

              <div className="mt-6 space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between rounded-xl border border-[#34443B] bg-[#141F1C] px-3.5 py-2.5 text-[#A9B2AA]">
                  <span>MERN Stack</span>
                  <span className="text-[#E8E5DC] font-medium">Web Applications</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#34443B] bg-[#141F1C] px-3.5 py-2.5 text-[#A9B2AA]">
                  <span>AI & Automation</span>
                  <span className="text-[#E8E5DC] font-medium">Workflow Integration</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#34443B] bg-[#141F1C] px-3.5 py-2.5 text-[#A9B2AA]">
                  <span>UI/UX Design</span>
                  <span className="text-[#E8E5DC] font-medium">Interface Layouts</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#34443B]">
              <MagneticButton
                to="/projects"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 font-mono text-xs uppercase tracking-wider btn-primary"
              >
                <span>View Projects Archive</span>
                <ArrowUpRight size={14} />
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
