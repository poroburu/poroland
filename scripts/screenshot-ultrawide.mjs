import { chromium } from "playwright"
import { mkdir } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, "..")
const outDir = path.join(root, "screenshots")

const url = process.env.SCREENSHOT_URL ?? "http://127.0.0.1:3099"
const width = Number(process.env.SCREENSHOT_WIDTH ?? 3440)
const height = Number(process.env.SCREENSHOT_HEIGHT ?? 1440)

await mkdir(outDir, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width, height } })

await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 })
await page.waitForTimeout(500)

const outfile = path.join(outDir, `poroland-${width}x${height}.png`)
await page.screenshot({ path: outfile, fullPage: true })

console.log(`Saved ${outfile}`)
await browser.close()
