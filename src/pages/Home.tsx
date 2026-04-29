import Hero from '@/sections/Hero'
import BiofuelShowcase from '@/sections/BiofuelShowcase'
import SolutionsCards from '@/sections/SolutionsCards'
import TechnologySection from '@/sections/TechnologySection'
import SustainabilityMetrics from '@/sections/SustainabilityMetrics'
import Timeline from '@/sections/Timeline'
import Testimonials from '@/sections/Testimonials'
import CTASection from '@/sections/CTASection'

export default function Home() {
  return (
    <main className="w-full bg-[#050b08]">
      <Hero />
      <BiofuelShowcase />
      <SolutionsCards />
      <TechnologySection />
      <SustainabilityMetrics />
      <Timeline />
      <Testimonials />
      <CTASection />
    </main>
  )
}
