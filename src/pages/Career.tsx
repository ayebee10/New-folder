import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Briefcase,
  CheckCircle,
  FileText,
  GraduationCap,
  HeartHandshake,
  IndianRupee,
  Mail,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react'
import AnimatedBackground from '@/components/AnimatedBackground'
import JobApplicationForm from '@/components/JobApplicationForm'
import { buttonVariants } from '@/components/ui/Button'

const workHighlights = [
  'Competitive compensation and benefits',
  'Transparent and merit-based growth opportunities',
  'Supportive leadership and structured onboarding',
  'Exposure to cross-functional projects and government liaison work',
  'Respectful workplace that values diversity and professionalism',
  'Regular training, workshops, and skill-building programs',
]

const values = ['Integrity', 'Accountability', 'Inclusivity', 'Innovation', 'Respect']

const roles = [
  {
    group: 'Leadership and Administration',
    items: [
      {
        title: 'HR Head',
        note: 'Lady preferred',
        qualification: 'MBA in HR',
        experience: '8-12 years in HR leadership',
        responsibilities: 'Recruitment, policy design, compliance, employee welfare',
        salary: '₹60,000 - ₹80,000',
      },
      {
        title: 'PA to CEO',
        note: 'Lady preferred',
        qualification: 'Graduate with secretarial training',
        experience: '5-10 years in executive assistance',
        responsibilities: 'Calendar management, travel coordination, correspondence',
        salary: '₹45,000 - ₹60,000',
      },
      {
        title: 'Receptionist',
        note: 'Lady preferred',
        qualification: 'Graduate, fluent in English and Hindi',
        experience: '2-5 years in front desk roles',
        responsibilities: 'Guest handling, call routing, visitor logs',
        salary: '₹30,000 - ₹40,000',
      },
      {
        title: 'Stock and Travel Coordinator',
        note: 'Lady preferred',
        qualification: 'Graduate in logistics or commerce',
        experience: '3-6 years in procurement or travel desk',
        responsibilities: 'Office supplies, vendor coordination, travel bookings',
        salary: '₹30,000 - ₹40,000',
      },
      {
        title: 'Office Assistant',
        note: 'Lady preferred',
        qualification: 'Graduate',
        experience: '3-6 years in coordination roles',
        responsibilities: 'Field-unit liaison, factory coordination, and office management',
        salary: '₹30,000 - ₹40,000',
      },
      {
        title: 'Government Liaison Officer',
        note: 'Retired government officer preferred',
        qualification: 'Graduate',
        experience: '10+ years in regulatory liaison',
        responsibilities: 'Licensing, pollution board follow-ups, ministry coordination',
        salary: '₹30,000 - ₹40,000',
      },
    ],
  },
  {
    group: 'Support and Functional Staff',
    items: [
      {
        title: 'Accounts Officer',
        note: 'Lady preferred',
        qualification: 'B.Com/M.Com with Tally or ERP proficiency',
        experience: '5-8 years in accounting',
        responsibilities: 'Billing, vendor payments, financial reporting, pay and allowances',
        salary: '₹45,000 - ₹60,000',
      },
      {
        title: 'Admin Officer',
        note: 'Lady preferred',
        qualification: 'Graduate',
        experience: '5-8 years in office administration',
        responsibilities: 'Vendor management, utilities, logistics',
        salary: '₹45,000 - ₹60,000',
      },
      {
        title: 'Technical/Project Coordinator',
        note: 'Lady preferred',
        qualification: 'B.Tech/MBA',
        experience: '5-10 years in project monitoring',
        responsibilities: 'MIS, reporting, project tracking',
        salary: '₹50,000 - ₹70,000',
      },
      {
        title: 'Legal and Compliance Assistant',
        note: 'Retainer basis',
        qualification: 'LLB or CS',
        experience: '3-6 years in legal documentation',
        responsibilities: 'Contract drafting, filings, compliance support',
        salary: '₹25,000 - ₹35,000',
      },
      {
        title: 'IT and Systems Assistant',
        qualification: 'BCA/MCA',
        experience: '3-6 years in IT support',
        responsibilities: 'ERP, data backup, hardware/software troubleshooting, networking, website management',
        salary: '₹40,000 - ₹60,000',
      },
      {
        title: 'Communication/PR Assistant',
        note: 'Lady preferred',
        qualification: 'Mass Communication or Marketing',
        experience: '3-6 years in PR/media',
        responsibilities: 'Branding, media outreach, content creation',
        salary: '₹30,000 - ₹40,000',
      },
      {
        title: 'Documentation and Record Assistant',
        note: 'Lady preferred',
        qualification: 'Graduate',
        experience: '2-5 years in record management',
        responsibilities: 'File handling, statutory register upkeep',
        salary: '₹20,000 - ₹25,000',
      },
    ],
  },
  {
    group: 'Subordinate Helpers',
    items: [
      {
        title: 'Drivers',
        qualification: 'Valid driving license, basic literacy',
        experience: '5+ years',
        responsibilities: 'CEO/CMD transport, logistics',
        salary: '₹15,000 - ₹18,000',
      },
      {
        title: 'Office Boy/Peon',
        qualification: 'Basic literacy',
        experience: '2+ years',
        responsibilities: 'Errands, serving, file movement',
        salary: '₹10,000 - ₹12,000',
      },
      {
        title: 'Utility/Housekeeping Staff',
        qualification: 'NA',
        experience: '2+ years',
        responsibilities: 'Cleaning, pantry, basic maintenance',
        salary: '₹10,000 - ₹15,000',
      },
    ],
  },
]

const benefits = [
  'PF, ESI, and timely salary disbursement',
  'Performance and festival bonuses',
  'Paid casual, sick, and earned leave',
  'Maternity/paternity benefits',
  'Group medical insurance for employees and dependents',
  'Skill workshops and career advancement support',
  'Respect for work-life balance and personal time',
  'Inclusive, respectful, zero-discrimination workplace',
  'Team celebrations and recognition programs',
]

export default function Career() {
  const [applicationModal, setApplicationModal] = useState<{
    isOpen: boolean
    role?: string
  }>({ isOpen: false })

  const openApplicationForm = (role?: string) => {
    setApplicationModal({ isOpen: true, role })
  }

  const closeApplicationForm = () => {
    setApplicationModal({ isOpen: false })
  }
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
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-sky-200">
              Careers at Ganar Biofuel
            </p>
            <h1 className="mb-6 font-space text-5xl font-bold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
              Where careers take flight
              <span className="block bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                and purpose finds a home.
              </span>
            </h1>
            <p className="mb-8 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
              We are a professionally managed organisation with a central office in Noida, committed to administration, compliance, strategic operations, and clean-energy growth.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#open-roles" className={buttonVariants({ variant: 'glow', size: 'lg' })}>
                Explore Open Roles
              </a>
              <button
                onClick={() => openApplicationForm()}
                className={buttonVariants({
                  variant: 'outline',
                  size: 'lg',
                  className: 'border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white',
                })}
              >
                Apply Online
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
          >
            <h2 className="mb-5 text-3xl font-bold text-white">Who We Are</h2>
            <div className="space-y-5 leading-8 text-slate-300">
              <p>
                Ganar Biofuel India Pvt. Ltd. is a fast-growing organisation where innovation meets integrity. Our leadership team brings decades of experience, and our culture is collaborative, respectful, and inclusive.
              </p>
              <p>
                Whether you are an experienced professional or an ambitious newcomer, we offer a platform to grow, lead, and make a lasting impact. Every position is valued, every voice is heard, and every contribution counts.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="grid gap-5 sm:grid-cols-2"
          >
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-sky-500/12 to-white/5 p-6">
              <ShieldCheck className="mb-4 h-8 w-8 text-sky-300" />
              <h3 className="mb-3 text-xl font-bold">Mission</h3>
              <p className="text-sm leading-6 text-slate-300">
                To build a high-performing, ethically grounded organisation that sets benchmarks in operational excellence, employee welfare, and stakeholder trust.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-sky-500/12 to-white/5 p-6">
              <Users className="mb-4 h-8 w-8 text-sky-300" />
              <h3 className="mb-3 text-xl font-bold">Vision</h3>
              <p className="text-sm leading-6 text-slate-300">
                To be a benchmark in operational excellence and ethical governance, powered by empowered teams and streamlined systems.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:col-span-2">
              <h3 className="mb-4 text-xl font-bold">Core Values</h3>
              <div className="flex flex-wrap gap-3">
                {values.map((value) => (
                  <span key={value} className="rounded-full border border-sky-300/20 bg-sky-400/10 px-4 py-2 text-sm font-semibold text-sky-100">
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <h2 className="mb-4 font-space text-4xl font-bold text-white sm:text-5xl">
              Why Work <span className="text-gradient">With Us?</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-300">
              A stable, growth-focused workplace with meaningful exposure, structured support, and long-term professional opportunity.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {workHighlights.map((highlight, idx) => (
              <motion.div
                key={highlight}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent-400" />
                <p className="text-slate-200">{highlight}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="open-roles" className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-sky-300">
              Open Positions
            </p>
            <h2 className="font-space text-4xl font-bold text-white sm:text-5xl">
              Roles across administration, operations, compliance, and support.
            </h2>
          </motion.div>

          <div className="space-y-12">
            {roles.map((section) => (
              <div key={section.group}>
                <h3 className="mb-6 flex items-center gap-3 text-2xl font-bold text-white">
                  <Briefcase className="h-6 w-6 text-accent-400" />
                  {section.group}
                </h3>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {section.items.map((role, idx) => (
                    <motion.article
                      key={`${section.group}-${role.title}`}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.04 }}
                      viewport={{ once: true }}
                      className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                    >
                      <div className="mb-5">
                        <div className="mb-3 flex items-start justify-between gap-4">
                          <h4 className="text-xl font-bold text-white">{role.title}</h4>
                          <span className="rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-100">
                            {role.salary}
                          </span>
                        </div>
                        {role.note && <p className="text-sm font-semibold text-accent-300">{role.note}</p>}
                      </div>

                      <div className="space-y-4 text-sm leading-6 text-slate-300">
                        <p className="flex gap-3">
                          <GraduationCap className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-400" />
                          <span><strong className="text-white">Qualification:</strong> {role.qualification}</span>
                        </p>
                        <p className="flex gap-3">
                          <FileText className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-400" />
                          <span><strong className="text-white">Experience:</strong> {role.experience}</span>
                        </p>
                        <p className="flex gap-3">
                          <HeartHandshake className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-400" />
                          <span><strong className="text-white">Responsibilities:</strong> {role.responsibilities}</span>
                        </p>
                      </div>

                      <div className="mt-auto pt-6">
                        <button
                          onClick={() => openApplicationForm(role.title)}
                          className={buttonVariants({
                            variant: 'outline',
                            size: 'md',
                            className: 'w-full border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white',
                          })}
                        >
                          Apply for this role
                        </button>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-sky-300">
                Benefits
              </p>
              <h2 className="mb-5 font-space text-4xl font-bold text-white">
                Benefits that empower you.
              </h2>
              <p className="leading-8 text-slate-300">
                We do not just hire employees. We invest in people through benefits designed to support growth, protect well-being, and reward contribution.
              </p>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit, idx) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <IndianRupee className="mt-1 h-4 w-4 flex-shrink-0 text-accent-400" />
                  <p className="text-sm leading-6 text-slate-300">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-sky-500/12 to-white/5 p-8 sm:p-12"
          >
            <h2 className="mb-4 font-space text-4xl font-bold text-white">
              Ready to join?
            </h2>
            <p className="mx-auto mb-8 max-w-3xl leading-8 text-slate-300">
              Send your resume to careers@ganarindustries.in. Location: Noida, UP. Vacancies and final salary offers may change based on interview, selection, security clearance, and medical clearance.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openApplicationForm()}
                className={buttonVariants({ variant: 'glow', size: 'lg' })}
              >
                Apply Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <a
                href="https://www.ganarindustries.in"
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({
                  variant: 'outline',
                  size: 'lg',
                  className: 'border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white',
                })}
              >
                Visit Website
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <JobApplicationForm
        role={applicationModal.role}
        isOpen={applicationModal.isOpen}
        onClose={closeApplicationForm}
      />
    </main>
  )
}
