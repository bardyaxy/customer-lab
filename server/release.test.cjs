// What ships in dist. Self contained, no network, no private notes, and no control that leads nowhere.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {load,dist,index,src}=require('./harness.cjs');
// A recording file loads when its game opens, so the page itself doesn't name it. voices.test.cjs checks what's in each one.
const files=fs.readdirSync(dist).filter(f=>!/^sound[a-z]+\.js$/.test(f)),read=f=>fs.readFileSync(path.join(dist,f),'utf8'),all=files.filter(f=>f!=='card.png').map(read).join('\n');

// 1. The page loads only its own files, and every file is used.
const used=[...index.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1]).filter(u=>!u.startsWith('data:')&&u!=='./');
for(const u of used)assert(files.includes(u),'index.html asks for '+u);
// The one picture is for link previews. A message app asks for it by its full address, and the site itself never does.
const card=index.match(/<meta property="og:image" content="([^"]+)"/)?.[1];assert(card?.startsWith('https://')&&card.endsWith('/card.png'),'no picture for link previews');
assert(card.startsWith(index.match(/<meta property="og:url" content="([^"]+)"/)[1]),'the picture and the page have different addresses');
const png=fs.readFileSync(path.join(dist,'card.png'));assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1200,630]);assert(png.length<300000,'the picture is too big for some message apps');
for(const f of files)assert(f==='index.html'||f==='card.png'||used.includes(f),f+' is never loaded');
assert.equal(new Set(used).size,used.length,'a file loads twice');
assert.equal(used.filter(u=>u.endsWith('.js')).at(-1),'practice.js');

// 2. Nothing calls a server or a model.
for(const call of [/\bfetch\s*\(/,/XMLHttpRequest/,/new WebSocket/,/EventSource/,/sendBeacon/,/\bimport\s*\(/,/\beval\s*\(/,/new Function/])assert(!call.test(src),'found '+call);
assert(!/<(?:iframe|script)[^>]+src=["']https?:/i.test(all));
const hosts=t=>[...new Set([...t.matchAll(/https?:\/\/[^\s"'`<)]+/g)].map(m=>new URL(m[0]).hostname))];
const links=hosts(src);
for(const h of links)assert(/(?:^|\.)(?:ramp\.com|w3\.org)$/.test(h),'links to '+h);

// 3. Only the site ships. No notes for builders in the public folder.
assert(!files.some(f=>/\.md$/i.test(f)));

// 4. Plain copy in the new pieces. No dashes that break a sentence, and Persian beside every pair of terms.
for(const f of ['gameroom','gamestories','challenge','invoice','samewords','evidence','links','pairs','storykit','witness','asks','questions','nextlines','words','professor','pictures','productnotes','productroom'])assert(!/\w\s?—\s?\w/.test(read(f+'.js')),f+' has a long dash');
load(()=>{for(const k of mixups.keys){assert(/[\u0600-\u06FF]/.test(mixups.all[k].fa),k);assert(mixups.body(k).includes(safe(mixups.all[k].ask)))}for(const c of cases)assert(mixups.all[mixups.fits[c.id]],c.id)});

// 5. Every button has something behind it. Three once stayed on the page after the thing they opened was taken out.
const wired=(file,start)=>{const t=read(file),i=t.indexOf(start);assert(i>0,file+' has no '+start);return new Set([...t.slice(i).matchAll(/case '(\w+)'/g)].map(m=>m[1]))};
const asked=load(()=>{const out={act:new Set(),sim:new Set()},note=t=>{for(const m of t.matchAll(/data-(act|sim)="(\w+)/g))out[m[1]].add(m[2])};
 for(const r of ['home','lab','training','library','words','products','company','cases','levers','workplace','tours','org','questions','lines','samewords','investigate','sim','observe','calls','course','challenge','invoice','reviews','review','practice','explore','compare','variations','funnel','calc']){learningPath.go(r);note(html());note($('clResults')?.innerHTML||'')}return out},{saved:JSON.stringify({games:{skip:true,runs:{}}})});
assert(asked.act.size>20&&asked.sim.size>5,'the pages came up empty');
for(const [kind,cases] of [['act',wired('practice.js','switch(a)')],['sim',wired('simulation.js','doAction')]])for(const k of asked[kind])assert(cases.has(k),'a button asks for '+kind+' '+k+', and nothing answers');

// 6. Wander through the lab for a long time, pressing whatever is on screen. Every press has to lead somewhere.
const walk=()=>{
 const attrs='game|demo|inv|same|company|guide|fd|ask|word|product',visited=new Map();let steps=0;
 const controls=()=>[...html().matchAll(new RegExp('<button[^>]*?data-('+attrs+')="([^"]+)"[^>]*>','g'))].filter(m=>!/ disabled/.test(m[0])).map(m=>[m[1],m[2].replace(/&amp;/g,'&'),m[0]]);
 for(const [place,n] of [['game',1500],['challenge',900],['invoice',900],['samewords',900],['company',700],['investigate',500],['course',400],['observe',250],['reviews',60],['questions',300],['lines',200],['words',700],['products',500]]){
  learningPath.go(place);
  for(let i=0;i<n;i++){
   const list=controls().filter(([a,v])=>!['read','play','mic','voices','voice','sub','hear','sound'].includes(v.split(':')[0]));
   if(!list.length){assert(view!==place||html().length>400,place+' has no way on');learningPath.go(place);continue}
   const [a,v]=list[Math.floor(chance()*list.length)];
   if(/^(?:own|write)$/.test(v)){press(a,v);const f=html().match(/<form id="(\w+)Form"/)?.[1];if(f)submit(f+'Form',f+'Typed',['When was it paid?','So you lost $3,200?','What happened?','<b>hi</b>'][Math.floor(chance()*4)])}
   else press(a,v);
   steps++;visited.set(place+' '+a+' '+v.replace(/\d+/g,'#'),1);assert(html().length>300,place+' '+v+' left an empty page')
  }
 }
 return [steps,visited.size]
};
const [steps,kinds]=load(walk);
console.log('Checked '+files.length+' files with no network calls, and pressed '+steps+' controls of '+kinds+' kinds without a dead end.');
