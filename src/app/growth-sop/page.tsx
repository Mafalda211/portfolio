'use client'

import { motion } from 'framer-motion'
import { BookOpen, Type, FileText, MessageSquare, BarChart3, Bot, CheckCircle2 } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'
import { GlassCard } from '@/components/GlassCard'
import { sopItems } from '@/data/growthsop'

const iconMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen className="w-6 h-6" />,
  Type: <Type className="w-6 h-6" />,
  FileText: <FileText className="w-6 h-6" />,
  MessageSquare: <MessageSquare className="w-6 h-6" />,
  BarChart3: <BarChart3 className="w-6 h-6" />,
  Bot: <Bot className="w-6 h-6" />,
}

export default function GrowthSOPPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-950 py-24 px-6">
      <ScrollReveal>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
            Growth SOP
          </h1>
          <p className="text-xl text-dark-600 dark:text-dark-400 text-center max-w-2xl mx-auto mb-16">
            系统化的运营方法论，帮助你提升运营效率和效果
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sopItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent-100 dark:bg-accent-500/20 flex items-center justify-center text-accent-500">
                      {iconMap[item.icon]}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-dark-800 dark:text-white">{item.title}</h3>
                      <p className="text-sm text-dark-500 dark:text-dark-400">{item.description}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {item.steps.map((step, stepIndex) => (
                      <div key={stepIndex} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-accent-100 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-accent-500" />
                        </div>
                        <p className="text-dark-600 dark:text-dark-300 text-sm">{step}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  )
}
