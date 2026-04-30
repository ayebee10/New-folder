import { motion } from 'framer-motion'
import { Award, CheckCircle, Droplets, Fuel, Leaf, Zap } from 'lucide-react'
import AnimatedBackground from '@/components/AnimatedBackground'
import { buttonVariants } from '@/components/ui/Button'

const products = [
  {
    icon: Fuel,
    name: 'Compressed Bio Gas (CBG / Bio-CNG)',
    description: 'Purified methane for automotive and industrial use.',
    specs: ['Methane purity above 99%', 'Automotive and industrial fuel', 'Carbon-neutral process'],
  },
  {
    icon: Zap,
    name: 'Bio-Power Systems',
    description: 'Energy captured from waste biogas for distributed power.',
    specs: ['Captures waste biogas energy', 'Distributed local grid power', 'Renewable generation'],
  },
  {
    icon: Leaf,
    name: 'Bio-Diesel and By-products',
    description: 'Derived from multiple feedstocks with circular-economy benefits.',
    specs: ['Multiple feedstock sources', 'Industrial applications', 'Residue value recovery'],
  },
]

const feedstocks = [
  'Agricultural Residues',
  'Cattle Dung and Manure',
  'Municipal Solid Waste',
  'Sugarcane Press Mud',
  'Sewage and Wastewater Sludge',
]

export default function Products() {
  return (
    <main className="w-full bg-[#050b08] text-white">
      <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#050b08]">
        <AnimatedBackground intensity="medium" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.14),_transparent_34%),linear-gradient(180deg,_rgba(7,17,13,0.52)_0%,_#050b08_100%)]" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-sky-200">Products and Technology</p>
            <h1 className="mb-6 font-space text-5xl font-bold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
              Renewable fuel systems
              <span className="block bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                built for scale.
              </span>
            </h1>
            <p className="mb-8 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
              From feedstock handling to purification and dispatch, GANAR builds practical product pathways for cleaner industrial and mobility energy.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#products-list" className={buttonVariants({ variant: 'glow', size: 'lg' })}>Explore Products</a>
              <a
                href="#process"
                className={buttonVariants({
                  variant: 'outline',
                  size: 'lg',
                  className: 'border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white',
                })}
              >
                Technology Flow
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="products-list" className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-16 text-center">
            <h2 className="font-space text-4xl font-bold text-white sm:text-5xl">Green Energy <span className="text-gradient">Solutions</span></h2>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-3">
            {products.map((product, idx) => {
              const Icon = product.icon
              return (
                <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: idx * 0.1 }} viewport={{ once: true }} className="rounded-2xl border border-white/10 bg-white/5 p-8">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-accent-600 to-accent-500">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-white">{product.name}</h3>
                  <p className="mb-6 text-slate-300">{product.description}</p>
                  <div className="space-y-3">
                    {product.specs.map((spec) => (
                      <div key={spec} className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent-500" />
                        <span className="text-slate-300">{spec}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="process" className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-16 text-center">
            <h2 className="font-space text-4xl font-bold text-white sm:text-5xl">Conversion <span className="text-gradient">Process</span></h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="rounded-[2rem] border border-white/10 bg-white/5 p-12">
            <p className="mb-6 text-lg text-slate-300">
              <strong className="text-white">Process flow:</strong> Feedstock collection to anaerobic digestion, gas purification, compression, storage, and distribution.
            </p>
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
              {['Feedstock Collection', 'Anaerobic Digestion', 'Biogas Purification', 'Compression', 'Storage', 'Distribution'].map((step) => (
                <div key={step} className="rounded-xl border border-white/10 bg-black/10 p-4 text-center text-sm font-semibold text-slate-200">
                  {step}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-16 text-center">
            <h2 className="mb-4 font-space text-4xl font-bold text-white sm:text-5xl">Feedstock <span className="text-gradient">Sources</span></h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-300">Local sourcing supports rural economies and reduces logistics emissions.</p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {feedstocks.map((feedstock, idx) => (
              <motion.div key={feedstock} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: idx * 0.08 }} viewport={{ once: true }} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent-400/20 bg-accent-500/10">
                  <Droplets className="h-8 w-8 text-accent-500" />
                </div>
                <p className="font-semibold text-white">{feedstock}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-16 text-center">
            <h2 className="font-space text-4xl font-bold text-white sm:text-5xl">Certified <span className="text-gradient">Excellence</span></h2>
          </motion.div>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {['ISO 9001', 'EN 14214', 'ISO 29001', 'ISO 15607', 'MSME ZED', 'UN Vendor'].map((cert) => (
              <div key={cert} className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                <Award className="mx-auto mb-2 h-8 w-8 text-accent-500" />
                <p className="text-sm font-semibold text-white">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
