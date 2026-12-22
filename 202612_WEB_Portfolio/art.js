// Palette and the planet drawings. Each drawing is centred on 0,0 and roughly fits a radius of 100.
const C={red:'#e2381c',ink:'#1d1226',paper:'#fff8f1',blue:'#2347e8',navy:'#1a2fa8',yellow:'#ffc929',gold:'#f29a12',pink:'#ffadcb',rose:'#f47aa8',mint:'#79dcb9',jade:'#2fa98a',sky:'#9ad7ff',lilac:'#cbb8ff',plum:'#8d6df0',berry:'#c8143f'};
const TAU=Math.PI*2;
const disc=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
const box=(c,x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const poly=(c,p,f)=>{c.fillStyle=f;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
const line=(c,p,s,w,dash=[])=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.setLineDash(dash);c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.setLineDash([])};
const ring=(c,x,y,r,s,w,a=0,b=TAU)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap='round';c.beginPath();c.arc(x,y,r,a,b);c.stroke()};
// a globe: body, art clipped to it, then a shadow crescent on the lower right
const globe=(c,r,f,shade,art,x=0,y=0)=>{c.save();c.translate(x,y);disc(c,0,0,r,f);c.beginPath();c.arc(0,0,r,0,TAU);c.clip();art&&art();c.fillStyle=shade;c.beginPath();c.arc(0,0,r+2,0,TAU);c.arc(-r*.28,-r*.28,r*1.08,0,TAU,true);c.fill('evenodd');c.restore()};
const eyes=(c,x,y,s,t=0)=>{const b=t%4>3.85?.15:1;for(const d of[-1,1]){c.save();c.translate(x+d*s,y);c.scale(1,b);disc(c,0,0,s*.42,C.ink);disc(c,s*.13,-s*.14,s*.14,C.paper);c.restore()}};
const heart=(c,s)=>{c.beginPath();c.moveTo(0,s*.95);c.bezierCurveTo(-s*1.7,-s*.1,-s*.95,-s*1.25,0,-s*.5);c.bezierCurveTo(s*.95,-s*1.25,s*1.7,-s*.1,0,s*.95);c.closePath()};

const ART={
 home(c,t){
  line(c,[[0,-90],[0,-112]],C.ink,7);c.save();c.translate(0,-118);c.rotate(-.5+Math.sin(t*.7)*.25);c.fillStyle=C.paper;c.beginPath();c.arc(0,-6,26,0,Math.PI);c.fill();line(c,[[0,-6],[0,-24]],C.ink,4);disc(c,0,-26,5,C.yellow);c.restore();
  globe(c,92,C.blue,C.navy,()=>{c.fillStyle=C.yellow;c.beginPath();c.moveTo(-70,-70);c.bezierCurveTo(-20,-95,40,-80,30,-48);c.bezierCurveTo(24,-22,-8,-30,-14,-4);c.bezierCurveTo(-22,28,-62,18,-74,-8);c.fill();c.beginPath();c.ellipse(46,44,30,20,-.5,0,TAU);c.fill();c.beginPath();c.ellipse(-26,66,24,11,.2,0,TAU);c.fill()});
  disc(c,8,-42,9,C.red);disc(c,8,-42,3.5,C.paper)},
 pocket(c,t){
  c.save();c.rotate(Math.sin(t*.5)*.08);
  for(const d of[-1,1]){c.save();c.scale(d,1);line(c,[[55,0],[70,0]],C.ink,8);box(c,68,-34,40,68,5,C.blue);for(let i=0;i<3;i++)line(c,[[70,-12+i*0+i*22-10],[106,-22+i*22]],C.sky,2);line(c,[[88,-32],[88,32]],C.sky,2);c.restore()}
  line(c,[[20,-62],[40,-106]],C.ink,6);disc(c,41,-108,8,C.yellow);
  poly(c,[[0,-72],[62,-38],[0,-4],[-62,-38]],C.paper);poly(c,[[-62,-38],[0,-4],[0,70],[-62,36]],C.mint);poly(c,[[62,-38],[0,-4],[0,70],[62,36]],C.jade);
  c.save();c.transform(1,.55,0,1,-31,18);eyes(c,0,0,14,t);line(c,[[-7,16],[0,20],[7,16]],C.ink,4);c.restore();
  poly(c,[[12,4],[52,-18],[52,22],[12,44]],C.ink);poly(c,[[18,9],[46,-7],[46,17],[18,33]],C.yellow);c.restore()},
 match(c,t){
  const b=Math.sin(t*1.6)*3;
  globe(c,58,C.pink,C.rose,null,-42,b);globe(c,58,C.yellow,C.gold,null,42,-b);
  c.save();c.beginPath();c.arc(-42,b,58,0,TAU);c.clip();disc(c,42,-b,58,C.paper);c.restore();
  eyes(c,-62,b-8,12,t);eyes(c,62,-b-8,12,t+1);line(c,[[-70,b+16],[-60,b+22],[-50,b+16]],C.ink,5);line(c,[[50,16-b],[60,22-b],[70,16-b]],C.ink,5);
  line(c,[[-10,2],[-2,10],[12,-8]],C.ink,7)},
 quantum(c,t){
  const p=[];for(let i=0;i<=30;i++)p.push([-62+i*4.13,Math.sin(i*.65+t*5)*15]);line(c,p,C.paper,8);
  const side=(x,f,s)=>globe(c,44,f,s,()=>{c.save();c.rotate(t*.8);for(let i=-3;i<4;i++)box(c,-60,i*20-4,120,8,0,C.ink);c.restore()},x,0);
  side(-66,C.yellow,C.gold);side(66,C.yellow,C.gold);disc(c,0,0,11,C.ink);disc(c,0,0,5,C.yellow)},
 earth(c,t){
  const s=Math.sin(t*.6)*22;
  globe(c,88,C.sky,'#5aa9e0',()=>{c.fillStyle=C.jade;c.beginPath();c.moveTo(-95,-40);c.bezierCurveTo(-40,-70,0,-10,40,-50);c.bezierCurveTo(70,-70,100,-20,100,-20);c.lineTo(100,60);c.bezierCurveTo(40,20,-20,80,-95,40);c.fill();for(let i=0;i<4;i++)box(c,-30+i*17,-18+i%2*12,12,12,2,C.yellow);
   c.save();c.beginPath();c.rect(s,-100,200,200);c.clip();c.globalAlpha=.86;box(c,-100,-100,200,200,0,C.paper);c.globalAlpha=1;for(let i=-4;i<5;i++)line(c,[[-100,i*22+6],[100,i*22]],C.sky,6);c.restore()});
  line(c,[[s,-98],[s,98]],C.ink,6);disc(c,s,0,13,C.ink);disc(c,s,0,6,C.yellow)},
 radio(c,t){
  globe(c,70,'#ff8a1f','#d9600a',()=>{for(let i=0;i<5;i++)ring(c,-60,70,30+i*26,C.ink,5)},0,20);
  line(c,[[-22,-44],[0,-100],[22,-44]],C.ink,7);line(c,[[-14,-64],[14,-64]],C.ink,5);
  const k=t*1.4%1;for(let i=0;i<3;i++){c.globalAlpha=(k*3|0)===i?1:.45;ring(c,0,-100,16+i*13,C.paper,6,-.75,.75);ring(c,0,-100,16+i*13,C.paper,6,Math.PI-.75,Math.PI+.75)}c.globalAlpha=1;disc(c,0,-100,8,C.yellow)},
 heart(c,t){
  const b=1+Math.max(0,Math.sin(t*7))**6*.09;c.save();c.scale(b,b);heart(c,84);c.fillStyle='#ff5f7e';c.fill();c.clip();c.save();c.translate(-22,-20);heart(c,84);c.restore();
  c.fillStyle=C.berry;c.beginPath();c.rect(-140,-120,280,240);c.save();c.translate(-16,-16);c.restore();c.arc(-24,-26,96,0,TAU,true);c.fill('evenodd');
  line(c,[[-100,0],[-46,0],[-32,-26],[-14,34],[4,-44],[20,14],[30,0],[110,0]],C.paper,9);c.restore()},
 cube(c,t){
  box(c,-62,-86,132,172,20,C.plum);box(c,-72,-86,130,172,20,C.lilac);box(c,-56,-66,98,132,10,C.ink);box(c,-50,-60,86,120,7,C.yellow);
  disc(c,-8,4,20,C.red);box(c,-32,24,50,36,14,C.red);disc(c,-15,2,3,C.ink);disc(c,0,2,3,C.ink);
  const d=30+Math.sin(t*.8)*26;c.globalAlpha=.55;box(c,-50+d,-60,Math.max(0,86-d),120,4,C.sky);c.globalAlpha=1;box(c,-50+d-4,-62,8,124,3,C.paper);
  line(c,[[-46,86],[-46,98]],C.ink,9);line(c,[[34,86],[34,98]],C.ink,9)},
 ai(c,t){
  globe(c,86,C.ink,'#0d0713',()=>{const A=[[-46,-34],[-46,4],[-46,42]],B=[[0,-48],[0,-15],[0,18],[0,51]],D=[46,2];let k=0;for(const a of A)for(const b of B)line(c,[a,b],(k++*7+(t*3|0))%5?'#59466b':C.yellow,3);for(const b of B)line(c,[b,D],(k++*3+(t*3|0))%4?'#59466b':C.yellow,3);A.forEach(a=>disc(c,...a,9,C.mint));B.forEach(a=>disc(c,...a,9,C.pink));disc(c,...D,17,C.yellow);eyes(c,D[0],D[1],6,t)});
  ring(c,0,0,87,C.paper,5)}
};
const icon=(id,px=46)=>{const n=document.createElement('canvas');n.width=n.height=px*2;n.setAttribute('aria-hidden','true');const c=n.getContext('2d');c.translate(px,px*1.06);c.scale(px/118,px/118);ART[id](c,1);return n};
