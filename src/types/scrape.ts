export interface ScrapedData {
  title: string
  author: string
  viewCount: string
  likeCount: string
  link: string
  thumbnail?: string
}

export interface ScrapeApiResponse {
  success?: boolean
  data: ScrapedData[]
  total?: number
  keyword?: string
  error?: string
  note?: string
  environment?: string
}
