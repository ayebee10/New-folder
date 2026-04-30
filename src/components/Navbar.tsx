import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../utils/cn'
import logoImage from '../assets/logo.jpeg'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About Ganar', href: '/about' },
  { label: 'Products & Solutions', href: '/products' },
  { label: 'Sustainability', href: '/sustainability' },
  { label: 'Career', href: '/career' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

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
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-lg border-b border-dark-100'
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
              <div className="relative rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-dark-100 transition-transform duration-300 group-hover:scale-[1.02]">
                <img src={logoImage} alt="Ganar logo" className="h-10 w-10 rounded-lg object-cover" />
              </div>
              <div className="hidden sm:block text-left">
                <h1 className="text-base font-bold font-space tracking-[0.08em] leading-none text-dark-900">
                  GANAR BIOFUELS
                </h1>
                <p className="mt-1 text-xs font-medium tracking-[0.04em] text-dark-500">
                  Clean Energy
                </p>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div
              className="hidden md:flex flex-1 items-center justify-center gap-1"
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
                            ? 'text-accent-500'
                            : 'text-dark-700 group-hover:text-accent-600'
                        )}
                      >
                        {item.label}
                      </span>
                      {isActive && (
                        <motion.div
                          className="absolute bottom-0 left-4 right-4 h-1 rounded-full bg-gradient-to-r from-accent-600 to-accent-500"
                          layoutId="navbar-indicator"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                    </motion.div>
                  </Link>
                )
              })}
            </div>

            <div className="hidden md:block md:min-w-[220px]" />

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg transition-colors hover:bg-dark-100"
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
            className="fixed top-20 left-0 right-0 z-30 md:hidden border-b shadow-lg bg-white border-dark-100"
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
                          ? 'bg-accent-100 text-accent-700'
                          : 'text-dark-700 hover:bg-dark-100'
                      )}
                      whileHover={{ x: 4 }}
                    >
                      {item.label}
                    </motion.div>
                  </Link>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className="h-20"></div>
    </>
  )
}
