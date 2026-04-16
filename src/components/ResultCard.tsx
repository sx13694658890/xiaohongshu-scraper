'use client'

import Image from 'next/image'
import type { ScrapedData } from '@/types/scrape'

export type ResultCardProps = {
  item: ScrapedData
  index: number
}

export function ResultCard({ item, index }: ResultCardProps) {
  return (
    <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
          {index + 1}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white text-lg mb-2 line-clamp-2 leading-tight">
            {item.title}
          </h3>
          <p className="text-slate-300 text-sm mb-3">作者: {item.author}</p>
        </div>
      </div>

      {item.thumbnail ? (
        <div className="mb-4 rounded-lg overflow-hidden">
          <Image
            src={item.thumbnail}
            alt={item.title}
            width={300}
            height={128}
            className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              const target = e.target as HTMLElement
              target.style.display = 'none'
            }}
          />
        </div>
      ) : null}

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <span className="text-blue-400 text-sm font-medium">👁️ {item.viewCount}</span>
          <span className="text-pink-400 text-sm font-medium">❤️ {item.likeCount}</span>
        </div>
      </div>

      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors duration-200"
      >
        查看原文
        <span className="transform group-hover:translate-x-1 transition-transform duration-200">
          →
        </span>
      </a>
    </div>
  )
}
