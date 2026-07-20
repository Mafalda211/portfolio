'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, ChevronDown, X, CheckCircle2 } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'
import { caseStudies } from '@/data/casestudy'

interface CaseStudyItem {
  id: string
  title: string
  category: string
  background: string
  objective: string
  responsibilities: string[]
  strategy: string
  execution: string
  results: string
  review: string
  methodology: string
  images: string[]
}

function CaseHero({ caseItem }: { caseItem: CaseStudyItem }) {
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
      className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-20"
      style={{
        background: 'linear-gradient(180deg, #fdfcfb 0%, #ffffff 100%)',
      }}
    >
      <motion.div style={{ opacity, y }} className="text-center max-w-4xl mx-auto">
        <ScrollReveal direction="up">
          <motion.p
            className="text-sm md:text-base text-accent-500 font-medium tracking-widest uppercase mb-6"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {caseItem.category}
          </motion.p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-8 leading-tight text-dark-900 dark:text-white"
            style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.04em' }}
          >
            {caseItem.title}
          </motion.h1>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <motion.p
            className="text-lg md:text-xl text-dark-500 dark:text-dark-400 max-w-2xl mx-auto text-center mb-16 leading-relaxed"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {caseItem.background}
          </motion.p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.3}>
          <motion.div className="w-full max-w-4xl mx-auto">
            <motion.img
              src={caseItem.images[0]}
              alt={caseItem.title}
              className="w-full h-auto rounded-3xl shadow-2xl"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>
        </ScrollReveal>
      </motion.div>

      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="w-6 h-6 text-dark-400 dark:text-dark-500" />
      </motion.div>
    </motion.div>
  )
}

function CaseSection({ title, content, isList = false }: { title: string; content: string; isList?: boolean }) {
  return (
    <div className="max-w-4xl mx-auto">
      <ScrollReveal direction="up">
        <motion.h2
          className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-6"
          style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.02em' }}
        >
          {title}
        </motion.h2>
      </ScrollReveal>

      <ScrollReveal direction="up" delay={0.1}>
        <motion.div className="text-dark-600 dark:text-dark-400 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
          {isList ? (
            <ul className="space-y-4">
              {content.split('\n').map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <span className="w-2 h-2 rounded-full bg-accent-500 mt-3 flex-shrink-0" />
                  <span>{item.trim()}</span>
                </motion.li>
              ))}
            </ul>
          ) : (
            <p className="text-lg">{content}</p>
          )}
        </motion.div>
      </ScrollReveal>
    </div>
  )
}

function CaseResponsibilities({ responsibilities }: { responsibilities: string[] }) {
  return (
    <div className="max-w-4xl mx-auto">
      <ScrollReveal direction="up">
        <motion.h2
          className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-8"
          style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.02em' }}
        >
          我的职责
        </motion.h2>
      </ScrollReveal>

      <ScrollReveal direction="up" delay={0.1}>
        <motion.div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {responsibilities.map((item, index) => (
            <motion.div
              key={index}
              className="px-6 py-4 rounded-2xl bg-dark-50 dark:bg-dark-900/50 text-dark-700 dark:text-dark-300 text-center font-medium border border-dark-100 dark:border-dark-800"
              style={{ fontFamily: 'Inter, sans-serif' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, backgroundColor: '#fef3c7', borderColor: '#fde68a' }}
            >
              {item}
            </motion.div>
          ))}
        </motion.div>
      </ScrollReveal>
    </div>
  )
}

function CaseImages({ images, title }: { images: string[]; title: string }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <div className="max-w-6xl mx-auto">
      <ScrollReveal direction="up">
        <motion.h2
          className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-8"
          style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.02em' }}
        >
          项目图片
        </motion.h2>
      </ScrollReveal>

      <ScrollReveal direction="up" delay={0.1}>
        <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              className="relative overflow-hidden rounded-2xl cursor-pointer group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image}
                alt={`${title} ${index + 1}`}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-dark-900/0 group-hover:bg-dark-900/20 transition-colors duration-300" />
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                  <ArrowRight className="w-5 h-5 text-dark-900" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </ScrollReveal>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-dark-900/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </motion.button>
            <motion.img
              src={selectedImage}
              alt="Full view"
              className="max-w-[90vw] max-h-[90vh] object-contain rounded-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function CaseMetrics({ results }: { results: string }) {
  const metrics = results.split('\n').map((item) => item.trim()).filter(Boolean)

  return (
    <div className="py-24 px-6 bg-dark-900 dark:bg-dark-950">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal direction="up">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-white mb-12 text-center"
            style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.02em' }}
          >
            数据结果
          </motion.h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {metrics.map((metric, index) => {
              const match = metric.match(/([\d.]+[\w+]+)/)
              const value = match ? match[1] : ''
              const label = match ? metric.replace(match[0], '').trim() : metric

              return (
                <motion.div
                  key={index}
                  className="text-center p-8 rounded-2xl bg-dark-800/50 border border-dark-700"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-accent-500 mb-2" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
                    {value}
                  </div>
                  <div className="text-dark-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {label}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </ScrollReveal>
      </div>
    </div>
  )
}

function CaseMethodology({ methodology }: { methodology: string }) {
  const items = methodology.split('\n').map((item) => item.trim()).filter(Boolean)

  return (
    <div className="py-24 px-6 bg-cream-50 dark:bg-dark-950">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal direction="up">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-8"
            style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.02em' }}
          >
            沉淀的方法论
          </motion.h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <motion.div className="space-y-4">
            {items.map((item, index) => {
              const match = item.match(/^(\d+\.\s)(.+)/)
              const num = match ? match[1] : `${index + 1}. `
              const text = match ? match[2] : item

              return (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-6 rounded-2xl bg-white dark:bg-dark-900/50 border border-dark-100 dark:border-dark-800"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <span className="text-accent-500 font-bold flex-shrink-0" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
                    {num}
                  </span>
                  <span className="text-dark-600 dark:text-dark-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {text}
                  </span>
                </motion.div>
              )
            })}
          </motion.div>
        </ScrollReveal>
      </div>
    </div>
  )
}

function CaseReview({ review }: { review: string }) {
  return (
    <div className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal direction="up">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-8"
            style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.02em' }}
          >
            项目复盘
          </motion.h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <motion.div className="p-8 md:p-12 rounded-3xl bg-dark-50 dark:bg-dark-900/50 border border-dark-100 dark:border-dark-800">
            <p className="text-dark-600 dark:text-dark-400 text-lg md:text-xl leading-relaxed italic" style={{ fontFamily: 'Inter, sans-serif' }}>
              "{review}"
            </p>
          </motion.div>
        </ScrollReveal>
      </div>
    </div>
  )
}

export default function CaseStudyPage() {
  const [selectedCase, setSelectedCase] = useState(caseStudies[0])

  return (
    <div className="min-h-screen bg-white dark:bg-dark-950">
      <div className="fixed top-20 right-6 z-40 hidden md:block">
        <div className="flex flex-col gap-2">
          {caseStudies.map((caseItem) => (
            <motion.button
              key={caseItem.id}
              onClick={() => setSelectedCase(caseItem)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                selectedCase.id === caseItem.id
                  ? 'bg-dark-900 dark:bg-white text-white dark:text-dark-900'
                  : 'bg-white/80 dark:bg-dark-900/80 text-dark-600 dark:text-dark-400 border border-dark-200 dark:border-dark-700'
              }`}
              style={{ fontFamily: 'Inter, sans-serif' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {caseItem.title.replace(/内容增长|创业项目|电商运营/, '')}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 md:hidden">
        <div className="flex gap-2 overflow-x-auto pb-2 px-4">
          {caseStudies.map((caseItem) => (
            <motion.button
              key={caseItem.id}
              onClick={() => setSelectedCase(caseItem)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all flex-shrink-0 ${
                selectedCase.id === caseItem.id
                  ? 'bg-dark-900 dark:bg-white text-white dark:text-dark-900'
                  : 'bg-white/80 dark:bg-dark-900/80 text-dark-600 dark:text-dark-400 border border-dark-200 dark:border-dark-700'
              }`}
              style={{ fontFamily: 'Inter, sans-serif' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {caseItem.title.replace(/内容增长|创业项目|电商运营/, '')}
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCase.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <CaseHero caseItem={selectedCase} />

          <div className="py-24 px-6">
            <CaseSection title="项目目标" content={selectedCase.objective} isList />
          </div>

          <div className="py-12 px-6">
            <CaseResponsibilities responsibilities={selectedCase.responsibilities} />
          </div>

          <div className="py-24 px-6 bg-cream-50 dark:bg-dark-950">
            <CaseSection title="运营策略" content={selectedCase.strategy} />
          </div>

          <div className="py-24 px-6">
            <CaseSection title="执行过程" content={selectedCase.execution} isList />
          </div>

          <div className="py-24 px-6">
            <CaseImages images={selectedCase.images} title={selectedCase.title} />
          </div>

          <CaseMetrics results={selectedCase.results} />

          <CaseReview review={selectedCase.review} />

          <CaseMethodology methodology={selectedCase.methodology} />

          <div className="py-16 px-6 bg-dark-100 dark:bg-dark-900/50">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal direction="up">
                <motion.h3
                  className="text-xl font-bold text-dark-900 dark:text-white mb-6 text-center"
                  style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}
                >
                  项目亮点
                </motion.h3>
                <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {['用户增长', '数据驱动', 'AI提效'].map((item, index) => (
                    <motion.div
                      key={item}
                      className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-dark-900 border border-dark-100 dark:border-dark-800"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <CheckCircle2 className="w-5 h-5 text-accent-500" />
                      <span className="font-medium text-dark-700 dark:text-dark-300">{item}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </ScrollReveal>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
