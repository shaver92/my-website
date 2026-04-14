import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

describe('SEO static files', () => {
  it('contains non-empty title and meta description in index.html', () => {
    const indexHtml = readFileSync(
      resolve(process.cwd(), 'index.html'),
      'utf-8'
    )

    expect(indexHtml).toMatch(/<title>\s*[^<]+<\/title>/)
    expect(indexHtml).toMatch(
      /<meta\s+name="description"\s+content="[^"]+"\s*\/?>/
    )
  })

  it('contains robots rules that allow indexing', () => {
    const robots = readFileSync(
      resolve(process.cwd(), 'public/robots.txt'),
      'utf-8'
    )

    expect(robots).toContain('User-agent: *')
    expect(robots).toContain('Allow: /')
  })
})
