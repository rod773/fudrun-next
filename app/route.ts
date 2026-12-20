import { readFileSync } from 'node:fs'
import path from 'node:path'

/**
 * `/` serves the static mirror of https://fudrun.vercel.app/ kept in
 * public/index.html — every file it references was downloaded from the
 * reference and is served verbatim from public/.
 *
 * The mirror's markup uses relative URLs (game.css, art.js, film/again.mp4),
 * so it must be served from the site root for those to resolve exactly as
 * they do on the reference. The React port lives at /port.
 */
export async function GET(): Promise<Response> {
  const file = path.join(process.cwd(), 'public', 'index.html')
  const html = readFileSync(file, 'utf8')
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-cache',
    },
  })
}
