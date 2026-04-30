import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Leaf, Droplets, ZapOff } from 'lucide-react'

interface CounterProps {
  end: number
  label: string
  suffix?: string
}

const Counter: React.FC<CounterProps> = ({ end, label, suffix = '' }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = (timestamp - startTime) / 2000
      if (progress < 1) {
        setCount(Math.floor(end * progress))
        requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }
    requestAnimationFrame(animate)
  }, [end])

  return (
    <div className="text-center">
      <div className="text-5xl sm:text-6xl font-bold text-accent-600 mb-2">
        {count}
        {suffix}
      </div>
      <p className="text-slate-300">{label}</p>
    </div>
  )
}

const metrics = [
  { end: 500, label: 'Tons Processed Annually', suffix: '+' },
  { end: 10, label: 'Million Liters Capacity', suffix: '+' },
  { end: 95, label: 'Carbon Reduction %', suffix: '' },
  { end: 150, label: 'Active Clients', suffix: '+' },
]

export default function SustainabilityMetrics() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#050b08] text-white">
      {/* Background decoration */}
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-accent-600 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold font-space text-white mb-4">
            Our Impact on{' '}
            <span className="text-gradient">Sustainability</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Real numbers from our commitment to a cleaner, greener planet.
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ staggerChildren: 0.15 }}
          viewport={{ once: true }}
        >
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:shadow-xl transition-shadow backdrop-blur-sm"
            >
              <Counter end={metric.end} label={metric.label} suffix={metric.suffix} />
            </motion.div>
          ))}
        </motion.div>

        {/* Dashboard section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Left side - Benefits */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">
                Environmental Benefits
              </h3>
            </div>

            {[
              {
                icon: Leaf,
                title: 'Carbon Neutral Production',
                description: 'Our facilities operate with zero net carbon emissions',
              },
              {
                icon: Droplets,
                title: 'Water Conservation',
                description: 'Advanced recycling reduces water usage by 80%',
              },
              {
                icon: ZapOff,
                title: 'Renewable Energy',
                description: '100% powered by renewable energy sources',
              },
              {
                icon: TrendingUp,
                title: 'Continuous Innovation',
                description: 'Investment in green technology R&D',
              },
            ].map((benefit, idx) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 bg-accent-500/10 rounded-lg flex items-center justify-center flex-shrink-0 border border-accent-400/20">
                    <Icon className="w-6 h-6 text-accent-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      {benefit.title}
                    </h4>
                    <p className="text-slate-400 text-sm">{benefit.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Right side - Visual dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-dark-900 to-dark-800 border border-dark-700 rounded-3xl p-8 h-96 flex items-center justify-center"
            >
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-accent-600 to-accent-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-accent-600/30">
                  <div className="text-white text-center">
                    <div className="text-3xl font-bold">95%</div>
                    <div className="text-xs">Carbon Cut</div>
                  </div>
                </div>
                <p className="text-white font-semibold text-lg">
                  Ganar Sustainability Score
                </p>
                <p className="text-dark-400 text-sm mt-2">
                  Rated among top 5% green energy companies globally
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
