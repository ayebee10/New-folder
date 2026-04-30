import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import AnimatedBackground from '@/components/AnimatedBackground'

const timelineEvents = [
  {
    year: '2021',
    title: 'Incorporation of GANAR',
    description: 'Incorporation of GANAR Biofuel India Pvt. Ltd., Patna.',
  },
  {
    year: '2025',
    title: 'Government of Uttar Pradesh MoU Signed',
    description: 'MoU signed with Government of Uttar Pradesh.',
  },
  {
    year: '2025',
    title: 'GAIL LoI Received',
    description: 'LoI received from GAIL India Ltd.',
  },
  {
    year: '2025',
    title: 'Lalitpur Plant Commissioning',
    description: 'Construction and commissioning of the 12.5 TPD Bio-CBG plant at Lalitpur.',
  },
  {
    year: '2025',
    title: 'Renewable R&D Expansion',
    description: 'Expansion into renewable R&D and technology partnerships.',
  },
]

export default function Timeline() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#050b08] text-white">
      <AnimatedBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold font-space text-white mb-4">
            Our <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            The same company journey highlighted on the About page.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-600 via-accent-500 to-accent-400 transform -translate-x-1/2 hidden md:block"></div>

          <div className="space-y-12 md:space-y-16">
            {timelineEvents.map((event, idx) => (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`md:flex items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className={`md:w-5/12 ${idx % 2 === 0 ? 'md:text-right' : ''}`}>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:shadow-xl hover:border-accent-400/40 transition-all backdrop-blur-sm">
                    <span className="inline-block text-accent-400 font-bold text-lg mb-2">
                      {event.year}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {event.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>

                <div className="md:w-2/12 flex justify-center my-8 md:my-0">
                  <motion.div
                    whileInView={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="w-6 h-6 bg-accent-600 rounded-full border-4 border-[#050b08] shadow-lg flex items-center justify-center"
                  >
                    <div className="w-3 h-3 bg-accent-400 rounded-full"></div>
                  </motion.div>
                </div>

                <div className="hidden md:block md:w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-accent-500/10 border border-accent-400/20 rounded-full">
            <ChevronRight className="w-5 h-5 text-accent-400" />
            <span className="font-semibold text-accent-200">What&apos;s Next?</span>
          </div>
          <h3 className="text-3xl font-bold text-white mt-6 mb-4">
            Building the Future of Energy
          </h3>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Every milestone marks a cleaner tomorrow.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
