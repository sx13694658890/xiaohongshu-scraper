import type { ScrapedData } from '@/types/scrape'

export function generateMockData(keyword: string): ScrapedData[] {
  const mockTitles = [
    `${keyword}赚钱的10个渠道，每个都能月入过万`,
    `在家就能做的5种${keyword}，学生党宝妈都适合`,
    `我的${keyword}一年赚了20万，分享经验给大家`,
    `零成本${keyword}项目，新手也能日赚300+`,
    `${keyword}做什么最赚钱？这5个项目值得试试`,
    `${keyword}兼职推荐，适合上班族的赚钱方法`,
    `手机就能做的${keyword}，每天2小时月入5000`,
    `大学生${keyword}指南，从0到月入过万的经历`,
    `宝妈在家${keyword}，带娃赚钱两不误`,
    `${keyword}变主业，我是如何实现财务自由的`,
  ]

  const authors = [
    '创业小达人',
    '副业达人Jane',
    '财富自由小姐姐',
    '副业教练Lisa',
    '赚钱小能手',
    '职场副业王',
    '手机赚钱达人',
    '大学生创业者',
    '宝妈创业小组',
    '财务自由达人',
  ]

  const thumbnails = [
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1534951009808-766178b47a4f?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1560472355-536de3962603?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=200&fit=crop',
  ]

  return mockTitles.map((title, index) => {
    const randomViews = Math.floor(Math.random() * 100000) + 5000
    const randomLikes = Math.floor(Math.random() * 10000) + 500

    return {
      title,
      author: authors[index]!,
      viewCount:
        randomViews > 10000
          ? `${(randomViews / 10000).toFixed(1)}万浏览`
          : `${randomViews}浏览`,
      likeCount:
        randomLikes > 1000
          ? `${(randomLikes / 1000).toFixed(1)}k点赞`
          : `${randomLikes}点赞`,
      link: `https://www.xiaohongshu.com/explore/mock-${index + 1}`,
      thumbnail: thumbnails[index],
    }
  })
}
