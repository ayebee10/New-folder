import { motion } from 'framer-motion'
import { ArrowRight, Fuel, Zap, Leaf, Container } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'

const solutions = [
  {
    icon: Fuel,
    title: 'Industrial Grade Biofuel',
    description: 'Premium biofuel for manufacturing and industrial applications with consistent quality.',
    features: ['High energy density', 'Bulk delivery', 'Custom formulations'],
    color: 'from-orange-500 to-orange-400',
  },
  {
    icon: Zap,
    title: 'Transportation Fuel',
    description: 'Clean-burning biofuel optimized for vehicles and logistics fleet operations.',
    features: ['Engine compatible', 'Cost effective', 'Eco-friendly'],
    color: 'from-blue-500 to-blue-400',
  },
  {
    icon: Leaf,
    title: 'Agricultural Solutions',
    description: 'Biofuel products designed specifically for farming and agricultural machinery.',
    features: ['Sustainable', 'High performance', 'Farmer approved'],
    color: 'from-green-500 to-green-400',
  },
  {
    icon: Container,
    title: 'Renewable Energy',
    description: 'Advanced biofuel systems for power generation and energy storage applications.',
    features: ['Grid compatible', 'Scalable', 'Zero waste'],
    color: 'from-purple-500 to-purple-400',
  },
]

export default function SolutionsCards() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="relative py-24 overflow-hidden bg-[#07100d] text-white">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500 rounded-full filter blur-3xl opacity-15 -translate-y-1/2"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-space text-white mb-4">
              Complete Biofuel
              <span className="text-gradient"> Solutions</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Tailored products and services for every industry and application need.
            </p>
          </motion.div>
        </div>

        {/* Solutions Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {solutions.map((solution, idx) => {
            const Icon = solution.icon
            return (
              <motion.div key={idx} variants={cardVariants}>
                <Card variant="dark" className="h-full group border-white/10 bg-white/5 hover:shadow-2xl hover:shadow-black/20">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${solution.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-white">
                      {solution.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-slate-400">
                      {solution.description}
                    </CardDescription>
                    <ul className="space-y-2">
                      {solution.features.map((feature, fidx) => (
                        <li key={fidx} className="flex items-start gap-2 text-sm text-slate-300">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent-600 mt-1.5 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <motion.button
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-2 text-accent-600 font-semibold text-sm pt-2 group/btn"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </motion.button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center pt-12"
        >
          <p className="text-slate-400 mb-6">
            Need a custom solution?
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-500 text-white rounded-lg hover:bg-emerald-400 font-semibold transition-colors group">
            Get Custom Quote
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
