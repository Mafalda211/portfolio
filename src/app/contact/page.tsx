'use client'

import { motion } from 'framer-motion'
import { Github, Mail, MessageCircle, BookOpen } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'
import { GlassCard } from '@/components/GlassCard'

const contactItems = [
  {
    platform: 'GitHub',
    url: 'https://github.com',
    icon: <Github className="w-6 h-6" />,
    description: '查看我的代码和项目',
  },
  {
    platform: '邮箱',
    url: 'mailto:yuxin.wang@example.com',
    icon: <Mail className="w-6 h-6" />,
    description: '发送邮件联系我',
  },
  {
    platform: '微信',
    url: '#',
    icon: <MessageCircle className="w-6 h-6" />,
    description: '添加微信好友',
  },
  {
    platform: '小红书',
    url: '#',
    icon: <BookOpen className="w-6 h-6" />,
    description: '关注我的小红书账号',
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-950 py-24 px-6">
      <ScrollReveal>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
            Contact
          </h1>
          <p className="text-xl text-dark-600 dark:text-dark-400 text-center max-w-2xl mx-auto mb-16">
            欢迎与我联系，探讨产品运营、用户增长或AI应用相关话题
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contactItems.map((item, index) => (
              <motion.a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="p-6 flex items-center gap-4 hover:shadow-xl transition-shadow cursor-pointer group">
                  <div className="w-14 h-14 rounded-xl bg-accent-100 dark:bg-accent-500/20 flex items-center justify-center text-accent-500 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-dark-800 dark:text-white group-hover:text-accent-500 transition-colors">
                      {item.platform}
                    </h3>
                    <p className="text-dark-500 dark:text-dark-400 text-sm">{item.description}</p>
                  </div>
                </GlassCard>
              </motion.a>
            ))}
          </div>

          <GlassCard className="p-8 mt-12 text-center">
            <h2 className="text-2xl font-bold text-dark-800 dark:text-white mb-4">
              期待与你交流
            </h2>
            <p className="text-dark-600 dark:text-dark-300 mb-6">
              如果你对AI产品运营、内容增长或用户增长有任何想法或问题，欢迎随时与我联系。
            </p>
            <a
              href="mailto:yuxin.wang@example.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-500 text-white font-medium hover:bg-accent-600 transition-colors"
            >
              <Mail className="w-5 h-5" />
              发送邮件
            </a>
          </GlassCard>
        </div>
      </ScrollReveal>
    </div>
  )
}
