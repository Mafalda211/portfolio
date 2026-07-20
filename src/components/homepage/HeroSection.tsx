'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ScrollReveal } from '../ScrollReveal'
import { personalInfo } from '@/data/homepage'

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100])

  return (
    <motion.div
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-20 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #fdfcfb 0%, #ffffff 50%, #ffffff 100%)',
      }}
    >
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, #fde68a 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, #fbbf24 0%, transparent 70%)',
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div style={{ opacity, y }} className="text-center">
        <ScrollReveal direction="up">
          <motion.p
            className="text-sm md:text-base text-accent-500 font-medium tracking-widest uppercase mb-6"
            style={{ fontFamily: 'Inter, sans-serif' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            AI Product & Growth Operator
          </motion.p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-dark-900 dark:text-white mb-8 leading-tight"
            style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.04em' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Hi, I'm
            <br />
            <span className="text-accent-500">
              {personalInfo.name}
            </span>
          </motion.h1>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <motion.p
            className="text-lg md:text-xl lg:text-2xl text-dark-500 dark:text-dark-400 max-w-3xl mx-auto mb-16 leading-relaxed"
            style={{ fontFamily: 'Inter, sans-serif' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            专注AI产品运营、内容增长、用户增长、数据驱动与商业化探索。
          </motion.p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.3}>
          <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="/case-study"
              className="group px-10 py-4 bg-dark-900 dark:bg-white text-white dark:text-dark-900 rounded-2xl font-semibold text-center hover:bg-dark-800 dark:hover:bg-dark-100 transition-all duration-300"
              style={{ fontFamily: 'Inter, sans-serif' }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              View Case Studies
            </motion.a>
            <motion.a
              href="/contact"
              className="group px-10 py-4 border border-dark-200 dark:border-dark-700 text-dark-700 dark:text-dark-300 rounded-2xl font-semibold text-center hover:bg-dark-50 dark:hover:bg-dark-800 transition-all duration-300"
              style={{ fontFamily: 'Inter, sans-serif' }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </ScrollReveal>
      </motion.div>

      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          className="w-6 h-6 text-dark-400 dark:text-dark-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </motion.div>
  )
}