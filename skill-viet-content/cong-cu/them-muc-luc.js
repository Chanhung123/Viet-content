const fs=require('fs');const f=process.argv[2];const b=JSON.parse(fs.readFileSync(f,'utf8'));let s=b.noi_dung;
if(s.includes('news-toc')){console.log('da co muc luc');process.exit(0)}
const boDau=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D');
const slug=t=>{const w=boDau(t.replace(/<[^>]*>/g,'')).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().split(' ');let o='';for(const x of w){if((o+'-'+x).length>32&&o)break;o=o?o+'-'+x:x}return o};
const muc=[];let trongFaq=false;
s=s.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/g,(m,t,a,txt)=>{
  if(a.includes('faq-title')){trongFaq=true;const id='thac-mac-thuong-gap';muc.push({t:'h2',id,txt});return `<${t}${a} id="${id}">${txt}</${t}>`}
  if(trongFaq||/id=/.test(a))return m;
  const id=slug(txt);muc.push({t,id,txt});return `<${t}${a} id="${id}">${txt}</${t}>`});
let html='<details class="news-toc" open><summary>Mục lục bài viết</summary><ol>';let mo=false;
muc.forEach((m,i)=>{const a=`<a href="#${m.id}">${m.txt}</a>`;
  if(m.t==='h2'){if(mo){html+='</ol></li>';mo=false}else if(i)html+='</li>';html+='<li>'+a}
  else{if(!mo){html+='<ol>';mo=true}html+='<li>'+a+'</li>'}});
html+=(mo?'</ol></li>':'</li>')+'</ol></details>';
const i=s.indexOf('<h2');s=s.slice(0,i)+html+'\n\n'+s.slice(i);b.noi_dung=s;
fs.writeFileSync(f,JSON.stringify(b,null,2)+'\n');console.log(html.replace(/></g,'>\n<'));
