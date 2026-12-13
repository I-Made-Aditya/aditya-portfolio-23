import { marked } from 'marked'
import { newestFirst } from './date.js'

// Semua file .md di content/posts otomatis menjadi post.
const files = import.meta.glob('../content/posts/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

// Link di dalam blog dibuka di tab baru
marked.use({
  renderer: {
    link({ href, tokens }) {
      return `<a href="${href}" target="_blank" rel="noopener">${this.parser.parseInline(tokens)}</a>`
    },
  },
})

// Membaca bagian "--- title: ... ---" di awal file
function parse(path, raw) {
  const match = raw.match(/^﻿?---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  const meta = {}
  match?.[1].split(/\r?\n/).forEach((line) => {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '')
  })
  const parts = path.split('/')
  const file = parts.at(-1).replace(/\.md$/, '')
  return {
    slug: file === 'README' ? parts.at(-2) : file,
    title: meta.title || (file === 'README' ? parts.at(-2) : file),
    date: meta.date || '',
    icon: meta.icon || 'bi-file-earmark-text',
    html: marked.parse(match ? raw.slice(match[0].length) : raw),
  }
}

export const posts = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  .sort(newestFirst)
