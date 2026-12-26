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
