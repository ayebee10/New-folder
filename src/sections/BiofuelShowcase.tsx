import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Droplets, Factory, Flame, Gauge, Sprout, Trash2, Zap } from 'lucide-react'
import AnimatedBackground from '@/components/AnimatedBackground'
import cngVideo from '../assets/CNG-Electricity.mp4'
import cngPlantImage from '../assets/CNG Upgradation Technology.jpeg'

const industryImageUrl =
  'https://images.pexels.com/photos/36666950/pexels-photo-36666950.jpeg?cs=srgb&dl=pexels-ian-taylor-2156586581-36666950.jpg&fm=jpg'

const features = [
  {
    icon: Trash2,
    title: 'Responsible Waste Management',
    description: 'Converting biomass and waste into valuable clean energy resources.',
    color: 'from-accent-500 to-accent-400',
  },
  {
    icon: Droplets,
    title: 'Reduced Greenhouse Emissions',
    description: 'Significantly lower CO₂ emissions compared to traditional fossil fuels.',
    color: 'from-blue-500 to-blue-400',
  },
  {
    icon: Zap,
    title: 'Pollution Control',
    description: 'Supporting Swachh Bharat initiative for cleaner cities.',
    color: 'from-yellow-500 to-yellow-400',
  },
  {
    icon: Sprout,
    title: 'Rural Empowerment',
    description: 'Providing additional income opportunities for farmers.',
    color: 'from-sky-500 to-blue-500',
  },
]

const processSteps = [
  { icon: Trash2, title: 'Residue intake', text: 'Organic waste and agricultural residue enter a controlled digestion chain.' },
  { icon: Factory, title: 'Anaerobic digestion', text: 'Biogas is generated from feedstock through plant-scale biological processing.' },
  { icon: Gauge, title: 'Purification', text: 'CO2, moisture, and impurities are removed to lift methane concentration.' },
  { icon: Flame, title: 'Compressed fuel', text: 'Upgraded Bio-CNG is compressed for mobility and industrial use.' },
]

export default function BiofuelShowcase() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 0.5], [50, 0])

  return (
    <section id="cbg" className="relative py-24 overflow-hidden bg-[#050b08] text-white" ref={containerRef}>
      <AnimatedBackground imageSrc={cngPlantImage} imagePosition="center" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          style={{ y }}
          className="mb-16 grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]"
        >
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
              Compressed Bio Gas
            </p>
            <h2 className="mb-6 font-space text-4xl font-bold leading-tight text-white sm:text-5xl">
              Clean fuel made from waste,
              <span className="block text-gradient">ready for real infrastructure.</span>
            </h2>
            <p className="mb-5 text-xl font-semibold leading-8 text-sky-50">
              Bio-CNG is purified biogas with 99% methane content, upgraded until it can work like conventional natural gas.
            </p>
            <p className="text-base font-medium leading-8 text-slate-200">
              Agricultural residue, cattle dung, municipal organic waste, and sewage are processed through anaerobic digestion, then purified and compressed into a renewable automotive and industrial fuel.
            </p>
          </div>

          <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] border border-sky-200/20 bg-white/5 shadow-2xl shadow-black/30">
            <motion.img
              src={cngPlantImage}
              alt="Bio-CNG upgradation plant equipment"
              className="absolute inset-0 h-full w-full object-cover opacity-100"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,11,8,0.04),rgba(5,11,8,0.36)),linear-gradient(180deg,rgba(5,11,8,0.02),rgba(5,11,8,0.7))]" />
            <div className="absolute bottom-0 left-0 right-0 grid gap-px bg-white/10 sm:grid-cols-3">
              {[
                ['99%+', 'methane target'],
                ['12.5 TPD', 'plant capacity'],
                ['CBG', 'mobility fuel'],
              ].map(([value, label]) => (
                <div key={label} className="bg-[#050b08]/82 px-5 py-4 backdrop-blur-md">
                  <p className="text-2xl font-bold text-white">{value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-sky-100/85">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Feature cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, idx) => {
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
                <div className="absolute inset-0 bg-gradient-to-r from-accent-500/10 to-accent-400/10 rounded-2xl transform scale-0 group-hover:scale-100 transition-transform duration-500 origin-center"></div>
                <div className="relative flex h-full min-h-[270px] flex-col bg-white/5 border border-white/10 rounded-2xl p-8 hover:shadow-2xl hover:border-accent-400/40 transition-all duration-300 backdrop-blur-sm">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} mb-6 flex items-center justify-center`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Benefit Statement */}
        <motion.div
          style={{ opacity: useTransform(scrollYProgress, [0.25, 0.65], [0, 1]) }}
          className="relative mb-16 overflow-hidden rounded-[2rem] border border-sky-300/15 bg-gradient-to-r from-sky-500/12 via-white/5 to-transparent p-6 backdrop-blur-sm"
        >
          <div className="grid gap-4 lg:grid-cols-4">
            {processSteps.map((step, idx) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  viewport={{ once: true }}
                  className="h-full rounded-2xl border border-white/10 bg-[#050b08]/58 p-5"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-300/20 bg-sky-400/10 text-sky-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-sky-200">0{idx + 1}</span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-white">{step.title}</h3>
                  <p className="text-sm leading-6 text-slate-300">{step.text}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Benefits list */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {[
            {
              title: '99.8% Pure',
              description: 'Industry-leading purity standards',
            },
            {
              title: '50% Emission Cut',
              description: 'Compared to traditional fuel sources',
            },
            {
              title: '24/7 Support',
              description: 'Dedicated customer success team',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex min-h-[170px] flex-col justify-center bg-gradient-to-br from-sky-500/10 to-white/5 border border-white/10 rounded-xl p-8 text-center hover:shadow-lg transition-shadow"
            >
              <h4 className="text-3xl font-bold text-sky-300 mb-2">
                {item.title}
              </h4>
              <p className="text-slate-300">{item.description}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
            <video
              src={cngVideo}
              controls
              muted
              playsInline
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>
          <div className="grid gap-6">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
              <img
                src={cngPlantImage}
                alt="CNG upgradation technology plant view"
                className="h-64 w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
              <img
                src={industryImageUrl}
                alt="Industrial gas facility at night"
                className="h-64 w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
