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
            ? 'bg-white/80 backdrop-blur-md shadow-lg border-b border-dark-100'
            : 'bg-white'
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-accent-500 to-accent-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur"></div>
                <div className="relative bg-white p-2 rounded-lg">
                  <div className="w-6 h-6 bg-gradient-to-br from-accent-600 to-accent-700 rounded-md"></div>
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-sm font-bold tracking-tight text-dark-900">
                  GANAR
                </h1>
                <p className="text-xs text-dark-500">Clean Energy</p>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1">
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
                          isActive ? 'text-accent-600' : 'text-dark-700 group-hover:text-accent-600'
                        )}
                      >
                        {item.label}
                      </span>
                      {isActive && (
                        <motion.div
                          className="absolute bottom-0 left-4 right-4 h-1 bg-gradient-to-r from-accent-600 to-accent-500 rounded-full"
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
            <div className="hidden md:flex items-center gap-4">
              <Button variant="outline" size="sm">
                Sign In
              </Button>
              <Button variant="glow" size="sm">
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-dark-100 rounded-lg transition-colors"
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
            className="fixed top-20 left-0 right-0 z-30 md:hidden bg-white border-b border-dark-100 shadow-lg"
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
              <div className="pt-2 border-t border-dark-200 space-y-2">
                <Button variant="outline" size="sm" className="w-full">
                  Sign In
                </Button>
                <Button variant="glow" size="sm" className="w-full">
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
