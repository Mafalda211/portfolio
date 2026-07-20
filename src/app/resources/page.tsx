'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, FileText, Sparkles, Type, ListChecks, Table, FolderKanban } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'
import { GlassCard } from '@/components/GlassCard'
import { resourceItems, resourceTypes } from '@/data/resources'

const typeIconMap: Record<string, React.ReactNode> = {
  '运营模板': <FileText className="w-6 h-6" />,
  'Prompt库': <Sparkles className="w-6 h-6" />,
  '爆款标题库': <Type className="w-6 h-6" />,
  '运营SOP': <ListChecks className="w-6 h-6" />,
  'Excel模板': <Table className="w-6 h-6" />,
  '飞书模板': <FolderKanban className="w-6 h-6" />,
}

export default function ResourcesPage() {
  const [selectedType, setSelectedType] = useState('全部')

  const filteredItems = selectedType === '全部'
    ? resourceItems
    : resourceItems.filter(item => item.type === selectedType)

  return (
    <div className="min-h-screen bg-white dark:bg-dark-950 py-24 px-6">
      <ScrollReveal>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
            Resources
          </h1>
          <p className="text-xl text-dark-600 dark:text-dark-400 text-center max-w-2xl mx-auto mb-16">
            运营模板、Prompt库、爆款标题库等实用资源
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {resourceTypes.map((type) => (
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent-100 dark:bg-accent-500/20 flex items-center justify-center text-accent-500">
                      {typeIconMap[item.type] || <FileText className="w-6 h-6" />}
                    </div>
                    <button className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800 text-dark-500 hover:text-accent-500 transition-colors">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="inline-block px-3 py-1 rounded-full bg-dark-100 dark:bg-dark-800 text-xs font-medium text-dark-600 dark:text-dark-300 mb-3">
                    {item.type}
                  </div>
                  <h3 className="text-lg font-semibold text-dark-800 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-dark-600 dark:text-dark-300 text-sm">
                    {item.description}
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
