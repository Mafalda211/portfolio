'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'
import { designItems, designCategories } from '@/data/design'

export default function DesignPage() {
  const [selectedCategory, setSelectedCategory] = useState('全部')
  const [selectedItem, setSelectedItem] = useState<typeof designItems[0] | null>(null)
  const galleryRef = useRef<HTMLDivElement>(null)

  const filteredItems = selectedCategory === '全部'
    ? designItems
    : designItems.filter(item => item.category === selectedCategory)

  const handlePrev = () => {
    if (!selectedItem) return
    const currentIndex = filteredItems.findIndex(item => item.id === selectedItem.id)
    const prevIndex = currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1
    setSelectedItem(filteredItems[prevIndex])
  }

  const handleNext = () => {
    if (!selectedItem) return
    const currentIndex = filteredItems.findIndex(item => item.id === selectedItem.id)
    const nextIndex = currentIndex === filteredItems.length - 1 ? 0 : currentIndex + 1
    setSelectedItem(filteredItems[nextIndex])
  }

  return (
    <div className="min-h-screen bg-white dark:bg-dark-950 py-24 px-6">
      <ScrollReveal>
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
            Design
          </h1>
          <p className="text-xl text-dark-600 dark:text-dark-400 text-center max-w-2xl mx-auto mb-12">
            设计作品展示，包含产品设计、概念设计、海报设计等
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {designCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/30'
                    : 'bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300 hover:bg-dark-200 dark:hover:bg-dark-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div
            ref={galleryRef}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="relative group cursor-pointer aspect-square"
              >
                {item.isVideo ? (
                  <div className="relative w-full h-full bg-dark-900 rounded-xl overflow-hidden">
                    <video
                      src={item.image}
                      poster="/assets/design/concept/08bcd68a0a63f4ca18c6b432a5600c16.jpg"
                      className="w-full h-full object-cover"
                      muted
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-xl hover:scale-110 transition-transform duration-700"
                    onClick={() => setSelectedItem(item)}
                  />
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 rounded-xl transition-colors duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    className="bg-white/90 dark:bg-dark-800/90 p-3 rounded-full"
                    onClick={() => setSelectedItem(item)}
                  >
                    {item.isVideo ? (
                      <Play className="w-5 h-5 text-accent-500 ml-0.5" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-accent-500" />
                    )}
                  </motion.div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-sm font-medium">{item.title}</p>
                  <p className="text-white/70 text-xs">{item.category}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-dark-500 dark:text-dark-400" style={{ fontFamily: 'Inter, sans-serif' }}>
              共 {filteredItems.length} 件作品
            </p>
          </div>
        </div>
      </ScrollReveal>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={() => setSelectedItem(null)}
            >
              <X className="w-6 h-6" />
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={(e) => { e.stopPropagation(); handlePrev(); }}
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-full flex flex-col items-center"
            >
              {selectedItem.isVideo ? (
                <video
                  src={selectedItem.image}
                  controls
                  className="max-w-full max-h-[80vh] rounded-lg"
                  autoPlay
                />
              ) : (
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg"
                />
              )}
              <div className="mt-6 text-center">
                <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
                  {selectedItem.title}
                </h3>
                <p className="text-white/60">{selectedItem.category}</p>
              </div>
            </motion.div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  onClick={(e) => { e.stopPropagation(); setSelectedItem(item); }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    item.id === selectedItem.id
                      ? 'bg-white w-6'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
