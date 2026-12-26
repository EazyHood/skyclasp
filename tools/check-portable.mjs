import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Script} from 'node:vm';
const page=await readFile('.build/skyclasp.html','utf8');
const js=page.split('<script>')[1].split('</script>')[0];
assert.ok(js.length>600000);
new Script(js);
assert.equal((page.match(/<script\b/g)||[]).length,1);
assert.ok(page.includes('data-portable'));
for(const m of page.split('<script>')[0].matchAll(/\b(?:href|src)="([^"]+)"|url\("([^"]+)"\)/g)){
  assert.match(m[1]||m[2],/^data:/);
}
for(const file of ['barlow.woff2','grotesk.woff2','mono.woff2','bird.svg','basin.png']){
  const expected=(await readFile('docs/'+file)).toString('base64');
  assert.ok(page.includes(';base64,'+expected),file);
}
assert.ok(!js.includes('import("./encoder.js")'));
assert.ok(page.includes('MPL-2.0')&&page.includes('SIL OPEN FONT LICENSE')&&page.includes('MIT License'));
console.log('Checked single-file structure, syntax, five embedded assets and license notices.');
