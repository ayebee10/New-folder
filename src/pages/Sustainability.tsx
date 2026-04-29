import { motion } from 'framer-motion'
import { Leaf, Droplets, Wind, Recycle, Zap, Globe } from 'lucide-react'

const initiatives = [
  {
    icon: Leaf,
    title: 'Carbon Neutral Operations',
    description: 'All facilities powered by 100% renewable energy sources',
  },
  {
    icon: Droplets,
    title: 'Water Conservation',
    description: 'Advanced recycling reduces water usage by 80%',
  },
  {
    icon: Wind,
    title: 'Renewable Energy',
    description: 'Solar and wind power our entire production chain',
  },
  {
    icon: Recycle,
    title: 'Zero Waste',
    description: 'All byproducts are recycled or repurposed',
  },
  {
    icon: Zap,
    title: 'Clean Emissions',
    description: 'Production releases significantly lower CO2',
  },
  {
    icon: Globe,
    title: 'Global Standards',
    description: 'Compliance with international sustainability benchmarks',
  },
]

export default function Sustainability() {
  return (
    <main className="w-full">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero pt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-space text-dark-900 mb-6">
              Our <span className="text-gradient">Sustainability</span> Commitment
            </h1>
            <p className="text-xl text-dark-600 max-w-2xl mx-auto mb-10">
              Leading the charge toward a sustainable future through innovative green practices and environmental stewardship.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Initiatives Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold font-space text-dark-900 mb-4">
              Environmental <span className="text-gradient">Initiatives</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {initiatives.map((initiative, idx) => {
              const Icon = initiative.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-accent-50 to-white border border-accent-200 rounded-2xl p-8 hover:shadow-lg transition-all"
                >
                  <Icon className="w-10 h-10 text-accent-600 mb-4" />
                  <h3 className="text-xl font-bold text-dark-900 mb-3">
                    {initiative.title}
                  </h3>
                  <p className="text-dark-600">{initiative.description}</p>
                </motion.div>
              )
            })}
          </div>

          {/* Impact Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-dark-900 text-white rounded-2xl p-12 text-center"
          >
            <h3 className="text-3xl font-bold mb-8">Our Environmental Impact</h3>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { number: '500K', label: 'Tons CO2 Avoided' },
                { number: '100M', label: 'Liters Produced' },
                { number: '80%', label: 'Water Saved' },
                { number: '95%', label: 'Waste Recycled' },
              ].map((stat, idx) => (
                <div key={idx}>
                  <div className="text-4xl font-bold text-accent-400 mb-2">
                    {stat.number}
                  </div>
                  <p className="text-dark-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
