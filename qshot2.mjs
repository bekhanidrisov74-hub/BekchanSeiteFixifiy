import { chromium } from 'playwright';
import http from 'http'; import fs from 'fs'; import path from 'path';
const root = 'C:/Users/gesch/Downloads/We Made it/dist';
const mime = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
const srv = http.createServer((req,res)=>{ try { let f = path.join(root, decodeURIComponent(req.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f,'index.html'); if(!fs.existsSync(f)){res.writeHead(404);res.end();return;} res.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'}); res.end(fs.readFileSync(f)); } catch(e){ res.writeHead(500); res.end(); } });
await new Promise(r=>srv.listen(4202,r));
const b = await chromium.launch();
const out = 'C:/Users/gesch/AppData/Local/Temp/claude/C--Users-gesch-Downloads-We-Made-it/b06c180e-e655-4e9b-9d7f-e4b85cfbae09/scratchpad/';
for (const [w,h,name] of [[1440,900,'q-full-1440.png'],[375,812,'q-full-375.png']]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto('http://localhost:4202/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2500);
  const box = await p.locator('#qualitaet').boundingBox();
  console.log(w, JSON.stringify(box));
  await p.screenshot({ path: out+name, clip: { x: 0, y: Math.max(0, box.y - 120), width: w, height: box.height + 500 }, fullPage: true });
  await p.close();
}
await b.close(); srv.close();
