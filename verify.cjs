const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=__dirname,dist=path.join(root,'dist'),suiteDir=path.join(root,'server');
const html=fs.readFileSync(path.join(dist,'index.html'),'utf8');
for(const [,name] of html.matchAll(/(?:src|href)="([a-z]+\.(?:js|css))"/g)){
 if(!fs.existsSync(path.join(dist,name)))throw new Error('Missing file '+name)
}
const suites=fs.readdirSync(suiteDir).filter(f=>f.endsWith('.test.cjs')).sort();
if(!suites.length)throw new Error('No test suites found');
for(const suite of suites){
 const r=spawnSync(process.execPath,[path.join(suiteDir,suite)],{cwd:root,encoding:'utf8'});
 if(r.status!==0){process.stderr.write(r.stdout+'\n'+r.stderr);throw r.error||new Error(suite+' failed')}
 console.log('Passed '+suite)
}
console.log('All '+suites.length+' suites passed.');
