interface SectionProps {
  id: string
  children: React.ReactNode
  className?: string
}

export function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`min-h-screen py-24 px-6 md:px-12 lg:px-24 ${className}`}>
      {children}
    </section>
  )
}
