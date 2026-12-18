import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import MagneticButton from '../animations/MagneticButton.jsx'

/**
 * ============================================================================
 * DANIAL® — Global Navigation Bar (Header)
 * ============================================================================
 * 
 * DESIGN SYSTEM FEATURES:
 * - Editorial Typography & Obsidian Glassmorphism:
 *   Translucent frosted backdrop (`backdrop-blur-md`) with subtle violet border
 *   that activates when the user scrolls past 15px.
 * - Framer Motion layoutId Pill:
 *   Desktop navigation links feature a shared spring-animated pill indicator
 *   (`layoutId="navPill"`) that glides effortlessly between the active tabs.
 * - Responsive Mobile Drawer:
 *   Smooth slide-in drawer for screens < 768px, ensuring accessible navigation
 *   on smartphones and tablets with automatic closure on URL change.
 * - Minimum 44x44px Touch Targets for WCAG 2.1 compliance.
 */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  // Automatically close mobile menu if viewport resized to tablet/desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isOpen) {
        setIsOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [isOpen])

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      const originalBodyOverflow = document.body.style.overflow
      const originalHtmlOverflow = document.documentElement.style.overflow
      document.body.style.overflow = 'hidden'
      document.documentElement.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = originalBodyOverflow
        document.documentElement.style.overflow = originalHtmlOverflow
      }
    }
  }, [isOpen])

  // Handle Escape key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const navLinks = [
    { name: 'Work', path: '/projects' },
    { name: 'About', path: '/about' },
    { name: 'Stack', path: '/skills' },
    { name: 'Journey', path: '/journey' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
        scrolled || isOpen
          ? 'bg-[#090A10]/95 backdrop-blur-xl border-b border-white/[0.07] py-3.5 shadow-glass'
          : 'bg-[#090A10]/65 backdrop-blur-md border-b border-white/[0.05] py-4'
      }`}
    >
      <nav className="mx-auto flex max-w-[1380px] items-center justify-between px-4 sm:px-6 md:px-12 w-full">
        {/* Brand Logo (4-Point Glowing Coral Sparkle + DANIAL®) */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 tracking-tight text-[#F9FAFB] transition-opacity hover:opacity-90 flex-shrink-0 min-h-[44px]"
          aria-label="DANIAL® Home"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-6 w-6 flex-shrink-0 drop-shadow-[0_0_10px_rgba(255,87,87,0.6)] transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          >
            <path
              d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
              fill="url(#navSparkleGrad)"
            />
            <defs>
              <linearGradient id="navSparkleGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF884B" />
                <stop offset="1" stopColor="#FF5757" />
              </linearGradient>
            </defs>
          </svg>
          <span className="font-display text-lg sm:text-[19px] font-bold tracking-[0.04em] text-[#F9FAFB]">
            DANIAL<span className="text-[#9CA3AF] font-normal text-xs align-super ml-0.5">®</span>
          </span>
        </Link>

        {/* Desktop Navigation Links (Clean Minimalist Open Links matching Design 4) */}
        <div className="hidden items-center gap-8 lg:gap-10 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.path)

            return (
              <NavLink
                key={link.name}
                to={link.path}
                className={`relative font-display text-[13.5px] tracking-wide transition-colors duration-200 py-1 ${
                  isActive
                    ? 'text-[#F9FAFB] font-medium'
                    : 'text-[#9CA3AF] hover:text-[#F9FAFB]'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#FF5757] via-[#FF884B] to-[#A855F7] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </NavLink>
            )
          })}
        </div>

        {/* CTA Button ("Get in Touch" with Coral-to-Violet Gradient Border Pill) & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex rounded-full p-[1px] transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,87,87,0.3)]"
            style={{
              background:
                'linear-gradient(135deg, rgba(168, 85, 247, 0.75) 0%, rgba(255, 87, 87, 0.75) 55%, rgba(255, 136, 75, 0.85) 100%)',
            }}
          >
            <span className="inline-flex items-center justify-center rounded-full bg-[#111320] hover:bg-[#171A2B] px-5 py-2 text-[13px] font-medium text-[#F9FAFB] transition-colors">
              Get in Touch
            </span>
          </Link>

          {/* Mobile Menu Toggle Button (Accessible 44x44px minimum target) */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation-menu"
            className="grid h-11 w-11 place-items-center rounded-full btn-icon md:hidden flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-[#FF5757]"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu (Full-bleed solid Obsidian overlay) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute top-full left-0 right-0 h-[calc(100dvh-100%)] min-h-[calc(100vh-100%)] bg-[#090A10] border-t border-[#232738] px-6 py-6 pb-12 overflow-y-auto flex flex-col justify-between md:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link, idx) => {
                const isActive =
                  link.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.path)

                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between border-b border-[#1C2030] py-3.5 font-editorial text-2xl font-bold tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5757] rounded-lg px-2 min-h-[48px] ${
                        isActive ? 'text-[#F9FAFB] bg-[#151826]' : 'text-[#9CA3AF] hover:text-[#F9FAFB]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {isActive && <span className="h-2 w-2 rounded-full bg-[#FF5757] shadow-[0_0_8px_#FF5757]" />}
                        {link.name}
                      </span>
                      <span className="font-mono text-xs text-[#FF884B]">0{idx + 1}</span>
                    </Link>
                  </motion.div>
                )
              })}
            </div>

            <div className="pt-6 border-t border-[#232738] mt-4">
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-mono text-xs uppercase tracking-wider btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5757] min-h-[48px]"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
