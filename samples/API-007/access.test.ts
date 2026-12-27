import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readAmount } from './access.ts'

const rows = [
  { tenant: '乙', number: 42, amount: 70000 },
  { tenant: '甲', number: 42, amount: 120000 },
  { tenant: '乙', number: 43, amount: 0 }
]
const a = { tenant: '甲', canRead: true }
const b = { tenant: '乙', canRead: true }
test('企業ごとに同じ番号を区別する', () => {
  assert.equal(readAmount(a, rows, 42), 120000)
  assert.equal(readAmount(b, rows, 42), 70000)
})
test('他社だけの行を返さない', () => {
  assert.equal(readAmount(a, rows, 43), null)
  assert.equal(readAmount(b, rows, 43), 0)
})
test('失効後と未認証は拒否する', () => {
  assert.equal(readAmount({ ...a, canRead: false }, rows, 42), null)
  assert.equal(readAmount(null, rows, 42), null)
})

import { approve, type Session } from './approve.ts'

const actor: Session = { user: '樹', tenant: '甲', role: 'approver' }
const invoice = { tenant: '甲', owner: '葵', reviewer: '樹', approved: false }
for (const [name, session, row] of [
  ['未認証', null, invoice],
  ['異なる企業', { ...actor, tenant: '乙' }, invoice],
  ['閲覧だけの役割', { ...actor, role: 'reader' }, invoice],
  ['担当外', actor, { ...invoice, reviewer: '蓮' }],
  ['自己承認', actor, { ...invoice, owner: '樹' }],
  ['所属未確定', { ...actor, tenant: '' }, invoice],
  ['登録者未確定', actor, { ...invoice, owner: '' }],
  ['担当者未確定', actor, { ...invoice, reviewer: '' }],
] as const) {
  test(name + 'では原本も予約も変更しない', () => {
    const target = { ...row }
    const notices: string[] = []
    assert.equal(approve(session, target, notices), false)
    assert.deepEqual(target, row)
    assert.deepEqual(notices, [])
  })
}
test('条件がそろった一回だけ予約する', () => {
  const target = { ...invoice }
  const notices: string[] = []
  assert.equal(approve(actor, target, notices), true)
  assert.equal(target.approved, true)
  assert.equal(approve(actor, target, notices), false)
  assert.deepEqual(notices, ['甲'])
})
