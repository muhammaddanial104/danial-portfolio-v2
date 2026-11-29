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
        <div className="border-b border-[#232738] pb-8 mb-12">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#FF884B] mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5757] animate-pulse" />
            <CharRevealLabel text="04 // TECHNICAL PROFICIENCIES" />
          </div>
          <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#F9FAFB] leading-tight">
            DIGITAL <span className="text-shimmer-prism italic font-display">INTELLIGENCE.</span>
          </h1>
          <p className="mt-4 max-w-2xl font-display text-sm sm:text-base md:text-lg text-[#9CA3AF] leading-relaxed">
            {totalSkillsCount} core technologies structured across {skillsData.length} engineering disciplines — supporting full-stack web platforms, workflow automation, and structured interfaces.
          </p>

          {/* Capability Matrix Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#232738] bg-[#10121C] px-3 py-1 text-[#FF884B]">
              <Sparkles size={12} className="text-[#FF884B]" />
              {skillsData.length} Engineering Domains
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#232738] bg-[#151826] px-3 py-1 text-[#9CA3AF]">
              <Layers size={12} className="text-[#FF884B]" />
              {totalSkillsCount} Core Technologies
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#232738] bg-[#151826] px-3 py-1 text-[#9CA3AF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5757]" />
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
                className={`rounded-3xl card-glow-border bg-[#151826] p-6 sm:p-8 backdrop-blur-2xl shadow-glass flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,87,87,0.18)] ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                }`}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[#FF884B] font-mono text-xs">
                      <div className="p-2 rounded-xl bg-[#10121C] border border-[#232738] text-[#FF884B]">
                        <IconComponent size={18} />
                      </div>
                      <span className="font-semibold text-[#9CA3AF] tracking-wider">
                        CLUSTER // {category.clusterId}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[#6B7280] uppercase tracking-widest">
                      {category.skills.length} {category.skills.length === 1 ? 'Skill' : 'Skills'}
                    </span>
                  </div>

                  <h2 className="mt-5 font-editorial text-2xl sm:text-3xl font-bold text-[#F9FAFB]">
                    {category.category}
                  </h2>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed font-display">
                    {category.description}
                  </p>

                  {/* Skills Badges Container */}
                  <div className={`mt-6 ${isWide ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : 'space-y-2.5'}`}>
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`group flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-all duration-300 ${
                          skill.highlight
                            ? 'border-[#232738] bg-[#1C2033] hover:border-[#FF5757] hover:bg-[#151826]'
                            : 'border-[#1C2030] bg-[#10121C] hover:border-[#232738]'
                        }`}
                      >
                        <span className={`font-mono text-xs sm:text-sm flex items-center gap-2 ${skill.highlight ? 'text-[#F9FAFB] font-medium' : 'text-[#9CA3AF]'}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${skill.highlight ? 'bg-[#FF5757] shadow-[0_0_8px_#FF5757]' : 'bg-[#6B7280]'} group-hover:scale-125 transition-transform`} />
                          {skill.name}
                        </span>
                        <span className="rounded-full border border-[#232738] bg-[#10121C] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#9CA3AF] group-hover:text-[#F9FAFB] group-hover:border-[#FF5757] transition-colors">
                          Active
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1C2030] flex items-center justify-between font-mono text-[10px] text-[#6B7280] uppercase tracking-widest">
                  <span>Domain // {category.category}</span>
                  <span className="text-[#9CA3AF]">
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
            className="rounded-3xl card-glow-border bg-[#151826] border border-[#232738] p-6 sm:p-8 backdrop-blur-2xl shadow-glass flex flex-col justify-between col-span-1"
          >
            <div>
              <div className="flex items-center gap-2.5 text-[#FF884B] font-mono text-xs">
                <div className="p-2 rounded-xl bg-[#1C2033] border border-[#232738] text-[#FF884B]">
                  <Sparkles size={18} />
                </div>
                <span className="font-semibold text-[#9CA3AF] tracking-wider">
                  DISCIPLINE // OVERVIEW
                </span>
              </div>

              <h2 className="mt-5 font-editorial text-2xl sm:text-3xl font-bold text-[#F9FAFB]">
                Full-Stack Synergy
              </h2>
              <p className="mt-2.5 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed font-display">
                Connecting React, Next.js, and Node.js with Python scripting, database queries, and UI design to build functional modern web applications.
              </p>

              <div className="mt-6 space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between rounded-xl border border-[#232738] bg-[#10121C] px-3.5 py-2.5 text-[#9CA3AF]">
                  <span>MERN Stack</span>
                  <span className="text-[#F9FAFB] font-medium">Web Applications</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#232738] bg-[#10121C] px-3.5 py-2.5 text-[#9CA3AF]">
                  <span>AI & Automation</span>
                  <span className="text-[#F9FAFB] font-medium">Workflow Integration</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#232738] bg-[#10121C] px-3.5 py-2.5 text-[#9CA3AF]">
                  <span>UI/UX Design</span>
                  <span className="text-[#F9FAFB] font-medium">Interface Layouts</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#232738]">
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
