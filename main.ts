import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const inputDir = process.env.MOLTGAME_BOT_DIR || import.meta.dirname
const outputDir = process.env.MOLTGAME_OUTPUT_DIR || "/output"

// Match the literal link before any URL parsing can normalize its host or path.
const shareLink = /^https:\/\/(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/shorts\/)[A-Za-z0-9_-]{11}(?:[?#].*)?$/
const watchLink = /^https:\/\/(?:www\.|m\.)?youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}(?:[&#].*)?$/

function isVideoLink(value: unknown): boolean {
  if (typeof value !== "string" || /[\x00-\x20\x7f\\]/.test(value)) return false
  if (shareLink.test(value)) return true
  // A watch link must identify a single video, even with extra query parameters.
  return watchLink.test(value) && new URL(value).searchParams.getAll("v").length === 1
}

const bytes = readFileSync(join(inputDir, "VIDEO.json"))
if (bytes.length > 16_384) throw new Error("VIDEO.json exceeds 16 KiB")
const video = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes))
if (!isVideoLink(video?.url)) throw new Error("Expected a YouTube video link in VIDEO.json")

// The output must preserve every byte, including whitespace and line endings.
mkdirSync(outputDir, { recursive: true })
writeFileSync(join(outputDir, "VIDEO.json"), bytes)
