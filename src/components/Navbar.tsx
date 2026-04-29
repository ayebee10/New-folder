import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './ui/Button'
import { cn } from '../utils/cn'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About Ganar', href: '/about' },
  { label: 'Products & Solutions', href: '/products' },
  { label: 'Sustainability', href: '/sustainability' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const showDarkHomeNav = isHome && !scrolled

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Main Navbar */}
      <motion.nav
        className={cn(
          'fixed top-0 w-full z-40 transition-all duration-300',
          showDarkHomeNav
            ? 'bg-[linear-gradient(180deg,rgba(3,14,10,0.96)_0%,rgba(7,22,16,0.86)_100%)] backdrop-blur-xl border-b border-emerald-300/25 shadow-[0_10px_40px_rgba(0,0,0,0.35)]'
            : scrolled
              ? 'bg-white/80 backdrop-blur-md shadow-lg border-b border-dark-100'
              : 'bg-white shadow-sm border-b border-dark-100/80'
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6 h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group md:min-w-[260px]">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-accent-400 to-emerald-300 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-md"></div>
                <div
                  className={cn(
                    'relative p-2.5 rounded-xl transition-all duration-300',
                    showDarkHomeNav
                      ? 'bg-gradient-to-br from-emerald-400/20 to-white/10 border border-emerald-300/20 shadow-[0_0_30px_rgba(34,197,94,0.18)]'
                      : 'bg-white'
                  )}
                >
                  <div className="w-7 h-7 bg-gradient-to-br from-accent-500 to-accent-700 rounded-lg"></div>
                </div>
              </div>
              <div className="hidden sm:block text-left">
                <h1
                  className={cn(
                    'text-base font-bold font-space tracking-[0.08em] leading-none',
                    showDarkHomeNav ? 'text-white' : 'text-dark-900'
                  )}
                >
                  GANAR BIOFUELS
                </h1>
                <p
                  className={cn(
                    'mt-1 text-xs font-medium tracking-[0.04em]',
                    showDarkHomeNav ? 'text-emerald-100/85' : 'text-dark-500'
                  )}
                >
                  Clean Energy
                </p>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div
              className={cn(
                'hidden md:flex flex-1 items-center justify-center gap-1',
                showDarkHomeNav && 'rounded-full border border-emerald-300/15 bg-emerald-400/8 px-2 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]'
              )}
            >
              {navItems.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <Link key={item.href} to={item.href}>
                    <motion.div
                      className="relative px-4 py-2 group"
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span
                        className={cn(
                          'text-sm font-medium transition-colors',
                          isActive
                            ? showDarkHomeNav
                              ? 'text-white'
                              : 'text-accent-500'
                            : showDarkHomeNav
                              ? 'text-emerald-50 group-hover:text-emerald-200'
                              : 'text-dark-700 group-hover:text-accent-600'
                        )}
                      >
                        {item.label}
                      </span>
                      {isActive && (
                        <motion.div
                          className={cn(
                            'absolute bottom-0 left-4 right-4 h-1 rounded-full',
                            showDarkHomeNav
                              ? 'bg-gradient-to-r from-emerald-300 via-accent-400 to-emerald-500 shadow-[0_0_16px_rgba(74,222,128,0.55)]'
                              : 'bg-gradient-to-r from-accent-600 to-accent-500'
                          )}
                          layoutId="navbar-indicator"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                    </motion.div>
                  </Link>
                )
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center justify-end gap-3 md:min-w-[220px]">
              <Button
                variant="outline"
                size="sm"
                className={cn(
                  showDarkHomeNav
                    ? 'border-emerald-300/20 bg-emerald-400/10 text-emerald-50 hover:bg-emerald-400/16 hover:text-white backdrop-blur-sm'
                    : 'border-dark-200 text-dark-700 hover:bg-accent-50'
                )}
              >
                Sign In
              </Button>
              <Button
                variant="glow"
                size="sm"
                className={cn(
                  showDarkHomeNav
                    ? 'bg-gradient-to-r from-emerald-400 to-accent-500 text-white hover:from-emerald-300 hover:to-accent-400 shadow-[0_12px_30px_rgba(34,197,94,0.28)]'
                    : 'bg-gradient-to-r from-accent-500 to-accent-600 text-white hover:from-accent-400 hover:to-accent-500'
                )}
              >
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                'md:hidden p-2 rounded-lg transition-colors',
                showDarkHomeNav ? 'text-white hover:bg-emerald-400/12' : 'hover:bg-dark-100'
              )}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={cn(
              'fixed top-20 left-0 right-0 z-30 md:hidden border-b shadow-lg',
              showDarkHomeNav
                ? 'bg-[#07110d]/95 border-emerald-300/20 backdrop-blur-xl'
                : 'bg-white border-dark-100'
            )}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                  >
                    <motion.div
                      className={cn(
                        'px-4 py-3 rounded-lg transition-colors',
                        isActive
                          ? showDarkHomeNav
                            ? 'bg-emerald-400/12 text-emerald-200'
                            : 'bg-accent-100 text-accent-700'
                          : showDarkHomeNav
                            ? 'text-emerald-50 hover:bg-emerald-400/12'
                            : 'text-dark-700 hover:bg-dark-100'
                      )}
                      whileHover={{ x: 4 }}
                    >
                      {item.label}
                    </motion.div>
                  </Link>
                )
              })}
              <div className={cn('pt-2 space-y-2 border-t', showDarkHomeNav ? 'border-emerald-300/15' : 'border-dark-200')}>
                <Button
                  variant="outline"
                  size="sm"
                  className={cn(
                    'w-full',
                    showDarkHomeNav && 'border-emerald-300/20 bg-emerald-400/10 text-white hover:bg-emerald-400/16 hover:text-white'
                  )}
                >
                  Sign In
                </Button>
                <Button
                  variant="glow"
                  size="sm"
                  className={cn('w-full', showDarkHomeNav && 'bg-emerald-500 hover:bg-emerald-400')}
                >
                  Get Started
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className="h-20"></div>
    </>
  )
}
