import { motion } from 'framer-motion'
import { Leaf, Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react'
import { Link } from 'react-router-dom'

const footerSections = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#' },
      { label: 'Pricing', href: '#' },
      { label: 'Security', href: '#' },
      { label: 'Team', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'Help Center', href: '#' },
      { label: 'API', href: '#' },
      { label: 'Community', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'Cookies', href: '#' },
      { label: 'License', href: '#' },
    ],
  },
]

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>

      <div className="relative">
        {/* Main footer content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-5 gap-12 mb-16">
            {/* Brand section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="col-span-1"
            >
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-accent-500 to-accent-600 rounded-lg flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg">GANAR</h3>
              </Link>
              <p className="text-dark-400 text-sm mb-6 leading-relaxed">
                Fueling India's sustainable future with premium clean energy solutions powered by innovative biofuel technology.
              </p>
              <div className="flex gap-4">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    className="w-10 h-10 bg-dark-800 rounded-lg flex items-center justify-center hover:bg-accent-600 transition-colors"
                    title={label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Links sections */}
            {footerSections.map((section, idx) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-accent-400">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-dark-400 hover:text-accent-400 transition-colors text-sm"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Contact section */}
          <div className="border-t border-dark-700 pt-12 mb-12">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-accent-500" />
                </div>
                <div>
                  <h5 className="font-semibold text-sm mb-1">Email</h5>
                  <a href="mailto:hello@ganarbiofuel.com" className="text-dark-400 hover:text-accent-400 text-sm">
                    hello@ganarbiofuel.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-accent-500" />
                </div>
                <div>
                  <h5 className="font-semibold text-sm mb-1">Phone</h5>
                  <a href="tel:+919876543210" className="text-dark-400 hover:text-accent-400 text-sm">
                    +91 98765 43210
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent-500" />
                </div>
                <div>
                  <h5 className="font-semibold text-sm mb-1">Location</h5>
                  <p className="text-dark-400 text-sm">
                    Bangalore, India
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-dark-700 pt-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <p className="text-dark-400 text-sm">
                © 2024 Ganar Biofuel India Pvt Ltd. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm">
                <a href="#" className="text-dark-400 hover:text-accent-400 transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-dark-400 hover:text-accent-400 transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="text-dark-400 hover:text-accent-400 transition-colors">
                  Cookie Settings
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  )
}
