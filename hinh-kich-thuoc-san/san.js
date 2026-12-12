// Vẽ sân cầu lông nằm ngang. x0,y0 góc trên trái, s = px mỗi mét
const W=6.10,L=13.40,AL=0.46,SS=1.98,LS=0.76;
function san(x0,y0,s,opt={}){
  const X=m=>x0+m*s,Y=m=>y0+m*s,lw=Math.max(2,0.04*s);
  let g=`<rect x="${X(0)}" y="${Y(0)}" width="${L*s}" height="${W*s}" fill="${opt.nen||'#418d49'}"/>`;
  if(opt.to) g+=opt.to(X,Y);
  const ln=(a,b,c,d)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#fff" stroke-width="${lw}"/>`;
  g+=`<rect x="${X(0)}" y="${Y(0)}" width="${L*s}" height="${W*s}" fill="none" stroke="#fff" stroke-width="${lw}"/>`;
  g+=ln(X(0),Y(AL),X(L),Y(AL))+ln(X(0),Y(W-AL),X(L),Y(W-AL));
  g+=ln(X(L/2-SS),Y(0),X(L/2-SS),Y(W))+ln(X(L/2+SS),Y(0),X(L/2+SS),Y(W));
  g+=ln(X(LS),Y(0),X(LS),Y(W))+ln(X(L-LS),Y(0),X(L-LS),Y(W));
  g+=ln(X(0),Y(W/2),X(L/2-SS),Y(W/2))+ln(X(L/2+SS),Y(W/2),X(L),Y(W/2));
  g+=`<line x1="${X(L/2)}" y1="${Y(-0.25)}" x2="${X(L/2)}" y2="${Y(W+0.25)}" stroke="#142B42" stroke-width="${lw*2.2}"/>`;
  g+=`<circle cx="${X(L/2)}" cy="${Y(0)}" r="${lw*2.5}" fill="#142B42"/><circle cx="${X(L/2)}" cy="${Y(W)}" r="${lw*2.5}" fill="#142B42"/>`;
  return g;
}
// Mũi tên đo kích thước
function kt(x1,y1,x2,y2,chu,o={}){
  const c=o.mau||'#142B42',fs=o.fs||22;
  let g=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2" marker-start="url(#m)" marker-end="url(#m)"/>`;
  const mx=(x1+x2)/2,my=(y1+y2)/2,doc=x1===x2;
  const tx=doc?mx+(o.dx??-10):mx,ty=doc?my+fs*0.35:my+(o.dy??-10);
  g+=`<text x="${tx}" y="${ty}" font-size="${fs}" font-weight="700" fill="${c}" text-anchor="${doc?(o.dx>0?'start':'end'):'middle'}">${chu}</text>`;
  return g;
}
const DEFS=`<defs><marker id="m" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,5 L10,0 L10,10 z" transform="rotate(180 5 5)" fill="#142B42"/></marker></defs>`;
