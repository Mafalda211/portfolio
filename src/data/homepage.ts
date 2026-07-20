import { StatItem, SkillItem } from './interfaces'

export const personalInfo = {
  name: '王雨欣',
  title: 'AI Product & Growth Operator',
  bio: '专注AI产品运营、内容增长、用户增长、数据驱动与商业化探索。',
}

export const stats: StatItem[] = [
  { value: 2400000, suffix: '+', label: '内容曝光' },
  { value: 700000, suffix: '+', label: '累计阅读' },
  { value: 40000, suffix: '+', label: '点赞收藏' },
  { value: 1700, suffix: '+', label: '服务用户' },
  { value: 77000, suffix: '元+', label: '项目流水' },
]

export const skills: SkillItem[] = [
  {
    id: 'content-growth',
    title: 'Content Growth',
    description: '从0到1搭建内容体系，打造爆款内容，实现用户快速增长。',
    icon: 'BookOpen',
  },
  {
    id: 'user-growth',
    title: 'User Growth',
    description: '用户获取、激活、留存全链路运营，提升用户生命周期价值。',
    icon: 'Users',
  },
  {
    id: 'product-thinking',
    title: 'Product Thinking',
    description: '以用户为中心，用产品思维解决运营问题，提升用户体验。',
    icon: 'Lightbulb',
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    description: '数据驱动决策，建立指标体系，持续优化运营效果。',
    icon: 'BarChart3',
  },
  {
    id: 'ai-workflow',
    title: 'AI Workflow',
    description: '利用AI工具提升工作效率，构建智能化工作流和自动化系统。',
    icon: 'Bot',
  },
  {
    id: 'design-thinking',
    title: 'Design Thinking',
    description: '用设计思维解决复杂问题，创造有价值的产品和体验。',
    icon: 'Palette',
  },
]