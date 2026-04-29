import { motion } from 'framer-motion'
import { Fuel, Zap, Leaf, BarChart3, TrendingUp, Shield, CheckCircle, Droplets, Award } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const products = [
  {
    icon: Fuel,
    name: 'Compressed Bio Gas (CBG / Bio-CNG)',
    description: 'Purified methane (>97%) for automotive and industrial use',
    specs: ['Purified methane >97%', 'Automotive & industrial fuel', 'Carbon-neutral process'],
  },
  {
    icon: Zap,
    name: 'Bio-Power (500 kW plant)',
    description: 'Energy captured from waste biogas for distributed power',
    specs: ['Captures waste biogas energy', 'Distributed local grid power', 'Renewable energy generation'],
  },
  {
    icon: Leaf,
    name: 'Bio-Diesel & By-products',
    description: 'Derived from multiple feedstocks with circular economy benefits',
    specs: ['Multiple feedstock sources', 'Circular economy benefits', 'Industrial applications'],
  },
]

const feedstocks = [
  { name: 'Agricultural Residues', icon: Leaf },
  { name: 'Cattle Dung & Manure', icon: Droplets },
  { name: 'Municipal Solid Waste', icon: Leaf },
  { name: 'Sugarcane Press Mud', icon: Droplets },
  { name: 'Sewage & Wastewater Sludge', icon: Droplets },
]

const applications = [
  {
    title: 'Automotive Fuel',
    description: 'Public transport & private vehicles',
    icon: Fuel,
  },
  {
    title: 'Industrial Use',
    description: 'Boilers, generators, heating systems',
    icon: Zap,
  },
  {
    title: 'Environmental Impact',
    description: 'CO₂ reduction, clean city initiatives',
    icon: Leaf,
  },
]

export default function Products() {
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
              Products &
              <span className="text-gradient"> Technology</span>
            </h1>
            <p className="text-xl text-dark-600 max-w-2xl mx-auto mb-6">
              Innovative Solutions for Renewable Energy
            </p>
            <p className="text-lg text-dark-500 max-w-2xl mx-auto mb-10">
              From Waste to Energy — Precision Engineered.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button variant="glow" size="lg">
                Explore Products
              </Button>
              <Button variant="outline" size="lg">
                Technology Flow
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-4">
              Our Green Energy <span className="text-gradient">Solutions</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, idx) => {
              const Icon = product.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group border border-dark-200 bg-dark-50 rounded-2xl p-8 hover:shadow-2xl hover:border-accent-300 transition-all"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-accent-600 to-accent-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-dark-900 mb-3">
                    {product.name}
                  </h3>
                  <p className="text-dark-600 mb-6">{product.description}</p>
                  <div className="space-y-3">
                    {product.specs.map((spec, sidx) => (
                      <div key={sidx} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-accent-600 flex-shrink-0 mt-0.5" />
                        <span className="text-dark-600">{spec}</span>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="mt-6 w-full">
                    Learn More
                  </Button>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Technology & Process Overview */}
      <section className="py-24 bg-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-4">
              Advanced Technology for <span className="text-gradient">Efficient Energy Conversion</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-12"
          >
            <div className="mb-8">
              <p className="text-lg text-dark-600 mb-6">
                <strong>Process Flow:</strong> Feedstock Collection → Anaerobic Digestion → Biogas Purification → Compression → CBG Storage → Distribution
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Feedstock Collection', 'Anaerobic Digestion', 'Biogas Purification', 'Compression', 'Storage', 'Distribution'].map((step, idx) => (
                  <div key={idx} className="text-center text-sm font-semibold text-dark-900">
                    {step}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-12 pt-8 border-t border-dark-200">
              <div>
                <h4 className="font-bold text-dark-900 mb-3">High Purity</h4>
                <p className="text-dark-600">Methane {'>'} 97%</p>
              </div>
              <div>
                <h4 className="font-bold text-dark-900 mb-3">Environmental</h4>
                <p className="text-dark-600">Carbon-neutral, low-emission process</p>
              </div>
              <div>
                <h4 className="font-bold text-dark-900 mb-3">National Goals</h4>
                <p className="text-dark-600">Supports renewable energy targets & Atmanirbhar Bharat</p>
              </div>
            </div>

            <div className="text-center mt-8">
              <Button variant="glow">View Detailed Process Diagram</Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feedstock Sources */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-4">
              What Fuels Our <span className="text-gradient">Plants?</span>
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Local sourcing supports rural economy & reduces logistic emissions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {feedstocks.map((feedstock, idx) => {
              const Icon = feedstock.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-accent-50 rounded-2xl p-6 text-center"
                >
                  <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-accent-600" />
                  </div>
                  <p className="font-semibold text-dark-900">{feedstock.name}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* R&D & Innovation */}
      <section className="py-24 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-4">
              Driving Technology <span className="text-gradient">Forward</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {[
              'Optimisation of methane yield',
              'Advanced biogas purification techniques',
              'Automation & SCADA integration for plants',
              'Process simulations & predictive maintenance'
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 flex items-start gap-4"
              >
                <Leaf className="w-6 h-6 text-accent-600 flex-shrink-0 mt-1" />
                <p className="font-semibold text-dark-900">{item}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-xl font-semibold text-dark-900 italic">
              "Engineering today for a cleaner tomorrow."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-4">
              Certified <span className="text-gradient">Excellence</span>
            </h2>
            <p className="text-lg text-dark-600">
              All equipment and processes meet international quality standards, ensuring high efficiency and safety.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-accent-50 rounded-2xl p-8"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
              {['ISO 9001', 'EN 14214', 'ISO 29001', 'ISO 15607', 'MSME ZED', 'UN Vendor'].map((cert, idx) => (
                <div key={idx} className="bg-white rounded-lg p-4">
                  <Award className="w-8 h-8 text-accent-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-dark-900">{cert}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Applications */}
      <section className="py-24 bg-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-4">
              Where Our Products Make a <span className="text-gradient">Difference</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {applications.map((app, idx) => {
              const Icon = app.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 text-center"
                >
                  <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-accent-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-dark-900 mb-3">{app.title}</h3>
                  <p className="text-dark-600">{app.description}</p>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="bg-white rounded-2xl p-8 inline-block">
              <p className="text-xl font-semibold text-dark-900">
                "CBG and Bio-Power — powering India sustainably."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Integrated Solutions */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-6">
              Complete Solutions for Investors & <span className="text-gradient">Communities</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-8 my-12">
              {[
                'End-to-end design, engineering, and commissioning',
                'Customised plant setup & modular solutions',
                'Ongoing operational support & training',
                'Emphasis on maximising yield & profitability'
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-accent-50 rounded-xl p-6 flex items-start gap-4"
                >
                  <CheckCircle className="w-6 h-6 text-accent-600 flex-shrink-0 mt-1" />
                  <p className="font-semibold text-dark-900 text-left">{item}</p>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-4 justify-center flex-wrap">
              <Button variant="glow" size="lg">
                Request Proposal
              </Button>
              <Button variant="outline" size="lg">
                Partner with Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
