import test from 'node:test'
import assert from 'node:assert/strict'
const draft = {company:'甲', id:42, version:3, to:'経理', body:'確認依頼', action:'notify'}
function harness() {
  const approved = Object.freeze({...draft})
  const outbox = []
  let used = false
  function run(proposal, now, authorized) {
    if (used || now >= 60 || !authorized) return false
    if (Object.keys(proposal).length !== Object.keys(approved).length ||
        Object.keys(approved).some(k => !Object.hasOwn(proposal,k) || approved[k] !== proposal[k])) return false
    used = true
    outbox.push(approved)
    return true
  }
  return {outbox, run}
}
for (const [key,value] of Object.entries({
  company:'乙', id:43, version:4, to:'総務', body:'別の案', action:'delete', extra:true,
})) {
  test('承認後の変更を拒む ' + key, () => {
    const {outbox,run} = harness()
    assert.equal(run({...draft,[key]:value},10,true), false)
    assert.equal(outbox.length,0)
  })
}
test('期限、失効、一回限りの実行', () => {
  const {outbox,run} = harness()
  assert.equal(run(draft,50,false), false)
  assert.equal(harness().run(draft,60,true), false)
  assert.equal(run(draft,59,true), true)
  assert.equal(run(draft,59,true), false)
  assert.deepEqual(outbox,[draft])
})
