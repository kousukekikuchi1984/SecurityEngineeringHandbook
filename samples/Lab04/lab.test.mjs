import test from 'node:test'
import assert from 'node:assert/strict'
test('個別終了、世代変更、期限を分ける', () => {
  const sessions = new Map()
  const epoch = new Map([['葵', 1], ['蓮', 1]])
  function issue(id, user) {
    sessions.set(id, {user, version:epoch.get(user), expires:100})
  }
  function valid(id, now) {
    const s = sessions.get(id)
    return !!s && now < s.expires && epoch.get(s.user) === s.version
  }
  issue('phone', '葵')
  issue('pc', '葵')
  issue('other', '蓮')
  sessions.delete('phone')
  assert.equal(valid('phone', 50), false)
  assert.equal(valid('pc', 50), true)
  epoch.set('葵', 2)
  assert.equal(valid('pc', 51), false)
  assert.equal(valid('other', 51), true)
  issue('new', '葵')
  assert.equal(valid('new', 99), true)
  assert.equal(valid('new', 100), false)
  assert.equal(valid('pc', 99), false)
})
