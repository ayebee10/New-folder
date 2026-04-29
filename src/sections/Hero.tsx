import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Factory,
  Leaf,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'

const floatingElements = [
  { x: '8%', y: '12%', size: 260 },
  { x: '74%', y: '18%', size: 220 },
  { x: '72%', y: '72%', size: 260 },
]

const highlights = [
  { value: '12.5 TPD', label: 'Bio-CBG capacity' },
  { value: '97%+', label: 'Methane purity target' },
  { value: 'UPNEDA + GAIL', label: 'Strategic backing' },
]

const processSteps = [
  'Feedstock aggregation',
  'Anaerobic digestion',
  'Gas purification',
  'Compression and dispatch',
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

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    setCanvasSize()

    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      radius: number
      opacity: number
    }> = []

    for (let i = 0; i < 56; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.9,
        vy: (Math.random() - 0.5) * 0.9,
        radius: Math.random() * 1.8 + 0.4,
        opacity: Math.random() * 0.4 + 0.15,
      })
    }

    let animationFrame = 0

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < -10) p.x = canvas.width + 10
        if (p.x > canvas.width + 10) p.x = -10
        if (p.y < -10) p.y = canvas.height + 10
        if (p.y > canvas.height + 10) p.y = -10

        ctx.fillStyle = `rgba(74, 222, 128, ${p.opacity})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()

        particles.forEach((p2, j) => {
          if (i >= j) return

          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 140) {
            ctx.strokeStyle = `rgba(52, 211, 153, ${0.13 * (1 - dist / 140)})`
            ctx.lineWidth = 0.6
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        })
      })

      animationFrame = requestAnimationFrame(animate)
    }

    animate()
    window.addEventListener('resize', setCanvasSize)

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', setCanvasSize)
    }
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.12,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#07110d] text-white">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none opacity-70"
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,197,94,0.30),_transparent_34%),radial-gradient(circle_at_78%_18%,_rgba(14,165,233,0.18),_transparent_26%),radial-gradient(circle_at_65%_78%,_rgba(16,185,129,0.16),_transparent_22%),linear-gradient(180deg,_#081711_0%,_#07140f_42%,_#040a08_100%)]" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-emerald-200/8 to-transparent" />

      {floatingElements.map((elem, idx) => (
        <motion.div
          key={idx}
          className="absolute rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{
            width: elem.size,
            height: elem.size,
            left: elem.x,
            top: elem.y,
            background:
              idx === 0
                ? 'radial-gradient(circle, rgba(34,197,94,0.6), transparent 70%)'
                : idx === 1
                  ? 'radial-gradient(circle, rgba(16,185,129,0.42), transparent 70%)'
                  : 'radial-gradient(circle, rgba(110,231,183,0.34), transparent 70%)',
          }}
          animate={{
            x: (mousePosition.x - window.innerWidth / 2) * (0.02 * (idx + 1)),
            y: (mousePosition.y - window.innerHeight / 2) * (0.02 * (idx + 1)),
          }}
          transition={{ type: 'spring', stiffness: 26, damping: 18 }}
        />
      ))}

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-14 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)] lg:gap-10 lg:px-8 lg:py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/14 px-4 py-2 text-sm font-semibold text-emerald-100 shadow-[0_0_24px_rgba(34,197,94,0.12)] backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-emerald-300" />
              Powering the future of clean fuel infrastructure
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="mb-7 space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-200">
              Ganar Biofuel India
            </p>
            <h1 className="font-space text-5xl font-bold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
              Waste-to-energy,
              <span className="block bg-gradient-to-r from-emerald-300 via-green-400 to-emerald-500 bg-clip-text text-transparent">
                designed like infrastructure.
              </span>
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
              GANAR is building industrial-scale Bio-CBG capacity that turns agricultural and organic residue into cleaner transport fuel, lower emissions, and stronger regional energy systems.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mb-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap"
          >
            <Button
              variant="glow"
              size="lg"
              className="group min-w-[220px] bg-emerald-500 text-white hover:bg-emerald-400"
            >
              Explore Our Technology
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="min-w-[220px] border-emerald-300/25 bg-emerald-400/10 text-emerald-50 hover:bg-emerald-400/16 hover:text-white"
            >
              Learn About CBG
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mb-10 grid gap-4 sm:grid-cols-3"
          >
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-emerald-300/14 bg-gradient-to-br from-emerald-400/12 to-cyan-400/8 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-sm"
              >
                <p className="mb-2 text-2xl font-bold text-white">{item.value}</p>
                <p className="text-sm leading-6 text-slate-200">{item.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-2 text-emerald-300">
                <Factory className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-white">Industrial rollout</p>
                <p className="text-sm leading-6 text-slate-300">Plant-led delivery with commercial readiness built in.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-2 text-emerald-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-white">Policy aligned</p>
                <p className="text-sm leading-6 text-slate-300">Structured around national clean-energy and gas-distribution goals.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-2 text-emerald-300">
                <Leaf className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-white">Circular impact</p>
                <p className="text-sm leading-6 text-slate-300">Turns low-value residue into usable energy and cleaner air.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-500/24 via-cyan-400/10 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-emerald-300/14 bg-[linear-gradient(180deg,rgba(12,24,18,0.94)_0%,rgba(9,18,14,0.92)_100%)] shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <div className="border-b border-emerald-300/12 px-6 py-5">
              <div className="mb-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-300/75">
                    Plant Snapshot
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">Lalitpur Bio-CBG Facility</h2>
                </div>
                <div className="rounded-full border border-emerald-300/30 bg-emerald-400/16 px-3 py-1 text-sm font-semibold text-emerald-100">
                  Active development
                </div>
              </div>
              <p className="max-w-md text-sm leading-6 text-slate-200">
                A cleaner front door for the brand, with enough density to feel credible before the visitor even scrolls.
              </p>
            </div>

            <div className="grid gap-6 px-6 py-6 sm:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-2xl border border-emerald-300/12 bg-[linear-gradient(180deg,rgba(12,31,22,0.95)_0%,rgba(8,18,14,0.95)_100%)] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-300">Projected output</p>
                    <p className="mt-1 text-3xl font-bold text-white">4.5M+ kg</p>
                  </div>
                  <div className="rounded-2xl bg-emerald-400/14 p-3 text-emerald-200">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm text-slate-200">
                    <span>Feedstock intake</span>
                    <span>Multi-source organic waste</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/8">
                    <div className="h-2 w-[78%] rounded-full bg-gradient-to-r from-emerald-400 to-green-500" />
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <span>Commissioning readiness</span>
                    <span>78%</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-cyan-300/12 bg-gradient-to-br from-cyan-400/8 to-emerald-400/8 p-5">
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-xl border border-cyan-300/20 bg-cyan-400/12 p-2 text-cyan-200">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Process flow</p>
                    <p className="text-sm text-slate-300">From residue to usable fuel</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {processSteps.map((step, index) => (
                    <div
                      key={step}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/12 px-3 py-3"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-400/12 text-sm font-semibold text-cyan-200">
                        0{index + 1}
                      </span>
                      <span className="text-sm text-slate-100">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-px border-t border-emerald-300/12 bg-emerald-300/8 sm:grid-cols-3">
              <div className="bg-[#09120f] px-6 py-5">
                <p className="text-xs uppercase tracking-[0.2em] text-emerald-200/55">MoU</p>
                <p className="mt-2 font-semibold text-white">Government of Uttar Pradesh</p>
              </div>
              <div className="bg-[#09120f] px-6 py-5">
                <p className="text-xs uppercase tracking-[0.2em] text-emerald-200/55">LoI</p>
                <p className="mt-2 font-semibold text-white">GAIL India Limited</p>
              </div>
              <div className="bg-[#09120f] px-6 py-5">
                <p className="text-xs uppercase tracking-[0.2em] text-emerald-200/55">Focus</p>
                <p className="mt-2 font-semibold text-white">Clean mobility fuel</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
