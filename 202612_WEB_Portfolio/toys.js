// One small game per planet. Each gets (root, win) and returns a function that stops it.
const el=(tag,props={},...kids)=>{const n=document.createElement(tag);for(const k in props)k in n?n[k]=props[k]:n.setAttribute(k,props[k]);n.append(...kids);return n};
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mix=(a,b,k)=>a+(b-a)*k,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const text=(c,s,x,y,size,f,align='center',font='"Familjen Grotesk",sans-serif',w=700)=>{c.fillStyle=f;c.font=`${w} ${size}px ${font}`;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)};
function stage(root,draw,label,cls=''){
  const cv=el('canvas',{className:cls,role:'img'});cv.setAttribute('aria-label',label);root.append(cv);
  const c=cv.getContext('2d');let w=0,h=0,id,last=performance.now();
  const fit=()=>{const d=Math.min(2,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0)};
  const ro=new ResizeObserver(fit);ro.observe(cv);fit();
  const tick=n=>{const dt=Math.min(.05,Math.max(0,(n-last)/1000));last=n;if(w){c.clearRect(0,0,w,h);draw(c,w,h,n/1000,dt)}id=requestAnimationFrame(tick)};id=requestAnimationFrame(tick);
  return{cv,stop(){cancelAnimationFrame(id);ro.disconnect()}}}
const range=(label,min,max,value,on,step=1)=>{const i=el('input',{type:'range',min,max,step,value});i.value=value;i.oninput=()=>on(+i.value);return el('label',{},label,i)};

const TOYS={
 /* tune through the four languages */
 home(root,win){
  const S=[['Cześć!','Polish',12],['Hello!','English',38],['¡Hola!','Spanish',64],['Bon dia!','Catalan',90]],heard=new Set();let f=25;
  const say=el('p',{className:'say',role:'status'},'Turn the dial. I answer in four languages.');
  const near=()=>S.reduce((a,b)=>Math.abs(b[2]-f)<Math.abs(a[2]-f)?b:a);
  const st=stage(root,(c,w,h,t)=>{const s=near(),q=clamp(1-Math.abs(s[2]-f)/9,0,1),y=h*.36;
   for(let k=0;k<3;k++){const p=[];for(let x=0;x<=w;x+=6){const e=Math.sin(x/w*Math.PI);p.push([x,y+e*(Math.sin(x*.02*(k+1)+t*3)*h*.2*q+(1-q)*(Math.sin(x*12.9+k*7+(t*14|0))*h*.16))])}line(c,p,[C.yellow,C.red,C.paper][k],k==1?10:5)}
   const glitch=[...s[0]].map((ch,i)=>q>.75||Math.sin(i*9+(t*9|0))<q*2-1?ch:'▚▞▓░#%'[(i*3+(t*9|0))%6]).join('');
   box(c,w/2-Math.min(w*.42,230),h*.6-44,Math.min(w*.84,460),92,24,C.paper);text(c,glitch,w/2,h*.6+4,Math.min(46,w*.1),C.ink,'center','"Dela Gothic One",sans-serif',400);
   S.forEach(s=>{const x=mix(30,w-30,s[2]/100);line(c,[[x,h-52],[x,h-34]],heard.has(s[1])?C.yellow:C.paper,6);text(c,s[1],clamp(x,42,w-42),h-16,15,C.paper)});
   const x=mix(30,w-30,f/100);poly(c,[[x-11,h-72],[x+11,h-72],[x,h-54]],C.yellow)},'Radio dial with four language stations');
  root.append(el('div',{className:'row'},range('Frequency',0,100,25,v=>{f=v;const s=near();if(Math.abs(s[2]-f)<3&&!heard.has(s[1])){heard.add(s[1]);say.textContent=`${s[1]} found. ${heard.size} of 4.`;if(heard.size==4){say.textContent='All four. Pick whichever you like for the interview.';win()}}})),say);
  return st.stop},

 /* pass data between satellites */
 pocket(root,win){
  let at='A',fly=null,ok=0,lost=0,A=[0,0],B=[0,0],link=false,down=false,a=2.4,b=.4;
  const say=el('p',{className:'say',role:'status'},'Satellite A has data but its own downlink is dead. Pass the data to B when the link lights up, then drop it on Barcelona.');
  const btn=el('button',{className:'solid'},'Send');
  const st=stage(root,(c,w,h,t,dt)=>{const m=Math.min(w,h),cx=w/2,cy=h*.54,R=m*.2;a+=dt*.62;b+=dt*.95;
   for(let i=0;i<40;i++)disc(c,Math.abs(Math.sin(i*12.9)*9999)%w,Math.abs(Math.sin(i*78.2)*9999)%h,i%3?1.5:2.5,C.mint);
   ring(c,cx,cy,R*1.62,'#5b4a66',3);ring(c,cx,cy,R*2.2,'#5b4a66',3);
   A=[cx+Math.cos(a)*R*2.2,cy+Math.sin(a)*R*2.2];B=[cx+Math.cos(b)*R*1.62,cy+Math.sin(b)*R*1.62];
   const G=[cx,cy-R-10],u=Math.hypot(A[0]-B[0],A[1]-B[1]);link=u<R*1.35;const g=Math.atan2(Math.sin(b+Math.PI/2),Math.cos(b+Math.PI/2));down=Math.abs(g)<.6;
   if(down){c.globalAlpha=at=='B'?.9:.25;poly(c,[G,[B[0]-14,B[1]],[B[0]+14,B[1]]],C.mint);c.globalAlpha=1}
   if(link)line(c,[A,B],at=='A'?C.yellow:'#7b6a86',7,[2,14]);
   globe(c,R,C.blue,C.navy,()=>{c.fillStyle=C.mint;c.beginPath();c.ellipse(-R*.1,-R*.6,R*.62,R*.34,.2,0,TAU);c.fill();c.beginPath();c.ellipse(R*.4,R*.45,R*.4,R*.25,-.5,0,TAU);c.fill()},cx,cy);
   line(c,[[cx,cy-R],G],C.paper,5);disc(c,...G,7,C.red);text(c,'Barcelona',cx,cy-R*.62,15,C.ink);
   for(const[p,n,f]of[[A,'A',C.pink],[B,'B',C.mint]]){c.save();c.translate(...p);box(c,-36,-9,72,18,3,C.blue);box(c,-15,-15,30,30,5,f);text(c,n,0,1,18,C.ink);c.restore()}
   if(fly){fly.k+=dt*(fly.miss?1.3:2.4);const to=fly.miss?[fly.from[0]+(fly.from[0]-cx)*.8,fly.from[1]+(fly.from[1]-cy)*.8]:fly.to=='B'?B:G,p=[mix(fly.from[0],to[0],fly.k),mix(fly.from[1],to[1],fly.k)];box(c,p[0]-11,p[1]-11,22,22,5,fly.miss?C.red:C.yellow);
    if(fly.k>=1){if(fly.miss){lost++;at='A';say.textContent=`Nobody was listening. Packet lost (${lost}). Wait for the dotted line.`}else if(fly.to=='B'){at='B';say.textContent='B has it. Now wait until B flies over the antenna.'}else{ok++;at='A';say.textContent=ok<3?`Delivered ${ok} of 3. Next one.`:'Three packets home. That is a satellite federation.';ok==3&&win()}fly=null}}
   else{const p=at=='A'?A:B;box(c,p[0]-11,p[1]-40,22,22,5,C.yellow)}
   btn.style.background=(at=='A'?link:down)?C.yellow:'';btn.style.color=(at=='A'?link:down)?C.ink:''},'Two satellites orbiting Earth');
  btn.onclick=()=>{if(fly)return;fly=at=='A'?{from:[...A],to:'B',k:0,miss:!link}:{from:[...B],to:'G',k:0,miss:!down}};
  root.append(el('div',{className:'row'},btn),say);return st.stop},

 /* matchmaking */
 match(root,win){
  const P=[['Watch crops from orbit','NewSpace'],['Know which hospital bed is free','IoT'],['Inspect a wind turbine without climbing it','Drones'],['Hear a machine fail before it does','AI'],['Keep patient files private','Cybersecurity']],R=[3,0,4,2,1];
  let pick=null,n=0;const say=el('p',{className:'say',role:'status'},'Tap a need, then the community that can solve it.');
  const g=el('div',{className:'pairs'});
  const click=(b,i,side)=>{if(b.classList.contains('ok'))return;if(!pick||pick.side==side){pick?.b.setAttribute('aria-pressed','false');pick={b,i,side};b.setAttribute('aria-pressed','true');return}
   const o=pick;pick=null;o.b.setAttribute('aria-pressed','false');if(o.i==i){[b,o.b].forEach(x=>x.classList.add('ok'));n++;say.textContent=n<5?`They are talking. ${n} of 5.`:'Five introductions made. Coffee is on the table.';n==5&&win()}else{b.classList.add('no');setTimeout(()=>b.classList.remove('no'),350);say.textContent='Polite handshake, no project. Try another one.'}};
  P.forEach((p,i)=>{const a=el('button',{},p[0]),b=el('button',{},P[R[i]][1]);a.onclick=()=>click(a,i,0);b.onclick=()=>click(b,R[i],1);g.append(a,b)});
  const st=stage(root,(c,w,h,t)=>{for(let i=0;i<5;i++){const x=w*(i+.5)/5,s=Math.min(1,w/620),joined=i<n;for(const d of[-1,1]){const px=x+d*(joined?20:36)*s,y=h*.6+Math.sin(t*(joined?6:2)+i+d)*(joined?7:3);disc(c,px,y+64*s,36*s,d<0?C.blue:C.red);disc(c,px,y,25*s,d<0?C.yellow:C.rose);c.save();c.translate(px,y);c.scale(s,s);eyes(c,-d*5,-3,7,t+i);line(c,joined?[[-8,9],[0,14],[8,9]]:[[-6,11],[6,11]],C.ink,3.5);c.restore()}if(joined){c.save();c.translate(x,h*.2+Math.sin(t*4+i)*4);heart(c,15*s);c.fillStyle=C.red;c.fill();c.restore()}}},'Five pairs of people waiting to be introduced','small');
  root.append(g,say,el('p',{},'The needs are examples. The communities are five of the six in the alliance.'));return st.stop},

 /* entanglement-based key exchange with a possible eavesdropper */
 quantum(root,win){
  let eve,cells=[],rounds=0,right=0,over=false;
  const say=el('p',{className:'say',role:'status'}),send=el('button',{className:'solid'},'Send 24 photon pairs'),clean=el('button',{},'Line is clean'),spy=el('button',{},'Someone is listening');
  const fresh=()=>{eve=Math.random()<.5;cells=[];over=false;send.textContent='Send 24 photon pairs';clean.disabled=spy.disabled=true;say.textContent='Same filter on both sides means same bit. Too many red cells means a spy.'};
  const st=stage(root,(c,w,h,t)=>{const cols=w<520?8:12,rows=24/cols,g=8,cw=(w-32-g*(cols-1))/cols,top=74,ch=(h-top-16-g*(rows-1))/rows;
   const kept=cells.filter(p=>p.a==p.b&&t>p.t),bad=kept.filter(p=>p.err).length;
   text(c,kept.length?`${kept.length} key bits, ${bad} wrong`:'Waiting for photons',16,38,24,C.yellow,'left');
   for(let i=0;i<24;i++){const p=cells[i],x=16+(i%cols)*(cw+g),y=top+(i/cols|0)*(ch+g),on=p&&t>p.t,same=on&&p.a==p.b;
    box(c,x,y,cw,ch,10,!on?'#3a2b47':same?(p.err?C.red:C.yellow):'#574763');if(!on)continue;
    const f=(q,cy)=>{c.save();c.translate(x+cw/2,cy);c.rotate(q?Math.PI/4:0);const s=Math.min(cw,ch)*.15;line(c,[[-s,0],[s,0]],same?C.ink:'#a592b3',4);line(c,[[0,-s],[0,s]],same?C.ink:'#a592b3',4);c.restore()};
    f(p.a,y+ch*.22);f(p.b,y+ch*.78);if(same)text(c,p.err?`${p.bit}≠${1-p.bit}`:p.bit,x+cw/2,y+ch*.5,Math.min(24,cw*.42),p.err?C.paper:C.ink)}},'Grid of measured photon pairs');
  send.onclick=()=>{if(over)return fresh();const now=performance.now()/1000;cells=Array.from({length:24},(_,i)=>{const a=Math.random()<.5,b=Math.random()<.5;return{a,b,bit:Math.random()<.5?1:0,err:Math.random()<(eve?.25:.015),t:now+(CALM?0:i*.05)}});clean.disabled=spy.disabled=false;send.textContent='Send 24 more';const same=cells.filter(p=>p.a==p.b),e=same.filter(p=>p.err).length;say.textContent=`${same.length} pairs used matching filters, ${e} of them disagree. So, is anyone there?`};
  const guess=g=>{over=true;rounds++;const ok=g==eve;if(ok)right++;clean.disabled=spy.disabled=true;send.textContent='New line';say.textContent=(ok?'Correct. ':'Not this time. ')+(eve?'Eve was measuring your photons, which breaks about one matched bit in four.':'The line was clean. A stray error is just detector noise.')+` ${right} right out of ${rounds}.`;right==3&&ok&&win()};
  clean.onclick=()=>guess(false);spy.onclick=()=>guess(true);
  root.append(el('div',{className:'row'},send,clean,spy),say);fresh();
  // asymptotic BBM92 key rate, source at the transmitter: port of the thesis MATLAB model
  let loss=12;const H=x=>{x=clamp(x,1e-12,1-1e-12);return-x*Math.log2(x)-(1-x)*Math.log2(1-x)};
  const rate=dB=>{const l=.05,ea=.145,eb=.145*10**(-dB/10),Y=6.02e-6,q1=1+ea*l,q2=1+eb*l,q3=1+ea*l+eb*l-ea*eb*l,Q=1-(1-Y)/q1**2-(1-Y)/q2**2+(1-Y)**2/q3**2,E=(.5*Q-2*(.5-.015)*ea*eb*l*(1+l)/(q1*q2*q3))/Q;return Math.max(0,.5*Q*(1-2.22*H(E)))};
  const st2=stage(root,(c,w,h)=>{const X=d=>20+d/40*(w-40),Y=r=>24+(-3-Math.log10(r))/7*(h-48),p=[];for(let d=0;d<=40;d+=.2){const r=rate(d);if(r>1e-10)p.push([X(d),Y(r)])}line(c,p,C.pink,7);const r=rate(loss);
   line(c,[[X(loss),16],[X(loss),h-12]],'#7b6a86',3,[3,9]);if(r>1e-10)disc(c,X(loss),Y(r),12,C.yellow);
   text(c,r>1e-10?`${loss} dB of loss: ${r.toExponential(1).replace('e-','e−')} key bits per pulse`:`${loss} dB of loss: no secret key left`,w-20,28,Math.min(17,w*.042),C.paper,'right')},'Secret key rate falling as channel loss grows','small');
  root.append(el('div',{className:'row'},range('Channel loss, using the model from my thesis',0,40,12,v=>loss=v)));
  return()=>{st.stop();st2.stop()}},

 /* atmospheric correction on a tiny scene */
 earth(root,win){
  const W=150,H=100,N=W*H,B=[.42,.27,.17];// scattering, blue strongest
  const truth=.6+Math.random()*1.1;let guess=0,won=false,dirty=true,err=1;const toa=new Float32Array(N*3),ref=new Float32Array(N*3);
  const n2=(x,y)=>{const s=Math.sin(x*12.9898+y*78.233)*43758.5453;return s-Math.floor(s)};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*3,coast=88+Math.sin(y*.07)*12+Math.sin(y*.23)*4-y*.22,u=x+y*.35,v=y-x*.35;let c;
   if(x>coast+3)c=[.05,.2,.36].map(k=>k*(1-.25*clamp((x-coast)/50,0,1)));else if(x>coast)c=[.86,.76,.52];
   else if(Math.hypot(x-54,y-46)<30){c=(((u%7)+7)%7<1.6||((v%7)+7)%7<1.6)?[.62,.6,.57]:n2(u/7|0,v/7|0)>.86?[.2,.48,.2]:[.74,.42,.3]}
   else{const k=n2((x+y*.3)/15|0,(y-x*.2)/12|0);c=k<.33?[.22,.5,.18]:k<.66?[.78,.68,.26]:[.36,.6,.24]}
   const g=.94+n2(x,y)*.12;for(let b=0;b<3;b++){const s=c[b]*g,q=2-b;ref[i+b]=s;const T=Math.exp(-B[q]*truth*1.1);toa[i+b]=s*T+(1-T)*.86}}
  const off=el('canvas',{width:W,height:H}),oc=off.getContext('2d'),im=oc.createImageData(W,H);
  const redo=()=>{let e=0;for(let i=0;i<N;i++){for(let b=0;b<3;b++){const T=Math.exp(-B[2-b]*guess*1.1),s=(toa[i*3+b]-(1-T)*.86)/T;e+=Math.abs(s-ref[i*3+b]);im.data[i*4+b]=clamp(s,0,1)**.8*255}im.data[i*4+3]=255}err=e/N/3;oc.putImageData(im,0,0);dirty=false};
  const say=el('p',{className:'say',role:'status'},'This is what the satellite sees. Slide until the haze is gone, but not further.');
  const st=stage(root,(c,w,h,t)=>{dirty&&redo();c.imageSmoothingEnabled=false;c.save();c.beginPath();c.roundRect(0,0,w,h,28);c.clip();const k=Math.max(w/W,h/H);c.drawImage(off,(w-W*k)/2,(h-H*k)/2,W*k,H*k);c.restore();
   for(const[x,y,a,b]of[[20,20,1,1],[w-20,20,-1,1],[20,h-20,1,-1],[w-20,h-20,-1,-1]])line(c,[[x+a*30,y],[x,y],[x,y+b*30]],C.paper,5);
   const m=Math.round(clamp(1-err/.22,0,1)*100),bw=Math.min(300,w-80);box(c,w/2-bw/2,h-66,bw,40,20,C.ink);box(c,w/2-bw/2+6,h-60,Math.max(28,(bw-12)*m/100),28,14,m>93?C.yellow:C.sky);text(c,`${m}% match`,w/2,h-45,16,m>62?C.ink:C.paper)},'Pixelated satellite image of a coastal city under haze');
  root.append(el('div',{className:'row'},range('Haze to remove',0,220,0,v=>{guess=v/100;redo();if(err<.012){say.textContent='That is the real ground colour. The same correction has to work for every pixel and every band.';if(!won){won=true;win()}}else say.textContent=guess<truth?'Still hazy, and the blue is the last to clear.':'Too much. Now you are removing ground, not sky.'})),say,el('p',{},'A toy model with an invented scene, not mission data.'));
  return st.stop},

 /* stop-and-wait radio link */
 radio(root,win){
  let loss=20,q=[],k=0,bits=[],tries=0,phase='idle',got=[],sent=0,failed=false;
  const inp=el('input',{type:'text',id:'msg',maxLength:120,value:'Hola from Barcelona! No WiFi, no internet, just 2.4 GHz.'});inp.setAttribute('aria-label','Message');
  const out=el('div',{className:'out',role:'status'},'The receiver is listening.'),btn=el('button',{className:'solid'},'Transmit');
  const roll=()=>{sent++;tries++;failed=Math.random()*100<loss;k=0;phase='fly'};
  const st=stage(root,(c,w,h,t,dt)=>{const gy=h*.78,x0=w*.14,x1=w*.86,y0=h*.42;
   c.fillStyle='#ffb067';c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=8)c.lineTo(x,gy-Math.sin(x/w*Math.PI)*h*.2+Math.sin(x*.03)*5);c.lineTo(w,h);c.fill();
   for(let i=0;i<7;i++){const bx=w*(.28+i*.068),bh=h*(.1+(i*37%5)*.035);box(c,bx,gy-h*.16-bh,w*.05,bh+h*.1,3,i%2?C.ink:C.red);for(let j=0;j<3;j++)box(c,bx+w*.014,gy-h*.15-bh+j*16,w*.02,7,1,C.yellow)}
   for(const[x,n]of[[x0,'Tx'],[x1,'Rx']]){line(c,[[x,gy-30],[x,y0]],C.ink,7);disc(c,x,y0,9,C.red);box(c,x-38,gy-34,76,56,10,C.paper);box(c,x-30,gy-26,60,12,3,C.jade);text(c,n,x,gy+5,17,C.ink)}
   if(phase=='fly'||phase=='ack'){k+=dt*(CALM?9:2.3);const back=phase=='ack',a=back?x1:x0,b=back?x0:x1,z=Math.min(k,failed&&!back?.55:1),x=mix(a,b,z),fall=failed&&!back&&k>.55?(k-.55)*h*1.1:0,y=y0-Math.sin(z*Math.PI)*h*.22+fall;c.save();c.translate(x,y);c.rotate(fall/90);box(c,back?-22:-34,-14,back?44:68,28,7,back?C.paper:fall?C.red:C.blue);text(c,back?'ACK':`${got.length+1}/${q.length}`,0,1,15,back?C.ink:C.paper);c.restore();
    if(k>=1){if(back){if(got.length==q.length){phase='idle';btn.disabled=false;out.textContent=`${txt()}  (${q.length} frames, ${sent} transmissions)`;loss>=20&&win()}else{tries=0;roll()}}else if(failed){if(tries>15){phase='idle';btn.disabled=false;out.textContent='Fifteen retries and no answer. Lower the loss a little.'}else roll()}else{got.push(q[got.length]);out.textContent=txt();phase='ack';k=0}}}},'Two radios with a city between them');
  const txt=()=>new TextDecoder().decode(new Uint8Array(got.flatMap(f=>[...f]))).replace(/\uFFFD+$/,'');
  btn.onclick=()=>{const b=new TextEncoder().encode(inp.value.trim()||'Hola');q=[];for(let i=0;i<b.length;i+=23)q.push(b.slice(i,i+23));got=[];sent=tries=0;btn.disabled=true;out.textContent='…';roll()};
  root.append(inp,el('div',{className:'row'},range('Frames lost on the way',0,70,20,v=>loss=v),btn),out);return st.stop},

 /* find the pulse */
 heart(root,win){
  const bpm=56+Math.random()*50;let shake=true,sub=false,taps=[],ph=0,hist=[],acc=4,T=0,won=false,beat=0;
  const say=el('p',{className:'say',role:'status'},'The hand is shaking, so both lights see noise. Subtract one from the other, then tap along with the pulse.');
  const tog=(l,v,f)=>{const b=el('button',{},l);b.setAttribute('aria-pressed',v);b.onclick=()=>{v=!v;b.setAttribute('aria-pressed',v);f(v)};return b};
  const pulse=p=>Math.exp(-(((p-.18)/.075)**2))+.38*Math.exp(-(((p-.46)/.09)**2));
  const st=stage(root,(c,w,h,t,dt)=>{T+=dt;acc+=dt;while(acc>=1/120){acc-=1/120;ph+=bpm/60/120;if(ph>=1){ph-=1;beat=1}const s=T-acc,m=shake?(Math.sin(s*7.3)*.55+Math.sin(s*12.1+1)*.4+Math.sin(s*3.1)*.6+Math.sin(s*21)*.2):0,p=pulse(ph);hist.push([.42*p+m,1*p+m]);hist.length>480&&hist.shift()}
   beat=Math.max(0,beat-dt*4);const tr=(j,y,f,amp,lw)=>line(c,hist.map((v,i)=>[i/480*w,y-(j<0?(v[1]-v[0])*1.6:v[j])*amp]),f,lw);
   if(sub)tr(-1,h*.62,C.yellow,h*.32,8);else{tr(0,h*.36,'#ff6d6d',h*.12,6);tr(1,h*.74,C.lilac,h*.12,6)}
   text(c,sub?'Infrared minus red':'Red, 660 nm',18,24,16,C.paper,'left');sub||text(c,'Infrared, 950 nm',18,h*.55,16,C.paper,'left')},'Scrolling light signal from a fingertip');
  const tap=el('button',{className:'solid'},'Tap on each beat');
  tap.onclick=()=>{const n=performance.now();if(taps.length&&n-taps.at(-1)>2200)taps=[];taps.push(n);taps=taps.slice(-9);if(taps.length<6){say.textContent=`Keep going, ${6-taps.length} more.`;return}const m=60000*(taps.length-1)/(taps.at(-1)-taps[0]),ok=Math.abs(m-bpm)<=5;say.textContent=ok?`You say ${m.toFixed(0)} bpm, the signal says ${bpm.toFixed(0)}. Inside the ±5 bpm target.`:`You are at ${m.toFixed(0)} bpm. Not locked yet, follow the tall peaks.`;if(ok&&!won){won=true;win()}};
  root.append(el('div',{className:'row'},tog('Shaky hand',true,v=>shake=v),tog('Subtract red',false,v=>sub=v),tap),say);return st.stop},

 /* close the door */
 cube(root,win){
  let d=0,s=0,won=false;const say=el('p',{className:'say',role:'status'},'Someone is trying to take a call. Help.');
  const st=stage(root,(c,w,h,t)=>{s+=(d-s)*.15;const fl=h*.86;box(c,0,fl,w,h,0,C.plum);
   for(let i=0;i<3;i++){const x=w*(.08+i*.13),y=fl-h*.24-(i%2)*14+Math.abs(Math.sin(t*5+i))*-8,r=Math.min(30,w*.05);box(c,x-r,y+r*.8,r*2,fl-y-r*.8,r*.8,[C.blue,C.red,C.jade][i]);disc(c,x,y,r,[C.yellow,C.pink,C.paper][i]);disc(c,x-r*.3,y-r*.2,r*.12,C.ink);disc(c,x+r*.3,y-r*.2,r*.12,C.ink);c.fillStyle=C.ink;c.beginPath();c.ellipse(x,y+r*.4,r*.28,r*(.12+.26*Math.abs(Math.sin(t*9+i*2))),0,0,TAU);c.fill()}
   const px=w*.54,pw=w*.38,py=h*.14,ph=fl-py;box(c,px-14,py-14,pw+28,ph+22,22,C.ink);box(c,px,py,pw,ph,12,C.yellow);
   for(let i=0;i<5;i++){const k=(t*.5+i/5)%1,x=w*.42+k*w*.34,inside=x>px,a=inside?1-s:1;if(a<.03)continue;c.globalAlpha=a*(1-k*.6);ring(c,x-60,h*.5,60+k*30,C.red,8,-.7,.7)}c.globalAlpha=1;
   const cx=px+pw*.62,r=Math.min(38,w*.065),y=fl-h*.3;box(c,cx-r,y+r*.8,r*2,fl-y-r*.8-6,r*.8,C.blue);disc(c,cx,y,r,C.paper);ring(c,cx,y,r+4,C.ink,6,Math.PI,TAU);disc(c,cx-r,y,8,C.ink);disc(c,cx+r,y,8,C.ink);disc(c,cx-r*.35,y-2,3.5,C.ink);disc(c,cx+r*.35,y-2,3.5,C.ink);line(c,s>.8?[[cx-10,y+12],[cx,y+18],[cx+10,y+12]]:[[cx-10,y+18],[cx,y+12],[cx+10,y+18]],C.ink,4);
   c.globalAlpha=.55;box(c,px,py,pw*s,ph,8,C.sky);c.globalAlpha=1;box(c,px+pw*s-5,py,12,ph,5,C.paper)},'A noisy office and a glass phone booth');
  root.append(el('div',{className:'row'},range('Slide the door shut',0,100,0,v=>{d=v/100;if(v>=99){say.textContent='Silence. That will be €450 a month.';if(!won){won=true;win()}}else say.textContent=v>50?'Better. A little more.':'Someone is trying to take a call. Help.'})),say);return st.stop},

 /* neuroevolution: 40 small networks learn to steer */
 ai(root,win){
  const sim=makeSim();let speed=1,won=false;const say=el('p',{className:'say',role:'status'},'');
  const st=stage(root,(c,w,h,t)=>{for(let i=0;i<speed;i++)sim.step();const X=x=>x*w,Y=y=>y*h;
   for(let i=0;i<30;i++)disc(c,((Math.abs(Math.sin(i*12.9)*9999)-sim.dist*w*.3)%w+w)%w,Math.abs(Math.sin(i*78.2)*9999)%h,2,'#7a658c');
   for(const g of sim.gates){const x=X(g.x);for(const[a,b]of[[-20,Y(g.y-sim.gap)],[Y(g.y+sim.gap),h+20]]){box(c,x-20,a,40,b-a,16,C.red);for(let y=a+16;y<b-10;y+=34)disc(c,x+Math.sin(y)*7,y,5,'#9d2210')}}
   const alive=sim.pop.filter(p=>p.live);alive.forEach((p,i)=>{const top=i==alive.length-1;c.save();c.globalAlpha=top?1:.35;c.translate(X(.2),Y(p.y));c.rotate(clamp(p.v*.35,-.6,.6));box(c,-6,-24,12,48,3,C.blue);box(c,-13,-13,26,26,5,top?C.yellow:C.paper);if(top){disc(c,-4,-2,2.5,C.ink);disc(c,5,-2,2.5,C.ink)}c.restore()});
   say.textContent=`Generation ${sim.gen}. ${alive.length} of 40 still flying. Best so far: ${sim.best} gates.`;if(sim.best>=15&&!won){won=true;win()}},'Forty small satellites learning to fly through gates');
  const sp=el('button',{},'Train 20× faster');sp.setAttribute('aria-pressed','false');sp.onclick=()=>{speed=speed==1?20:1;sp.setAttribute('aria-pressed',speed>1)};
  const re=el('button',{},'Forget everything');re.onclick=()=>{sim.reset();won=false};
  root.append(el('div',{className:'row'},sp,re),say);return st.stop}
};

function makeSim(){
 const I=4,H=6,L=(I+1)*H+H+1,rnd=()=>Math.random()*2-1,g=()=>rnd()+rnd()+rnd();
 const S={gap:.125};
 const start=nets=>{S.pop=nets.map(n=>({n,y:.5,v:0,live:true,fit:0,passed:0}));S.gates=[{x:1,y:.3+Math.random()*.4}];S.dist=0};
 S.reset=()=>{S.gen=1;S.best=0;start(Array.from({length:40},()=>Array.from({length:L},()=>g()*.35)))};
 const think=(n,i)=>{let k=0,o=0;const h=[];for(let a=0;a<H;a++){let s=n[k++];for(let b=0;b<I;b++)s+=n[k++]*i[b];h.push(Math.tanh(s))}for(let a=0;a<H;a++)o+=n[k++]*h[a];return o+n[k]>0};
 S.step=()=>{const dt=1/60,sp=.42;S.dist+=sp*dt;for(const q of S.gates)q.x-=sp*dt;if(S.gates.at(-1).x<.5)S.gates.push({x:1.05,y:.22+Math.random()*.56});if(S.gates[0].x<-.1)S.gates.shift();
  const next=S.gates.find(q=>q.x>.17);let any=false;
  for(const p of S.pop){if(!p.live)continue;p.v+=(think(p.n,[p.y*2-1,p.v,next.y*2-1,next.x-.2])?-2.4:2)*dt;p.v=Math.max(-1.1,Math.min(1.1,p.v));p.y+=p.v*dt;p.fit+=dt*(1-Math.min(.9,Math.abs(next.y-p.y)));
   for(const q of S.gates)if(Math.abs(q.x-.2)<.03){if(Math.abs(p.y-q.y)>S.gap-.02)p.live=false}
   if(p.y<0||p.y>1)p.live=false;if(p.live)any=true}
  for(const q of S.gates)if(!q.done&&q.x<.17){q.done=true;for(const p of S.pop)if(p.live){p.passed++;p.fit+=2;S.best=Math.max(S.best,p.passed)}}
  if(!any||S.pop.some(p=>p.passed>=60)){const top=[...S.pop].sort((a,b)=>b.fit-a.fit).slice(0,6).map(p=>p.n);S.gen++;start(Array.from({length:40},(_,i)=>{if(i<3)return top[i];const a=top[Math.random()*6|0],b=top[Math.random()*6|0];return a.map((x,j)=>(Math.random()<.7?x:b[j])+(Math.random()<.18?g()*.45:0))}))}};
 S.reset();return S}
