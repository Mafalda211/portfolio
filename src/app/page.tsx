import { HeroSection } from '@/components/homepage/HeroSection'
import { StatsSection } from '@/components/homepage/StatsSection'
import { SkillsSection } from '@/components/homepage/SkillsSection'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-950 transition-colors duration-300">
      <section id="home">
        <HeroSection />
      </section>
      <section id="stats">
        <StatsSection />
      </section>
      <section id="skills">
        <SkillsSection />
      </section>
    </div>
  )
}
