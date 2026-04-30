import { motion } from 'framer-motion'
import {
  Award,
  Briefcase,
  CheckCircle,
  Leaf,
  Lightbulb,
  Shield,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedBackground from '@/components/AnimatedBackground'
import { buttonVariants } from '@/components/ui/Button'

export default function About() {
  const expertise = [
    {
      icon: Briefcase,
      title: 'Turnkey Solutions',
      desc: 'Design, supply, erection and commissioning of Bio-CNG and biodiesel plants.',
    },
    {
      icon: Lightbulb,
      title: 'Engineering Excellence',
      desc: 'Deep techno-commercial experience across mechanical, structural, and electrical systems.',
    },
    {
      icon: Shield,
      title: 'Process Innovation',
      desc: 'Advanced biogas purification and methane recovery technologies for reliable output.',
    },
  ]

  const certifications = [
    'ISO 9001:2015',
    'EN 14214',
    'ISO 29001:2020',
    'ISO 15607:2016',
    'MSME ZED Certified',
    'Authorised Vendor - United Nations (UNGM #934900)',
    'Ministry of Petroleum and Natural Gas, Register.',
    'Start-up India Certificate',
  ]

  const team = [
    {
      name: 'Sujit Kumar',
      role: 'Director (Techno-Commercial Operations)',
      bio: 'Leads technical excellence and operational efficiency.',
    },
    {
      name: 'Saloni Priya',
      role: 'Director (Corporate and Sustainability Affairs)',
      bio: 'Drives corporate strategy and sustainability initiatives.',
    },
    {
      name: 'A K Sinha',
      role: 'Director (Administration, Finance and International Projects)',
      bio: 'Strategic administrator with decades of distinguished service.',
    },
  ]

  const journey = [
    { year: '2021', event: 'Incorporation of GANAR Biofuel India Pvt. Ltd., Patna' },
    { year: '2025', event: 'MoU signed with Government of Uttar Pradesh' },
    { year: '2025', event: 'LoI received from GAIL India Ltd.' },
    { year: '2025', event: 'Construction and commissioning of the 12.5 TPD Bio-CBG plant at Lalitpur' },
    { year: '2025', event: 'Expansion into renewable R&D and technology partnerships' },
  ]

  const values = [
    { icon: Leaf, title: 'Sustainability', desc: 'Commitment to eco-friendly operations.' },
    { icon: Shield, title: 'Integrity', desc: 'Transparent and ethical governance.' },
    { icon: Lightbulb, title: 'Innovation', desc: 'Continuous improvement and R&D.' },
    { icon: Award, title: 'National Pride', desc: 'Supporting Make in India and Atmanirbhar Bharat.' },
  ]

  return (
    <main className="w-full bg-[#050b08] text-white">
      <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#050b08]">
        <AnimatedBackground intensity="medium" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.14),_transparent_34%),radial-gradient(circle_at_80%_20%,_rgba(14,165,233,0.09),_transparent_24%),linear-gradient(180deg,_rgba(7,17,13,0.52)_0%,_#050b08_100%)]" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-sky-200">
              About Ganar
            </p>
            <h1 className="mb-6 font-space text-5xl font-bold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
              Building clean fuel capacity
              <span className="block bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                with industrial discipline.
              </span>
            </h1>
            <p className="mb-4 text-2xl font-semibold text-accent-400">
              Innovation, integrity, and impact at the center of delivery.
            </p>
            <p className="mb-8 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
              GANAR Biofuel is a green energy company focused on turning agricultural and organic waste into high-value fuel infrastructure for a cleaner and more self-reliant India.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#journey" className={buttonVariants({ variant: 'glow', size: 'lg' })}>
                Explore Our Journey
              </a>
              <a
                href="#leadership"
                className={buttonVariants({
                  variant: 'outline',
                  size: 'lg',
                  className: 'border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white',
                })}
              >
                Meet Our Team
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="leadership" className="bg-[#050b08] py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex h-96 items-center justify-center rounded-[2rem] border border-white/10 bg-gradient-to-br from-sky-500/12 to-indigo-400/8"
          >
            <Leaf className="h-40 w-40 text-sky-300/50" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 font-space text-4xl font-bold text-white sm:text-5xl">Who We Are</h2>
            <p className="mb-6 text-lg leading-8 text-slate-300">
              Founded in 2021, GANAR Biofuel India Pvt. Ltd. is a forward-looking clean energy enterprise transforming agricultural and organic waste into renewable fuel.
            </p>
            <p className="mb-6 text-lg leading-8 text-slate-300">
              With its registered office in Patna, central office at Noida, and corporate base in Mumbai, GANAR is building as an emerging leader in compressed bio-gas production.
            </p>
            <p className="mb-6 text-lg leading-8 text-slate-300">
              We operate under an MoU with Government of Uttar Pradesh and a Letter of Intent from GAIL India Ltd., contributing to India&apos;s energy transition and Atmanirbhar Bharat mission.
            </p>
            <blockquote className="border-l-4 border-accent-500 pl-6 text-xl font-semibold italic text-sky-200">
              We turn waste into wealth while building the systems that make clean energy practical.
            </blockquote>
          </motion.div>
        </div>
      </section>

      <section id="journey" className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="font-space text-4xl font-bold text-white sm:text-5xl">
              Technical and Operational <span className="text-gradient">Expertise</span>
            </h2>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-3">
            {expertise.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm"
                >
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent-400/20 bg-accent-500/10">
                    <Icon className="h-8 w-8 text-accent-500" />
                  </div>
                  <h3 className="mb-4 text-2xl font-bold text-white">{item.title}</h3>
                  <p className="leading-8 text-slate-300">{item.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 font-space text-4xl font-bold text-white sm:text-5xl">
              Certified for Quality and <span className="text-gradient">Global Standards</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-300">
              We are recognised and certified by leading international and national bodies.
            </p>
          </motion.div>
          <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, idx) => (
              <div key={idx} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                <CheckCircle className="h-5 w-5 flex-shrink-0 text-accent-500" />
                <span className="font-semibold text-slate-200">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="font-space text-4xl font-bold text-white sm:text-5xl">
              Leadership Behind <span className="text-gradient">GANAR Biofuel</span>
            </h2>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-3">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center"
              >
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-600 to-accent-400">
                  <Users className="h-12 w-12 text-white/60" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-white">{member.name}</h3>
                <p className="mb-3 font-semibold text-accent-400">{member.role}</p>
                <p className="text-slate-300">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="font-space text-4xl font-bold text-white sm:text-5xl">
              Our Journey <span className="text-gradient">So Far</span>
            </h2>
          </motion.div>
          <div className="space-y-6">
            {journey.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="flex items-start gap-6"
              >
                <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-2xl border border-accent-400/20 bg-accent-500/10">
                  <span className="text-2xl font-bold text-accent-400">{item.year}</span>
                </div>
                <div className="flex-1 rounded-2xl border border-white/10 bg-white/5 p-6">
                  <p className="text-lg font-semibold text-white">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="font-space text-4xl font-bold text-white sm:text-5xl">
              Guiding <span className="text-gradient">Values</span>
            </h2>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, idx) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center"
                >
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent-400/20 bg-accent-500/10">
                    <Icon className="h-8 w-8 text-accent-500" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-white">{value.title}</h3>
                  <p className="text-slate-300">{value.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 font-space text-4xl font-bold text-white sm:text-5xl">
              Future <span className="text-gradient">Direction</span>
            </h2>
            <p className="mx-auto mb-8 max-w-3xl text-lg leading-8 text-slate-300">
              GANAR envisions becoming a pan-India network of CBG and biodiesel plants, integrating advanced waste-to-energy technology while empowering rural economies.
            </p>
            <p className="mx-auto mb-8 max-w-3xl text-lg leading-8 text-slate-300">
              Through collaboration and research, we aim to contribute meaningfully to India&apos;s long-term net-zero goals.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/products" className={buttonVariants({ variant: 'glow', size: 'lg' })}>
                Explore Projects
              </Link>
              <Link
                to="/contact"
                className={buttonVariants({
                  variant: 'outline',
                  size: 'lg',
                  className: 'border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white',
                })}
              >
                Join as Partner
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
