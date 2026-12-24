// Nhung anh va kieu chu vao ban xem. Chay lai sau moi lan dung bai.
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'bai-moi-vot-cau-long-cho-nguoi-moi.html');
const img=path.join(__dirname,'../../../../Badminton/site/img/tin-tuc');let h=fs.readFileSync(f,'utf8'),n=0;
h=h.replace(/src="(?!data:)(?:[^"]*\/)?([^"\/?]+)[^"\/]*"/g,(m,x)=>{n++;return 'src="data:image/'+(x.endsWith('png')?'png':'jpeg')+';base64,'+fs.readFileSync(path.join(img,x)).toString('base64')+'"'});
if(!h.includes('max-width:720px'))h=h.replace(/<head>/,'<head><meta name="viewport" content="width=device-width"><style>body{max-width:720px;margin:24px auto;padding:0 16px;font:17px/1.65 Arial,sans-serif;color:#222}img{max-width:100%;height:auto}table{width:100%;font-size:15px}td{overflow-wrap:anywhere}h2{margin-top:36px}</style>');
fs.writeFileSync(f,h);console.log('anh da nhung:',n);
