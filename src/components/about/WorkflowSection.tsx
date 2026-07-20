'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '../ScrollReveal'
import { workflowSteps } from '@/data/about'
import { Search, Target, Bot, PenTool, BarChart3, FileCheck, ArrowDown } from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Search,
  Target,
  Bot,
  PenTool,
  BarChart3,
  FileCheck,
}

export function WorkflowSection() {
  return (
    <div className="py-32 px-6 bg-cream-50 dark:bg-dark-950">
      <ScrollReveal direction="up">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6" style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.02em' }}>
          Growth Workflow
        </h2>
        <p className="text-dark-500 dark:text-dark-400 text-center max-w-2xl mx-auto mb-20" style={{ fontFamily: 'Inter, sans-serif' }}>
          从用户洞察到SOP沉淀，一套完整的运营方法论
        </p>
      </ScrollReveal>

      <div className="max-w-5xl mx-auto">
        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-dark-200 dark:bg-dark-800 -translate-x-1/2" />

          <div className="space-y-12 lg:space-y-0">
            {workflowSteps.map((step, index) => {
              const IconComponent = iconMap[step.icon] || Search
              const isEven = index % 2 === 0

              return (
                <ScrollReveal key={step.id} direction="up" delay={index * 0.1}>
                  <motion.div
                    className={`relative flex flex-col lg:flex-row items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className={`flex-1 ${isEven ? 'lg:pr-16 lg:text-right' : 'lg:pl-16 lg:text-left'}`}>
                      <motion.div
                        className="inline-block p-6 rounded-2xl bg-white dark:bg-dark-900/80 border border-dark-100 dark:border-dark-800 card-hover"
                        whileHover={{ y: -4 }}
                      >
                        <span className="text-xs font-bold text-accent-500 tracking-widest uppercase mb-3 block" style={{ fontFamily: 'Inter, sans-serif' }}>
                          Step {step.id}
                        </span>
                        <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-3" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
                          {step.title}
                        </h3>
                        <p className="text-dark-500 dark:text-dark-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                          {step.description}
                        </p>
                      </motion.div>
                    </div>

                    <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-accent-100 dark:bg-accent-500/20 items-center justify-center z-10">
                      <IconComponent className="w-8 h-8 text-accent-500" />
                    </div>

                    <div className="lg:hidden w-full flex justify-center mt-6 mb-4">
                      <div className="w-14 h-14 rounded-full bg-accent-100 dark:bg-accent-500/20 flex items-center justify-center">
                        <IconComponent className="w-7 h-7 text-accent-500" />
                      </div>
                    </div>

                    {index < workflowSteps.length - 1 && (
                      <div className="hidden lg:block absolute left-1/2 -translate-x-1/2">
                        <motion.div
                          className="w-8 h-8 rounded-full bg-white dark:bg-dark-900 border-2 border-accent-200 dark:border-accent-500/30 flex items-center justify-center"
                          animate={{ y: [0, 8, 0] }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                        >
                          <ArrowDown className="w-4 h-4 text-accent-500" />
                        </motion.div>
                      </div>
                    )}

                    <div className="flex-1" />
                  </motion.div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}