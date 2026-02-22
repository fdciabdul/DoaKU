const puppeteer = require('puppeteer-core')
const path = require('path')
const fs = require('fs')

const BASE = 'http://localhost:6697'
const OUT = path.join(__dirname, '..', 'screenshots')
const VIEWPORT = { width: 390, height: 844, deviceScaleFactor: 2 }

const PAGES = [
  { name: 'home', path: '/', wait: 2000 },
  { name: 'ruqyah', path: '/ruqyah', wait: 2500 },
  { name: 'quran', path: '/quran', wait: 2500 },
  { name: 'doa', path: '/doa', wait: 1500 },
  { name: 'settings', path: '/settings', wait: 1000 },
  { name: 'procedure', path: '/procedure', wait: 1000 },
]

// Take light + dark screenshot for each page
const THEMES = ['light', 'dark']

async function run() {
  fs.mkdirSync(OUT, { recursive: true })

  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--font-render-hinting=none',
      '--explicitly-allowed-ports=6697',
    ],
  })

  const page = await browser.newPage()
  await page.setViewport(VIEWPORT)

  for (const theme of THEMES) {
    for (const pg of PAGES) {
      const url = `${BASE}${pg.path}`
      console.log(`  ${theme} - ${pg.name} (${url})`)

      await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 })

      // Set theme
      await page.evaluate((t) => {
        document.documentElement.setAttribute('data-theme', t)
        localStorage.setItem('app-theme', t)
      }, theme)

      await new Promise((r) => setTimeout(r, pg.wait))

      const filename = `${pg.name}-${theme}.png`
      await page.screenshot({ path: path.join(OUT, filename), fullPage: false })
      console.log(`    -> ${filename}`)
    }
  }

  await browser.close()
  console.log('\nDone. Screenshots saved to /screenshots/')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
