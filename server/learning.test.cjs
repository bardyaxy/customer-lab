const fs=require("fs"),assert=require("assert");
const sandboxPrefix=`const noop=()=>{},element={style:{},dataset:{},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,focus:noop,classList:{add:noop,remove:noop,toggle:noop}},document={body:element,addEventListener:noop,getElementById:id=>id==='simMic'?null:element,querySelectorAll:()=>[]},window={addEventListener:noop,scrollTo:noop},setInterval=noop, ResizeObserver=class {observe(){}};`;
const src=Array.from(fs.readFileSync('dist/index.html','utf8').matchAll(/script defer src="([a-z]+\.js)"/g),m=>fs.readFileSync('dist/'+m[1],'utf8')).join('\n').replace('return {draw,open,topicNav','return {update:(s,f)=>{step=s;mentor=s;day=s;fork=f;after=f;draw()},draw,open,topicNav');
const runner=()=>{
 let pages=0;
 const check=key=>{
   let html=main.innerHTML;
   assert(html.length>1800&&!(/undefined|NaN|\[object Object\]|>null</.test(html)),key+' '+html.match(/.{0,45}(?:undefined|NaN|\[object Object\]).{0,45}/));pages++;
 };
 for(const [idx,story] of moneyStories.entries()){
  studyGuide.open('basics',String(idx));
  story.lessons.forEach((l,step)=>{assert(fcase(l[5])&&financeWords.words.some(w=>w.name===l[13])&&roles[l[2]],l[1]);for(const flip of [true,false]){studyGuide.update(step,flip);check(l[1]);assert(main.innerHTML.includes(flip?l[11]:l[10]))}})
 }
 for(const [topic,vals] of [['people',peopleStudy],['products',productStudy]]){
  for(const [k,p] of Object.entries(vals)){
    assert(fcase(p.caseId));assert(p.distractors.every(d=>!!vals[d]&&d!==k));studyGuide.open(topic,k);check(k);
  }
 }
 studyGuide.open('people','both');for(let i=0;i<3;i++){studyGuide.update(i,false);check(i)}
 for(const c of cases){
  const id=c.id;assert(caseNotes.data[id].example.includes(discoveryLessons[id].clue),id);
  studyGuide.open('impact',id);check(id);studyGuide.update(0,true);check(id);
  studyGuide.open('discovery',id);
  for(let i=0;i<6;i++){studyGuide.update(i,false);check(id);if([2,4].includes(i)){studyGuide.update(i,true);check(id)}}
  studyGuide.open('math',id);check(id);
 }
 console.log(pages,"teaching views rendered");
}
new Function("assert",sandboxPrefix+src+'\n('+runner.toString()+')()')(assert);
