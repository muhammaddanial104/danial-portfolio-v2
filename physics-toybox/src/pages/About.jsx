import React from 'react'
import { motion } from 'framer-motion'
import {
  Compass,
  Sparkles,
  Layers,
  Cpu,
  Palette,
  Terminal,
  Code2,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Zap,
} from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import CharRevealLabel from '../animations/CharRevealLabel.jsx'
import ScrollTextReveal from '../animations/ScrollTextReveal.jsx'
import MagneticButton from '../animations/MagneticButton.jsx'

/**
 * ============================================================================
 * DANIAL® — About Page Route (/about)
 * ============================================================================
 * 
 * 3D WORLD:
 * - Panel 4: Cosmic Violet Aurora & Nebulae (atmospheric drifting curtains).
 * 
 * CONTENT:
 * - Editorial headline: "NOT JUST A DEVELOPER. AN EXPLORER OF WHAT IS POSSIBLE."
 * - Rapid 4-Pillar Telemetry Summary (Who I Am, What I Build, Tech Focus, Experience).
 * - Factually grounded narrative:
 *   • Full-stack web development & MERN applications
 *   • BS in Robotics & Autonomous Systems foundation
 *   • ITS Gujrat 6-month software engineering internship client deliverables
 *   • AI-powered applications & workflow automation
 *   • Interactive web experiences & UI/UX design
 * - Identity card & telemetry.
 */
export default function About() {
  return (
    <PageTransition className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-12 w-full">
        {/* Editorial Eyebrow & Headline */}
        <div className="border-b border-[#34443B] pb-8 mb-10">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#91A99A] mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#91A99A] animate-pulse" />
            <CharRevealLabel text="02 // PHILOSOPHY & ETHOS" />
          </div>
          <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#E8E5DC] leading-tight">
            NOT JUST A DEVELOPER. <br />
            <span className="text-shimmer-forest italic font-display">AN EXPLORER OF WHAT IS POSSIBLE.</span>
          </h1>

          {/* Rapid-Scan Executive Summary Strip */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 font-mono text-xs">
            <div className="p-3.5 rounded-2xl bg-[#1C2925] border border-[#34443B] backdrop-blur-md">
              <span className="text-[10px] uppercase tracking-widest text-[#91A99A] flex items-center gap-1.5 font-semibold mb-1">
                <Sparkles size={12} /> WHO I AM
              </span>
              <p className="text-[#E8E5DC] font-medium text-xs sm:text-sm">Muhammad Danial</p>
              <p className="text-[#A9B2AA] text-[11px]">AI Engineer & Creative Developer</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#1C2925] border border-[#34443B] backdrop-blur-md">
              <span className="text-[10px] uppercase tracking-widest text-[#91A99A] flex items-center gap-1.5 font-semibold mb-1">
                <Layers size={12} /> WHAT I BUILD
              </span>
              <p className="text-[#E8E5DC] font-medium text-xs sm:text-sm">AI SaaS & 3D Web Apps</p>
              <p className="text-[#A9B2AA] text-[11px]">Browser tools & full-stack systems</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#1C2925] border border-[#34443B] backdrop-blur-md">
              <span className="text-[10px] uppercase tracking-widest text-[#91A99A] flex items-center gap-1.5 font-semibold mb-1">
                <Cpu size={12} /> PRIMARY FOCUS
              </span>
              <p className="text-[#E8E5DC] font-medium text-xs sm:text-sm">AI & MERN Architecture</p>
              <p className="text-[#A9B2AA] text-[11px]">Agentic workflows & Three.js</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#1C2925] border border-[#34443B] backdrop-blur-md">
              <span className="text-[10px] uppercase tracking-widest text-emerald-400 flex items-center gap-1.5 font-semibold mb-1">
                <Briefcase size={12} /> EXPERIENCE
              </span>
              <p className="text-[#E8E5DC] font-medium text-xs sm:text-sm">ITS Gujrat Internship</p>
              <p className="text-[#A9B2AA] text-[11px]">6 Months MERN + Freelance & SaaS</p>
            </div>
          </div>
        </div>

        {/* Narrative Columns */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Personal Statement & Manifesto */}
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-3xl card-glow-border bg-[#1C2925] p-6 sm:p-10 backdrop-blur-2xl shadow-glass">
              <span className="font-mono text-xs uppercase tracking-widest text-[#91A99A] block mb-4">
                THE STUDIO MANIFESTO
              </span>
              <ScrollTextReveal
                text="In an industry increasingly filled with repetitive, templated layouts, we sculpt digital environments with tactile physics, intelligent automation, and robust full-stack architecture. Every system is built to evoke wonder and deliver performance."
                highlightWords={['templated', 'sculpt', 'environments', 'tactile', 'automation', 'architecture', 'wonder', 'performance']}
                className="text-lg sm:text-2xl font-editorial font-bold text-[#E8E5DC] leading-snug"
              />
              <p className="mt-6 font-display text-sm sm:text-base leading-relaxed text-[#A9B2AA]">
                My work centers on AI engineering, autonomous workflow automation, and full-stack MERN development. With an academic foundation in Robotics & Autonomous Systems and software engineering internship experience developing MERN e-commerce platforms at ITS Gujrat (March–August 2024), I engineer software with a focus on clean logic, user privacy, and dependable performance.
              </p>
              <p className="mt-3 font-display text-sm sm:text-base leading-relaxed text-[#A9B2AA]">
                From developing client-side document utilities like Toolora and Danix Tools to deploying live platforms like DevMaple and ChatFlow AI, the goal remains singular: engineer software that is practical, accessible, and memorable.
              </p>
            </div>

            {/* Core Competencies 2x2 Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="rounded-2xl card-glow-border bg-[#1C2925] p-6 backdrop-blur-xl">
                <Layers className="text-[#91A99A] mb-3" size={20} />
                <h3 className="font-editorial text-lg font-bold text-[#E8E5DC]">Full-Stack & MERN</h3>
                <p className="mt-2 text-xs sm:text-sm text-[#A9B2AA] leading-relaxed">
                  End-to-end web engineering with React, Node.js, Express 5, and MongoDB. Secure, API-driven architectures with role-based access control and Stripe checkout.
                </p>
              </div>

              <div className="rounded-2xl card-glow-border bg-[#1C2925] p-6 backdrop-blur-xl">
                <Cpu className="text-[#91A99A] mb-3" size={20} />
                <h3 className="font-editorial text-lg font-bold text-[#E8E5DC]">AI Engineering & Automation</h3>
                <p className="mt-2 text-xs sm:text-sm text-[#A9B2AA] leading-relaxed">
                  Architecting intelligent AI automations, agentic workflows, conversational LLM interfaces, and custom Python scripts that streamline repetitive operations.
                </p>
              </div>

              <div className="rounded-2xl card-glow-border bg-[#1C2925] p-6 backdrop-blur-xl">
                <Sparkles className="text-[#91A99A] mb-3" size={20} />
                <h3 className="font-editorial text-lg font-bold text-[#E8E5DC]">Interactive Experiences</h3>
                <p className="mt-2 text-xs sm:text-sm text-[#A9B2AA] leading-relaxed">
                  Infusing web interfaces with real-time WebGL canvas shaders, fluid dynamics, and smooth, responsive micro-interactions with Three.js.
                </p>
              </div>

              <div className="rounded-2xl card-glow-border bg-[#1C2925] p-6 backdrop-blur-xl">
                <Palette className="text-[#91A99A] mb-3" size={20} />
                <h3 className="font-editorial text-lg font-bold text-[#E8E5DC]">UI/UX & Design Systems</h3>
                <p className="mt-2 text-xs sm:text-sm text-[#A9B2AA] leading-relaxed">
                  Designing cohesive typography, dark visual themes, and accessible component structures that prioritize usability.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Identity Card & Discipline Overview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl card-glow-border bg-[#1C2925] border border-[#34443B] p-6 sm:p-8 backdrop-blur-2xl shadow-glass">
              <div className="flex items-center justify-between pb-6 border-b border-[#34443B]">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#25342E] border border-[#34443B] font-mono text-lg font-bold text-[#91A99A] shadow-glow-sm">
                    D
                  </div>
                  <div>
                    <h3 className="font-editorial text-xl font-bold text-[#E8E5DC]">DANIAL®</h3>
                    <span className="font-mono text-[10px] text-[#91A99A] uppercase tracking-wider">
                      AI Engineer & Full-Stack Developer
                    </span>
                  </div>
                </div>
                <span className="rounded-full border border-[#34443B] bg-[#141F1C] px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-[#91A99A]">
                  Active
                </span>
              </div>

              <div className="mt-6 space-y-3.5 font-mono text-xs">
                <div className="flex justify-between border-b border-[#29382F] pb-2">
                  <span className="text-[#78877E]">LOCATION:</span>
                  <span className="text-[#E8E5DC]">Gujrat, Pakistan</span>
                </div>
                <div className="flex justify-between border-b border-[#29382F] pb-2">
                  <span className="text-[#78877E]">PRIMARY FOCUS:</span>
                  <span className="text-[#91A99A]">AI Engineering, AI Automation & Full-Stack</span>
                </div>
                <div className="flex justify-between border-b border-[#29382F] pb-2">
                  <span className="text-[#78877E]">FOUNDATION:</span>
                  <span className="text-[#E8E5DC]">BS Robotics & Autonomous Systems</span>
                </div>
                <div className="flex justify-between border-b border-[#29382F] pb-2">
                  <span className="text-[#78877E]">EXPERTISE:</span>
                  <span className="text-[#E8E5DC]">Web Utilities & UI/UX</span>
                </div>
                <div className="flex justify-between border-b border-[#29382F] pb-2">
                  <span className="text-[#78877E]">PHILOSOPHY:</span>
                  <span className="text-[#E8E5DC]">Form + Function in Harmony</span>
                </div>
                <div className="flex justify-between pb-2">
                  <span className="text-[#78877E]">COLLABORATION:</span>
                  <span className="text-[#91A99A] font-semibold">Available for Select Projects</span>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <MagneticButton
                  to="/contact"
                  className="w-full rounded-xl py-3.5 font-mono text-xs uppercase tracking-wider btn-primary text-center"
                >
                  Initiate Discussion
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
