// Saved progress is input like any other. One bad value costs that value, and everything else opens as it was.
const {load}=require('./harness.cjs');
const good=Array.from('011110110101001110001001000010',Number);
const routes='game challenge invoice samewords home training library learn explore org calls observe company workplace levers calc investigate variations compare sim practice review reviews tours'.split(' ');
const run=()=>{
 assert(html().length>200&&/Your games|Run a tea company/.test(words()),'the first screen is missing');
 for(const r of data.routes){learningPath.go(r);assert(html().length>200,r);clean(html(),r)}
 learningPath.go('challenge');persist();return JSON.parse(store['customerlab.progress.v1'])
};
const open=saved=>load(run,{saved:typeof saved==='string'?saved:JSON.stringify(saved),data:{routes}}),assert=require('node:assert/strict');

// 1. Text that isn't progress at all.
for(const raw of ['{oops','"hello"','[1,2]','null','7','true',''])assert(open(raw),raw);
// 2. Each area broken in turn, with a good month beside it. The month survives every time.
const april={choices:good,pending:false};
const broken={
 saved:'receipts',misses:['zzz',4],done:'abc',correct:'x',total:null,recall:'yes',speed:'fast',voices:'x',history:[{id:'zzz',steps:1,gaps:null},{id:'receipts',steps:'x',gaps:[4]}],
 studyPlace:{topic:'zzz',focus:{},step:99,day:'x',mentor:-2},lastCallLesson:'zzz',workplace:{events:{a:1}},levers:'x',learningChecks:7,
 course:{key:'zzz',runs:{media:{step:9,flip:'x',seen:'no',pick:44,free:{q:5}},zz:1},finished:'x',recent:[{key:'media',pick:99},null]},
 amStudio:{log:[null,{id:null},{id:{kind:'mine',key:'media',picks:[1]},topics:['zz'],evidence:null}],last:'x'},
 quick:{run:{edit:7,knew:'x'},page:'zz',talk:5},invoice:{run:'held',page:'asked',asks:[{who:'zz',q:1},null],stop:99,when:'never',idea:'x'},samewords:{pair:'zz',at:7,page:'side',runs:{count0:{asks:'x',idea:'zz'}},seen:'count'},pastAprils:[[1,2],'x',Array(30).fill(3)]
};
for(const [k,v] of Object.entries(broken))for(const value of [v,'text',[],{},null,5]){const out=open({april,[k]:value});assert.deepEqual(out.april,april,k+' took the month down with it')}
const all=open({...broken,april});assert.deepEqual(all.april,april);
// 3. A damaged month keeps the days before the damage.
assert.deepEqual(open({april:{choices:good.map((v,i)=>i===18?'x':v),pending:false}}).april.choices,good.slice(0,18));
assert.equal(open({april:{choices:'0101'}}).april,undefined);assert.equal(open({april:{choices:Array(44).fill(0)}}).april.choices.length,30);
// 4. Good progress comes back exactly, and unknown fields from another version pass through.
const kept={saved:['receipts','coding'],misses:['sync'],done:['receipts'],correct:3,total:5,april,pastAprils:[good.map(v=>1-v?0:0)],
 course:{key:'supply',runs:{supply:{step:2,flip:1,started:true,reveal:true,pick:1,seen:[0,1,2],note:'Ask Sales on Friday.',draft:'',free:null}},finished:['media'],recent:[{key:'media',pick:2,free:null}]},
 history:[{id:'receipts',steps:3,gaps:['impact'],cause:true,fit:true,at:12}],somethingNew:{a:1},
 invoice:{page:'trail',run:'held',look:null,when:'due',stop:3,who:'',asks:[{who:'buyer',q:'Where were the other 1,000 cases?'}],idea:'',cause:'road',done:false}};
const back=open(kept);for(const k of Object.keys(kept))assert.deepEqual(back[k],kept[k],k);
// 5. Clearing practice history leaves both stories, the months and the guided cases.
const cleared=load(()=>{press('act','confirmReset');return JSON.parse(store['customerlab.progress.v1'])},{saved:JSON.stringify({...kept,amStudio:{log:[{id:{kind:'sample',key:'media'},topics:['impact'],evidence:['example'],count:2,demo:0,guided:true}],last:[]},quick:{page:'result',run:{edit:0,knew:false}},samewords:{pair:'count',at:0,page:'ask',runs:{count0:{asks:[{who:'wh',q:'What did you count?'}],idea:''}},seen:[]}})});
for(const k of ['april','pastAprils','course','invoice','saved'])assert.deepEqual(cleared[k],kept[k],k);assert.equal(cleared.quick.run.edit,0);assert.equal(cleared.history,undefined);assert.equal(cleared.samewords,undefined);assert.equal(cleared.amStudio?.log,undefined);
// 6. No storage at all still gives a working session.
load(()=>{assert.equal(localOK,false);learningPath.go('challenge');press('demo','shoot');press('demo','call');assert(words().includes('What would you ask Finance?'));learningPath.go('company');press('company','pick:0');assert(words().includes('Progress is temporary in this browser'))},{blocked:true});
console.log('Opened 7 unreadable saves and '+Object.keys(broken).length*6+' damaged areas on '+routes.length+' routes, and brought good progress back unchanged.');
