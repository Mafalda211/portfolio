export interface ResourceItem {
  id: string
  title: string
  type: string
  description: string
  downloadUrl: string
}

export const resourceItems: ResourceItem[] = [
  {
    id: '1',
    title: '运营模板大全',
    type: '运营模板',
    description: '包含内容运营、用户运营、活动运营等多个领域的实用模板，帮助你快速上手工作。',
    downloadUrl: '#',
  },
  {
    id: '2',
    title: 'Prompt库',
    type: 'Prompt库',
    description: '收集了100+实用的AI Prompt，涵盖内容创作、数据分析、代码生成等多个场景。',
    downloadUrl: '#',
  },
  {
    id: '3',
    title: '爆款标题库',
    type: '爆款标题库',
    description: '整理了500+爆款标题案例，按行业和类型分类，帮助你快速写出吸引人的标题。',
    downloadUrl: '#',
  },
  {
    id: '4',
    title: '运营SOP文档',
    type: '运营SOP',
    description: '包含内容生产、用户运营、活动策划等多个流程的标准化SOP文档。',
    downloadUrl: '#',
  },
  {
    id: '5',
    title: 'Excel数据模板',
    type: 'Excel模板',
    description: '包含数据分析、用户管理、活动统计等多个场景的Excel模板，直接可用。',
    downloadUrl: '#',
  },
  {
    id: '6',
    title: '飞书模板',
    type: '飞书模板',
    description: '包含项目管理、周报月报、会议记录等多个场景的飞书文档模板。',
    downloadUrl: '#',
  },
]

export const resourceTypes = ['全部', '运营模板', 'Prompt库', '爆款标题库', '运营SOP', 'Excel模板', '飞书模板']
