import { motion } from 'framer-motion'
import { ArrowRight, Zap, Leaf } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedBackground from '@/components/AnimatedBackground'
import { buttonVariants } from '@/components/ui/Button'

export default function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#050b08] text-white">
      <AnimatedBackground intensity="medium" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative group"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent-600 to-accent-400 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

          {/* Main content */}
          <div className="relative bg-gradient-to-br from-white/8 via-white/5 to-white/8 border border-accent-600/30 rounded-3xl p-12 lg:p-16 text-center overflow-hidden backdrop-blur-sm">
            <div className="relative z-10">
              {/* Icon */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 bg-gradient-to-br from-accent-600 to-accent-400 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-accent-600/30"
              >
                <Zap className="w-8 h-8 text-white" />
              </motion.div>

              {/* Heading */}
              <h2 className="text-4xl sm:text-5xl font-bold font-space text-white mb-4">
                Ready to Transform Your
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-300">
                  Energy Future?
                </span>
              </h2>

              {/* Subtext */}
              <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
                Join over 500 companies already leveraging Ganar's premium biofuel solutions to power their operations sustainably.
              </p>

              {/* Features list */}
              <div className="grid md:grid-cols-3 gap-8 mb-12 py-8 border-t border-b border-white/10">
                {[
                  { icon: Leaf, text: 'Carbon Neutral' },
                  { icon: Zap, text: 'High Efficiency' },
                  { icon: ArrowRight, text: 'Fast Deployment' },
                ].map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <div key={idx} className="flex items-center gap-3 justify-center">
                      <Icon className="w-5 h-5 text-accent-400" />
                      <span className="text-white font-medium">{item.text}</span>
                    </div>
                  )
                })}
              </div>

              {/* CTA Button */}
              <motion.div
                className="flex items-center justify-center mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Link
                  to="/contact"
                  className={buttonVariants({
                    variant: 'glow',
                    size: 'lg',
                    className: 'group flex items-center gap-2',
                  })}
                >
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>

              {/* Support text */}
              <p className="text-slate-400 text-sm">
                No credit card required • Free consultation • Response in 24 hours
              </p>
            </div>
          </div>
        </motion.div>

        {/* Secondary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-slate-400 mb-6">
            Or connect with our team directly
          </p>
          <motion.a
            href="mailto:info@ganarindustries.in"
            className="inline-flex items-center gap-4 px-8 py-4 bg-white/5 border border-white/10 rounded-xl hover:border-accent-300 transition-colors group cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            <span className="font-semibold text-white">
              info@ganarindustries.in
            </span>
            <ArrowRight className="w-5 h-5 text-accent-600 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
