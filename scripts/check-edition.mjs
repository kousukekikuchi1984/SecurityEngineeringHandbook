// Snapshot check for the first edition only. Run after npm test.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const read = path => readFileSync(path, 'utf8')
const index = read('docs/review-index.md')
const sources = read('references/README.md')
const exercises = read('exercises/README.md')
const chapters = readdirSync('handbook').filter(name => /^\d\d-/.test(name)).sort()
const ids = new Set()
const counts = []
assert.equal(chapters.length, 16)
for (const [i, chapter] of chapters.entries()) {
  const dir = 'handbook/' + chapter
  const rows = read(dir+'/README.md').split('\n').filter(l => /^\| [A-Z]+-\d{3} /.test(l))
  counts.push(rows.length)
  for (const row of rows) {
    const [id, title, , pre, goal, , status] = row.split('|').slice(1,-1).map(s=>s.trim())
    const file = dir+'/'+id+'.md'
    const body = read(file)
    assert(!ids.has(id) && status !== 'Planned', id)
    ids.add(id)
    const label = title.slice(1,title.indexOf(']'))
    const expected = '| ['+id+' '+label+'](../'+file+') | '+pre+' | '+goal+' | '+status+' |'
    assert.equal(index.split(expected).length, 2, id+' review row')
    assert(/^## (理解度確認|確認問題)$/m.test(body) && body.includes('解答'), id+' questions')
    assert(sources.includes(id), id+' references')
    if (i > 0) {
      const record = sources.split('\n').find(line=>line.startsWith('| ['+id+']'))
      assert(record && record.includes('https://'),id+' source row')
      for (const [,url] of body.matchAll(/\]\((https:\/\/[^)]+)\)/g)) {
        assert(record.includes(url),id+' '+url)
      }
      for (const key of pre.split(', ')) assert(body.includes('/'+key+'.md)'),id+' '+key)
    }
  }
  const exercise = i ? 'part-'+i+'.md' : 'tenant.md'
  const task = read('exercises/'+exercise)
  assert(exercises.includes('('+exercise+')') && task.includes('採点') && task.includes('解答'), exercise)
}
assert.deepEqual(counts,[8,7,9,8,9,7,12,5,5,5,7,8,6,7,4,3])
assert.equal(ids.size,110)
assert.equal(index.split('\n').filter(l=>/^\| \[[A-Z]+-\d{3} /.test(l)).length,ids.size)
const finalTask = read('exercises/worst-day.md')
const finalReview = read('exercises/worst-day-review.md')
assert(exercises.includes('(worst-day.md)') && finalTask.includes('(worst-day-review.md)'))
assert(finalReview.includes('解答') && finalReview.includes('採点') && finalReview.includes('(worst-day.md)'))
console.log('First edition:', ids.size, 'articles,', chapters.length, 'chapters and exercises plus final scenario')
