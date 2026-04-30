import { motion } from 'framer-motion'
import { Droplets, Globe, Leaf, Recycle, Wind, Zap } from 'lucide-react'
import AnimatedBackground from '@/components/AnimatedBackground'

const initiatives = [
  { icon: Leaf, title: 'Carbon-Conscious Operations', description: 'Lower-emission systems built into production planning.' },
  { icon: Droplets, title: 'Water Conservation', description: 'Recycling loops designed to reduce fresh-water demand.' },
  { icon: Wind, title: 'Renewable Energy Integration', description: 'Cleaner inputs across the plant energy chain.' },
  { icon: Recycle, title: 'Residue Reuse', description: 'By-products are reused, recycled, or directed into value streams.' },
  { icon: Zap, title: 'Energy Efficiency', description: 'Improved yield and operational efficiency through better process design.' },
  { icon: Globe, title: 'Standards Alignment', description: 'Sustainability execution aligned with credible reporting benchmarks.' },
]

export default function Sustainability() {
  return (
    <main className="w-full bg-[#050b08] text-white">
      <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#050b08]">
        <AnimatedBackground intensity="medium" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.14),_transparent_34%),linear-gradient(180deg,_rgba(7,17,13,0.52)_0%,_#050b08_100%)]" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-4xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-sky-200">Sustainability</p>
            <h1 className="mb-6 font-space text-5xl font-bold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
              Cleaner operations
              <span className="block bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                as a core design choice.
              </span>
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
              Our sustainability work is not a side note. It is built into feedstock selection, process engineering, emissions strategy, and plant-level performance.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-16 text-center">
            <h2 className="font-space text-4xl font-bold text-white sm:text-5xl">Environmental <span className="text-gradient">Initiatives</span></h2>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {initiatives.map((initiative, idx) => {
              const Icon = initiative.icon
              return (
                <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: idx * 0.08 }} viewport={{ once: true }} className="rounded-2xl border border-white/10 bg-white/5 p-8">
                  <Icon className="mb-4 h-10 w-10 text-accent-500" />
                  <h3 className="mb-3 text-xl font-bold text-white">{initiative.title}</h3>
                  <p className="text-slate-300">{initiative.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/8 to-white/5 p-12 text-center backdrop-blur-sm">
            <h3 className="mb-8 text-3xl font-bold text-white">Environmental Impact</h3>
            <div className="grid gap-8 md:grid-cols-4">
              {[
                { number: '500K', label: 'Tons CO2 Avoided' },
                { number: '100M', label: 'Liters Produced' },
                { number: '80%', label: 'Water Saved' },
                { number: '95%', label: 'Waste Recycled' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="mb-2 text-4xl font-bold text-accent-400">{stat.number}</div>
                  <p className="text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
