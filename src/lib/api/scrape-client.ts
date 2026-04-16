import type { ScrapeApiResponse } from '@/types/scrape'

export async function postScrape(keyword: string): Promise<ScrapeApiResponse> {
  const response = await fetch('/api/scrape', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ keyword: keyword.trim() }),
  })

  return response.json() as Promise<ScrapeApiResponse>
}
