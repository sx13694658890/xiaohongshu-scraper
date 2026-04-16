'use client'

import { useCallback, useState } from 'react'
import type { ScrapedData } from '@/types/scrape'
import { postScrape } from '@/lib/api/scrape-client'

const DEFAULT_KEYWORD = '副业'

export function useScrapeSearch() {
  const [keyword, setKeyword] = useState(DEFAULT_KEYWORD)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<ScrapedData[]>([])
  const [error, setError] = useState('')
  const [note, setNote] = useState('')

  const search = useCallback(async () => {
    if (!keyword.trim()) return

    setLoading(true)
    setError('')
    setNote('')
    setData([])

    try {
      const result = await postScrape(keyword.trim())

      if (result.error) {
        setError(result.error)
      } else {
        setData(result.data || [])
        if (result.note) setNote(result.note)
      }
    } catch {
      setError('网络请求失败，请检查连接后重试')
    } finally {
      setLoading(false)
    }
  }, [keyword])

  return {
    keyword,
    setKeyword,
    loading,
    data,
    error,
    note,
    search,
  }
}
