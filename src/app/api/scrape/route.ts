import { NextRequest, NextResponse } from 'next/server'
import { buildScrapeFallbackResponse, runScrape } from '@/lib/scrape/scrape-service'

export type { ScrapedData } from '@/types/scrape'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const keyword = typeof body?.keyword === 'string' ? body.keyword.trim() : ''

    if (!keyword) {
      return NextResponse.json({ error: '搜索关键词不能为空' }, { status: 400 })
    }

    const result = await runScrape(keyword)
    return NextResponse.json(result)
  } catch (error) {
    console.error('API执行失败:', error)
    return NextResponse.json(buildScrapeFallbackResponse(error))
  }
}

export const maxDuration = 60
