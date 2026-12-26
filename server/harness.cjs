// Load the whole site with a small stand in for the page, so a suite can click, type and read like a learner.
// `saved` is the text a browser would have kept, and `blocked` stands in for a browser that refuses storage. Every suite gets its own fresh copy of the app.
const fs=require('node:fs'),path=require('node:path');
const dist=path.join(__dirname,'..','dist');
const index=fs.readFileSync(path.join(dist,'index.html'),'utf8');
const src=Array.from(index.matchAll(/script defer src="([a-z]+\.js)"/g),m=>fs.readFileSync(path.join(dist,m[1]),'utf8')).join('\n');
const page=(saved,blocked)=>`const location={hash:'',pathname:'/',search:'',href:'/'},noop=()=>{},listeners={},els={},store={'customerlab.progress.v1':${JSON.stringify(saved)}},
el=()=>({style:{},innerText:'',innerHTML:'',value:'',open:false,dataset:{},addEventListener:noop,querySelectorAll:()=>[],querySelector:q=>q==='.dbody'?{}:null,focus:noop,classList:{contains:noop,add:noop,remove:noop,toggle:noop},scrollIntoView:noop,showModal(){this.open=true},close(){this.open=false},getBoundingClientRect:()=>({top:0,bottom:0,left:0,right:0})});
const document={body:el(),addEventListener:(k,fn)=>(listeners[k]??=[]).push(fn),getElementById:id=>['fdFeed','simMic','fdMic','svFeed','simText','cmRoot'].includes(id)&&!els[id]?null:els[id]??=el(),querySelectorAll:()=>[]};
const window={addEventListener:noop,scrollTo:noop,innerWidth:1280},localStorage={getItem:k=>{if(${blocked})throw Error('blocked');return store[k]??null},setItem:(k,v)=>{if(${blocked})throw Error('blocked');store[k]=String(v)}},setInterval=noop,requestAnimationFrame=noop,matchMedia=()=>({matches:false,addEventListener:noop}),ResizeObserver=class {observe(){}};
`;
// Helpers every suite uses. They run in the same scope as the app.
const kit=`
const html=()=>main.innerHTML,words=()=>html().replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/\\s+/g,' ');
const clean=(t,label)=>{const bad=t.match(/.{0,40}(?:undefined|NaN|\\[object Object\\]|>null<).{0,40}/);assert.equal(bad,null,label+' '+bad)};
const press=(attr,value,extra={})=>{const b={dataset:{[attr]:value,...extra},classList:{contains:()=>false},id:'',closest:q=>q==='[data-'+attr+']'||q.endsWith(' [data-'+attr+']')?b:null};for(const f of listeners.click)f({target:b});clean(html(),attr+' '+value)};
const submit=(id,box,text)=>{$(box).value=text;for(const f of listeners.submit)f({target:{id},preventDefault:noop});clean(html(),id+' '+text)};
const month=pick=>{const s=aprilModel.start(),out=[];for(let i=0;i<30;i++){const n=aprilModel.event(s).opts.length,v=n>1?pick(i):0;out.push(v);aprilModel.apply(s,v)}return out};
let seed=7;const chance=()=>(seed=(seed*48271)%2147483647)/2147483647;
const anyMonth=()=>month(()=>chance()<.5?0:1);
`;
const load=(run,{saved=null,data={},blocked=false}={})=>new Function('assert','data','require',page(saved,blocked)+src+kit+'\nreturn ('+run.toString()+')()')(require('node:assert/strict'),data,require);
module.exports={load,dist,index,src};
