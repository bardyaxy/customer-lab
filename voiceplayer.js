// Everyone in the games talks with a recorded voice. The recordings sit in small files, one for each game, and a file loads when its game opens.
// Nothing here reads text aloud by itself. A line without a recording stays quiet, and the words are always on the screen.
const labSounds={};
const voicePlayer=(()=>{
 const box=typeof Audio==='undefined'?null:new Audio(),made=new Map(),coming={};
 // A phone lets a page talk only after a tap. The first line plays this blink of silence inside the tap, and the rest can follow.
 const blink='data:audio/wav;base64,UklGRgUCAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YeEBAACA'+'gICA'.repeat(160);
 let on=memory.sound!==false,turn=0,awake=false,timer=0,room=null,note=null,blocked=false;
 const find=k=>{for(const p of Object.values(labSounds))if(Object.hasOwn(p,k))return p[k]};
 function load(name){
  if(!box)return;
  coming[name]??=labSounds[name]?Promise.resolve():new Promise(done=>{
   const s=document.createElement('script');s.src='sound'+name+'.js';s.onload=()=>done();
   s.onerror=()=>{delete coming[name];s.remove();done()};document.head.append(s)
  })
 }
 const dim=()=>document.querySelectorAll('.speaking').forEach(n=>n.classList.remove('speaking'));
 function hush(){
  turn++;clearTimeout(timer);if(!box)return;
  box.onended=box.onerror=box.onpause=null;if(!box.paused)box.pause();
  if(note){note.onended=null;note.stop();note=null}dim()
 }
 const unpack=sound=>{const raw=atob(sound),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);return bytes};
 function address(k,sound){
  if(!made.has(k))made.set(k,URL.createObjectURL(new Blob([unpack(sound)],{type:'audio/mpeg'})));
  return made.get(k)
 }
 // A host can forbid sound that isn't a file of its own. Then it goes straight to the speaker instead.
 async function direct(sound,then){
  const mine=turn;
  try{
   room??=new (window.AudioContext||window.webkitAudioContext)();
   const data=await room.decodeAudioData(unpack(sound).buffer);
   await Promise.race([room.resume(),new Promise(done=>setTimeout(done,400))]);
   if(mine!==turn)return;if(room.state!=='running')return then(false);
   note=room.createBufferSource();note.buffer=data;note.connect(room.destination);note.onended=()=>{note=null;then(true)};note.start()
  }catch{if(mine===turn)then(false)}
 }
 function play(k,sound,then){
  if(blocked)return direct(sound,then);
  let again=false;
  const start=src=>{box.src=src;box.play()?.catch(e=>{if(e.name==='NotAllowedError')then(false)})};
  box.onended=()=>then(true);
  // Something else took over the speaker, like a phone call.
  box.onpause=()=>{if(!box.ended)then(false)};
  // A page that blocks one kind of address may still allow the other.
  box.onerror=()=>{if(again){blocked=true;box.onpause=null;return direct(sound,then)}again=true;start('data:audio/mpeg;base64,'+sound)};
  start(address(k,sound))
 }
 // Say these lines in order. Each one is [who, the words, the part of the page that lights up].
 // A line that would start long after its words showed up is skipped, unless someone asked for it.
 function say(list,wait=0,asked=false){
  hush();if(!box||!list.length||!(on||asked))return;
  if(blocked)room?.resume();else if(!awake){awake=true;box.src=blink;box.play()?.catch(()=>{})}
  const mine=turn,late=Date.now()+wait+4000;
  const next=async i=>{
   if(mine!==turn||i>=list.length)return;
   const [who,words,el]=list[i],k=who+'|'+words;let sound=find(k);
   if(!sound){await Promise.all(Object.values(coming));if(mine!==turn||!asked&&!i&&Date.now()>late)return;sound=find(k)}
   if(!sound)return next(i+1);
   el?.classList.add('speaking');
   play(k,sound,ok=>{if(mine!==turn)return;el?.classList.remove('speaking');if(ok)timer=setTimeout(()=>next(i+1),340);else hush()})
  };
  timer=setTimeout(()=>next(0),wait)
 }
 function flip(){on=!on;memory.sound=on;persist();hush();return on}
 // Someone who leaves the page shouldn't hear it talking behind them.
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
 window.addEventListener('pagehide',hush);
 return {can:!!box,isOn:()=>on,load,say,hush,flip,has:(who,words)=>!!find(who+'|'+words)}
})();
