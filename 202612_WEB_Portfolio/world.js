// Content, the flyable map and the planet pages.
const J=[
 {id:'home',name:'Barcelona',x:0,y:50,r:140,bg:'#2347e8',fg:C.paper,stage:C.ink,stagefg:C.paper,title:'Hi, I’m Sebastian',role:'Telecommunication engineer, Barcelona',
  text:['I like the moment a signal arrives from somewhere it had no right to arrive from. That took me from a five-centimetre satellite to quantum keys, satellite images and home-built radios.','I am doing the Master in Telecommunication Engineering at UPC (since February 2026, with honors in Telecommunication Systems Fundamentals), after a Bachelor in Telecommunication Technologies and Services at the same school (2020 to 2025).'],
  facts:[['4','languages'],['4','roles since 2024'],['67%','more TV per channel with DVB-T2, from my team’s report']],
  links:[['pocket','Where space started for me'],['earth','My most recent internship']],skills:['Antennas and RF','MATLAB']},
 {id:'pocket',name:'PocketQube',x:-700,y:-250,r:135,bg:'#79dcb9',fg:C.ink,stage:C.ink,title:'A satellite that fits in your hand',role:'Research student, UPC NanoSat Lab. February to June 2024',
  text:['The IEEE GRSS Open PocketQube Kit is a complete satellite in a 5 cm cube. In a team of seven I was responsible for satellite federation: letting satellites share data, so either one can bring it home.','I translated the federation protocols from Java into C, moved them onto LoRa boards and worked towards integrating them with the satellite’s own software.'],
  facts:[['5 cm','each side'],['7','people in the team'],['Java→C','protocol port']],
  links:[['radio','Same idea on the ground: packets, losses, retries'],['quantum','Next step: securing the link between satellites']],skills:['C','Satellites','Embedded','Radio links','Git']},
 {id:'match',name:'Matchmaking',x:-790,y:330,r:125,bg:'#ffadcb',fg:C.ink,stage:C.paper,title:'Getting the right people to talk',role:'Business manager intern, i2CAT. November 2024 to March 2025',
  text:['The Digital Catalonia Alliance connects companies in IoT, AI, NewSpace and other deep tech. I looked after the IoT community: the CRM, monthly reports, events and a lot of conversations.','I arrived shy. I left having interviewed executives, staffed stands at Smart City Expo and Mobile World Congress, and helped run a healthcare matchmaking event.'],
  facts:[['11','company interviews'],['9','new companies joined'],['163+','community members gathered']],
  links:[['cube','I used this again to plan a business'],['quantum','Same building, different floor: research']],skills:['Business','Data','Speaking']},
 {id:'quantum',name:'Quantum',x:-170,y:640,r:140,bg:'#ffc929',fg:C.ink,stage:C.ink,title:'Keys that notice when you spy',role:'Quantum networks researcher, i2CAT Space Communications. March to November 2025',
  text:['Quantum key distribution lets two people build a secret key out of light. If somebody listens in, the errors give them away. My bachelor’s thesis compared these protocols and asked how far they can go.','I implemented BBM92, the entanglement-based one, in MATLAB, with ideal and with realistic limited data, and checked it against published results. The aim is to feed it into i2CAT’s tool for satellite links.'],
  facts:[['47 dB','loss covered in the finite-key study'],['3','protocol families compared'],['BBM92','implemented and validated']],
  links:[['earth','From sending light down to reading it'],['pocket','The satellites that could carry it']],skills:['MATLAB','Python','Satellites','Research']},
 {id:'earth',name:'Earth view',x:560,y:470,r:145,bg:'#9ad7ff',fg:C.ink,stage:C.ink,title:'Removing the sky from the picture',role:'Ground segment intern, Telespazio Ibérica. November 2025 to July 2026',
  text:['A satellite photographs the ground through a hundred kilometres of air. Before anybody can measure a crop or a coastline, that air has to be subtracted. I worked on the Python processor that does it, taking images to Level 2A surface reflectance.','The job: physics of the atmosphere, look-up tables so it runs fast, logging, input validation, and debugging the pipeline in Linux and Docker with a multi-branch team.'],
  facts:[['L2A','surface reflectance out'],['Python','with GDAL, STAC and RPC data'],['Docker','on Linux, with Git branches']],
  links:[['ai','What clean images are for: learning from them'],['heart','The same trick, on a fingertip']],skills:['Python','Satellites','Data','Git','Linux and Docker']},
 {id:'radio',name:'Radio',x:800,y:-60,r:125,bg:'#ff8a1f',fg:C.ink,stage:'#ffd9ad',stagefg:C.ink,title:'A text file, thrown across campus',role:'Master’s team project, UPC. Autumn 2026',
  text:['Two boxes, each with a Raspberry Pi and a cheap 2.4 GHz radio, have to move a file with no WiFi and no internet. Sometimes through other teams’ nodes, sometimes with everyone transmitting at once.','I worked on the first mode: frame format, radio setup, and a self-test that runs a whole transfer over a simulated link losing 20% of its frames, so we could debug before touching hardware.'],
  facts:[['32','bytes per frame, 23 of them data'],['20%','frame loss in the self-test'],['2.4 GHz','shared with everybody’s WiFi']],
  links:[['pocket','Where I first fought with lost packets'],['heart','Built the same semester, also from a bare board']],skills:['Python','Radio links','Embedded','Antennas and RF','Git']},
 {id:'heart',name:'Heartbeat',x:760,y:-560,r:120,bg:'#c8143f',fg:C.paper,stage:C.ink,title:'Finding a heartbeat in the noise',role:'Master’s electronics project, UPC. Team of four, autumn 2026',
  text:['Shine red and infrared light on a fingertip and the reflection pulses with your heart. It also shakes with your hand. We built the board and the processing to pull one out of the other.','Each LED blinks at its own frequency so the two colours can be separated in software, and subtracting them cancels most of the movement.'],
  facts:[['2','colours of light'],['±5 bpm','target accuracy'],['26×','the noise our own circuit adds, in the lab’s acquisition card']],
  links:[['earth','Also about subtracting what you don’t want'],['radio','Same skill: signal against noise']],skills:['MATLAB','Embedded','Signal processing']},
 {id:'cube',name:'WorkCube',x:-1130,y:0,r:110,bg:'#cbb8ff',fg:C.ink,stage:'#e6dcff',title:'Quiet, by subscription',role:'Business plan, Master’s course. Team of three, spring 2026',
  text:['Offices are loud and phone booths cost a fortune. WorkCube is our plan for renting them by the month, with maintenance, moving and a booking app included.','I took business development: market, sales, partnerships and how to win the first clients in Barcelona. It is a course project, with a full financial plan behind it.'],
  facts:[['€450','a month, starting price'],['48 h','to fix anything'],['3','engineers playing founders']],
  links:[['match','Where I learned to talk to companies'],['home','Back to Barcelona']],skills:['Business','Speaking','Data']},
 {id:'ai',name:'AI lab',x:60,y:-760,r:130,bg:'#1d1226',fg:C.paper,stage:'#34243f',title:'Teach it to fly',role:'Machine learning, in training',
  text:['Forty tiny neural networks know nothing about flying. The ones that crash last have children. In a few generations they stop crashing. This is running live in your browser, not a recording.','I completed MathWorks’ Machine Learning Onramp in March 2025, and I now work with AI coding tools the way I would with a colleague: a written spec, tests, and small steps.'],
  facts:[['40','networks per generation'],['37','weights in each'],['0','instructions given']],
  links:[['earth','Satellite images are the obvious next dataset'],['match','AI was one of the communities I worked with']],skills:['Python','MATLAB','Data']}
];
const by=Object.fromEntries(J.map(p=>[p.id,p])),$=i=>document.getElementById(i);
let done=new Set();try{done=new Set(JSON.parse(localStorage.getItem('skit-stamps')||'[]').filter(i=>by[i]))}catch{}

/* ---------- map ---------- */
const cv=$('space'),c=cv.getContext('2d');let W,HH,Z,ZB;
const ship={x:330,y:70,vx:0,vy:0,a:-.4},cam={x:0,y:-95},trail=[],keys={},conf=[];
let ptr=null,target=null,near=null,open=null,skill=null,moved=false,stopToy=null,lastT=performance.now();
const fit=()=>{const d=Math.min(2,devicePixelRatio||1);W=innerWidth;HH=innerHeight;cv.width=W*d;cv.height=HH*d;Z=ZB=clamp(Math.min(W/1450,(HH-80)/900),.44,1.1);c.setTransform(d,0,0,d,0,0)};addEventListener('resize',fit);fit();
const stars=Array.from({length:420},(_,i)=>{const r=n=>{const s=Math.sin(i*12.9+n*78.2)*43758.5;return s-Math.floor(s)};return[r(1)*3600-1900,r(2)*2800-1400,r(3),r(4)]});
const star=(x,y,s,f)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?s*.32:s;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.fill()};
const toWorld=(x,y)=>[(x-W/2)/Z+cam.x,(y-(HH-80)/2)/Z+cam.y];
const hit=(x,y)=>J.find(p=>Math.hypot(p.x-x,p.y-y)<p.r*1.1);
function links(t){const seen=new Set();for(const p of J)for(const[q]of p.links){const k=[p.id,q].sort().join();if(seen.has(k))continue;seen.add(k);const b=by[q];const both=skill&&p.skills.includes(skill)&&b.skills.includes(skill);
  if(skill&&!both)continue;const mx=(p.x+b.x)/2+(b.y-p.y)*.16,my=(p.y+b.y)/2-(b.x-p.x)*.16;c.strokeStyle=both?C.yellow:'#ff8a68';c.lineWidth=both?9:5;c.lineCap='round';c.setLineDash([1,both?20:18]);c.lineDashOffset=CALM?0:-t*20;c.beginPath();c.moveTo(p.x,p.y);c.quadraticCurveTo(mx,my,b.x,b.y);c.stroke();c.setLineDash([])}
 if(skill){const l=J.filter(p=>p.skills.includes(skill));line(c,l.map(p=>[p.x,p.y]),C.yellow,7,[1,20])}}
function frame(n){requestAnimationFrame(frame);const dt=Math.min(.04,(n-lastT)/1000),t=n/1000;lastT=n;if(open&&!conf.length&&$('scene').dataset.full)return;
 // steering
 let ax=0,ay=0;if(!open){if(keys.ArrowLeft||keys.a)ax--;if(keys.ArrowRight||keys.d)ax++;if(keys.ArrowUp||keys.w)ay--;if(keys.ArrowDown||keys.s)ay++;if(ax||ay){target=null;const l=Math.hypot(ax,ay);ax=ax/l*1500;ay=ay/l*1500}
  else if(ptr&&moved){const[x,y]=toWorld(ptr[0],ptr[1]),dx=x-ship.x,dy=y-ship.y,l=Math.hypot(dx,dy)||1;ax=dx/l*Math.min(1700,l*6);ay=dy/l*Math.min(1700,l*6)}}
 if(target){const dx=target.x-ship.x,dy=target.y-ship.y,l=Math.hypot(dx,dy),v=Math.max(500,l*3.2);if(l<target.r*.7||CALM){const p=target;target=null;ship.x=p.x+p.r+50;ship.y=p.y+30;ship.vx=ship.vy=0;enter(p.id)}else{ship.vx=mix(ship.vx,dx/l*v,.12);ship.vy=mix(ship.vy,dy/l*v,.12);ship.x+=ship.vx*dt;ship.y+=ship.vy*dt}}
 else{ship.vx=(ship.vx+ax*dt)*Math.exp(-2*dt);ship.vy=(ship.vy+ay*dt)*Math.exp(-2*dt);ship.x=clamp(ship.x+ship.vx*dt,-1500,1300);ship.y=clamp(ship.y+ship.vy*dt,-1050,1050)}
 const sp=Math.hypot(ship.vx,ship.vy);if(sp>30){const want=Math.atan2(ship.vy,ship.vx);ship.a+=Math.atan2(Math.sin(want-ship.a),Math.cos(want-ship.a))*.12}
 if(sp>40&&(!trail.length||Math.hypot(trail.at(-1)[0]-ship.x,trail.at(-1)[1]-ship.y)>26)){trail.push([ship.x,ship.y]);trail.length>34&&trail.shift()}else if(sp<40&&trail.length&&Math.random()<.3)trail.shift();
 const far=Math.hypot(ship.x,ship.y)>420,cx=skill?-60:far||sp>60?ship.x+ship.vx*.12:mix(0,ship.x,.08),cy=skill?-40:far||sp>60?ship.y+ship.vy*.12:-95;cam.x+=(cx-cam.x)*Math.min(1,dt*3);cam.y+=(cy-cam.y)*Math.min(1,dt*3);
 // choosing a skill pulls the camera back to show every planet
 const zt=skill?Math.min(ZB,W/2500,(HH-80)/1950):ZB;Z=CALM?zt:Z+(zt-Z)*Math.min(1,dt*4);
 // paint
 c.fillStyle=C.red;c.fillRect(0,0,W,HH);c.save();c.translate(W/2,(HH-80)/2);c.scale(Z,Z);c.translate(-cam.x,-cam.y);
 c.save();c.translate(cam.x*.35,cam.y*.35);disc(c,820,-560,420,'#d42f14');disc(c,-900,560,520,'#d42f14');c.restore();
 for(const[x,y,a,b]of stars){const px=x+cam.x*(a>.8?.12:.3);a>.86?star(px,y,9+b*9,b>.5?C.yellow:C.paper):disc(c,px,y,1.4+b*2.4,a>.4?'#ffb199':C.paper)}
 for(const r of[520,960])ring(c,0,0,r,'#ee6a4c',3);
 links(t);
 // name, painted on the sky
 const fs=Math.min(150,(W/ZB-90)/7.6);c.save();c.translate(0,-215);c.textAlign='center';c.textBaseline='alphabetic';c.font=`400 ${fs}px "Dela Gothic One","Arial Black",sans-serif`;c.lineJoin='round';
 ['SEBASTIAN','SKIT'].forEach((s,i)=>{const y=(i-1)*fs*1.02+10;c.fillStyle=C.ink;c.fillText(s,fs*.05,y+fs*.06);c.fillStyle=C.paper;c.fillText(s,0,y)});c.restore();
 for(const p of J){const dim=skill&&!p.skills.includes(skill),bob=CALM?0:Math.sin(t*.8+p.x)*6;c.save();c.translate(p.x,p.y+bob);c.globalAlpha=dim?.28:1;const s=p.r/100*(near==p?1.06:1);c.save();c.scale(s,s);ART[p.id](c,CALM?1:t+p.x);c.restore();
  const k=Math.min(2.2,Math.max(1,.55/Z));c.font='700 25px "Familjen Grotesk",sans-serif';const w=c.measureText(p.name).width+36+(done.has(p.id)?28:0);c.save();c.translate(0,p.r*1.2+18);c.rotate(-.035);c.scale(k,k);box(c,-w/2,-21,w,44,10,done.has(p.id)?C.yellow:C.paper);text(c,p.name+(done.has(p.id)?' ✓':''),0,2,25,C.ink);c.restore();c.restore()}
 // ship
 trail.forEach(([x,y],i)=>disc(c,x,y,2+i/trail.length*5,C.yellow));c.save();c.translate(ship.x,ship.y);c.rotate(ship.a);const fl=sp>40?1+Math.random()*.5:0;if(fl)poly(c,[[-24,-9],[-24-26*fl,0],[-24,9]],C.yellow);for(const d of[-1,1]){box(c,-11,d>0?22:-60,22,38,4,C.blue);line(c,[[-9,d*41],[9,d*41]],C.sky,2.5);line(c,[[0,d*18],[0,d*24]],C.ink,5)}box(c,-24,-21,48,42,9,C.ink);box(c,-20,-17,40,34,6,C.paper);disc(c,8,0,10,C.ink);disc(c,11,-3,3.5,C.sky);line(c,[[20,0],[36,0]],C.ink,4);disc(c,38,0,5,C.yellow);c.restore();
 c.restore();
 for(const k of conf){k.vy+=700*dt;k.x+=k.vx*dt;k.y+=k.vy*dt;k.a+=dt*8;c.save();c.translate(k.x,k.y);c.rotate(k.a);box(c,-7,-11,14,22,2,k.f);c.restore()}for(let i=conf.length;i--;)conf[i].y>HH+40&&conf.splice(i,1);
 const nn=open||target?null:J.reduce((a,p)=>{const d=Math.hypot(p.x-ship.x,p.y-ship.y)-p.r;return d<95&&(!a||d<a.d)?{p,d}:a},null)?.p||null;if(nn!=near){near=nn;$('land').hidden=!near;if(near)$('land').textContent=`Land on ${near.name}`}
}

/* ---------- planet pages ---------- */
function enter(id,push=true){const p=by[id],s=$('scene');leaveToy();open=id;$('hint').classList.add('gone');$('land').hidden=true;near=null;
 s.style.cssText=`--bg:${p.bg};--fg:${p.fg};--stage:${p.stage};--solid:${p.bg==C.ink?C.plum:C.ink};--stagefg:${p.stagefg||(p.stage==C.ink?C.paper:C.ink)}`;s.setAttribute('aria-label',p.name);
 const nxt=J[(J.indexOf(p)+1)%J.length],toy=el('div',{className:'toy'}),back=el('button',{className:'solid'},'← Back to space'),go=el('button',{},`Next: ${nxt.name}`);back.onclick=leave;go.onclick=()=>enter(nxt.id);
 const head=el('div',{className:'head'}),story=el('div',{className:'story'}),h=el('h2',{},p.title);
 if(id=='home')head.append(el('div',{className:'me'},el('img',{src:'photo.png',alt:'Portrait of Sebastian'}),h));else head.append(h);
 head.append(el('p',{className:'role'},p.role));story.append(...p.text.map(x=>el('p',{},x)));
 const f=el('dl',{className:'facts'});p.facts.forEach(([a,b])=>f.append(el('div',{},el('dt',{},b),el('dd',{},a))));story.append(f);
 if(id=='home')story.append(el('p',{},el('a',{href:'mailto:sebastianskit@gmail.com'},'sebastianskit@gmail.com'),' or ',el('a',{href:'https://www.linkedin.com/in/sebastianskitmangueira',target:'_blank',rel:'noopener'},'LinkedIn')));
 const l=el('div',{className:'links'},el('h3',{},'Connected to'));p.links.forEach(([q,why])=>{const b=el('button',{},icon(q),el('span',{},el('b',{},by[q].name),why));b.onclick=()=>enter(q);l.append(b)});story.append(l);
 s.replaceChildren(el('div',{className:'wrap'},el('div',{className:'bar'},back,go),head,toy,story));s.hidden=false;s.scrollTop=0;
 stopToy=TOYS[id](toy,()=>stamp(id));if(push)history.replaceState(null,'','#'+id);
 const x=(p.x-cam.x)*Z+W/2,y=(p.y-cam.y)*Z+(HH-80)/2;s.dataset.full='';const fin=()=>{if(open==id)s.dataset.full='1'};
 if(CALM||!push)fin();else s.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${Math.hypot(W,HH)*1.3}px at ${x}px ${y}px)`}],{duration:650,easing:'cubic-bezier(.6,0,.2,1)'}).onfinish=fin;
 s.focus({preventScroll:true})}
function leaveToy(){stopToy&&stopToy();stopToy=null}
function leave(){if(!open)return;const p=by[open],s=$('scene');leaveToy();open=null;s.dataset.full='';Object.assign(ship,{x:p.x+p.r+60,y:p.y+40,vx:60,vy:20});cam.x=p.x;cam.y=p.y;trail.length=0;history.replaceState(null,'',location.pathname+location.search);
 const end=()=>{if(!open&&!s.hidden){s.hidden=true;s.replaceChildren()}};if(CALM)end();else setTimeout(end,520),s.animate([{clipPath:`circle(${Math.hypot(W,HH)}px at 50% 45%)`},{clipPath:'circle(0px at 50% 45%)'}],{duration:450,easing:'cubic-bezier(.6,0,.2,1)',fill:'none'}).onfinish=end;
 document.querySelector(`#dock [data-id=${p.id}]`).focus({preventScroll:true})}
let tt;function toast(m){const e=$('toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3800)}
function stamp(id){const first=!done.has(id);done.add(id);try{localStorage.setItem('skit-stamps',JSON.stringify([...done]))}catch{}dock();if(!first)return;
 if(done.size==J.length){toast('All nine planets cleared. You clearly have time for a call: sebastianskit@gmail.com');setTimeout(()=>{leave();if(!CALM)for(let i=0;i<160;i++)conf.push({x:Math.random()*W,y:-Math.random()*HH,vx:Math.random()*160-80,vy:0,a:Math.random()*6,f:[C.yellow,C.blue,C.pink,C.mint,C.paper][i%5]})},2200)}else toast(`${by[id].name} cleared. ${done.size} of ${J.length} planets.`)}
function dock(){document.querySelectorAll('#dock button').forEach(b=>{const d=done.has(b.dataset.id);b.classList.toggle('done',d);b.setAttribute('aria-label',by[b.dataset.id].name+(d?', cleared':''))})}

J.forEach(p=>{const b=el('button',{},icon(p.id),el('span',{},p.name));b.dataset.id=p.id;b.onclick=()=>{$('hint').classList.add('gone');target=p};$('dock').append(b)});dock();
const ALL=[...new Set(J.flatMap(p=>p.skills))];ALL.forEach(s=>{const b=el('button',{},s);b.setAttribute('aria-pressed','false');b.onclick=()=>{skill=skill==s?null:s;[...$('skills').children].forEach(x=>x.setAttribute('aria-pressed',x==b&&!!skill));if(skill)toast(`${s}: ${J.filter(p=>p.skills.includes(s)).map(p=>p.name).join(', ')}`)};$('skills').append(b)});
$('skillsBtn').onclick=()=>{$('hint').classList.add('gone');const h=$('skills').hidden=!$('skills').hidden;$('skillsBtn').setAttribute('aria-expanded',!h);if(h){skill=null;[...$('skills').children].forEach(x=>x.setAttribute('aria-pressed','false'))}};
$('land').onclick=()=>near&&enter(near.id);
const jobs=[['earth',['Worked on a Python processor that turns satellite images into surface reflectance (Level 2A).','Ran and debugged the pipeline in Linux and Docker with GDAL, STAC and RPC data, in a multi-branch Git team.']],['quantum',['Compared entanglement-based, twin-field and memory-assisted key distribution protocols.','Simulated performance in MATLAB and Python for i2CAT’s satellite link tool.']],['match',['Ran the IoT community of the Digital Catalonia Alliance: 11 company interviews, 9 new members.','CRM, reports, matchmaking events, market research.']],['pocket',['Owned satellite federation in a PocketQube team of seven.','Ported protocols from Java to C and integrated them with LoRa boards.']]];
jobs.forEach(([id,l])=>{$('cvJobs').append(el('dt',{},by[id].role),...l.map((x,i)=>{const d=el('dd',{},x);if(i<l.length-1)d.style.marginBottom='2px';return d}))});
$('cvBtn').onclick=()=>$('cv').showModal();$('cvClose').onclick=()=>$('cv').close();$('cv').onclick=e=>{if(e.target==$('cv'))$('cv').close()};

cv.onpointerdown=e=>{ptr=[e.clientX,e.clientY];ptr.s=[...ptr];moved=false;target=null;cv.setPointerCapture(e.pointerId);setTimeout(()=>{if(ptr)moved=true},180)};
cv.onpointermove=e=>{if(ptr){ptr[0]=e.clientX;ptr[1]=e.clientY;if(Math.hypot(ptr[0]-ptr.s[0],ptr[1]-ptr.s[1])>8){moved=true;$('hint').classList.add('gone')}}else cv.style.cursor=hit(...toWorld(e.clientX,e.clientY))?'pointer':''};
cv.onpointerup=e=>{if(!moved){const p=hit(...toWorld(e.clientX,e.clientY));if(p)target=p}ptr=null;moved=false};cv.onpointercancel=()=>{ptr=null;moved=false};
addEventListener('keydown',e=>{if($('cv').open)return;if(open){if(e.key=='Escape')leave();return}const k=e.key.length==1?e.key.toLowerCase():e.key;if(/^Arrow/.test(k)||'wasd'.includes(k)){keys[k]=true;$('hint').classList.add('gone');if(/^Arrow/.test(k))e.preventDefault()}if(k=='Enter'&&near&&(document.activeElement==document.body||document.activeElement==null))enter(near.id)});
addEventListener('keyup',e=>{delete keys[e.key.length==1?e.key.toLowerCase():e.key]});addEventListener('blur',()=>{for(const k in keys)delete keys[k]});
addEventListener('hashchange',()=>{const i=location.hash.slice(1);if(by[i]&&open!=i)enter(i);else if(!i)leave()});
requestAnimationFrame(frame);if(by[location.hash.slice(1)])enter(location.hash.slice(1),false);
