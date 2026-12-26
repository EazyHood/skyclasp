import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,resolve} from 'node:path';
const root=resolve('docs');
const port=Number(process.env.PORT||5482);
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.mjs':'application/javascript','.woff2':'font/woff2','.png':'image/png','.txt':'text/plain','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const s=createServer(async (req,res)=>{
  try{
    const path=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).replace(/^\/skyclasp\//,'/');
    const item=path==='/'?'index.html':path.substring(1);
    if(!/^[-a-z0-9_.]+$/i.test(item)||!mime[extname(item)])throw new Error('Missing');
    const file=await readFile(resolve(root,item));
    res.writeHead(200,{'Content-Type':mime[extname(item)],'Content-Length':file.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    res.end(req.method==='HEAD'?undefined:file);
  }catch{res.writeHead(404);res.end('Not found');}
});
s.listen(port,'127.0.0.1',()=>console.log('Skyclasp booth: http://127.0.0.1:'+port+'/skyclasp/'));
