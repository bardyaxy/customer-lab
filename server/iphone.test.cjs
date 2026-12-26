// Older iPhones. The site needs iOS 15.4. One newer pattern can stop a whole script there, and the learner sees no message.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {load,dist,index}=require('./harness.cjs');

// 1. No script holds something iOS 15.4 can't read or doesn't have. In version 2 a single pattern in finder.js switched off the Library search this way.
const newer=[
 [/\(\?<[=!]/,'a pattern that looks behind, which needs iOS 16.4'],
 [/\(\?(?:[ims]+(?:-[ims]*)?|-[ims]+):/,'a pattern that changes its own flags'],
 [/[{;}]\s*static\s*\{/,'a static block, which needs iOS 16.4'],
 [/\.(?:toSorted|toReversed|toSpliced|isWellFormed|toWellFormed)\(|\b(?:Object|Map)\.groupBy\(|\bPromise\.withResolvers\(/,'a method that needs iOS 16 or later']
];
const scripts=[...index.matchAll(/script defer src="([a-z]+\.js)"/g)].map(m=>m[1]),found=[];
for(const f of scripts)fs.readFileSync(path.join(dist,f),'utf8').split('\n').forEach((line,i)=>{for(const [re,why] of newer)if(re.test(line))found.push(f+' line '+(i+1)+' uses '+why)});
assert.deepEqual(found,[]);

// 2. The Library search gives the same answers without any of the methods added after iOS 15.4.
const searches=['slow close','pay a supplier','who approves','late invoices','receipts','receipt','missing stock','business process','wrong department','employee paid personally','CFO','po','بودجه','invoice 882','purple invoice','zzqx',''];
const run=()=>{
 view='library';render();const box=$('clSearch'),out=$('clResults');
 return data.map(q=>{box.value=q;box.oninput();return [...out.innerHTML.matchAll(/<b>([^<]*)<\/b>/g)].map(m=>m[1])})
};
const before=load(run,{data:searches});
for(const [i,q] of searches.entries())if(q!=='zzqx')assert(before[i].length>0,q+' finds nothing');
const late=[[Array.prototype,['toSorted','toReversed','toSpliced','with']],[Array,['fromAsync']],[Object,['groupBy']],[Map,['groupBy']],[String.prototype,['isWellFormed','toWellFormed']],[Promise,['withResolvers','try']],[Set.prototype,['union','intersection','difference','symmetricDifference','isSubsetOf','isSupersetOf','isDisjointFrom']],[RegExp,['escape']]];
if(typeof Iterator!=='undefined')late.push([Iterator.prototype,['map','filter','take','drop','flatMap','reduce','toArray','forEach','some','every','find']]);
for(const [home,list] of late)for(const k of list)delete home[k];
assert.deepEqual(load(run,{data:searches}),before);

// 3. Endings still meet in the middle, and a double s stays.
load(()=>{for(const [a,b] of [['receipts','receipt'],['invoices','invoice'],['approvals','approval'],['suppliers','supplier']])assert.equal(finder.stem(a),finder.stem(b),a);for(const w of ['process','business','access'])assert(finder.stem(w).endsWith('ss'),w);assert.equal(finder.stem('bus'),'bus')});
console.log('Checked '+scripts.length+' scripts for anything iOS 15.4 can’t read, and '+searches.length+' Library searches with the newer methods taken away.');
