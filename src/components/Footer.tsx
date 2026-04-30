import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedBackground from '@/components/AnimatedBackground'
import logoImage from '../assets/logo.jpeg'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Ganar', href: '/about' },
  { label: 'Products & Solutions', href: '/products' },
  { label: 'Sustainability', href: '/sustainability' },
  { label: 'Career', href: '/career' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#050b08] text-white">
      <AnimatedBackground />

      <div className="relative max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-white p-1.5">
                <img src={logoImage} alt="Ganar logo" className="h-10 w-10 rounded-lg object-cover" />
              </div>
              <div>
                <h3 className="font-sora text-lg font-semibold">Ganar Biofuel</h3>
              </div>
            </Link>
            <p className="max-w-md text-sm leading-7 text-slate-400">
              GANAR Biofuel is focused on waste-to-energy systems, Bio-CBG infrastructure, and cleaner industrial growth rooted in practical project execution.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent-400">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-slate-400 transition-colors hover:text-accent-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent-400">Contact</h4>
            <div className="space-y-4 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-accent-500" />
                <a href="mailto:info@ganarindustries.in" className="hover:text-accent-400">
                  info@ganarindustries.in
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-accent-500" />
                <a href="tel:+917209105314" className="hover:text-accent-400">
                  +91 7209105314
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-accent-500" />
                <p>Mumbai, Noida, Patna. Head office: Mumbai. Plant: Lalitpur, UP.</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-sm text-slate-400">
            © 2024 Ganar Biofuel India Pvt. Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
