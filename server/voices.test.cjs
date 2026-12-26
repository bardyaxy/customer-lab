// Everyone in the games talks with a recorded voice. This checks that every line has one, that it's the right person's, and that the player behaves.
// It can't judge how a voice sounds. Someone still has to listen on a real phone.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {load,dist,index,src}=require('./harness.cjs');
const names=fs.readdirSync(dist).filter(f=>/^sound[a-z]+\.js$/.test(f)).map(f=>f.slice(5,-3)).sort();
const sounds=new Function('const labSounds={};'+names.map(n=>fs.readFileSync(path.join(dist,'sound'+n+'.js'),'utf8')).join('\n')+';return labSounds')();

// 1. Each game has one file with exactly the lines its people can say. The practice file covers the six line drill and the first line of each conversation.
const want=load(()=>{
 const out={};
 for(const g of gameStories){
  const set=out[g.key]=[],add=(r,t)=>set.push(r+'|'+t);
  for(const x of Object.values(g.screens)){if(x.person)add(x.person[0],x.person[2]);for(const [r,,t] of x.says||[])add(r,t)}
  for(const p of g.people){if(p.open)add(p.r,p.open);if(p.early)add(p.r,p.early)}
  for(const c of g.clues){for(const a of c.asks)add(c.who,a.a);for(const [r,t] of Object.entries(c.not||{}))add(r,t)}
  for(const d of g.deep){if(d.open)add(d.who,d.open);for(const a of d.asks)add(d.who,a.a)}
 }
 out.practice=[...nextLines.lines.map(l=>l[0]+'|'+l[1]),...discoveryAsks.order.map(k=>discoveryAsks.all[k].who+'|'+discoveryAsks.all[k].say)];
 return out
});
assert.deepEqual(names,Object.keys(want).sort());assert.deepEqual(Object.keys(sounds).sort(),names);
let lines=0,seconds=0;
for(const n of names){
 const have=Object.keys(sounds[n]),need=[...new Set(want[n])];
 assert.deepEqual(need.filter(k=>!have.includes(k)),[],n+' has a line nobody recorded');
 assert.deepEqual(have.filter(k=>!need.includes(k)),[],n+' has a recording nobody says');
 for(const k of have){
  const b=Buffer.from(sounds[n][k],'base64'),long=b.length/6000,said=k.split('|')[1].length;lines++;seconds+=long;
  assert(b[0]===0xff&&(b[1]&0xe0)===0xe0,k+' isn’t an MP3');assert.equal(b.toString('base64'),sounds[n][k],k);
  // A line cut short, or one with a long silence in it, shows up as odd timing for its length.
  assert(long>.7&&long<9,k+' lasts '+long.toFixed(1)+' seconds');assert(said/long>4&&said/long<26,k+' runs at '+(said/long).toFixed(1)+' letters a second')
 }
}
assert.equal(new Set(Object.values(sounds).flatMap(x=>Object.values(x))).size,219,'every line has its own recording');
for(const n of names)assert(fs.statSync(path.join(dist,'sound'+n+'.js')).size<1.2e6,n+' is a heavy file for a phone');
assert(!index.includes('src="sound'),'recordings wait until a game opens');

// 2. No voice made by the phone or the computer is left anywhere.
for(const old of [/speechSynthesis/i,/SpeechSynthesisUtterance/,/voiceSettings/,/autoVoice(?!','speed')/,/aria-label="Read (?:the|reply|coaching)/])assert(!old.test(src),'still has '+old);

// 3. The player. A stand in for the speaker writes down what it was asked to play.
const run=(test,{saved=null,fate=()=>'plays'}={})=>{
 const box={paused:true,ended:false,src:'',log:[]},waits=new Map(),real=globalThis.setTimeout,clear=globalThis.clearTimeout,urls=[];
 globalThis.Audio=class{constructor(){return box}};box.pause=()=>{box.paused=true;box.log.push('pause');box.onpause?.()};
 box.play=()=>{const how=box.src.startsWith('data:audio/wav')?'plays':fate(box.src);box.log.push((box.src.startsWith('data:audio/wav')?'blink':box.src.startsWith('blob:')?'line':'line again')+' '+how);if(how==='plays'){box.paused=false;return Promise.resolve()}if(how==='breaks')box.onerror?.();const e=Error(how);e.name=how==='refused'?'NotAllowedError':'NotSupportedError';return Promise.reject(e)};
 const make=URL.createObjectURL;URL.createObjectURL=b=>{urls.push(b);return 'blob:'+urls.length};
 let id=0;globalThis.setTimeout=fn=>{waits.set(++id,fn);return id};globalThis.clearTimeout=n=>waits.delete(n);
 const lit=[],spot=name=>({classList:{add:()=>lit.push(name+' on'),remove:()=>lit.push(name+' off'),contains:()=>false}});
 const end=()=>{box.paused=true;box.ended=true;box.onpause?.();box.onended?.();box.ended=false},next=()=>{const now=[...waits.values()];waits.clear();for(const f of now)f()};
 try{return load(test,{saved,data:{box,sounds,spot,lit,end,next,urls}})}finally{globalThis.setTimeout=real;globalThis.clearTimeout=clear;URL.createObjectURL=make;delete globalThis.Audio}
};
const a=['vp','We went $600 over budget on our launch.'],b=['vp','Maybe. Alerts about what?'];
// The first tap wakes the speaker with a blink of silence, then the line plays. The next line doesn't need the blink.
run(()=>{
 Object.assign(labSounds,data.sounds);const {box,spot,lit,end,next}=data,[x,y]=[['vp','We went $600 over budget on our launch.',spot('x')],['vp','Maybe. Alerts about what?',spot('y')]];
 assert(voicePlayer.can&&voicePlayer.isOn(),'voices start on');voicePlayer.say([x,y],400);assert.deepEqual(box.log,['blink plays']);
 next();assert.deepEqual(box.log.slice(-1),['line plays']);assert.deepEqual(lit,['x on']);end();next();assert.deepEqual(lit,['x on','x off','y on'],'one person at a time');end();next();
 assert.deepEqual(lit.slice(-1),['y off']);assert.equal(box.log.filter(l=>l==='blink plays').length,1);
 // Moving on cuts off whoever was talking, and their next line never comes.
 voicePlayer.say([x,y]);next();const n=box.log.length;voicePlayer.hush();next();assert.deepEqual(box.log.slice(n),['pause']);assert.equal(data.urls.length,2,'a line is unpacked once')
});
// Turned off means quiet, and it's remembered. Tapping a face still plays that line, because you asked.
run(()=>{
 Object.assign(labSounds,data.sounds);const {box,spot,next}=data,x=['vp','Maybe. Alerts about what?',spot('x')];
 assert.equal(voicePlayer.flip(),false);assert.equal(JSON.parse(localStorage.getItem('customerlab.progress.v1')).sound,false);
 voicePlayer.say([x]);next();assert(!box.log.some(l=>/line/.test(l)));voicePlayer.say([x],0,true);next();assert(box.log.includes('line plays'));assert.equal(voicePlayer.flip(),true)
});
run(()=>{assert.equal(voicePlayer.isOn(),false,'stays off next time');voicePlayer.say([['vp','Maybe. Alerts about what?']]);data.next();assert(!data.box.log.some(l=>/line/.test(l)))},{saved:'{"sound":false}'});
run(()=>assert.equal(voicePlayer.isOn(),true,'a broken setting falls back to on'),{saved:'{"sound":"loud"}'});
// A page that won't play one kind of address gets the other. A phone that refuses stays quiet and shows no error.
run(()=>{Object.assign(labSounds,data.sounds);voicePlayer.say([['vp','Maybe. Alerts about what?',data.spot('x')]]);data.next();assert.deepEqual(data.box.log,['blink plays','line breaks','line again plays'])},{fate:s=>s.startsWith('blob:')?'breaks':'plays'});
run(()=>{Object.assign(labSounds,data.sounds);const x=['vp','Maybe. Alerts about what?',data.spot('x')];voicePlayer.say([x]);data.next()},{fate:()=>'refused'});
// A line nobody recorded is skipped and the next one still plays.
const skipped=run(()=>{Object.assign(labSounds,data.sounds);voicePlayer.say([['vp','Nobody recorded this.',data.spot('x')],['vp','Maybe. Alerts about what?',data.spot('y')]]);data.next();return new Promise(done=>setImmediate(()=>setImmediate(()=>done([data.box.log.slice(),data.lit.slice()]))))});
// 4. On a computer with no speaker at all, there are no listen buttons and nothing breaks.
load(()=>{assert(!voicePlayer.can);gameRoom.open('shoot');press('game','pick:yes');press('game','next');assert(html().includes('The ads got paid with a Sales card')&&!html().includes('data-hear')&&!html().includes('data-game="sound"'))});
const seen=run(()=>{Object.assign(labSounds,data.sounds);const out=[];gameRoom.open('event');press('game','pick:use');for(let i=0;i<9&&!html().includes('fgTheories');i++)press('game','next');out.push((html().match(/data-hear=/g)||[]).length,(html().match(/class="fgFace"/g)||[]).length,html().includes('data-game="sound"'));return out});
assert.deepEqual(seen,[3,3,true],'three people talking, three faces to tap');
skipped.then(([log,lit])=>{assert(log.includes('line plays'),log.join());assert.deepEqual(lit,['y on']);console.log(lines+' lines in '+names.length+' files, '+Math.round(seconds/60)+' minutes of voices, every one matched to who says it')}).catch(e=>{console.error(e);process.exit(1)});
