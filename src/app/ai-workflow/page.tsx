'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Copy, Check } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'
import { GlassCard } from '@/components/GlassCard'
import { aiTools } from '@/data/aiworkflow'

export default function AIWorkflowPage() {
  const [expandedId, setExpandedId] = useState<string | null>(aiTools[0].id)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="min-h-screen bg-white dark:bg-dark-950 py-24 px-6">
      <ScrollReveal>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
            AI Workflow
          </h1>
          <p className="text-xl text-dark-600 dark:text-dark-400 text-center max-w-2xl mx-auto mb-16">
            常用AI工具介绍，包含用途、使用流程、案例和Prompt
          </p>

          <div className="space-y-4">
            {aiTools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="overflow-hidden">
                  <button
                    onClick={() => setExpandedId(expandedId === tool.id ? null : tool.id)}
                    className="w-full p-6 flex items-center justify-between hover:bg-dark-50 dark:hover:bg-dark-900/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-400 to-accent-500 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">{tool.name.charAt(0)}</span>
                      </div>
                      <div className="text-left">
                        <h3 className="text-lg font-semibold text-dark-800 dark:text-white">{tool.name}</h3>
                        <p className="text-sm text-dark-500 dark:text-dark-400">{tool.purpose}</p>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedId === tool.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-6 h-6 text-dark-500" />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {expandedId === tool.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 space-y-6">
                          <div>
                            <h4 className="text-sm font-semibold text-dark-700 dark:text-dark-200 mb-3">使用流程</h4>
                            <ol className="space-y-2">
                              {tool.workflow.map((step, stepIndex) => (
                                <li key={stepIndex} className="flex items-start gap-2 text-dark-600 dark:text-dark-300">
                                  <span className="w-6 h-6 rounded-full bg-accent-100 flex items-center justify-center text-sm font-medium text-accent-500 flex-shrink-0">
                                    {stepIndex + 1}
                                  </span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ol>
                          </div>

                          <div>
                            <h4 className="text-sm font-semibold text-dark-700 dark:text-dark-200 mb-3">案例</h4>
                            <p className="text-dark-600 dark:text-dark-300">{tool.case}</p>
                          </div>

                          <div>
                            <h4 className="text-sm font-semibold text-dark-700 dark:text-dark-200 mb-3">示例Prompt</h4>
                            <div className="relative">
                              <pre className="bg-dark-900 text-dark-100 p-4 rounded-xl text-sm overflow-x-auto">
                                {tool.prompt}
                              </pre>
                              <button
                                onClick={() => copyToClipboard(tool.prompt, tool.id)}
                                className="absolute top-3 right-3 p-2 rounded-lg bg-dark-800 hover:bg-dark-700 text-dark-300 hover:text-white transition-colors"
                              >
                                {copiedId === tool.id ? (
                                  <Check className="w-4 h-4" />
                                ) : (
                                  <Copy className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  )
}
