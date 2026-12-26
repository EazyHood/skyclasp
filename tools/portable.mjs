// Build a double-click edition using the same entry points and no network.
// Use the localhost version for a booth with reliable cross-window storage.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {build} from 'esbuild';
const {outputFiles:[bundle]}=await build({
  entryPoints:['src/app.mjs'],bundle:true,minify:true,target:'es2022',legalComments:'inline',
  platform:'browser',format:'iife',write:false,
  plugins:[{name:'local-encoder',setup(tool){
    tool.onResolve({filter:/^\.\/encoder\.js$/},()=>({path:resolve('src/encoder.mjs')}));
  }}]
});
const raw=f=>readFile('docs/'+f,'utf8');
const data=async (name,mime)=>'data:'+mime+';base64,'+(await readFile('docs/'+name)).toString('base64');
let css=await raw('app.css');
for(const font of ['barlow','grotesk','mono']){
  const f=font+'.woff2';css=css.replace(f,await data(f,'font/woff2'));
}
const js=bundle.text.replace(/<\/script/gi,'<\\/script');
const notices=(await readFile('LICENSE','utf8'))+'\n\n'+(await raw('credits.txt'));
const page=(await raw('index.html'))
  .replace('<html lang="en">','<html lang="en" data-portable>')
  .replaceAll('bird.svg',await data('bird.svg','image/svg+xml'))
  .replace('basin.png',await data('basin.png','image/png'))
  .replace(/<link rel="preload" as="font".*?>/,'')
  .replace('<link rel="stylesheet" href="app.css"><script type="module" src="app.js"></script>',()=>'<style>'+css+'</style>')
  .replace('</body>',()=>'<pre hidden id="licenses">'+notices.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</pre><script>'+js+'</script></body>');
await mkdir('.build',{recursive:true});
await writeFile('.build/skyclasp.html',page);
console.log('Single file ·',Buffer.byteLength(page),'bytes');
