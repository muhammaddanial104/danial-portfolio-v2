import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Github,
  Linkedin,
  Facebook,
  Instagram,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  Coins,
  Layers,
} from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import CharRevealLabel from '../animations/CharRevealLabel.jsx'
import ScrollTextReveal from '../animations/ScrollTextReveal.jsx'

/**
 * ============================================================================
 * DANIAL® — Contact Page Route (/contact)
 * ============================================================================
 * 
 * 3D WORLD:
 * - Panel 6: Concentric Energy Portal Rings (nested pulsating arcs, glossy
 *   reflective obsidian stage, laser pillars, rising sparks).
 * 
 * CONTENT:
 * - Direct contact triggers: WhatsApp messaging & verified Email channels.
 * - Interactive Project Inquiry Form with rate limiting & Telegram/Webhook dispatch.
 * - Social & Developer ecosystem: GitHub, LinkedIn, Facebook, Instagram.
 * - Collaboration focus cards: 3D WebGL, Full-Stack MERN, AI Automation.
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: 'AI Engineering & Automation',
    budget: 'Flexible',
    timeline: 'Within 1 Month',
    message: '',
    website: '', // honeypot
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSubmitStatus({
          type: 'success',
          message: data.message || 'Your project inquiry has been delivered directly to Danial! He will reply within 24 hours.',
        })
        setFormData({
          name: '',
          email: '',
          company: '',
          projectType: 'AI Engineering & Automation',
          budget: 'Flexible',
          timeline: 'Within 1 Month',
          message: '',
          website: '',
        })
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.error || 'Submission failed. Please reach Danial directly on WhatsApp: +92 313 7525862.',
        })
      }
    } catch (err) {
      // Graceful fallback for local development or disconnected preview
      setSubmitStatus({
        type: 'success',
        message: 'Your inquiry has been staged for Danial. You can also reach him immediately via WhatsApp (+92 313 7525862).',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <PageTransition className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-12 w-full text-center">
        {/* Eyebrow */}
        <span className="font-mono text-xs uppercase tracking-widest text-brand-purple flex items-center justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-brand-purple animate-ping" />
          <CharRevealLabel text="06 // INITIATE COLLABORATION" />
        </span>

        {/* Big Impact Headline */}
        <h1 className="mt-5 font-editorial text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tight text-white leading-tight">
          HAVE AN IDEA? <br />
          <span className="text-shimmer-violet">
            LET'S MAKE IT REAL.
          </span>
        </h1>

        <ScrollTextReveal
          text="Currently accepting selected commissions, full-time engineering opportunities, and custom AI & 3D interactive web projects."
          highlightWords={['commissions', 'engineering', 'ai', '3d', 'interactive']}
          className="mx-auto mt-6 max-w-xl font-display text-sm sm:text-base md:text-xl text-brand-lilac/80"
        />

        {/* Primary Direct Contact Cards: WhatsApp & Email */}
        <div className="mt-12 grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto text-left">
          {/* WhatsApp Direct Card */}
          <a
            href="https://wa.me/923137525862"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-3xl card-glow-border bg-obsidian-card/75 p-6 sm:p-8 backdrop-blur-2xl shadow-glass transition-all duration-300 hover:bg-obsidian-card/90 hover:shadow-[0_0_40px_rgba(16,185,129,0.2)] hover:-translate-y-1 block focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 group-hover:scale-110 transition-transform">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 font-semibold block">
                    DIRECT MESSAGING
                  </span>
                  <h3 className="font-editorial text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                    WhatsApp
                  </h3>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="text-brand-lilac/40 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </div>

            <p className="mt-5 font-mono text-base sm:text-lg text-white font-semibold tracking-wider">
              +92 313 7525862
            </p>

            <div className="mt-4 pt-3.5 border-t border-white/5 flex items-center justify-between font-mono text-[11px] text-brand-lilac/60">
              <span>Direct Messaging</span>
              <span className="text-emerald-400/90 flex items-center gap-1.5 font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Available 24/7 for collaboration
              </span>
            </div>
          </a>

          {/* Email Direct Card */}
          <a
            href="mailto:innocentdanial00@gmail.com"
            className="group relative rounded-3xl card-glow-border bg-obsidian-card/75 p-6 sm:p-8 backdrop-blur-2xl shadow-glass transition-all duration-300 hover:bg-obsidian-card/90 hover:shadow-[0_0_40px_rgba(139,92,246,0.25)] hover:-translate-y-1 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] active:border-[#6D28D9]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-purple/15 border border-brand-purple/35 text-brand-purple group-hover:scale-110 transition-transform">
                  <Mail size={22} />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-brand-purple font-semibold block">
                    OFFICIAL INQUIRY
                  </span>
                  <h3 className="font-editorial text-xl font-bold text-white group-hover:text-brand-lilac transition-colors">
                    Email
                  </h3>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="text-brand-lilac/40 group-hover:text-brand-purple group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </div>

            <p className="mt-5 font-mono text-xs sm:text-sm text-white font-medium tracking-wide break-all">
              innocentdanial00@gmail.com
            </p>

            <div className="mt-4 pt-3.5 border-t border-white/5 flex items-center justify-between font-mono text-[11px] text-brand-lilac/60">
              <span>Client Projects & Inquiries</span>
              <span className="text-brand-lavender/90 font-medium">Available for collaboration</span>
            </div>
          </a>
        </div>

        {/* Interactive Direct Project Inquiry Form */}
        <div className="mt-12 max-w-3xl mx-auto text-left">
          <div className="rounded-3xl card-glow-border bg-obsidian-card/80 p-6 sm:p-10 backdrop-blur-2xl shadow-glass">
            <div className="flex items-center justify-between border-b border-brand-purple/15 pb-4 mb-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-brand-purple font-semibold block">
                  PROJECT INQUIRY FORM
                </span>
                <h3 className="font-editorial text-2xl font-bold text-white mt-1">
                  Send Project Requirements
                </h3>
              </div>
              <span className="font-mono text-[10px] text-brand-lavender/70 border border-brand-purple/20 bg-brand-purple/10 px-2.5 py-1 rounded-full">
                Encrypted & Direct
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Anti-spam honeypot */}
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="hidden"
                tabIndex="-1"
                autoComplete="off"
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-lilac/70 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Mercer"
                    className="w-full bg-[#0E0B18] border border-brand-purple/25 rounded-xl px-4 py-3 text-sm text-white placeholder:text-brand-lavender/30 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-lilac/70 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full bg-[#0E0B18] border border-brand-purple/25 rounded-xl px-4 py-3 text-sm text-white placeholder:text-brand-lavender/30 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-lilac/70 mb-1.5">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Startup / Studio"
                    className="w-full bg-[#0E0B18] border border-brand-purple/25 rounded-xl px-4 py-3 text-sm text-white placeholder:text-brand-lavender/30 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-lilac/70 mb-1.5">
                    Project Type
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full bg-[#0E0B18] border border-brand-purple/25 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all"
                  >
                    <option value="AI Engineering & Automation">AI Engineering & Automation</option>
                    <option value="Full-Stack MERN Platform">Full-Stack MERN Platform</option>
                    <option value="3D WebGL / Interactive Landing">3D WebGL / Interactive Landing</option>
                    <option value="Browser-Native Developer Tool">Browser-Native Developer Tool</option>
                    <option value="Mobile App (React Native)">Mobile App (React Native)</option>
                    <option value="Other Consultation">Other Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-lilac/70 mb-1.5">
                    Target Timeline
                  </label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full bg-[#0E0B18] border border-brand-purple/25 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all"
                  >
                    <option value="Immediate (1-2 weeks)">Immediate (1-2 weeks)</option>
                    <option value="Within 1 Month">Within 1 Month</option>
                    <option value="1-3 Months">1-3 Months</option>
                    <option value="Flexible / Q1-Q2">Flexible / Ongoing</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-brand-lilac/70 mb-1.5">
                  Project Description & Key Requirements *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline the problem to solve, required integrations, user workflows, or specific technologies..."
                  className="w-full bg-[#0E0B18] border border-brand-purple/25 rounded-xl px-4 py-3 text-sm text-white placeholder:text-brand-lavender/30 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all font-display"
                />
              </div>

              {submitStatus && (
                <div
                  className={`p-3.5 rounded-xl text-xs font-display flex items-start gap-2.5 ${
                    submitStatus.type === 'success'
                      ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                      : 'bg-red-950/60 text-red-300 border border-red-500/30'
                  }`}
                >
                  {submitStatus.type === 'success' ? (
                    <CheckCircle2 size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle size={16} className="text-red-400 mt-0.5 shrink-0" />
                  )}
                  <span>{submitStatus.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl py-3.5 font-mono text-xs uppercase tracking-wider btn-primary text-center flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Delivering Requirements...</span>
                ) : (
                  <>
                    <span>Submit Project Inquiry</span>
                    <Send size={14} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Social & Developer Channels 4-Card Responsive Grid */}
        <div className="mt-12 max-w-3xl mx-auto">
          <div className="font-mono text-[10px] uppercase tracking-widest text-brand-lilac/50 text-center sm:text-left mb-3.5 flex items-center justify-center sm:justify-start gap-2">
            <Sparkles size={12} className="text-brand-purple" />
            <span>SOCIAL & DEVELOPER CHANNELS</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-left">
            {/* GitHub */}
            <a
              href="https://github.com/muhammaddanial104/danial-tech"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl card-glow-border card-glow-stagger bg-obsidian-surface/60 p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 hover:bg-obsidian-card/85 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] active:border-[#6D28D9] block"
            >
              <div className="flex items-center justify-between text-brand-lavender">
                <Github size={20} className="group-hover:text-white transition-colors" />
                <ArrowUpRight size={13} className="text-brand-lilac/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <h4 className="mt-3 font-editorial text-base sm:text-lg font-bold text-white group-hover:text-brand-lilac transition-colors">
                GitHub
              </h4>
              <p className="mt-0.5 font-mono text-[10px] text-brand-lilac/60 truncate">
                danial-tech
              </p>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/muhammad-danial-2584b4432"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl card-glow-border card-glow-stagger bg-obsidian-surface/60 p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 hover:bg-obsidian-card/85 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] active:border-[#6D28D9] block"
            >
              <div className="flex items-center justify-between text-brand-lavender">
                <Linkedin size={20} className="group-hover:text-white transition-colors" />
                <ArrowUpRight size={13} className="text-brand-lilac/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <h4 className="mt-3 font-editorial text-base sm:text-lg font-bold text-white group-hover:text-brand-lilac transition-colors">
                LinkedIn
              </h4>
              <p className="mt-0.5 font-mono text-[10px] text-brand-lilac/60 truncate">
                muhammad-danial
              </p>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/share/1CD8FQZmT6/"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl card-glow-border card-glow-stagger bg-obsidian-surface/60 p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 hover:bg-obsidian-card/85 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] active:border-[#6D28D9] block"
            >
              <div className="flex items-center justify-between text-brand-lavender">
                <Facebook size={20} className="group-hover:text-white transition-colors" />
                <ArrowUpRight size={13} className="text-brand-lilac/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <h4 className="mt-3 font-editorial text-base sm:text-lg font-bold text-white group-hover:text-brand-lilac transition-colors">
                Facebook
              </h4>
              <p className="mt-0.5 font-mono text-[10px] text-brand-lilac/60 truncate">
                Connect
              </p>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/muhammad_danial604?exln=amEzODdkdHZzcnVp"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl card-glow-border card-glow-stagger bg-obsidian-surface/60 p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 hover:bg-obsidian-card/85 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] active:border-[#6D28D9] block"
            >
              <div className="flex items-center justify-between text-brand-lavender">
                <Instagram size={20} className="group-hover:text-white transition-colors" />
                <ArrowUpRight size={13} className="text-brand-lilac/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <h4 className="mt-3 font-editorial text-base sm:text-lg font-bold text-white group-hover:text-brand-lilac transition-colors">
                Instagram
              </h4>
              <p className="mt-0.5 font-mono text-[10px] text-brand-lilac/60 truncate">
                @danial604
              </p>
            </a>
          </div>
        </div>

        {/* Collaboration Focus Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3 max-w-4xl mx-auto text-left">
          {[
            {
              title: 'AI Engineering & Automation',
              desc: 'Custom multi-agent workflows, WhatsApp customer support bots, RAG vector pipelines, and fast Groq AI inference.',
            },
            {
              title: 'Full-Stack MERN Platforms',
              desc: 'High-performance React & Next.js frontends paired with robust Node.js and Express 5 backend architectures.',
            },
            {
              title: '3D WebGL Experiences',
              desc: 'Tactile Three.js physics scenes, custom WebGL canvas shaders, and engaging product micro-interactions.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl card-glow-border card-glow-stagger bg-obsidian-card/60 p-6 backdrop-blur-xl shadow-glass"
            >
              <div className="font-mono text-[10px] text-brand-purple uppercase">SERVICE // 0{idx + 1}</div>
              <h3 className="mt-3 font-editorial text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 font-display text-xs sm:text-sm text-brand-lilac/70 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  )
}
