import test from 'node:test'
import assert from 'node:assert/strict'
function explore(canSend) {
  const pending = [{version:1, approved:0, history:[]}]
  const visited = new Set()
  while (pending.length) {
    const {version, approved, history} = pending.shift()
    const key = [version,approved].join('/')
    if (visited.has(key)) continue
    visited.add(key)
    if (canSend(version,approved) && version !== approved) {
      return {counterexample:[...history,'送信']}
    }
    pending.push({version,approved:version,history:[...history,'承認']})
    pending.push({version,approved:0,history:[...history,'取消']})
    if (version === 1) pending.push({version:2,approved,history:[...history,'再生成']})
  }
  return {states:visited.size}
}

test('以前の承認を使ってしまう最短の反例', t => {
  const result = explore((_, approved) => approved !== 0)
  t.diagnostic(result.counterexample.join(' → '))
  assert.deepEqual(result.counterexample,['承認','再生成','送信'])
})
test('版の一致を要求し、許すべき送信も確かめる', () => {
  const permit = (v,a) => v === a
  assert.deepEqual(explore(permit), {states:5})
  assert.ok(permit(1,1) && permit(2,2))
})
