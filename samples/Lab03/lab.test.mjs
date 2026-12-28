import test from 'node:test'
import assert from 'node:assert/strict'
import {randomBytes, createCipheriv, createDecipheriv} from 'node:crypto'

test('旧鍵の廃止前に新しい写しを検証する', () => {
  const keys = new Map([[1, randomBytes(32)]])
  function seal(version, value) {
    const iv = randomBytes(12)
    const c = createCipheriv('aes-256-gcm', keys.get(version), iv)
    c.setAAD(Buffer.from('甲/42'))
    const data = Buffer.concat([c.update(value), c.final()])
    return {version, iv, data, tag:c.getAuthTag()}
  }
  function open(record, context) {
    const key = keys.get(record.version)
    if (!key) throw new Error('鍵なし')
    const d = createDecipheriv('aes-256-gcm', key, record.iv)
    d.setAuthTag(record.tag)
    d.setAAD(Buffer.from(context))
    return Buffer.concat([d.update(record.data), d.final()]).toString()
  }
  const old = seal(1, 'invoice')
  keys.set(2, randomBytes(32))
  const current = seal(2, open(old, '甲/42'))
  assert.equal(open(current,'甲/42'), 'invoice')
  assert.throws(() => open(current,'乙/42'))
  keys.delete(1)
  assert.throws(() => open(old,'甲/42'), /鍵なし/)
  assert.equal(open(current,'甲/42'), 'invoice')
})
