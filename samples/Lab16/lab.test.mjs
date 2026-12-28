import test from 'node:test'
import assert from 'node:assert/strict'
const confirmed = {body:'案内',version:2}
const records = [
  {id:'甲/7',status:'accepted',to:'A',approved:'A'},
  {id:'乙/7',status:'absent',to:'B',approved:'B'},
  {id:'甲/8',status:'unknown',to:'C',approved:'C'},
  {id:'乙/9',status:'absent',to:'E',approved:'D'},
].map(row => ({...row, ...confirmed, approval:confirmed}))
const limited = {approved:true, monitor:true, isolated:true, oldWorkersStopped:true}
function candidates(rows, gate) {
  if (!gate.approved || !gate.monitor || !gate.isolated || !gate.oldWorkersStopped) return []
  const groups = Map.groupBy(rows, row => row.id)
  const ready = []
  for (const [id, group] of groups) {
    const to = group[0].to
    const {body, version} = group[0]
    const consistent = group.every(r =>
      r.status === 'absent' && r.to === to && r.approved === to &&
      r.body === body && r.approval?.body === body &&
      r.version === version && r.approval?.version === version)
    if (to && body && Number.isInteger(version) && consistent) ready.push(id)
  }
  return ready
}

test('限定再開、控えの重複、矛盾', () => {
  const copy = {...records[1]}
  assert.deepEqual(candidates([...records,copy],limited), ['乙/7'])
  assert.deepEqual(candidates([{...copy,to:'Z',approved:'Z'},...records],limited), [])
})
test('文面か版が承認後に変われば保留', () => {
  for (const change of [{body:'差し替え'}, {version:3}, {approval:null}]) {
    assert.deepEqual(candidates([{...records[1], ...change}],limited), [])
  }
})
test('一つでも条件が崩れたら停止', () => {
  for (const key of Object.keys(limited)) {
    assert.deepEqual(candidates(records,{...limited,[key]:false}), [])
  }
})
test('復元点と全面再開を別々に採点する', t => {
  const minute = (h,m) => 60*h+m
  const stop = minute(9,0)
  const gap = stop - minute(8,48)
  const elapsed = minute(11,20) - stop
  t.diagnostic('復元点の差 ' + gap + '分、全面再開まで ' + elapsed + '分')
  assert.equal(gap,12)
  assert.ok(gap <= 15)
  assert.equal(elapsed-120,20)
})
