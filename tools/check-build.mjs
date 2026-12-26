import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const worker=await readFile('docs/sw.js','utf8');
const names=JSON.parse(worker.match(/const names=(\[[^\n]+\]);/)[1]);
const hash=createHash('sha256');
for(const name of names){
  const bytes=await readFile('docs/'+name);
  assert.ok(bytes.length>0,name);
  hash.update(name).update(bytes);
}
const id=hash.digest('hex').slice(0,14);
assert.ok(worker.includes("cachePrefix='"+'skyclasp-v1-'));
assert.ok(worker.includes("cachePrefix+'"+id+"'"));
const files=(await readdir('docs')).filter(name=>name!=='LEEME.md').sort();
assert.deepEqual(files,[...names,'sw.js','.nojekyll'].sort());
const page=await readFile('docs/index.html','utf8');
const css=await readFile('docs/app.css','utf8');
const credits=await readFile('docs/credits.txt','utf8');
const source='https://registry.npmjs.org/mediabunny/-/mediabunny-1.66.8.tgz';
assert.ok(page.includes(source)&&credits.includes(source));
assert.ok(credits.includes(await readFile('LICENSE','utf8')));
for(const m of (page+css).matchAll(/\b(?:href|src)="([^"]+)"|url\("([^"]+)"\)/g)){
  assert.ok(names.includes(m[1]||m[2]),m[0]);
}
console.log('Verified',id,'with',names.length,'cached assets. No missing or extra files.');
