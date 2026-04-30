import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Leaf, Droplets, Zap, Sprout, Trash2, Cpu } from 'lucide-react'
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

export default function BiofuelShowcase() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1])
  const y = useTransform(scrollYProgress, [0, 0.5], [50, 0])

  return (
    <section className="relative py-24 overflow-hidden bg-[#050b08] text-white" ref={containerRef}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.1),_transparent_32%),linear-gradient(180deg,_rgba(5,11,8,1)_0%,_rgba(5,11,8,1)_100%)]" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          style={{ opacity, y }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold font-space text-white mb-4">
            What is Compressed Bio Gas <span className="text-gradient">(CBG)?</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-6">
            <strong>Clean. Green. Renewable.</strong>
          </p>
          <p className="text-base text-slate-400 max-w-3xl mx-auto">
            Bio-CNG (Compressed Bio Gas) is a purified and upgraded form of biogas with over 97% methane content, making it similar to conventional natural gas. It is produced through anaerobic decomposition of agricultural residues, cattle dung, municipal solid waste, and sewage. Once purified and compressed, Bio-CNG becomes a renewable automotive fuel that reduces carbon emissions and supports a cleaner environment.
          </p>
        </motion.div>

        {/* Feature cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-accent-500/10 to-accent-400/10 rounded-2xl transform scale-0 group-hover:scale-100 transition-transform duration-500 origin-center"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:shadow-2xl hover:border-accent-400/40 transition-all duration-300 backdrop-blur-sm">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} mb-6 flex items-center justify-center`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Benefit Statement */}
        <div className="relative">
          <div className="h-1 bg-gradient-to-r from-accent-600 via-accent-500 to-transparent rounded-full mb-12"></div>
          <motion.div
            style={{ opacity: useTransform(scrollYProgress, [0.3, 0.8], [0, 1]) }}
            className="text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Benefits of Compressed Bio Gas
            </h3>
            <p className="text-lg max-w-3xl mx-auto italic font-semibold text-sky-300">
              "Turning today's waste into tomorrow's energy."
            </p>
          </motion.div>
        </div>

        {/* Benefits list */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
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
              className="bg-gradient-to-br from-sky-500/10 to-white/5 border border-white/10 rounded-xl p-8 text-center hover:shadow-lg transition-shadow"
            >
              <h4 className="text-2xl font-bold text-accent-700 mb-2">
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
              className="h-full w-full object-cover"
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
