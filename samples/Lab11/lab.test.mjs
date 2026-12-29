import test from 'node:test'
import assert from 'node:assert/strict'
import {generateKeyPairSync, sign, verify, createHash} from 'node:crypto'
const digest = bytes => createHash('sha256').update(bytes).digest('hex')

test('署名・承認対象・実行主体を別々に検査する', () => {
  const builder = generateKeyPairSync('ed25519')
  const candidate = name => {
    const bytes = Buffer.from('S8/' + name)
    return {bytes, signature: sign(null, bytes, builder.privateKey)}
  }
  const a = candidate('X1')
  const b = candidate('X2')
  const approval = {target:'production', digest:digest(a.bytes)}
  const signed = x => verify(null, x.bytes, builder.publicKey, x.signature)
  function permit(identity, x) {
    return identity === 'release' && approval.target === 'production' &&
      signed(x) && approval.digest === digest(x.bytes)
  }
  assert.ok(signed(b))
  assert.ok(permit('release',a))
  assert.ok(!permit('release',b))
  assert.ok(!permit('preview',a))
  assert.ok(!permit('release',{...a,signature:b.signature}))
})
