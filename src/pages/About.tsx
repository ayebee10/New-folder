import { motion } from 'framer-motion'
import { Users, Target, Star, Zap, Leaf, CheckCircle, Award, Briefcase, Lightbulb, Shield } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function About() {
  const expertise = [
    {
      icon: Briefcase,
      title: 'Turnkey Solutions',
      desc: 'Design, supply, erection & commissioning of Bio-CNG and Biodiesel plants.'
    },
    {
      icon: Lightbulb,
      title: 'Engineering Excellence',
      desc: '33 years of techno-commercial experience in mechanical, structural & electrical engineering.'
    },
    {
      icon: Shield,
      title: 'Process Innovation',
      desc: 'Advanced biogas purification and methane recovery technologies.'
    }
  ]

  const certifications = [
    'ISO 9001:2015',
    'EN 14214',
    'ISO 29001:2020',
    'ISO 15607:2016',
    'MSME ZED Certified',
    'Authorised Vendor – United Nations (UNGM #934900)'
  ]

  const team = [
    {
      name: 'Sujit Kumar',
      role: 'Director (Techno-Commercial Operations)',
      bio: 'Leads technical excellence and operational efficiency'
    },
    {
      name: 'Saloni Priya',
      role: 'Director (Corporate & Sustainability Affairs)',
      bio: 'Drives corporate strategy and sustainability initiatives'
    },
    {
      name: 'A K Sinha',
      role: 'Director (Administration, Finance and International Projects)',
      bio: 'Strategic administrator with 50+ years of distinguished service'
    }
  ]

  const journey = [
    { year: '2021', event: 'Incorporation of GANAR Biofuel India Pvt. Ltd., Patna' },
    { year: '2022', event: 'MoU signed with UPNEDA' },
    { year: '2023', event: 'LoI received from GAIL India Ltd.' },
    { year: '2024', event: 'Construction and commissioning of 12.5 TPD Bio-CBG Plant at Lalitpur' },
    { year: '2025', event: 'Expansion towards renewable R&D and technology partnerships' }
  ]

  const values = [
    { icon: Leaf, title: 'Sustainability', desc: 'Commitment to eco-friendly operations' },
    { icon: Shield, title: 'Integrity', desc: 'Transparent, ethical governance' },
    { icon: Lightbulb, title: 'Innovation', desc: 'Continuous improvement and R&D' },
    { icon: Award, title: 'National Pride', desc: 'Supporting Make in India and Atmanirbhar Bharat' }
  ]

  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero pt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-space text-dark-900 mb-6">
              About GANAR Biofuel
            </h1>
            <p className="text-2xl font-semibold text-accent-600 mb-4">
              "Innovation, Integrity & Impact — The Pillars of GANAR Biofuel."
            </p>
            <p className="text-xl text-dark-600 max-w-3xl mx-auto mb-4">
              Engineering Sustainability. Energising India.
            </p>
            <p className="text-lg text-dark-500 max-w-3xl mx-auto mb-8 italic">
              "Committed to a Cleaner, Greener, Self-Reliant India."
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button variant="glow" size="lg">
                Explore Our Journey
              </Button>
              <Button variant="outline" size="lg">
                Meet Our Team
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-accent-100 to-accent-50 rounded-3xl h-96 flex items-center justify-center"
            >
              <Leaf className="w-40 h-40 text-accent-400 opacity-50" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-6">
                Who We Are
              </h2>
              <p className="text-lg text-dark-600 mb-6 leading-relaxed">
                Founded in 2021, GANAR Biofuel India Pvt. Ltd. is a forward-looking green energy enterprise transforming agricultural and organic waste into clean, renewable fuel.
              </p>
              <p className="text-lg text-dark-600 mb-6 leading-relaxed">
                With its registered office in Patna (Bihar), Central Office at Noida and corporate base in Mumbai, GANAR Biofuel stands as one of India's emerging leaders in Compressed Bio Gas (CBG) production.
              </p>
              <p className="text-lg text-dark-600 mb-6 leading-relaxed">
                We operate under an MoU with the Government of Uttar Pradesh (UPNEDA) and a Letter of Intent (LoI) from GAIL India Ltd., contributing to India's Atmanirbhar Bharat mission in energy.
              </p>
              <blockquote className="text-xl font-semibold text-accent-600 italic border-l-4 border-accent-600 pl-6">
                "We turn waste into wealth — powering growth with green energy."
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Expertise Section */}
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
              Our Technical & Operational <span className="text-gradient">Expertise</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {expertise.map((item, idx) => {
              const Icon = item.icon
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
                  <h3 className="text-2xl font-bold text-dark-900 mb-4">{item.title}</h3>
                  <p className="text-dark-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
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
              Certified for Quality and <span className="text-gradient">Global Standards</span>
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto mb-8">
              We are proud to be recognised and certified by leading international and national bodies
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8"
          >
            {certifications.map((cert, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-accent-600 flex-shrink-0" />
                <span className="text-dark-600 font-semibold">{cert}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center bg-accent-50 rounded-2xl p-8"
          >
            <p className="text-xl font-semibold text-dark-900">
              "Global standards, Indian commitment."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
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
              Meet the Leadership Behind <span className="text-gradient">GANAR Biofuel</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-accent-600 to-accent-400 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                  <Users className="w-12 h-12 text-white opacity-50" />
                </div>
                <h3 className="text-xl font-bold text-dark-900 mb-2">{member.name}</h3>
                <p className="text-accent-600 font-semibold mb-3">{member.role}</p>
                <p className="text-dark-600">{member.bio}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center bg-white rounded-2xl p-8"
          >
            <p className="text-lg text-dark-600 mb-2">
              <strong>Core Team:</strong> Project engineers, R&D specialists, environmental consultants.
            </p>
            <p className="text-xl font-semibold text-dark-900">
              "A dedicated team driven by innovation, discipline, and purpose."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Journey Section */}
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
              Our Journey <span className="text-gradient">So Far</span>
            </h2>
          </motion.div>

          <div className="space-y-6">
            {journey.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-6 items-start"
              >
                <div className="w-24 h-24 bg-accent-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-accent-600">{item.year}</span>
                </div>
                <div className="flex-1 bg-accent-50 rounded-2xl p-6">
                  <p className="text-lg text-dark-900 font-semibold">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-xl font-semibold text-dark-900 italic">
              "Every milestone marks a cleaner tomorrow."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-r from-accent-50 to-accent-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-4">
              Our Guiding <span className="text-gradient">Values</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 text-center"
                >
                  <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-accent-600" />
                  </div>
                  <h3 className="text-xl font-bold text-dark-900 mb-2">{value.title}</h3>
                  <p className="text-dark-600">{value.desc}</p>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-xl font-semibold text-dark-900">
              "We don't just build fuel plants — we build trust."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Future Vision Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-6">
              Our Future <span className="text-gradient">Direction</span>
            </h2>
            <p className="text-lg text-dark-600 max-w-3xl mx-auto mb-8">
              GANAR Biofuel envisions becoming a pan-India network of CBG & Bio-Diesel plants, integrating advanced waste-to-energy technology and empowering rural economies.
            </p>
            <p className="text-lg text-dark-600 max-w-3xl mx-auto mb-8">
              Through collaboration and research, we aim to contribute to India's 2070 Net Zero Emission goals.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button variant="glow" size="lg">
                Explore Projects
              </Button>
              <Button variant="outline" size="lg">
                Join as Partner
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
