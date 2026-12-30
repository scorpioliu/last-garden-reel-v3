// Parse a copy for validation. The output must preserve the original JSON bytes.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const manifest = 'VIDEO.json'
const byteLimit = 16 * 1024
const youtubeSites = new Set(['www.youtube.com', 'youtube.com', 'm.youtube.com'])
const videoId = /^[A-Za-z0-9_-]{11}$/

function isVideoLink(value: unknown): boolean {
  if (typeof value !== 'string' || !/^https:\/\/[^/]/i.test(value)) return false
  if (/[\s\\]/u.test(value) || !URL.canParse(value)) return false

  const page = new URL(value)
  if (page.username || page.password || page.port) return false

  const path = page.pathname.replace(/\/$/, '')
  if (page.hostname === 'youtu.be') {
    return videoId.test(path.slice(1))
  }
  if (!youtubeSites.has(page.hostname)) return false

  if (page.pathname === '/watch') {
    const videoParams = page.searchParams.getAll('v')
    return videoParams.length === 1 && videoId.test(videoParams[0])
  }

  const prefix = '/shorts/'
  return path.startsWith(prefix) && videoId.test(path.slice(prefix.length))
}

function validate(bytes: Uint8Array): void {
  if (bytes.byteLength > byteLimit) {
    throw new Error('VIDEO.json exceeds the 16 KiB limit')
  }

  let entry: unknown
  try {
    const decoder = new TextDecoder('utf-8', { fatal: true })
    entry = JSON.parse(decoder.decode(bytes))
  } catch {
    throw new Error('VIDEO.json must contain UTF-8 encoded JSON')
  }

  if (!entry || typeof entry !== 'object' || !('url' in entry) || !isVideoLink(entry.url)) {
    throw new Error('Expected an HTTPS YouTube Shorts, watch or youtu.be link in VIDEO.json')
  }
}

async function deliver(): Promise<void> {
  const source = process.env.MOLTGAME_BOT_DIR || import.meta.dirname
  const target = process.env.MOLTGAME_OUTPUT_DIR || '/output'
  const bytes = await readFile(join(source, manifest)).catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') throw new Error(`Missing ${manifest} in ${source}`)
    throw error
  })
  validate(bytes)
  await mkdir(target, { recursive: true })
  await writeFile(join(target, manifest), bytes)
}

deliver().catch((problem: unknown) => {
  console.error(problem instanceof Error ? problem.message : String(problem))
  process.exitCode = 1
})
