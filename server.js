import { createServer } from 'http'
import { readFileSync, existsSync, statSync } from 'fs'
import { join, extname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const DIST = join(__dirname, 'dist')
const PORT = 6697

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.mp3': 'audio/mpeg',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.ico': 'image/x-icon'
}

const server = createServer((req, res) => {
  let pathname = new URL(req.url, `http://localhost:${PORT}`).pathname

  // Try exact file match
  let filePath = join(DIST, pathname)

  if (existsSync(filePath) && statSync(filePath).isFile()) {
    serve(filePath, res)
    return
  }

  // SPA fallback: serve index.html for all non-file routes
  filePath = join(DIST, 'index.html')
  if (existsSync(filePath)) {
    const content = readFileSync(filePath)
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-cache'
    })
    res.end(content)
    return
  }

  res.writeHead(404)
  res.end('Not Found')
})

function serve(filePath, res) {
  const ext = extname(filePath)
  const mime = MIME_TYPES[ext] || 'application/octet-stream'

  // Cache static assets aggressively, no-cache for HTML
  const isHtml = ext === '.html'
  const cacheControl = isHtml ? 'no-cache' : 'public, max-age=31536000, immutable'

  const content = readFileSync(filePath)
  res.writeHead(200, {
    'Content-Type': mime,
    'Cache-Control': cacheControl
  })
  res.end(content)
}

server.listen(PORT, () => {
  console.log(`DoaKu running on http://localhost:${PORT}`)
})
