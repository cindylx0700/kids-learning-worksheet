import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'

function hanziDataPlugin(): Plugin {
  const dataDir = path.resolve('node_modules/hanzi-writer-data')
  const serveMiddleware = (req: { url?: string }, res: { statusCode: number; setHeader: (k: string, v: string) => void; end: (b?: string) => void }, next: () => void) => {
    if (!req.url?.startsWith('/hanzi-data/')) return next()
    const fileName = decodeURIComponent(req.url.slice('/hanzi-data/'.length))
    if (!fileName.endsWith('.json') || fileName.includes('/') || fileName.includes('..')) {
      res.statusCode = 400
      res.end()
      return
    }
    const filePath = path.join(dataDir, fileName)
    if (!fs.existsSync(filePath)) {
      res.statusCode = 404
      res.end()
      return
    }
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.end(fs.readFileSync(filePath, 'utf-8'))
  }
  return {
    name: 'hanzi-data',
    configureServer(server) { server.middlewares.use(serveMiddleware) },
    configurePreviewServer(server) { server.middlewares.use(serveMiddleware) },
    closeBundle() {
      const outDir = path.resolve('dist/hanzi-data')
      if (!fs.existsSync(dataDir)) return
      fs.mkdirSync(outDir, { recursive: true })
      for (const file of fs.readdirSync(dataDir)) {
        if (file.endsWith('.json') && file !== 'package.json') {
          fs.copyFileSync(path.join(dataDir, file), path.join(outDir, file))
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/kids-learning-worksheet/' : '/',
  plugins: [react(), hanziDataPlugin()],
})
