import { AboutHero } from '@/components/about/AboutHero'
import { WorkflowSection } from '@/components/about/WorkflowSection'
import { ExperienceSection } from '@/components/about/ExperienceSection'
import { ValuesSection } from '@/components/about/ValuesSection'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-950 transition-colors duration-300">
      <section id="about">
        <AboutHero />
      </section>
      <WorkflowSection />
      <ExperienceSection />
      <ValuesSection />
    </div>
  )
}