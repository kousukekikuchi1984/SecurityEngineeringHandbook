import test from 'node:test'
import assert from 'node:assert/strict'
const actor = {name:'葵', company:'甲', role:'承認者'}
const base = {company:'甲', owner:'蓮', reviewer:'葵', until:60}
const byRole = user => user.role === '承認者'
const allowed = (user, row, now) =>
  byRole(user) && row.company === user.company && row.owner !== user.name &&
  row.reviewer === user.name && now < row.until

for (const [name, delta, expected] of [
  ['本人の担当', {}, true],
  ['他社', {company:'乙'}, false],
  ['自己承認', {owner:'葵'}, false],
  ['別担当', {reviewer:'樹'}, false],
  ['期限到達', {until:30}, false],
]) {
  test(name, () => {
    assert.equal(byRole(actor), true)
    assert.equal(allowed(actor, {...base, ...delta}, 30), expected)
  })
}
test('役割の取り消し', () => {
  assert.equal(allowed({...actor, role:'閲覧者'}, base, 30), false)
})
