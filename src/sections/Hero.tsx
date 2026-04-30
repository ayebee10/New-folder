import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Factory,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import AnimatedBackground from '@/components/AnimatedBackground'
import { buttonVariants } from '@/components/ui/Button'
import plantImage from '@/assets/CNG Upgradation Technology.jpeg'

const floatingElements = [
  { x: '8%', y: '12%', size: 260 },
  { x: '74%', y: '18%', size: 220 },
  { x: '72%', y: '72%', size: 260 },
]

const highlights = [
  { value: '12.5 TPD', label: 'Bio-CBG plant capacity' },
  { value: 'Lalitpur, UP', label: 'Plant location' },
  { value: 'UPNEDA + GAIL', label: 'Institutional support' },
]

const locationPoints = [
  'Mumbai head office',
  'Noida office coordination',
  'Patna registered office',
  'Lalitpur plant location',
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

        ctx.fillStyle = `rgba(56, 189, 248, ${p.opacity})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()

        particles.forEach((p2, j) => {
          if (i >= j) return

          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 140) {
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.13 * (1 - dist / 140)})`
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
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#050b08] text-white">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none opacity-70"
      />

      <AnimatedBackground imageSrc={plantImage} imagePosition="right center" intensity="medium" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_34%),radial-gradient(circle_at_78%_18%,_rgba(14,165,233,0.1),_transparent_26%),linear-gradient(180deg,_rgba(7,17,13,0.74)_0%,_rgba(5,11,8,0.92)_48%,_#050b08_100%)]" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-sky-200/8 to-transparent" />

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
                ? 'radial-gradient(circle, rgba(56,189,248,0.55), transparent 70%)'
                : idx === 1
                  ? 'radial-gradient(circle, rgba(59,130,246,0.38), transparent 70%)'
                  : 'radial-gradient(circle, rgba(129,140,248,0.28), transparent 70%)',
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
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-400/14 px-4 py-2 text-sm font-semibold text-sky-100 shadow-[0_0_24px_rgba(56,189,248,0.12)] backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-sky-300" />
              Powering the future of clean fuel infrastructure
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="mb-7 space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-200">
              Ganar Biofuel India
            </p>
            <h1 className="font-space text-5xl font-bold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
              Waste-to-energy,
              <span className="block bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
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
            <a
              href="#technology"
              className={buttonVariants({
                variant: 'glow',
                size: 'lg',
                className: 'group min-w-[220px] bg-accent-500 text-white hover:bg-accent-400',
              })}
            >
              Explore Our Technology
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#cbg"
              className={buttonVariants({
                variant: 'outline',
                size: 'lg',
                className: 'min-w-[220px] border-sky-300/25 bg-sky-400/10 text-sky-50 hover:border-sky-300/45 hover:bg-sky-400/20 hover:text-white',
              })}
            >
              Learn About CBG
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mb-10 grid gap-4 sm:grid-cols-3"
          >
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-sky-300/14 bg-gradient-to-br from-sky-400/12 to-indigo-400/8 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-sm"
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
              <div className="mt-0.5 rounded-xl border border-sky-400/20 bg-sky-400/10 p-2 text-sky-300">
                <Factory className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-white">Industrial rollout</p>
                <p className="text-sm leading-6 text-slate-300">Plant-led delivery with commercial readiness built in.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-xl border border-sky-400/20 bg-sky-400/10 p-2 text-sky-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-white">Policy aligned</p>
                <p className="text-sm leading-6 text-slate-300">Structured around national clean-energy and gas-distribution goals.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-xl border border-sky-400/20 bg-sky-400/10 p-2 text-sky-300">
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
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-sky-500/24 via-indigo-400/10 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-sky-300/14 bg-[linear-gradient(180deg,rgba(10,20,30,0.94)_0%,rgba(8,15,24,0.92)_100%)] shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <div className="border-b border-sky-300/12 px-6 py-5">
              <div className="mb-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300/75">
                    Plant Snapshot
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">Lalitpur Bio-CBG Facility</h2>
                </div>
                <div className="rounded-full border border-sky-300/30 bg-sky-400/16 px-3 py-1 text-sm font-semibold text-sky-100">
                  Uttar Pradesh
                </div>
              </div>
              <p className="max-w-md text-sm leading-6 text-slate-200">
                A 12.5 TPD Bio-CBG facility positioned as a core part of GANAR&apos;s waste-to-energy rollout.
              </p>
            </div>

            <div className="grid gap-6 px-6 py-6 sm:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-2xl border border-sky-300/12 bg-[linear-gradient(180deg,rgba(10,26,40,0.95)_0%,rgba(7,16,27,0.95)_100%)] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-300">Plant capacity</p>
                    <p className="mt-1 text-3xl font-bold text-white">12.5 TPD</p>
                  </div>
                  <div className="rounded-2xl bg-sky-400/14 p-3 text-sky-200">
                    <Factory className="h-6 w-6" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm text-slate-200">
                    <span>Head office</span>
                    <span>Mumbai</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/8">
                    <div className="h-2 w-full rounded-full bg-gradient-to-r from-sky-400 to-blue-500" />
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <span>Operating presence</span>
                    <span>Mumbai, Noida, Patna</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-cyan-300/12 bg-gradient-to-br from-cyan-400/8 to-indigo-400/8 p-5">
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-xl border border-cyan-300/20 bg-cyan-400/12 p-2 text-cyan-200">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Location network</p>
                    <p className="text-sm text-slate-300">Administrative and plant presence</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {locationPoints.map((step, index) => (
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

            <div className="grid gap-px border-t border-sky-300/12 bg-sky-300/8 sm:grid-cols-3">
              <div className="bg-[#09120f] px-6 py-5">
                <p className="text-xs uppercase tracking-[0.2em] text-sky-200/55">MoU</p>
                <p className="mt-2 font-semibold text-white">Government of Uttar Pradesh</p>
              </div>
              <div className="bg-[#09120f] px-6 py-5">
                <p className="text-xs uppercase tracking-[0.2em] text-sky-200/55">LoI</p>
                <p className="mt-2 font-semibold text-white">GAIL India Limited</p>
              </div>
              <div className="bg-[#09120f] px-6 py-5">
                <p className="text-xs uppercase tracking-[0.2em] text-sky-200/55">Focus</p>
                <p className="mt-2 font-semibold text-white">Clean mobility fuel</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
