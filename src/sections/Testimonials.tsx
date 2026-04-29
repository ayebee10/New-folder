import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'CEO, India Energy Corp',
    content: 'Ganar\'s biofuel quality and consistency have revolutionized our operations. Exceptional service!',
    rating: 5,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
  },
  {
    name: 'Priya Sharma',
    role: 'Sustainability Director, GreenTech Ltd',
    content: 'The most innovative biofuel solution we\'ve encountered. Outstanding commitment to sustainability.',
    rating: 5,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
  },
  {
    name: 'Arjun Patel',
    role: 'Operations Manager, Fleet Solutions',
    content: 'Reliable, efficient, and environmentally responsible. Ganar is our trusted partner for the long term.',
    rating: 5,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun',
  },
  {
    name: 'Neha Gupta',
    role: 'Founder, EcoStart Ventures',
    content: 'Working with Ganar has been transformative. Their technology is truly game-changing.',
    rating: 5,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Neha',
  },
]

export default function Testimonials() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#050c09] text-white">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent-600 rounded-full mix-blend-multiply filter blur-3xl opacity-15 -translate-x-1/2"></div>
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold font-space text-white mb-4">
            Trusted by Industry
            <span className="text-gradient"> Leaders</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Hear what our clients say about partnering with Ganar Biofuel
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative bg-white/5 border border-white/10 rounded-2xl p-8 h-full hover:shadow-xl hover:border-accent-400/40 transition-all hover:-translate-y-2 backdrop-blur-sm">
                {/* Quote icon */}
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote className="w-12 h-12 text-accent-600" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent-600 text-accent-600" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-slate-300 mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                  <img
                    src={testimonial.img}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full bg-white/10"
                  />
                  <div>
                    <h4 className="font-semibold text-white text-sm">
                      {testimonial.name}
                    </h4>
                    <p className="text-slate-400 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-8 text-center pt-12 border-t border-white/10"
        >
          {[
            { number: '500+', label: 'Happy Clients' },
            { number: '98%', label: 'Satisfaction Rate' },
            { number: '15+', label: 'Years Experience' },
            { number: '5', label: 'Star Average' },
          ].map((stat, idx) => (
            <div key={idx}>
              <div className="text-4xl font-bold text-accent-600 mb-2">
                {stat.number}
              </div>
              <p className="text-slate-400">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
