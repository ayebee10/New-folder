import { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'
import AnimatedBackground from '@/components/AnimatedBackground'
import { Button } from '@/components/ui/Button'
import emailjs from '@emailjs/browser'

type ContactInfo = {
  icon: LucideIcon
  label: string
  value: string
  href?: string
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })
  const [submitStatus, setSubmitStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Initialize EmailJS (you'll need to add your public key)
  // emailjs.init('YOUR_PUBLIC_KEY')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('')

    try {
      // Replace these with your actual EmailJS service and template IDs
      const result = await emailjs.send(
        'service_areqltn', // Your EmailJS service ID
        'template_59zgpni', // Your EmailJS template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          company: formData.company || 'Not provided',
          message: formData.message,
          to_email: 'info@ganarindustries.in',
        },
        'awnotmzCkiGrqivEy' // Your EmailJS public key
      )

      if (result.status === 200) {
        setSubmitStatus('Message sent successfully! We\'ll get back to you soon.')
        setFormData({ name: '', email: '', company: '', message: '' })
      } else {
        setSubmitStatus('Failed to send message. Please try again or contact us directly.')
      }
    } catch (error) {
      console.error('EmailJS error:', error)
      setSubmitStatus('Failed to send message. Please try again or contact us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo: ContactInfo[] = [
    { icon: Mail, label: 'Email', value: 'info@ganarindustries.in', href: 'mailto:info@ganarindustries.in' },
    { icon: Phone, label: 'Phone', value: '+91 7209105314', href: 'tel:+917209105314' },
    { icon: MapPin, label: 'Location', value: 'Mumbai, Noida, Patna' },
    { icon: Clock, label: 'Hours', value: '9 AM - 6 PM IST' },
  ]

  return (
    <main className="w-full bg-[#050b08] text-white">
      <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#050b08]">
        <AnimatedBackground intensity="medium" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.14),_transparent_34%),linear-gradient(180deg,_rgba(7,17,13,0.52)_0%,_#050b08_100%)]" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-4xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-sky-200">Contact</p>
            <h1 className="mb-6 font-space text-5xl font-bold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
              Start the conversation
              <span className="block bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                with the GANAR team.
              </span>
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
              Reach out for plant development, partnerships, technology discussions, or project planning support.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#050b08] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h2 className="mb-8 text-3xl font-bold text-white">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Your name' },
                  { label: 'Email', name: 'email', type: 'email', placeholder: 'your@email.com' },
                  { label: 'Company', name: 'company', type: 'text', placeholder: 'Your company' },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-semibold text-slate-200">{field.label}</label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name as keyof typeof formData]}
                      onChange={handleChange}
                      onFocus={() => setSubmitStatus('')}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-accent-500 focus:outline-none"
                      placeholder={field.placeholder}
                      required={field.name !== 'company'}
                    />
                  </div>
                ))}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-200">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setSubmitStatus('')}
                    className="h-32 w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-accent-500 focus:outline-none"
                    placeholder="Tell us about your inquiry..."
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  variant="glow" 
                  size="lg" 
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
                {submitStatus && (
                  <p className="rounded-xl border border-accent-400/20 bg-accent-500/10 p-4 text-sm text-sky-100">
                    {submitStatus}
                  </p>
                )}
              </form>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="space-y-8">
              <div>
                <h2 className="mb-8 text-3xl font-bold text-white">Contact Information</h2>
                <p className="mb-8 leading-8 text-slate-300">
                  Reach out to our team and we&apos;ll get back to you quickly. Head office operations are coordinated from Mumbai, with plant activity centered in Lalitpur, Uttar Pradesh.
                </p>
              </div>
              <div className="space-y-6">
                {contactInfo.map((info, idx) => {
                  const Icon = info.icon
                  const content = (
                    <>
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border border-accent-400/20 bg-accent-500/10">
                        <Icon className="h-6 w-6 text-accent-500" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{info.label}</h4>
                        <p className="text-slate-300">{info.value}</p>
                      </div>
                    </>
                  )

                  return info.href ? (
                    <motion.a
                      key={idx}
                      href={info.href}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: idx * 0.08 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-accent-400/30"
                    >
                      {content}
                    </motion.a>
                  ) : (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: idx * 0.08 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-6"
                    >
                      {content}
                    </motion.div>
                  )
                })}
              </div>
              <div className="rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/10 to-indigo-400/10 p-8">
                <h3 className="mb-4 text-xl font-bold text-white">Office and Plant Presence</h3>
                <div className="space-y-3 text-slate-300">
                  <p><strong className="text-white">Head office:</strong> Mumbai</p>
                  <p><strong className="text-white">Offices:</strong> Mumbai, Noida, Patna</p>
                  <p><strong className="text-white">Plant location:</strong> Lalitpur, Uttar Pradesh</p>
                  <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                    <iframe
                      title="Ganar Biofuel Lalitpur plant location map"
                      src="https://www.google.com/maps?q=24.627,78.727833&z=15&output=embed"
                      className="h-80 w-full"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}
