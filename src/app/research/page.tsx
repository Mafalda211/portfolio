'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/ScrollReveal'
import { GlassCard } from '@/components/GlassCard'
import { researchItems, researchTypes } from '@/data/research'

export default function ResearchPage() {
  const [selectedType, setSelectedType] = useState('全部')

  const filteredItems = selectedType === '全部'
    ? researchItems
    : researchItems.filter(item => item.type === selectedType)

  return (
    <div className="min-h-screen bg-white dark:bg-dark-950 py-24 px-6">
      <ScrollReveal>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
            Research
          </h1>
          <p className="text-xl text-dark-600 dark:text-dark-400 text-center max-w-2xl mx-auto mb-16">
            用户研究、竞品分析、AI产品拆解和增长模型
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {researchTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedType === type
                    ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/30'
                    : 'bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300 hover:bg-dark-200 dark:hover:bg-dark-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="inline-block px-3 py-1 rounded-full bg-accent-100 text-accent-600 text-xs font-medium">
                      {item.type}
                    </div>
                    <span className="text-sm text-dark-500">{item.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-dark-800 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-dark-600 dark:text-dark-300 text-sm leading-relaxed">
                    {item.summary}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  )
}
