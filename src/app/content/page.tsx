'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Eye, Heart, MessageCircle } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'
import { contentList, contentCategories } from '@/data/content'

export default function ContentPage() {
  const [selectedCategory, setSelectedCategory] = useState('全部')
  const [selectedItem, setSelectedItem] = useState<typeof contentList[0] | null>(null)

  const filteredItems = selectedCategory === '全部'
    ? contentList
    : contentList.filter(item => item.category === selectedCategory)

  const formatNumber = (num: number) => {
    if (num >= 10000) {
      return (num / 10000).toFixed(1) + '万'
    }
    return num.toString()
  }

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
            Content
          </h1>
          <p className="text-xl text-dark-600 dark:text-dark-400 text-center max-w-2xl mx-auto mb-12">
            运营作品展示，包含优质笔记、数据复盘、直播电商运营等
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {contentCategories.map((category) => (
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

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="relative group cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                  <img
                    src={item.cover}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 rounded-xl transition-colors duration-300" />
                  <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-white/90 dark:bg-dark-800/90 text-xs font-bold text-dark-700 dark:text-white">
                    {item.category}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
                    <p className="text-white text-sm font-medium line-clamp-2">{item.title}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="flex items-center gap-1 text-white/70 text-xs">
                        <Eye className="w-3 h-3" />
                        {formatNumber(item.views)}
                      </span>
                      <span className="flex items-center gap-1 text-white/70 text-xs">
                        <Heart className="w-3 h-3" />
                        {formatNumber(item.likes)}
                      </span>
                    </div>
                  </div>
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
              className="max-w-4xl w-full max-h-[90vh] bg-white dark:bg-dark-900 rounded-2xl overflow-hidden flex flex-col md:flex-row"
            >
              <div className="md:w-3/5 relative">
                <img
                  src={selectedItem.cover}
                  alt={selectedItem.title}
                  className="w-full h-64 md:h-full object-cover"
                />
                <div className="absolute top-4 left-4 px-4 py-2 rounded-full bg-white/90 dark:bg-dark-800/90 text-sm font-bold text-dark-700 dark:text-white">
                  {selectedItem.category}
                </div>
              </div>

              <div className="md:w-2/5 p-6 overflow-y-auto">
                <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-4" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
                  {selectedItem.title}
                </h3>

                <div className="flex items-center gap-4 mb-6">
                  <span className="flex items-center gap-2 text-dark-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                    <Eye className="w-5 h-5" />
                    {formatNumber(selectedItem.views)} 阅读
                  </span>
                  <span className="flex items-center gap-2 text-dark-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                    <Heart className="w-5 h-5" />
                    {formatNumber(selectedItem.likes)} 点赞
                  </span>
                  <span className="flex items-center gap-2 text-dark-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                    <MessageCircle className="w-5 h-5" />
                    {formatNumber(selectedItem.comments)} 评论
                  </span>
                </div>

                <div className="space-y-4">
                  {[
                    { title: '为什么做', content: selectedItem.why },
                    { title: '目标用户', content: selectedItem.audience },
                    { title: '标题设计', content: selectedItem.titleDesign },
                    { title: '评论区运营', content: selectedItem.commentOperation },
                    { title: '数据表现', content: selectedItem.dataPerformance },
                    { title: '经验总结', content: selectedItem.experience },
                  ].map((section, index) => (
                    <motion.div
                      key={section.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                      className="p-4 rounded-xl bg-dark-50 dark:bg-dark-800/50"
                    >
                      <h4 className="text-sm font-bold text-dark-700 dark:text-dark-300 mb-2">{section.title}</h4>
                      <p className="text-sm text-dark-600 dark:text-dark-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {section.content}
                      </p>
                    </motion.div>
                  ))}

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="p-4 rounded-xl bg-dark-50 dark:bg-dark-800/50"
                  >
                    <h4 className="text-sm font-bold text-dark-700 dark:text-dark-300 mb-3">内容框架</h4>
                    <div className="space-y-2">
                      {selectedItem.contentStructure.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-500 mt-2 flex-shrink-0" />
                          <span className="text-sm text-dark-600 dark:text-dark-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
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
