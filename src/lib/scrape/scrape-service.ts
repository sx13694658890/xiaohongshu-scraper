import type { ScrapedData } from '@/types/scrape'
import { generateMockData } from '@/lib/scrape/mock-data'
import { scrapeRealData } from '@/lib/scrape/scrape-real'

const MAX_ITEMS = 10

export interface ScrapeServiceSuccess {
  success: true
  data: ScrapedData[]
  total: number
  keyword: string
  note: string
  environment: 'local' | 'production'
}

export async function runScrape(keyword: string): Promise<ScrapeServiceSuccess> {
  const isLocal = process.env.NODE_ENV === 'development'

  console.log(`Environment: ${isLocal ? 'Local' : 'Unknown'}`)

  let data: ScrapedData[] = []
  let note = ''

  if (isLocal) {
    try {
      console.log('本地环境：尝试真实数据抓取')
      data = await scrapeRealData(keyword)
      if (data.length > 0) {
        note = `本地环境成功抓取到 ${data.length} 条真实数据`
      } else {
        throw new Error('未获取到有效数据')
      }
    } catch (error) {
      console.error('真实数据抓取失败，使用模拟数据:', error)
      data = generateMockData(keyword)
      note = `本地环境真实抓取失败，展示高质量模拟数据 (${data.length}条)`
    }
  } else {
    console.log('生产环境：使用高质量模拟数据')
    data = generateMockData(keyword)
    note = `生产环境展示高质量模拟数据 (${data.length}条) - 本地开发可获取真实数据`
  }

  const validNotes = data.slice(0, MAX_ITEMS)

  return {
    success: true,
    data: validNotes,
    total: validNotes.length,
    keyword,
    note,
    environment: isLocal ? 'local' : 'production',
  }
}

export function buildScrapeFallbackResponse(
  err: unknown,
  fallbackKeyword = '副业',
): ScrapeServiceSuccess & { error: string } {
  const fallbackData = generateMockData(fallbackKeyword)
  const slice = fallbackData.slice(0, MAX_ITEMS)

  return {
    success: true,
    data: slice,
    total: slice.length,
    keyword: fallbackKeyword,
    note: '服务暂时不可用，展示示例数据',
    environment: 'production',
    error: `后台错误: ${err instanceof Error ? err.message : '未知错误'}`,
  }
}
