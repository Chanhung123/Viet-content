// May chu nho tren may: phuc vu trang ve video va nhan file video tra ve de luu
import http from 'http';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { fileURLToPath } from 'url';
const ROOT = path.dirname(fileURLToPath(import.meta.url));
// Font lay tu kho web Badminton tren Desktop (chay duoc ca may nha va may cong ty)
const FONTS = path.join(os.homedir(), 'Desktop', 'Badminton', 'site', 'fonts');
const OUT = path.join(ROOT, 'out');
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.png': 'image/png', '.jpg': 'image/jpeg' };
http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (req.method === 'POST' && url.startsWith('/save/')) {
    const name = path.basename(url.slice(6));
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => {
      const buf = Buffer.concat(chunks);
      fs.writeFileSync(path.join(OUT, name), buf);
      console.log('Da luu', name, Math.round(buf.length / 1024), 'KB');
      res.end('ok');
    });
    return;
  }
  let file;
  if (url.startsWith('/fonts/')) file = path.join(FONTS, path.basename(url));
  else if (url === '/lib/mp4-muxer.mjs') file = path.join(ROOT, 'node_modules/mp4-muxer/build/mp4-muxer.mjs');
  else if (url.startsWith('/out/')) file = path.join(OUT, path.basename(url));
  else file = path.join(ROOT, url === '/' ? 'lam-video.html' : path.basename(url));
  fs.readFile(file, (err, data) => {
    if (err) { res.statusCode = 404; return res.end('khong thay'); }
    res.setHeader('Content-Type', TYPES[path.extname(file)] || 'application/octet-stream');
    res.setHeader('Cache-Control', 'no-store');
    res.end(data);
  });
}).listen(8090, () => console.log('San sang tai http://localhost:8090'));
