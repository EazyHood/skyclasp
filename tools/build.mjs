import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {build} from 'esbuild';
const out='docs/';
await mkdir(out,{recursive:true});
const entries={
  'index.html':'src/index.html','app.css':'src/app.css','bird.svg':'assets/bird.svg',
  'basin.png':'assets/kestrel-basin.png',
  'barlow.woff2':'node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-900-italic.woff2',
  'grotesk.woff2':'node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2',
  'mono.woff2':'node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-600-normal.woff2'
};
await Promise.all(Object.entries(entries).map(([to,from])=>copyFile(from,out+to)));
const notices=['node_modules/three/LICENSE','node_modules/@fontsource/barlow-condensed/LICENSE',
  'node_modules/@fontsource-variable/space-grotesk/LICENSE','node_modules/@fontsource/jetbrains-mono/LICENSE',
  'assets/kotlin-notice.txt','assets/apache-2.txt','node_modules/mediabunny/LICENSE'];
await writeFile(out+'credits.txt','Skyclasp\n'+(await readFile('LICENSE','utf8'))+'\n\nMediabunny 1.66.8 (MPL-2.0) is bundled unmodified in the optional replay exporter. Source at https://registry.npmjs.org/mediabunny/-/mediabunny-1.66.8.tgz\n\n'+(await Promise.all(notices.map(async f=>f+'\n\n'+await readFile(f,'utf8')))).join('\n\n'));
await build({entryPoints:['src/encoder.mjs'],bundle:true,format:'esm',minify:true,legalComments:'inline',
  target:'es2022',platform:'browser',outfile:out+'encoder.js',logLevel:'warning'});
await build({entryPoints:['src/app.mjs'],external:['./encoder.js'],bundle:true,format:'esm',minify:true,legalComments:'inline',
   target:'es2022',platform:'browser',outfile:out+'app.js',logLevel:'warning'});
const names=[...Object.keys(entries),'app.js','encoder.js','credits.txt'];
const hash=createHash('sha256');let bytes=0;
for(const f of names){const b=await readFile(out+f);bytes+=b.length;hash.update(f).update(b);}
const stamp=hash.digest('hex').slice(0,14);
const worker=(await readFile('src/worker.js','utf8')).replace('__STAMP__',stamp).replace('__NAMES__',JSON.stringify(names));
await writeFile(out+'sw.js',worker);
await writeFile(out+'.nojekyll','');
console.log('Booth build',stamp,bytes,'bytes offline payload');
