import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

const timelineEvents = [
  {
    year: '2015',
    title: 'Ganar Founded',
    description: 'Vision to revolutionize India\'s energy landscape with sustainable biofuel solutions',
  },
  {
    year: '2017',
    title: 'First Production Facility',
    description: 'Commissioned state-of-the-art manufacturing plant with 2M liters capacity',
  },
  {
    year: '2019',
    title: 'ISO Certification',
    description: 'Achieved ISO 9001 and environmental compliance certifications',
  },
  {
    year: '2021',
    title: 'Expansion Phase',
    description: 'Expanded operations to 5 more states with 10M total capacity',
  },
  {
    year: '2023',
    title: 'Global Recognition',
    description: 'Won Global Green Energy Award for innovation and sustainability',
  },
  {
    year: '2024',
    title: 'Next Generation Tech',
    description: 'Launched AI-powered optimization for 40% efficiency boost',
  },
]

export default function Timeline() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#07100d] text-white">
      {/* Background elements */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent-500 rounded-full filter blur-3xl opacity-15 -translate-y-1/2"></div>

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
            Our <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            From ambitious startup to India's leading biofuel innovator
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-600 via-accent-500 to-accent-400 transform -translate-x-1/2 hidden md:block"></div>

          {/* Timeline events */}
          <div className="space-y-12 md:space-y-16">
            {timelineEvents.map((event, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`md:flex items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className={`md:w-5/12 ${idx % 2 === 0 ? 'md:text-right' : ''}`}>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:shadow-xl hover:border-accent-400/40 transition-all backdrop-blur-sm">
                    <span className="inline-block text-accent-600 font-bold text-lg mb-2">
                      {event.year}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {event.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="md:w-2/12 flex justify-center my-8 md:my-0">
                  <motion.div
                    whileInView={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="w-6 h-6 bg-accent-600 rounded-full border-4 border-[#07100d] shadow-lg flex items-center justify-center"
                  >
                    <div className="w-3 h-3 bg-accent-400 rounded-full"></div>
                  </motion.div>
                </div>

                {/* Spacer for layout */}
                <div className="hidden md:block md:w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Future vision */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-accent-500/10 border border-accent-400/20 rounded-full">
            <ChevronRight className="w-5 h-5 text-accent-600" />
            <span className="font-semibold text-accent-300">What's Next?</span>
          </div>
          <h3 className="text-3xl font-bold text-white mt-6 mb-4">
            Building the Future of Energy
          </h3>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            By 2030, we aim to be the global leader in sustainable biofuel production with operations in 50+ countries.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
