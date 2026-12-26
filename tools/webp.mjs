/* 큰 PNG 를 가벼운 WebP 로 — 빌드가 끝난 dist 에서만 일한다 (2026-12-26)
 *  · 원본 PNG 와 주소는 그대로 두고, 글 안의 <img> 를 <picture> 로 감싸 WebP 를 먼저 보여 준다. og:image·검색용 주소는 PNG 그대로
 *  · cwebp(우분투 패키지 webp)로 바꾼다. 없거나 실패하면 그 그림은 PNG 로 두고 배포는 계속한다
 *  · 쓰기: node tools/webp.mjs          바꾸고 HTML 고치기
 *          node tools/webp.mjs --html   이미 있는 .webp 만 써서 HTML 고치기(시험용) */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';

const DIST = path.join(import.meta.dirname, '..', 'dist');
const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');
const MIN = 60 * 1024;      /* 이보다 작은 그림은 바꿔도 얻는 게 적다 */
const all = fs.readdirSync(DIST, { recursive: true, withFileTypes: true }).filter((d) => d.isFile()).map((d) => path.join(d.parentPath, d.name));
const webpOf = (f) => f.replace(/\.png$/i, '.webp');

const run = (a, b) => new Promise((ok) => {
  const p = spawn('cwebp', ['-quiet', '-q', '82', a, '-o', b], { stdio: 'ignore' });
  p.on('error', () => ok(false)); p.on('close', (c) => ok(c === 0));
});
let made = 0, from = 0, to = 0;
if (!process.argv.includes('--html')) {
  const jobs = all.filter((f) => /\.png$/i.test(f) && fs.statSync(f).size > MIN && !fs.existsSync(webpOf(f)));
  await Promise.all(Array.from({ length: Math.max(2, os.availableParallelism()) }, async () => {
    for (let f; (f = jobs.pop());) {
      const o = webpOf(f), good = await run(f, o), a = fs.statSync(f).size, b = good && fs.existsSync(o) ? fs.statSync(o).size : 0;
      if (!b || b > a * 0.8) { fs.rmSync(o, { force: true }); continue; }
      made++; from += a; to += b;
    }
  }));
}

/* PNG 머리말에서 가로·세로 */
const dims = new Map();
const size = (f) => {
  if (!dims.has(f)) { const h = Buffer.alloc(24), fd = fs.openSync(f, 'r'); fs.readSync(fd, h, 0, 24, 0); fs.closeSync(fd); dims.set(f, h.toString('latin1', 1, 4) === 'PNG' ? [h.readUInt32BE(16), h.readUInt32BE(20)] : null); }
  return dims.get(f);
};
const fileOf = (u) => {
  if (!u.startsWith(BASE + '/') || u.startsWith('//')) return null;
  let f; try { f = path.join(DIST, decodeURIComponent(u.slice(BASE.length).split(/[?#]/)[0])); } catch { return null; }
  return /\.png$/i.test(f) && fs.existsSync(f) ? f : null;
};
const hasWebp = (u) => { const f = fileOf(u); return f && fs.existsSync(webpOf(f)); };
let pages = 0, imgs = 0;
for (const f of all.filter((x) => x.endsWith('.html'))) {
  const s = fs.readFileSync(f, 'utf8');
  const t = s.replace(/<img\b[^>]*>/g, (tag, at) => {
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1], file = src && fileOf(src);
    if (!file) return tag;
    const wh = !/\s(width|height)=/.test(tag) && size(file);
    const img = wh ? tag.replace(/<img\b/, `<img width="${wh[0]}" height="${wh[1]}"`) : tag;
    if (!hasWebp(src) || /<picture>\s*(<source[^>]*>\s*)*$/.test(s.slice(Math.max(0, at - 600), at))) return img;
    const set = tag.match(/\ssrcset="([^"]+)"/)?.[1], sizes = tag.match(/\ssizes="[^"]*"/)?.[0] || '';
    const list = set ? set.split(/,\s+/).map((x) => { const [u, d = ''] = x.trim().split(/\s+/); return `${hasWebp(u) ? webpOf(u) : u}${d ? ' ' + d : ''}`; }) : [webpOf(src)];
    /* 작은 크기에 WebP 가 없으면 섞어 쓰게 되니 type 은 모두 WebP 일 때만 적는다 */
    const pure = list.every((x) => /\.webp(\s|$)/.test(x));
    imgs++;
    return `<picture><source${pure ? ' type="image/webp"' : ''} srcset="${list.join(', ')}"${sizes}>${img}</picture>`;
  });
  if (t !== s) { fs.writeFileSync(f, t); pages++; }
}
const mb = (n) => (n / 1048576).toFixed(1) + 'MB';
console.log(`WebP ${made}장 (${mb(from)} → ${mb(to)}), 글 ${pages}쪽의 그림 ${imgs}장에 적용`);
