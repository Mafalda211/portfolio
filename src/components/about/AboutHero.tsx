'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '../ScrollReveal'
import { aboutInfo } from '@/data/about'

export function AboutHero() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-20">
      <ScrollReveal direction="up">
        <motion.p
          className="text-sm md:text-base text-accent-500 font-medium tracking-widest uppercase mb-8"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Philosophy
        </motion.p>
      </ScrollReveal>

      <ScrollReveal direction="up" delay={0.1}>
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-8 leading-tight"
          style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.04em' }}
        >
          我认为增长不是运气，
          <br />
          <span className="text-accent-500">而是一套可复用的方法。</span>
        </motion.h1>
      </ScrollReveal>

      <ScrollReveal direction="up" delay={0.2}>
        <motion.p
          className="text-lg md:text-xl text-dark-500 dark:text-dark-400 max-w-3xl mx-auto text-center mb-12 leading-relaxed"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {aboutInfo.summary}
        </motion.p>
      </ScrollReveal>

      <ScrollReveal direction="up" delay={0.3}>
        <motion.div className="max-w-2xl mx-auto">
          <motion.div
            className="p-8 rounded-3xl bg-dark-50 dark:bg-dark-900/50 border border-dark-100 dark:border-dark-800"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p className="text-dark-600 dark:text-dark-300 text-lg text-center italic" style={{ fontFamily: 'Inter, sans-serif' }}>
              "{aboutInfo.philosophy}"
            </p>
          </motion.div>
        </motion.div>
      </ScrollReveal>
    </div>
  )
}