import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { resolveChromeExecutable, resolveSearchInput } from './scrape-real'

/** 固定搜索词，与需求一致 */
const KEYWORD = '美女'

const MAX_IMAGES = 20

const OUT_DIR = path.join(process.cwd(), 'public', 'assets', 'images')

const DEFAULT_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'

function extFromContentType(ct: string | null): string | null {
  if (!ct) return null
  const main = ct.split(';')[0]?.trim().toLowerCase()
  if (main === 'image/jpeg' || main === 'image/jpg') return '.jpg'
  if (main === 'image/png') return '.png'
  if (main === 'image/webp') return '.webp'
  if (main === 'image/gif') return '.gif'
  return null
}

function extFromUrl(url: string): string {
  try {
    const p = new URL(url).pathname
    const m = p.match(/\.(jpe?g|png|webp|gif)(?:$|[?#])/i)
    if (m) return `.${m[1].toLowerCase()}`
  } catch {
    /* ignore */
  }
  return '.jpg'
}

async function downloadImage(url: string, basePathWithoutExt: string): Promise<string> {
  const res = await fetch(url, {
    headers: {
      'User-Agent': DEFAULT_UA,
      Referer: 'https://www.xiaohongshu.com/',
      Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
    },
    redirect: 'follow',
  })
  if (!res.ok) {
    throw new Error(`下载失败 ${res.status}: ${url.slice(0, 80)}`)
  }
  const buf = Buffer.from(await res.arrayBuffer())
  const ct = res.headers.get('content-type')
  const ext = extFromContentType(ct) ?? extFromUrl(url)
  const finalPath = basePathWithoutExt + ext
  await fs.writeFile(finalPath, buf)
  return finalPath
}

/**
 * 打开小红书 → 搜索「美女」→ 收集笔记卡片中的封面图 URL → 下载到 `public/assets/images`。
 * 需在本地已配置 Chrome（或 Puppeteer 已下载浏览器）。
 */
export async function runScrapeBeautyImagesToPublic(): Promise<{
  savedPaths: string[]
  imageUrls: string[]
}> {
  const mod = await import('puppeteer')
  const puppeteerApi = mod.default ?? mod

  const executablePath = resolveChromeExecutable()
  const launchOptions = {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    ...(executablePath ? { executablePath } : {}),
  }

  let browser: Awaited<ReturnType<typeof puppeteerApi.launch>> | null = null

  try {
    await fs.mkdir(OUT_DIR, { recursive: true })

    browser = await puppeteerApi.launch(launchOptions)
    const page = await browser.newPage()
    await page.setUserAgent(DEFAULT_UA)
    await page.setViewport({ width: 1920, height: 1080 })

    console.log('正在访问小红书…')
    await page.goto('https://www.xiaohongshu.com', {
      waitUntil: 'networkidle2',
      timeout: 30000,
    })
    await new Promise((r) => setTimeout(r, 3000))

    console.log(`正在搜索关键词: ${KEYWORD}`)
    const searchInput = await resolveSearchInput(page)
    if (!searchInput) throw new Error('未找到搜索框')

    await searchInput.click({ clickCount: 3 })
    await searchInput.type(KEYWORD)
    await page.keyboard.press('Enter')
    await new Promise((r) => setTimeout(r, 5000))

    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight / 2)
    })
    await new Promise((r) => setTimeout(r, 3000))

    const imageUrls = await page.evaluate((max): string[] => {
      const selectors = [
        'section[role="listitem"]',
        '.note-item',
        '.feed-item',
        '[data-testid="note"]',
        '.note-container',
        'a[href*="/explore/"]',
        'article',
        '.card',
      ]

      let noteElements: Element[] = []
      for (const selector of selectors) {
        noteElements = Array.from(document.querySelectorAll(selector))
        if (noteElements.length > 0) break
      }

      if (noteElements.length === 0) {
        noteElements = Array.from(document.querySelectorAll('div')).filter((el) => {
          const hasImage = el.querySelector('img')
          const hasText = el.querySelector('span, p, div')
          const hasLink = el.querySelector('a') || el.closest('a')
          return Boolean(
            hasImage && hasText && hasLink && el.textContent && el.textContent.length > 10,
          )
        })
      }

      const seen = new Set<string>()
      const out: string[] = []

      const normalize = (raw: string): string | null => {
        let u = raw.trim()
        if (!u) return null
        if (u.startsWith('//')) u = 'https:' + u
        else if (u.startsWith('/')) u = 'https://www.xiaohongshu.com' + u
        if (!u.startsWith('http')) return null
        return u
      }

      for (const element of noteElements) {
        const img = element.querySelector('img')
        if (!img) continue
        const raw =
          img.getAttribute('src') ||
          img.getAttribute('data-src') ||
          img.getAttribute('data-lazy-src') ||
          ''
        const u = normalize(raw)
        if (u && !seen.has(u)) {
          seen.add(u)
          out.push(u)
          if (out.length >= max) break
        }
      }

      return out
    }, MAX_IMAGES)

    console.log(`收集到 ${imageUrls.length} 张图片 URL`)

    const savedPaths: string[] = []
    for (let i = 0; i < imageUrls.length; i++) {
      const base = path.join(OUT_DIR, `meinv-${String(i + 1).padStart(3, '0')}`)
      try {
        const written = await downloadImage(imageUrls[i], base)
        savedPaths.push(written)
      } catch (e) {
        console.warn(`跳过第 ${i + 1} 张:`, e)
      }
    }

    await browser.close()
    browser = null

    return { savedPaths, imageUrls }
  } catch (e) {
    if (browser) await browser.close()
    throw e
  }
}

const __filename = fileURLToPath(import.meta.url)
function isMainModule(): boolean {
  const entry = process.argv[1]
  if (!entry) return false
  return path.resolve(entry) === path.resolve(__filename)
}

if (isMainModule()) {
  runScrapeBeautyImagesToPublic()
    .then(({ savedPaths }) => {
      console.log(`已保存 ${savedPaths.length} 个文件到 ${OUT_DIR}`)
      savedPaths.forEach((p) => console.log(' -', p))
      process.exit(0)
    })
    .catch((err) => {
      console.error(err)
      process.exit(1)
    })
}
