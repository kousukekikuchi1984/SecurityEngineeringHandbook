import test from 'node:test'
import assert from 'node:assert/strict'
import tls from 'node:tls'
import {readFileSync} from 'node:fs'
import {once} from 'node:events'

const pem = (name, ext) => readFileSync(process.env.LAB_DIR + '/' + name + '.' + ext)
async function listen(t, name, handle) {
  const server = tls.createServer({key: pem(name, 'key'), cert: pem(name, 'crt')}, socket => {
    socket.on('error', () => socket.destroy())
    socket.once('data', data => handle(data.toString(), socket))
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  return server.address().port
}
async function send(port, name, expected, message) {
  const socket = tls.connect({host:'127.0.0.1', port, ca:pem(name,'crt'), servername:expected, rejectUnauthorized:true})
  try {
    await once(socket, 'secureConnect')
    socket.write(message)
    return (await once(socket, 'data'))[0].toString()
  } finally { socket.destroy() }
}
test('入口で復号し、次の接続の相手を独立に確認する', {timeout:10000}, async t => {
  const seen = []
  const app = await listen(t, 'app', (text, s) => { seen.push('app:' + text); s.end('ok') })
  let expected = 'app.test'
  const edge = await listen(t, 'edge', async (text, s) => {
    seen.push('edge:' + text)
    try { s.end(await send(app, 'app', expected, text)) }
    catch (error) { s.end(error.code) }
  })
  assert.equal(await send(edge,'edge','edge.test','7'), 'ok')
  expected = 'other.test'
  assert.equal(await send(edge,'edge','edge.test','7'), 'ERR_TLS_CERT_ALTNAME_INVALID')
  assert.deepEqual(seen, ['edge:7','app:7','edge:7'])
  t.diagnostic(seen.join(' → '))
})
