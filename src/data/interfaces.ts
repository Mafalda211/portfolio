export interface StatItem {
  value: number
  suffix: string
  label: string
}

export interface SkillItem {
  id: string
  title: string
  description: string
  icon: string
}

export interface CaseStudy {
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

export interface ContentItem {
  id: string
  title: string
  platform: string
  cover: string
  views: number
  likes: number
  comments: number
}

export interface SOPItem {
  id: string
  title: string
  description: string
  steps: string[]
}

export interface ResearchItem {
  id: string
  title: string
  type: string
  date: string
  summary: string
}

export interface DesignItem {
  id: string
  title: string
  category: string
  image: string
  isVideo?: boolean
}

export interface AITool {
  id: string
  name: string
  purpose: string
  workflow: string[]
  case: string
  prompt: string
}

export interface ResourceItem {
  id: string
  title: string
  type: string
  description: string
  downloadUrl: string
}

export interface ContactInfo {
  platform: string
  url: string
  icon: string
}
