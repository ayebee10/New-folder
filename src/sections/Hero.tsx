import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const floatingElements = [
  { x: '10%', y: '20%', size: 200, delay: 0 },
  { x: '80%', y: '60%', size: 150, delay: 0.2 },
  { x: '60%', y: '10%', size: 100, delay: 0.4 },
]

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Draw particles on canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      radius: number
      opacity: number
    }> = []

    // Create particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        radius: Math.random() * 2,
        opacity: Math.random() * 0.5 + 0.3,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.2)'
      ctx.lineWidth = 0.5

      particles.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.fillStyle = `rgba(34, 197, 94, ${p.opacity})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()

        // Draw connections
        particles.forEach((p2, j) => {
          if (i > j) return
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 150) {
            ctx.strokeStyle = `rgba(34, 197, 94, ${0.2 * (1 - dist / 150)})`
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        })
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="relative min-h-[calc(100vh-5rem)] w-full flex items-center justify-center overflow-hidden bg-gradient-hero py-10 sm:py-12 lg:py-14">
      {/* Canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Floating gradient elements - interactive */}
      {floatingElements.map((elem, idx) => (
        <motion.div
          key={idx}
          className="absolute rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none"
          style={{
            width: elem.size,
            height: elem.size,
            left: elem.x,
            top: elem.y,
            background: idx === 0
              ? 'radial-gradient(circle, #22c55e, transparent)'
              : idx === 1
                ? 'radial-gradient(circle, #16a34a, transparent)'
                : 'radial-gradient(circle, #86efac, transparent)',
          }}
          animate={{
            x: (mousePosition.x - window.innerWidth / 2) * (0.05 * (idx + 1)),
            y: (mousePosition.y - window.innerHeight / 2) * (0.05 * (idx + 1)),
          }}
          transition={{ type: 'spring', stiffness: 30, damping: 10 }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6 lg:mb-7">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-100 rounded-full border border-accent-200">
              <Zap className="w-4 h-4 text-accent-600" />
              <span className="text-sm font-semibold text-accent-700">
                Powering the Future of Energy
              </span>
            </div>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold font-space tracking-tight mb-5 lg:mb-6"
          >
            <span className="bg-gradient-to-r from-dark-900 via-accent-700 to-dark-900 bg-clip-text text-transparent">
              Transforming Waste
            </span>
            <br />
            <span className="text-gradient">
              Into Wealth
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-3xl sm:text-4xl font-bold text-accent-600 mb-5 lg:mb-6"
          >
            Powering a Greener Future
          </motion.p>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-dark-600 mb-4 leading-relaxed"
          >
            Welcome to GANAR BIOFUEL - A Green Energy Company
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-dark-600 mb-8 lg:mb-9 max-w-3xl mx-auto leading-relaxed"
          >
            At Ganar Biofuel India Pvt. Ltd., we are transforming waste into energy through our 12.5 TPD Bio-CBG Plant in Lalitpur, Uttar Pradesh, developed under a MoU with the Government of Uttar Pradesh (UPNEDA) and a Letter of Intent (LoI) with GAIL India Limited under the City Gas Distribution system.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-lg font-semibold text-accent-700 mb-8 lg:mb-9 italic"
          >
            "Clean Energy for a Sustainable Tomorrow"
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 lg:mb-12"
          >
            <Button
              variant="glow"
              size="lg"
              className="group flex items-center gap-2"
            >
              Explore Our Technology
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg">
              Learn About CBG
            </Button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-sm text-dark-500 font-medium">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-accent-600 rounded-full flex items-start justify-center p-2">
                <motion.div
                  className="w-1 h-2 bg-accent-600 rounded-full"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative lines */}
      <motion.div
        className="absolute top-1/4 left-10 w-px h-32 bg-gradient-to-b from-accent-500 to-transparent"
        initial={{ height: 0 }}
        animate={{ height: 128 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
      <motion.div
        className="absolute bottom-1/4 right-10 w-px h-32 bg-gradient-to-t from-accent-500 to-transparent"
        initial={{ height: 0 }}
        animate={{ height: 128 }}
        transition={{ duration: 1, delay: 0.7 }}
      />
    </section>
  )
}
