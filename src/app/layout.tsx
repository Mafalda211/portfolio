import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/ThemeProvider'
import { NavHeader } from '@/components/NavHeader'
import { Loading } from '@/components/Loading'
import { PageTransition } from '@/components/PageTransition'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: '王雨欣 - AI Product & Growth Operator',
  description: '专注AI产品运营、内容增长、用户增长、设计及商业化探索的个人品牌网站。',
  keywords: ['AI产品运营', '内容增长', '用户增长', '产品运营', '品牌运营', 'AI工作流'],
  authors: [{ name: '王雨欣' }],
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://yuxin-wang.vercel.app',
    title: '王雨欣 - AI Product & Growth Operator',
    description: '专注AI产品运营、内容增长、用户增长、设计及商业化探索的个人品牌网站。',
    siteName: '王雨欣 Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: '王雨欣 - AI Product & Growth Operator',
    description: '专注AI产品运营、内容增长、用户增长、设计及商业化探索的个人品牌网站。',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="bg-white dark:bg-dark-950 text-dark-900 dark:text-white transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Loading />
          <NavHeader />
          <PageTransition>{children}</PageTransition>
        </ThemeProvider>
      </body>
    </html>
  )
}
