import { motion } from 'framer-motion'
import { Briefcase, Mail, MapPin, Phone } from 'lucide-react'
import AnimatedBackground from '@/components/AnimatedBackground'
import { buttonVariants } from '@/components/ui/Button'

const roles = [
  'Plant Operations and Maintenance',
  'Process Engineering and Commissioning',
  'Corporate Coordination and Project Support',
]

export default function Career() {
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
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-sky-200">Career</p>
            <h1 className="mb-6 font-space text-5xl font-bold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
              Build the next phase
              <span className="block bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                of GANAR with us.
              </span>
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
              We are interested in people who want to work on clean energy operations, project execution, plant systems, and long-term industrial growth.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-8"
          >
            <h2 className="mb-6 text-3xl font-bold text-white">Areas We Hire For</h2>
            <div className="space-y-4">
              {roles.map((role) => (
                <div key={role} className="flex items-start gap-4 rounded-xl border border-white/10 bg-black/10 p-4">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-lg border border-accent-400/20 bg-accent-500/10">
                    <Briefcase className="h-5 w-5 text-accent-500" />
                  </div>
                  <p className="text-slate-200">{role}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-sky-500/10 to-indigo-400/8 p-8"
          >
            <h2 className="mb-6 text-3xl font-bold text-white">Apply or Reach Out</h2>
            <div className="space-y-5 text-slate-200">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 text-accent-500" />
                <a href="mailto:info@ganarindustries.in" className="hover:text-accent-400">
                  info@ganarindustries.in
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 text-accent-500" />
                <a href="tel:+917209105314" className="hover:text-accent-400">
                  +91 7209105314
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-accent-500" />
                <p>Mumbai, Noida, Patna. Head office: Mumbai. Plant location: Lalitpur, UP.</p>
              </div>
            </div>
            <div className="mt-8">
              <a href="mailto:info@ganarindustries.in" className={buttonVariants({ variant: 'glow', size: 'lg' })}>
                Email Your Profile
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
