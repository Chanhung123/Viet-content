// Chuyển bài viết gọn (.md, xem ../tham-khao/khung-bai.md) thành:
//   1. <thư mục bài>/<duong_dan>.html : bản cho Google Docs (có THÔNG TIN DÀN Ý + H1)
//   2. <kho Badminton>/noi-dung/tin-tuc/<ngay>-<duong_dan>.json : bản đăng web (bỏ dàn ý, bỏ H1, tự có mục lục, FAQ, khung nguồn)
// Cách chạy: node lam-bai.js <file-bai.md> [--web <thư mục kho Badminton>] [--chi-docs]
// Không ghi --web thì dùng Desktop\Badminton. Bài đã có trên web thì giữ nguyên giá trị "an" cũ, bài mới thì "an": true (nháp).
const fs = require('fs'), path = require('path'), os = require('os');

const args = process.argv.slice(2);
const fileBai = args.find(a => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--web');
if (!fileBai) { console.log('Cách chạy: node lam-bai.js <file-bai.md> [--web <kho Badminton>] [--chi-docs]'); process.exit(1); }
const iWeb = args.indexOf('--web');
const khoWeb = iWeb >= 0 ? args[iWeb + 1] : path.join(os.homedir(), 'Desktop', 'Badminton');
const chiDocs = args.includes('--chi-docs');

let nguon = fs.readFileSync(fileBai, 'utf8').replace(/\r\n/g, '\n').replace(/^﻿/, '');

// ---------- Thông tin đầu bài ----------
const tt = {};
const m0 = nguon.match(/^---\n([\s\S]*?)\n---\n/);
if (!m0) { console.log('Thiếu khối thông tin --- ở đầu bài'); process.exit(1); }
for (const d of m0[1].split('\n')) { const k = d.indexOf(':'); if (k > 0) tt[d.slice(0, k).trim()] = d.slice(k + 1).trim(); }
nguon = nguon.slice(m0[0].length);
for (const k of ['tieu_de', 'duong_dan', 'ngay', 'tom_tat']) if (!tt[k]) { console.log('Thiếu "' + k + '" trong khối thông tin đầu bài'); process.exit(1); }

// Tách dàn ý (trước dòng "# ") và thân bài
const iH1 = nguon.search(/^# /m);
if (iH1 < 0) { console.log('Thiếu dòng H1 (bắt đầu bằng "# ")'); process.exit(1); }
const danY = nguon.slice(0, iH1);
const dongH1 = nguon.slice(iH1).split('\n')[0].slice(2).trim();
const than = nguon.slice(iH1).split('\n').slice(1).join('\n');

// ---------- Kiểu dáng đã được người dùng duyệt ----------
const TH = 'border:1px solid #a9c99c;padding:10px 12px;vertical-align:middle;text-align:center;line-height:1.5;background:#d9ead3;font-weight:700';
const TD = 'border:1px solid #dfe4ea;padding:10px 12px;vertical-align:middle;text-align:center;line-height:1.5';
const CAP = 'font-size:15px;color:#555';

const boDau = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
const slug = t => { const w = boDau(t.replace(/<[^>]*>/g, '')).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' '); let o = ''; for (const x of w) { if ((o + '-' + x).length > 32 && o) break; o = o ? o + '-' + x : x } return o };
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function noiDong(t) {
  return t
    .replace(/\[\[(.+?)\]\]/g, '<span style="background-color:#fff2cc">[$1]</span>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<i>$2</i>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, chu, url) => /^https?:/.test(url)
      ? `<a href="${url}" target="_blank" rel="noopener">${chu}</a>` : `<a href="${url}">${chu}</a>`);
}

// che: 'web' hoặc 'docs'
function dung(md, che) {
  const dong = md.split('\n'); const ra = []; let i = 0;
  let trongFaq = false, soFaq = 0;
  const laDacBiet = d => /^(#{2,3} |- |\d+\. |\||!anh |!video |::: |<)/.test(d) || d.trim() === '';
  while (i < dong.length) {
    const d = dong[i];
    if (!d.trim()) { i++; continue; }
    // Tiêu đề
    let m = d.match(/^(#{2,3}) (.+)$/);
    if (m) {
      const cap = m[1].length, chu = noiDong(m[2].trim());
      if (cap === 2 && /^thắc mắc thường gặp$/i.test(m[2].trim())) {
        trongFaq = true;
        ra.push(che === 'web' ? '<h2 class="faq-title" id="thac-mac-thuong-gap">Thắc mắc thường gặp</h2>\n<div class="faq-list">' : '<h2>Thắc mắc thường gặp</h2>');
        i++; continue;
      }
      if (trongFaq && cap === 2) { if (che === 'web') ra.push('</div>'); trongFaq = false; }
      if (trongFaq && cap === 3) {
        soFaq++; const cauHoi = `${soFaq}. ${chu}`; i++;
        const tl = []; while (i < dong.length && !/^#{2,3} /.test(dong[i])) tl.push(dong[i++]);
        const traLoi = dung(tl.join('\n'), che);
        ra.push(che === 'web' ? `<details class="faq-item"><summary><h3>${cauHoi}</h3></summary><div class="faq-answer">${traLoi.replace(/\n\n/g, '')}</div></details>` : `<h3>${cauHoi}</h3>\n${traLoi}`);
        continue;
      }
      ra.push(che === 'web' ? `<h${cap} id="${slug(chu)}">${chu}</h${cap}>` : `<h${cap}>${chu}</h${cap}>`);
      i++; continue;
    }
    // Danh sách
    if (/^(- |\d+\. )/.test(d)) {
      const so = /^\d+\. /.test(d), the = so ? 'ol' : 'ul', muc = [];
      while (i < dong.length && (so ? /^\d+\. /.test(dong[i]) : /^- /.test(dong[i]))) muc.push(dong[i++].replace(/^(- |\d+\. )/, ''));
      ra.push(`<${the}>\n` + muc.map(x => `<li>${noiDong(x)}</li>`).join('\n') + `\n</${the}>`); continue;
    }
    // Bảng: hàng 1 tiêu đề, hàng 2 là % độ rộng cột (|28|20|...|) hoặc |---|---|. "Chữ // phụ" trong ô tiêu đề: phần sau // xuống dòng, chữ nhỏ.
    if (/^\|/.test(d)) {
      const hang = []; while (i < dong.length && /^\|/.test(dong[i])) hang.push(dong[i++].trim().replace(/^\||\|$/g, '').split('|').map(x => x.trim()));
      const dau = hang[0], rong = hang[1] || [], soCot = dau.length;
      const pt = rong.every(x => /^\d+%?$/.test(x)) && rong.length === soCot ? rong.map(x => parseInt(x)) : Array(soCot).fill(Math.round(100 / soCot));
      const minW = soCot >= 4 ? 'min-width:520px;' : '';
      let h = `<div style="overflow-x:auto;margin:0 0 1.2em"><table style="display:table;width:100%;${minW}table-layout:fixed;border-collapse:collapse;margin:0;font-size:15px"><colgroup>${pt.map(p => `<col style="width:${p}%">`).join('')}</colgroup><thead><tr>`;
      h += dau.map(o => { const [chinh, phu] = o.split('//').map(s => s.trim()); return `<th style="${TH}">${noiDong(chinh)}${phu ? `<br><span style="font-size:13px;font-weight:400;color:#4a5a4a">${noiDong(phu)}</span>` : ''}</th>`; }).join('');
      h += '</tr></thead><tbody>' + hang.slice(2).map(r => '<tr>' + r.map(o => `<td style="${TD}">${noiDong(o)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
      ra.push(h); continue;
    }
    // Ảnh: !anh đường dẫn | alt | chú thích | ghi công (tùy) | rộng tối đa px (tùy)
    if (/^!anh /.test(d)) {
      const [src, alt, cap, cong, rong] = d.slice(5).split('|').map(x => (x || '').trim());
      const s = che === 'web' ? src : path.basename(src).replace(/\?.*$/, '');
      const st = rong ? ` style="max-width:${rong}px;width:100%;height:auto"` : '';
      ra.push(`<figure style="margin:1.2em 0;text-align:center"><img src="${s}" alt="${esc(alt || cap)}" loading="lazy"${st}><figcaption style="${CAP}"><i>${noiDong(cap || alt)}</i>${cong ? `<br><span style="font-size:13px">${noiDong(cong)}</span>` : ''}</figcaption></figure>`);
      i++; continue;
    }
    // Video: !video đường dẫn .mp4 | mô tả (aria-label) | chú thích. Ảnh đại diện = cùng tên .jpg
    if (/^!video /.test(d)) {
      const [src, moTa, cap] = d.slice(7).split('|').map(x => (x || '').trim());
      const poster = src.replace(/\.mp4/, '.jpg');
      if (che === 'web') ra.push(`<figure style="margin:1.2em 0;text-align:center"><video data-src="${src}" poster="${poster}" muted loop playsinline preload="none" width="960" height="1380" aria-label="${esc(moTa)}" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto;border-radius:14px;background:#10263c;cursor:pointer" title="Chạm để dừng hoặc chạy tiếp"></video><figcaption style="${CAP}"><i>${noiDong(cap || moTa)}</i></figcaption></figure>`);
      else ra.push(`<figure style="margin:1.2em 0;text-align:center"><img src="${path.basename(poster).replace(/\?.*$/, '')}" alt="${esc(moTa)}"><figcaption style="${CAP}"><i>[Video ${path.basename(src).replace(/\?.*$/, '')}] ${noiDong(cap || moTa)}</i></figcaption></figure>`);
      i++; continue;
    }
    // Khối nguồn: ::: nguon ... ::: (mỗi dòng một link dạng [Tên](url), có thể có "- " đầu dòng)
    if (/^::: nguon/.test(d)) {
      i++; const links = [];
      while (i < dong.length && !/^:::/.test(dong[i])) { const x = dong[i++].replace(/^- /, '').trim(); if (x) links.push(`<p>${noiDong(x)}</p>`); }
      i++;
      ra.push(che === 'web' ? `<div class="news-sources"><p class="news-sources-title">Nguồn tham khảo</p>${links.join('')}</div>` : `<p><i>Nguồn tham khảo:</i></p>\n${links.join('\n')}`);
      continue;
    }
    // HTML viết sẵn: giữ nguyên
    if (/^</.test(d)) { const k = []; while (i < dong.length && dong[i].trim()) k.push(dong[i++]); ra.push(k.join('\n')); continue; }
    // Đoạn văn: các dòng liền nhau
    const doan = []; while (i < dong.length && !laDacBiet(dong[i])) doan.push(dong[i++].trim());
    if (!doan.length) { ra.push(noiDong(dong[i++])); continue; }
    ra.push(`<p>${noiDong(doan.join(' '))}</p>`);
  }
  if (trongFaq && che === 'web') ra.push('</div>');
  return ra.join('\n\n');
}

// Mục lục từ các h2, h3 (bỏ câu hỏi FAQ)
function mucLuc(html, che) {
  const muc = []; let faq = false;
  html.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/g, (m, t, a, txt) => {
    if (/^Thắc mắc thường gặp$/.test(txt)) { faq = true; muc.push({ t: 'h2', id: 'thac-mac-thuong-gap', txt }); return; }
    if (faq) return; muc.push({ t, id: slug(txt), txt });
  });
  let h = che === 'web' ? '<details class="news-toc" open><summary>Mục lục bài viết</summary><ol>' : '<p><b>Mục lục bài viết</b></p><ol>';
  let mo = false;
  muc.forEach((m, i) => {
    const a = che === 'web' ? `<a href="#${m.id}">${m.txt}</a>` : m.txt;
    if (m.t === 'h2') { if (mo) { h += '</ol></li>'; mo = false } else if (i) h += '</li>'; h += '<li>' + a }
    else { if (!mo) { h += '<ol>'; mo = true } h += '<li>' + a + '</li>' }
  });
  h += (mo ? '</ol></li>' : '</li>') + '</ol>' + (che === 'web' ? '</details>' : '');
  return h;
}
const chenMucLuc = (html, che) => { const i = html.indexOf('<h2'); return i < 0 ? html : html.slice(0, i) + mucLuc(html, che) + '\n\n' + html.slice(i); };

// ---------- Bản Google Docs ----------
const thanDocs = chenMucLuc(dung(than, 'docs'), 'docs');
// Tiêu đề, meta, đường dẫn lấy từ khối --- đầu bài (dàn ý không chép lại)
const soKyTu = t => [...t].length;
const dauDocs = [
  `<p><b>Tiêu đề SEO và H1 (${soKyTu(tt.tieu_de)} ký tự, nên dưới 60):</b> ${noiDong(tt.tieu_de)}</p>`,
  `<p><b>Meta description (${soKyTu(tt.tom_tat)} ký tự, nên 150 đến 160):</b> ${noiDong(tt.tom_tat)}</p>`,
  `<p><b>Đường dẫn:</b> /tin-tuc/${tt.duong_dan}/${tt.chu_de ? ` · <b>Chủ đề:</b> ${tt.chu_de}` : ''}</p>`
].join('\n');
const docs = `<html>\n<head><meta charset="utf-8"><title>${esc(tt.tieu_de)}</title></head>\n<body>\n\n<p><b>THÔNG TIN DÀN Ý (dành cho biên tập, xóa phần này trước khi đăng)</b></p>\n\n${dauDocs}\n\n${dung(danY, 'docs')}\n\n<hr>\n\n<h1>${noiDong(dongH1)}</h1>\n\n${thanDocs}\n\n</body>\n</html>\n`;
const fileDocs = path.join(path.dirname(path.resolve(fileBai)), tt.duong_dan + '.html');
fs.writeFileSync(fileDocs, docs);
console.log('Đã ghi bản Docs: ' + fileDocs);

// ---------- Bản web ----------
if (!chiDocs) {
  let noiDung = chenMucLuc(dung(than, 'web'), 'web');
  if (tt.ghi_cong_bia) noiDung = `<p class="cover-credit">${noiDong(tt.ghi_cong_bia)}</p>\n\n` + noiDung;
  const fileWeb = path.join(khoWeb, 'noi-dung', 'tin-tuc', `${tt.ngay}-${tt.duong_dan}.json`);
  // Đổi "ngay" của bài đã đăng sẽ tạo file JSON thứ hai (web hiện 2 bài trùng): báo ngay
  try { const trung = fs.readdirSync(path.dirname(fileWeb)).filter(f => f.endsWith('-' + tt.duong_dan + '.json') && /^\d{4}-\d{2}-\d{2}-/.test(f) && f.slice(11) === tt.duong_dan + '.json' && f !== path.basename(fileWeb)); if (trung.length) console.log('CẢNH BÁO: đã có bài cùng đường dẫn nhưng khác ngày: ' + trung.join(', ') + '. Sửa "ngay" cho khớp, hoặc xóa file cũ, kẻo web có 2 bài trùng.'); } catch (e) { }
  let an = true, chuDe = [], ngaySua = tt.ngay_sua || '';
  if (fs.existsSync(fileWeb)) { try { const cu = JSON.parse(fs.readFileSync(fileWeb, 'utf8')); an = cu.an; chuDe = cu.chu_de || []; ngaySua = ngaySua || cu.ngay_sua || ''; } catch (e) { } }
  // Chủ đề: ghi "chu_de: dung-cu, nguoi-moi" ở khối thông tin đầu bài; không ghi thì giữ chủ đề đã chọn trên Pages CMS
  if (tt.chu_de) chuDe = tt.chu_de.split(',').map(x => x.trim()).filter(Boolean);
  const bai = { tieu_de: tt.tieu_de, ngay: tt.ngay, ...(ngaySua ? { ngay_sua: ngaySua } : {}), an, chu_de: chuDe, tom_tat: tt.tom_tat, anh_bia: tt.anh_bia || '', noi_dung: noiDung };
  fs.writeFileSync(fileWeb, JSON.stringify(bai, null, 2) + '\n');
  console.log('Đã ghi bản web: ' + fileWeb + (an ? ' (nháp, "an": true)' : ' (đang công khai)') + (chuDe.length ? ', chủ đề: ' + chuDe.join(', ') : ', CHƯA CHỌN CHỦ ĐỀ'));
  // Kiểm tra nhanh: link mục lục trỏ đúng id
  const ids = new Set([...noiDung.matchAll(/id="([^"]+)"/g)].map(x => x[1]));
  const hong = [...noiDung.matchAll(/href="#([^"]+)"/g)].map(x => x[1]).filter(x => !ids.has(x));
  console.log(hong.length ? 'CẢNH BÁO link mục lục hỏng: ' + hong.join(', ') : 'Mục lục: mọi link đều đúng.');
}

// Đếm ký tự tiêu đề SEO và meta
console.log(`Tiêu đề web: ${[...tt.tieu_de].length} ký tự. Meta (tom_tat): ${[...tt.tom_tat].length} ký tự (nên 150 đến 160).`);
