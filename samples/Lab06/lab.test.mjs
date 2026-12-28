import test from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {randomBytes} from 'node:crypto'
import {once} from 'node:events'

function matches(headers, body) {
  const nonce = body.match(/<script nonce="([^"]+)">/)?.[1]
  return !!nonce && headers.get('content-security-policy') ===
    "default-src 'none'; script-src 'nonce-" + nonce + "'; base-uri 'none'"
}

test('同じ応答のnonceだけを受け入れる', async t => {
  const server = createServer((req, res) => {
    const nonce = randomBytes(16).toString('base64')
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('Content-Security-Policy',
      "default-src 'none'; script-src 'nonce-" + nonce + "'; base-uri 'none'")
    res.end('<script nonce="' + nonce + '">document.title="請求書"</script>')
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  const url = 'http://127.0.0.1:' + server.address().port
  const a = await fetch(url)
  const first = await a.text()
  const b = await fetch(url)
  const second = await b.text()
  assert.ok(matches(a.headers, first))
  assert.ok(matches(b.headers, second))
  assert.ok(!matches(b.headers, first))
  const report = new Headers({'Content-Security-Policy-Report-Only': a.headers.get('content-security-policy')})
  assert.ok(!matches(report, first))
})
