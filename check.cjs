'use strict';
// Run next to index.html with Node 20 or later. No third-party packages.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const source=fs.readFileSync(path.join(__dirname,'index.html'),'utf8')
const start=source.indexOf('const cases='), end=source.indexOf('const by=')
assert(start>=0&&end>start)
const {compute,cases}=new Function(source.slice(start,end)+';return {compute,cases}')()
for(const [i,[lost,total,met,pct]] of [
 [2160,86400,false,'97.500000'],[600,86400,true,'99.305556'],
 [840,82800,false,'98.985507'],[87,86400,false,'99.899306']
].entries()){
 const v=compute(...cases[i])
 assert.deepEqual([v.lost,v.total,v.met,v.pct],[lost,total,met,pct])
}
const original=cases[2]
assert.equal(compute(...original.slice(0,3),'credit').met,true)
assert.equal(compute(...original.slice(0,3),'count').lost,4440)
assert.equal(compute('99.9',1,'a 00:00:00 00:01:26','count').met,true)
assert.equal(compute('99',1,'a 00:00:00 00:14:24','count').met,true)
for(const [q,log] of [[1,''],[2,'a 00:00:00 00:00:01'],[1,'a 00:00:02 00:00:01'],[1,'a 00:00:00 24:00:01'],[1,'a 00:00:00 00:00:20\n* 00:00:00 24:00:00']]){
 assert.throws(()=>compute('99.9',q,log,'remove'))
}
// Independent second-by-second oracle. Test short intervals at both ends of a day.
let seed=7419
function pick(n){seed=(1664525*seed+1013904223)>>>0;return Math.floor(seed*n/4294967296)}
function clock(t){return [Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(x=>String(x).padStart(2,'0')).join(':')}
let checked=0
for(let i=0;i<200;i++){
 const q=1+pick(3), start=i%2?86280:0
 const sets=Array.from({length:4},()=>new Set())
 const lines=[]
 for(const k of [0,1,2,3,1,0,3]){
  const a=start+pick(119),b=a+1+pick(start+120-a)
  for(let t=a;t<b;t++)sets[k].add(t)
  lines.push(['ABC*'[k],clock(a),clock(b)].join(' '))
 }
 for(const policy of ['credit','remove','count']){
  let down=0,n=86400
  for(let s=start;s<start+120;s++){
   if(sets[3].has(s)&&policy!=='count'){
    if(policy==='remove')n--
   }else if(sets.slice(0,3).filter(set=>set.has(s)).length>=q)down++
  }
  const v=compute('99.95',q,lines.join('\n'),policy)
  assert.deepEqual([v.total,v.lost,v.met],[n,down,down*2000<=n])
  assert.deepEqual(compute('99.95',q,lines.slice().reverse().join('\n'),policy),v)
  checked++
 }
}
console.log('PASS | 4 examples, 4 policy and threshold checks, 5 invalid logs, '+checked+' oracle comparisons with order reversals')
