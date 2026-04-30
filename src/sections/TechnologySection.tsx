import { motion } from 'framer-motion'
import { Layers, Cpu, Gauge, Shield, Zap, BarChart3 } from 'lucide-react'
import AnimatedBackground from '@/components/AnimatedBackground'
import plantImage from '@/assets/CNG Upgradated Technology.jpeg'

const techFeatures = [
  {
    icon: Layers,
    title: 'Multi-Layer Filtration',
    description: 'Advanced purification system ensuring 99.8% quality',
  },
  {
    icon: Cpu,
    title: 'AI-Powered Optimization',
    description: 'Machine learning algorithms for process efficiency',
  },
  {
    icon: Gauge,
    title: 'Real-time Monitoring',
    description: 'IoT sensors tracking every production metric',
  },
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'ISO certified processes and strict standards',
  },
  {
    icon: Zap,
    title: 'Energy Efficient',
    description: 'Low carbon footprint production methods',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Comprehensive insights and reporting tools',
  },
]

export default function TechnologySection() {
  return (
    <section id="technology" className="relative py-24 overflow-hidden bg-[#050b08] text-white">
      <AnimatedBackground imageSrc={plantImage} imagePosition="left center" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold font-space mb-4">
            Next-Gen Technology
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Ganar leverages cutting-edge technology to deliver the world's most advanced biofuel production systems.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-20 grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-sm lg:grid-cols-[1.08fr_0.92fr]"
        >
          <div className="relative min-h-[340px]">
            <motion.img
              src={plantImage}
              alt="Bio-CNG upgradation technology equipment"
              className="absolute inset-0 h-full w-full object-cover"
              animate={{ scale: [1, 1.045, 1] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,11,8,0.12),rgba(5,11,8,0.78))]" />
          </div>
          <div className="flex flex-col justify-center p-8 lg:p-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
              Plant intelligence
            </p>
            <h3 className="mb-4 text-3xl font-bold text-white">
              Built around purification, monitoring, and reliable dispatch.
            </h3>
            <p className="leading-8 text-slate-300">
              The technology layer connects filtration, sensors, controls, and quality checks so Bio-CNG production can be tracked as an industrial system, not a black box.
            </p>
          </div>
        </motion.div>

        {/* Tech features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {techFeatures.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-accent-600/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur"></div>
                <div className="relative flex h-full min-h-[230px] flex-col bg-white/5 border border-white/10 rounded-xl p-8 backdrop-blur-sm hover:border-accent-500 transition-all duration-300 hover:shadow-xl hover:shadow-accent-600/20">
                  <Icon className="w-10 h-10 text-accent-500 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Feature highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-accent-600/16 via-accent-500/10 to-white/5 border border-accent-600/30 rounded-2xl p-12 text-center backdrop-blur-sm hover:border-accent-500/50 transition-colors"
        >
          <h3 className="text-3xl font-bold mb-4">
            Industry-Leading Performance
          </h3>
          <div className="grid grid-cols-3 gap-8 mt-12">
            <div>
              <div className="text-4xl font-bold text-accent-400 mb-2">98.5%</div>
              <p className="text-slate-400">Production Efficiency</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent-400 mb-2">99.8%</div>
              <p className="text-slate-400">Fuel Purity</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent-400 mb-2">45%</div>
              <p className="text-slate-400">Lower Emissions</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
