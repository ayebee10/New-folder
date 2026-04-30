import Hero from '@/sections/Hero'
import BiofuelShowcase from '@/sections/BiofuelShowcase'
import TechnologySection from '@/sections/TechnologySection'
import Timeline from '@/sections/Timeline'

export default function Home() {
  return (
    <main className="w-full bg-[#050b08]">
      <Hero />
      <BiofuelShowcase />
      <TechnologySection />
      <Timeline />
    </main>
  )
}
