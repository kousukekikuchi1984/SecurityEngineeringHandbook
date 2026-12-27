import {readFileSync, readdirSync, statSync} from 'node:fs'
import {dirname, resolve, relative} from 'node:path'
import assert from 'node:assert/strict'
import MarkdownIt from 'markdown-it'
import Slugger from 'github-slugger'
import {JSDOM} from 'jsdom'

const {window} = new JSDOM('')
Object.assign(globalThis, {window, document: window.document})
const {default: mermaid} = await import('mermaid')
const md = new MarkdownIt()
const pages = new Map(), links = [], articles = new Map(), edges = new Set()
let diagrams = 0, graph, internal = 0
const read = file => readFileSync(file,'utf8')
function walk(dir) {
  for (const entry of readdirSync(dir,{withFileTypes:true})) {
    if (['node_modules','.git','.learning'].includes(entry.name)) continue
    const file = relative('.',resolve(dir,entry.name))
    if (entry.isDirectory()) walk(file)
    if (entry.isFile() && file.endsWith('.md')) pages.set(file,new Set())
  }
}
walk('.')
for (const [file, anchors] of pages) {
  const tokens = md.parse(read(file),{})
  const slugger = new Slugger()
  for (const [i,t] of tokens.entries()) {
    if (t.type === 'heading_open') {
      const title = tokens[i+1].children.map(c=>c.content).join('')
      anchors.add(slugger.slug(title))
    }
    for (const c of t.children ?? []) {
      if (c.type === 'text' && c.content.includes('**')) {
        assert.fail(file + ':' + ((t.map?.[0] ?? 0) + 1) + ' 太字の記号が本文に残っています')
      }
      const url = c.attrGet('href') ?? c.attrGet('src')
      if (url) links.push([file,url])
    }
    if (t.type==='fence' && t.info.trim()==='mermaid') {
      console.log('Mermaid',file,++diagrams)
      await mermaid.parse(t.content)
      if(file==='CURRICULUM.md') graph=t.content
    }
  }
}
for (const [file,url] of links) {
  if (/^https?:/.test(url)) continue
  internal++
  const [path,hash] = url.split('#')
  const dest = path ? relative('.',resolve(dirname(file),decodeURIComponent(path.split('?')[0]))) : file
  assert(!dest.startsWith('..') && !path.startsWith('/') && statSync(dest,{throwIfNoEntry:false})?.isFile(),file+' '+url)
  if(hash) assert(pages.get(dest)?.has(decodeURIComponent(hash)),file+' '+url)
}
const chapters = [...pages.keys()].filter(f=>/^handbook\/[^/]+\/README.md$/.test(f)).sort()
const index=read('CURRICULUM.md')
const plan=read('ROADMAP.md')
assert(chapters.length && graph)
for (const file of chapters) {
  const rows=read(file).split('\n').filter(l=>l.startsWith('|')).slice(2)
  assert(rows.length && index.includes('('+file+')') && plan.includes('('+file+')'),file)
  let prefix
  for (const row of rows) {
    const cells=row.split('|').slice(1,-1).map(v=>v.trim())
    assert(cells.length===7 && cells.every(Boolean),row)
    const [id,title,,,,milestone,status]=cells
    const key=id.split('-')[0]
    prefix ??= key
    assert(prefix===key && /^[A-Z]+-\d{3}$/.test(id) && !articles.has(id),id)
    assert(['Planned','Draft','Technical Review','Reviewed','Published'].includes(status),row)
    assert(/^M\d+$/.test(milestone) && plan.split(/^## /m).some(s=>s.startsWith(milestone+' ') && s.includes('('+file+')')),row)
    const body=dirname(file)+'/'+id+'.md'
    if(status!=='Planned') {
      assert(pages.has(body) && title.includes(']('+id+'.md)') && read(body).includes('<!-- article: '+id+' -->'),id)
    } else assert(!pages.has(body),body)
    for(const dep of cells[3]==='なし'?[]:cells[3].split(/, */)) {
      assert(articles.has(dep),id+' invalid or out of order: '+dep)
      const parent=dep.split('-')[0]
      if(parent!==key) edges.add(parent+' --> '+key)
    }
    articles.set(id,body)
  }
  assert(graph.includes(prefix+'["'+read(file).split('\n')[0].slice(2)+'"]'),file)
  const ids=[...articles.keys()].filter(x=>x.startsWith(prefix+'-'))
  assert(index.includes(ids[0]+'〜'+ids.at(-1)),file)
}
assert.deepEqual(new Set(graph.split('\n').map(l=>l.trim()).filter(l=>l.includes('-->'))),edges)
for(const file of pages.keys()) {
  if(/^handbook\/.*\.md$/.test(file) && !chapters.includes(file)) assert([...articles.values()].includes(file),file)
  for(const [,id] of read(file).matchAll(/\b([A-Z]+-\d{3})\b/g)) assert(articles.has(id),file+' '+id)
}
console.log({pages:pages.size,internal,chapters:chapters.length,articles:articles.size,diagrams})
