export interface ResearchItem {
  id: string
  title: string
  type: string
  date: string
  summary: string
}

export const researchItems: ResearchItem[] = [
  {
    id: '1',
    title: 'AI产品用户研究报告',
    type: '用户研究',
    date: '2024-06',
    summary: '通过问卷、访谈、数据分析等方式，深入了解AI产品用户的需求、痛点和使用习惯，为产品优化提供数据支持。',
  },
  {
    id: '2',
    title: '内容平台竞品分析',
    type: '竞品分析',
    date: '2024-05',
    summary: '分析公众号、小红书、知乎等内容平台的特点、用户群体、内容策略，为内容矩阵搭建提供参考。',
  },
  {
    id: '3',
    title: 'ChatGPT产品拆解',
    type: 'AI产品拆解',
    date: '2024-04',
    summary: '深入拆解ChatGPT的产品功能、交互设计、商业模式，分析其成功因素和可借鉴之处。',
  },
  {
    id: '4',
    title: 'AI工具市场分析报告',
    type: '竞品分析',
    date: '2024-03',
    summary: '分析AI工具市场的发展趋势、主要玩家、产品特点，为AI产品运营策略提供参考。',
  },
  {
    id: '5',
    title: '内容增长SEO关键词研究',
    type: 'SEO关键词研究',
    date: '2024-02',
    summary: '通过关键词分析工具，研究用户搜索习惯和热门话题，为内容选题和优化提供方向。',
  },
  {
    id: '6',
    title: '用户增长模型构建',
    type: '增长模型',
    date: '2024-01',
    summary: '基于AARRR模型，结合实际业务数据，构建适合产品的用户增长模型，指导增长策略制定。',
  },
  {
    id: '7',
    title: 'AI产品用户画像',
    type: '用户研究',
    date: '2023-12',
    summary: '通过数据分析和用户访谈，构建AI产品的用户画像，为产品设计和运营策略提供依据。',
  },
  {
    id: '8',
    title: '社交媒体算法研究',
    type: '竞品分析',
    date: '2023-11',
    summary: '研究微信、小红书、抖音等平台的算法机制，为内容分发和推广策略提供指导。',
  },
]

export const researchTypes = ['全部', '用户研究', '竞品分析', 'AI产品拆解', 'SEO关键词研究', '增长模型']
