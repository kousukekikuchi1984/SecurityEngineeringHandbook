import test from 'node:test'
import assert from 'node:assert/strict'
test('台帳と合成ログを端末番号で突き合わせる', t => {
  const range = n => Array.from({length:n}, (_,i) => i+1)
  const active = new Set(range(100))
  const reported = new Set([...range(88),101,102,88])
  const unknown = [...active].filter(id => !reported.has(id))
  const retired = [...reported].filter(id => !active.has(id))
  assert.equal(unknown.length, 12)
  assert.deepEqual(retired, [101,102])
  const events = [
    {device:88, destination:'ledger'},
    {device:89, destination:'other'},
    {device:90, destination:'ledger'},
    {device:87, destination:'other'},
  ]
  function review({device, destination}) {
    const missing = !active.has(device) || !reported.has(device)
    const unexpected = destination !== 'ledger'
    if (missing && unexpected) return '優先調査'
    return missing || unexpected ? '照合' : '通常'
  }
  t.diagnostic(JSON.stringify({unknown, retired, actions:events.map(review)}))
  assert.deepEqual(events.map(review), ['通常','優先調査','照合','照合'])
})
