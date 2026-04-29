import { motion } from 'framer-motion'
import { ArrowRight, Zap, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#07100d] text-white">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-accent-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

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
          <div className="relative bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 border border-accent-600/30 rounded-3xl p-12 lg:p-16 text-center overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-1/2 w-96 h-96 bg-accent-500/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>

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
              <div className="grid md:grid-cols-3 gap-8 mb-12 py-8 border-t border-b border-dark-700">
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

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Button
                  variant="glow"
                  size="lg"
                  className="group flex items-center gap-2"
                >
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                >
                  Schedule Demo
                </Button>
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
          <motion.div
            className="inline-flex items-center gap-4 px-8 py-4 bg-white/5 border border-white/10 rounded-xl hover:border-accent-300 transition-colors group cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            <span className="font-semibold text-white">
              hello@ganarbiofuel.com
            </span>
            <ArrowRight className="w-5 h-5 text-accent-600 group-hover:translate-x-1 transition-transform" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
