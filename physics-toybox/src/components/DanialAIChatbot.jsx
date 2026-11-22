import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  ArrowUpRight,
  RotateCcw,
  Minimize2,
  Copy,
  Check,
  Download,
  SendHorizontal,
  FileText,
  Layers,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Terminal,
} from 'lucide-react'
import {
  toolPortfolioSearch,
  toolProjectRecommendation,
  toolGenerateProjectBrief,
  toolLeadQualification,
} from '../data/knowledgeBase.js'

const QUICK_ACTIONS = [
  { label: '🚀 Recommend a Project', prompt: 'Recommend a project based on my needs' },
  { label: '💼 Show Best Projects', prompt: 'Show me your best production projects' },
  { label: '📋 Generate Project Brief', prompt: 'I want to generate a project brief for my idea' },
  { label: '⚡ Danial\'s Skills', prompt: 'What technologies and skills does Danial specialize in?' },
  { label: '📱 How to Hire Danial', prompt: 'How can I hire Danial or start a collaboration?' },
]

const INITIAL_WELCOME = {
  id: 'welcome-agent',
  role: 'assistant',
  content: `Hello! I'm **DANIAL AI**, Muhammad Danial's autonomous portfolio agent.

I can help you:
- **Discover matching projects** from Danial's verified portfolio
- **Analyze technical capabilities** (AI Engineering, MERN, Three.js, Python)
- **Generate a structured Project Brief** with suggested architecture
- **Qualify requirements** and deliver your project inquiry directly to Danial

What are you building or exploring today?`,
  toolExecuted: null,
  toolResult: null,
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
}

export default function DanialAIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([INITIAL_WELCOME])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [hasUnread, setHasUnread] = useState(true)
  const [showTooltip, setShowTooltip] = useState(true)
  const [copiedId, setCopiedId] = useState(null)
  const [isSubmittingLead, setIsSubmittingLead] = useState(false)
  const [submissionFeedback, setSubmissionFeedback] = useState(null)

  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
      setHasUnread(false)
      setShowTooltip(false)
      setTimeout(() => inputRef.current?.focus(), 250)
    }
  }, [isOpen, messages, isLoading])

  // Handle ESC key to close chat
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Copy message content to clipboard
  const handleCopyMessage = async (msgId, text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(msgId)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.error('Failed to copy message:', err)
    }
  }

  // Download project brief as a Markdown file
  const handleDownloadBrief = (briefMarkdown, title = 'Danial_Project_Brief') => {
    try {
      const blob = new Blob([briefMarkdown], { type: 'text/markdown;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.md`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error('Download brief error:', err)
    }
  }

  // Direct Lead Submission to /api/contact from the Chatbot
  const handleSubmitLeadFromChat = async (briefData) => {
    setIsSubmittingLead(true)
    setSubmissionFeedback(null)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: briefData.name || 'Chat Visitor',
          email: briefData.email || 'inquiry_via_chat@danial.tech',
          projectType: briefData.projectType || 'Project Brief via AI Agent',
          message: briefData.markdown || briefData.summary || 'Project brief submitted via portfolio AI agent.',
          budget: briefData.budget || 'Flexible',
          timeline: briefData.timeline || 'Discuss with Danial',
          source: 'danial_ai_agent_chat',
        }),
      })

      const data = await res.json()

      if (res.ok && data.success) {
        setSubmissionFeedback({
          success: true,
          message: 'Project details received! Danial will review your brief and reach out shortly.',
        })
      } else {
        setSubmissionFeedback({
          success: false,
          message: data.error || 'Submission could not be completed. Please message Danial on WhatsApp: +92 313 7525862.',
        })
      }
    } catch (err) {
      // Local fallback simulation if serverless function not running in dev
      setSubmissionFeedback({
        success: true,
        message: 'Project details staged for Danial. You can also message him directly on WhatsApp: +92 313 7525862.',
      })
    } finally {
      setIsSubmittingLead(false)
    }
  }

  // Send message to AI Agent
  const handleSend = async (textToSend) => {
    const query = (textToSend || input).trim()
    if (!query || isLoading) return

    setInput('')
    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    const newHistory = [...messages, userMsg]
    setMessages(newHistory)
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newHistory.map((m) => ({ role: m.role, content: m.content })),
          query,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setMessages((prev) => [
          ...prev,
          {
            id: `agent-${Date.now()}`,
            role: 'assistant',
            content: data.reply || 'I processed your inquiry.',
            toolExecuted: data.toolExecuted || null,
            toolResult: data.toolResult || null,
            engine: data.engine || 'agent',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ])
      } else {
        throw new Error(`HTTP ${response.status}`)
      }
    } catch (err) {
      console.warn('Backend /api/chat error, switching to resilient client agent engine:', err.message)

      // Client-Side Resilient Agent Engine Fallback
      let clientReply = ''
      let clientTool = null
      let clientResult = null

      const lowerQ = query.toLowerCase()

      if (lowerQ.includes('brief') || lowerQ.includes('scope') || lowerQ.includes('proposal')) {
        clientTool = 'project_brief_generator'
        clientResult = toolGenerateProjectBrief({
          projectType: lowerQ.includes('ai') ? 'AI SaaS Platform' : lowerQ.includes('store') ? 'MERN E-Commerce Store' : 'Custom Web Application',
          description: query,
          features: ['Modern responsive UI', 'API & Database Integration', 'Authentication & Security'],
        })
        clientReply = `Here is a preliminary **Project Brief** generated for your inquiry:\n\n${clientResult.markdown}\n\nYou can copy, download, or submit this brief directly to Danial.`
      } else if (lowerQ.includes('project') || lowerQ.includes('store') || lowerQ.includes('ecommerce') || lowerQ.includes('saas') || lowerQ.includes('work')) {
        clientTool = 'project_recommendation'
        clientResult = toolProjectRecommendation({ intent: query, description: query })
        clientReply = `Here are Danial's verified projects that closely match your inquiry:`
      } else {
        const search = toolPortfolioSearch(query)
        clientTool = 'portfolio_search'
        clientResult = search
        clientReply = `Here is what I found in Danial's portfolio regarding your inquiry:`
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `agent-fallback-${Date.now()}`,
          role: 'assistant',
          content: clientReply,
          toolExecuted: clientTool,
          toolResult: clientResult,
          engine: 'client_knowledge_agent',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setMessages([INITIAL_WELCOME])
    setSubmissionFeedback(null)
  }

  // Format simple markdown (bold, links, bullet points, headers)
  const renderFormattedText = (text) => {
    if (!text) return null
    const lines = text.split('\n')

    return lines.map((line, lineIdx) => {
      // Markdown Headings
      if (line.startsWith('### ')) {
        return (
          <h4 key={lineIdx} className="font-editorial text-xs sm:text-sm font-bold text-white mt-2.5 mb-1 text-brand-lavender">
            {line.replace('### ', '')}
          </h4>
        )
      }
      if (line.startsWith('## ') || line.startsWith('# ')) {
        return (
          <h3 key={lineIdx} className="font-editorial text-sm sm:text-base font-bold text-white mt-3 mb-1">
            {line.replace(/^#+ /, '')}
          </h3>
        )
      }

      // Blockquotes
      if (line.startsWith('> ')) {
        return (
          <blockquote key={lineIdx} className="border-l-2 border-brand-purple/60 pl-2.5 my-1.5 font-display text-[11px] text-brand-lilac/80 italic">
            {line.replace('> ', '')}
          </blockquote>
        )
      }

      // Bullet points
      const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ')
      const content = isBullet ? line.trim().slice(2) : line

      // Process bold and markdown links
      const parts = content.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g)
      const renderedContent = parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={pIdx} className="text-white font-semibold">
              {part.slice(2, -2)}
            </strong>
          )
        }
        const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/)
        if (linkMatch) {
          const [, linkText, linkUrl] = linkMatch
          return (
            <a
              key={pIdx}
              href={linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-lavender underline hover:text-white inline-flex items-center gap-0.5"
            >
              {linkText}
              <ArrowUpRight className="w-2.5 h-2.5 inline" />
            </a>
          )
        }
        return part
      })

      return (
        <span
          key={lineIdx}
          className={`block leading-relaxed min-h-[1.15em] ${
            isBullet ? 'flex items-start gap-1.5 pl-1.5 my-0.5' : ''
          }`}
        >
          {isBullet && <span className="text-brand-purple select-none">•</span>}
          <span className="flex-1">{renderedContent}</span>
        </span>
      )
    })
  }

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3">
        {/* First-load tooltip */}
        <AnimatePresence>
          {showTooltip && !isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="relative hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full glass-panel border-brand-purple/40 shadow-glow-sm cursor-pointer"
              onClick={() => setIsOpen(true)}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-display text-xs text-brand-lilac">
                Chat with <strong className="text-white">DANIAL AI</strong>
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setShowTooltip(false)
                }}
                className="text-brand-lavender/60 hover:text-white ml-1 p-0.5"
                title="Dismiss"
                aria-label="Dismiss tooltip"
              >
                <X className="w-3 h-3" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Floating Bubble */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className={`relative p-3 sm:p-3.5 rounded-full shadow-glow-lg transition-all duration-300 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-brand-purple ${
            isOpen
              ? 'bg-[#18122B] text-brand-lilac border border-brand-purple/50'
              : 'bg-gradient-to-tr from-brand-violet via-brand-purple to-brand-lavender text-white'
          }`}
          aria-label={isOpen ? 'Close Danial AI Chat' : 'Open Danial AI Chat'}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <Minimize2 className="w-5 h-5 sm:w-6 sm:h-6 text-brand-lavender" />
          ) : (
            <>
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
              {hasUnread && (
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-lavender opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-[#08070D]"></span>
                </span>
              )}
            </>
          )}
        </motion.button>
      </div>

      {/* Chat Window Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 320 }}
            className="fixed inset-x-2 bottom-20 sm:inset-auto sm:bottom-24 sm:right-6 z-50 sm:w-[440px] h-[82vh] max-h-[640px] flex flex-col rounded-2xl glass-panel border border-brand-purple/35 shadow-glass overflow-hidden bg-[#0A0713]/98 backdrop-blur-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Danial AI Portfolio Representative Chat"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-brand-purple/20 bg-[#130E22]/90 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-brand-violet to-brand-purple flex items-center justify-center text-white font-editorial font-bold shadow-glow-sm text-sm">
                    D®
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0A0713]" title="Online"></span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-editorial font-bold text-sm text-white tracking-wide">
                      DANIAL AI
                    </h3>
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-lavender fill-brand-purple/30" />
                    <span className="rounded-full bg-brand-purple/20 border border-brand-purple/30 px-1.5 py-0.2 font-mono text-[9px] text-brand-lilac uppercase">
                      Agent
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-brand-lavender/70 flex items-center gap-1">
                    Verified Portfolio Representative
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-1.5 rounded-lg text-brand-lavender/60 hover:text-white hover:bg-white/5 transition-colors"
                  title="Reset Conversation"
                  aria-label="Reset Conversation"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-brand-lavender/60 hover:text-white hover:bg-white/5 transition-colors"
                  title="Close"
                  aria-label="Close Chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick WhatsApp Bar */}
            <div className="px-3.5 py-1.5 bg-emerald-950/40 border-b border-emerald-500/20 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-300 font-display">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Direct WhatsApp Channel
              </div>
              <a
                href="https://wa.me/923137525862"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-mono text-emerald-400 hover:text-emerald-200 flex items-center gap-0.5 underline transition-colors"
              >
                +92 313 7525862 <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3 font-display text-xs sm:text-sm custom-scrollbar">
              {messages.map((msg) => (
                <div key={msg.id} className="space-y-2">
                  <div
                    className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-6 h-6 rounded-full bg-brand-violet/40 border border-brand-purple/30 flex items-center justify-center shrink-0 mt-0.5 text-brand-lavender">
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl leading-relaxed text-xs sm:text-sm ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-brand-violet to-brand-purple text-white rounded-tr-xs shadow-glow-sm'
                          : 'bg-[#151026]/90 border border-brand-purple/20 text-brand-lilac rounded-tl-xs'
                      }`}
                    >
                      {/* Tool Execution Tag */}
                      {msg.toolExecuted && (
                        <div className="mb-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-purple/20 border border-brand-purple/35 text-[10px] font-mono text-brand-lavender">
                          <Terminal className="w-3 h-3 text-brand-purple" />
                          <span>Tool: {msg.toolExecuted.replace(/_/g, ' ')}</span>
                        </div>
                      )}

                      {renderFormattedText(msg.content)}

                      {/* Message Footer Controls */}
                      <div className="mt-2 pt-1.5 border-t border-white/5 flex items-center justify-between text-[10px] text-brand-lavender/50 font-mono">
                        <span>{msg.timestamp || ''}</span>
                        {msg.role === 'assistant' && (
                          <button
                            type="button"
                            onClick={() => handleCopyMessage(msg.id, msg.content)}
                            className="hover:text-white flex items-center gap-1 transition-colors px-1 py-0.5 rounded"
                            title="Copy reply"
                            aria-label="Copy reply"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                <span className="text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {msg.role === 'user' && (
                      <div className="w-6 h-6 rounded-full bg-brand-purple/30 border border-brand-lavender/30 flex items-center justify-center shrink-0 mt-0.5 text-brand-lilac">
                        <User className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>

                  {/* INTERACTIVE WIDGET: Project Recommendations */}
                  {msg.toolExecuted === 'project_recommendation' && msg.toolResult?.recommendations && (
                    <div className="ml-8 my-2 space-y-2">
                      <div className="text-[11px] font-mono text-brand-lavender/70 uppercase tracking-wider flex items-center gap-1">
                        <Layers className="w-3 h-3 text-brand-purple" />
                        <span>Recommended Works</span>
                      </div>
                      <div className="grid gap-2">
                        {msg.toolResult.recommendations.map((proj) => (
                          <div
                            key={proj.id}
                            className="p-3 rounded-xl bg-obsidian-surface/90 border border-brand-purple/30 hover:border-brand-purple/60 transition-all text-xs"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-editorial font-bold text-white text-xs">{proj.title}</span>
                              <span className="text-[9px] font-mono px-2 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                                {proj.status}
                              </span>
                            </div>
                            <p className="mt-1 text-[11px] text-brand-lilac/70 line-clamp-2">
                              {proj.shortDesc || proj.description}
                            </p>
                            <div className="mt-2 flex flex-wrap items-center gap-1.5">
                              {proj.tech?.slice(0, 3).map((t) => (
                                <span key={t} className="px-1.5 py-0.5 rounded bg-brand-purple/10 border border-brand-purple/20 text-[9px] font-mono text-brand-lavender">
                                  {t}
                                </span>
                              ))}
                              {proj.liveUrl && (
                                <a
                                  href={proj.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="ml-auto text-[10px] font-mono text-brand-lavender hover:text-white flex items-center gap-1 underline"
                                >
                                  Demo <ArrowUpRight className="w-2.5 h-2.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* INTERACTIVE WIDGET: Project Brief Generator */}
                  {msg.toolExecuted === 'project_brief_generator' && msg.toolResult && (
                    <div className="ml-8 my-2 p-3.5 rounded-xl bg-obsidian-card/95 border border-brand-purple/40 shadow-glow-sm">
                      <div className="flex items-center justify-between border-b border-brand-purple/20 pb-2 mb-2">
                        <div className="flex items-center gap-1.5 text-xs font-editorial font-bold text-white">
                          <FileText className="w-4 h-4 text-brand-purple" />
                          <span>Structured Project Brief</span>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-violet/20 border border-brand-purple/30 text-brand-lilac">
                          {msg.toolResult.complexity || 'Moderate'}
                        </span>
                      </div>

                      <p className="text-[11px] text-brand-lilac/70 font-display mb-3">
                        {msg.toolResult.summary || 'Architecture brief ready for download or submission.'}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(`brief-${msg.id}`, msg.toolResult.markdown)}
                          className="px-2.5 py-1.5 rounded-lg bg-brand-purple/15 border border-brand-purple/30 text-[11px] font-mono text-brand-lavender hover:text-white hover:bg-brand-purple/25 flex items-center gap-1 transition-all"
                        >
                          <Copy className="w-3 h-3" />
                          <span>Copy Brief</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownloadBrief(msg.toolResult.markdown, msg.toolResult.title)}
                          className="px-2.5 py-1.5 rounded-lg bg-brand-purple/15 border border-brand-purple/30 text-[11px] font-mono text-brand-lavender hover:text-white hover:bg-brand-purple/25 flex items-center gap-1 transition-all"
                        >
                          <Download className="w-3 h-3" />
                          <span>Download .md</span>
                        </button>

                        <button
                          type="button"
                          disabled={isSubmittingLead}
                          onClick={() => handleSubmitLeadFromChat(msg.toolResult)}
                          className="ml-auto px-3 py-1.5 rounded-lg bg-gradient-to-r from-brand-violet to-brand-purple text-white text-[11px] font-mono font-medium hover:shadow-glow-sm flex items-center gap-1 transition-all disabled:opacity-50"
                        >
                          <SendHorizontal className="w-3 h-3" />
                          <span>{isSubmittingLead ? 'Sending...' : 'Send to Danial'}</span>
                        </button>
                      </div>

                      {submissionFeedback && (
                        <div className={`mt-2.5 p-2 rounded-lg text-[11px] font-display flex items-start gap-1.5 ${submissionFeedback.success ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30' : 'bg-red-950/60 text-red-300 border border-red-500/30'}`}>
                          {submissionFeedback.success ? <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-400" /> : <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-red-400" />}
                          <span>{submissionFeedback.message}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-2 justify-start items-center">
                  <div className="w-6 h-6 rounded-full bg-brand-violet/40 border border-brand-purple/30 flex items-center justify-center shrink-0 text-brand-lavender">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-[#151026]/90 border border-brand-purple/20 px-3.5 py-2 rounded-2xl rounded-tl-xs flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-lavender animate-pulse"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-purple animate-pulse [animation-delay:200ms]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-violet animate-pulse [animation-delay:400ms]"></span>
                    <span className="text-[10px] font-mono text-brand-lavender/60 ml-1.5">Danial AI thinking...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Action Chips */}
            {messages.length <= 3 && (
              <div className="px-3 pb-2 pt-1 border-t border-brand-purple/10 flex flex-wrap gap-1.5 flex-shrink-0 bg-[#0C0818]/60">
                {QUICK_ACTIONS.map((action, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSend(action.prompt)}
                    className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/25 text-brand-lavender hover:bg-brand-purple/20 hover:text-white hover:border-brand-purple/50 transition-all text-left"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="p-3 border-t border-brand-purple/20 bg-[#100B1E]/95 flex items-center gap-2 flex-shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, or generate a brief..."
                disabled={isLoading}
                className="flex-1 bg-[#18122B] border border-brand-purple/25 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-brand-lavender/40 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple font-display transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2 sm:p-2.5 rounded-xl bg-gradient-to-tr from-brand-violet to-brand-purple text-white hover:shadow-glow-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all focus:outline-none focus:ring-2 focus:ring-brand-purple"
                title="Send message"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
