(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// 3D pixel logo
const c=$('canvas');
if(c){const x=c.getContext('2d');let mx=0,my=0,px=-999,py=-999,t=0;
 const P=PTS.map(([a,b,col])=>({a:a*8.4,b:b*8.4,col,x:Math.random()*660,y:Math.random()*660,z:(Math.random()-.5)*36}));
 const O=Array.from({length:110},()=>({r:290+Math.random()*40,a:Math.random()*6.28,s:.003+Math.random()*.005}));
 addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();px=(e.clientX-r.left)*660/r.width;py=(e.clientY-r.top)*660/r.height;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 addEventListener('pointerup',()=>{px=py=-999});
 (function run(){t++;x.clearRect(0,0,660,660);
  for(const o of O){o.a+=o.s;x.fillStyle=Math.sin(o.a)>0?'#1594ff':'#2453f055';x.fillRect(330+Math.cos(o.a)*o.r,370+Math.sin(o.a)*o.r*.34,4,4)}
  const ay=calm?0:Math.sin(t*.012)*.45+mx*.8,ax=calm?0:my*.5,cy=Math.cos(ay),sy=Math.sin(ay);
  for(const p of P){const X=p.a*cy-p.z*sy,Z=p.a*sy+p.z*cy,Y=p.b*Math.cos(ax)-Z*Math.sin(ax),k=900/(900+Z);
   let tx=330+X*k,ty=330+Y*k;const d=Math.hypot(p.x-px,p.y-py);if(d<80){tx+=(p.x-px)/d*(80-d)*2;ty+=(p.y-py)/d*(80-d)*2}
   p.x+=(tx-p.x)*(calm?1:.09);p.y+=(ty-p.y)*(calm?1:.09);x.fillStyle=p.col;x.fillRect(p.x,p.y,7*k,7*k)}
  if(!calm)requestAnimationFrame(run)})()}
// price estimator
if(document.body.dataset.page==='services'){
 const items=[['طراحی لوگو و هویت',8],['طراحی گرافیک',4],['طراحی سایت',15],['طراحی UI/UX',18],['شبکه‌های اجتماعی',6],['موشن گرافیک',10],['بازاریابی دیجیتال',8]];
 const s=document.createElement('section');
 s.innerHTML=`<h2>هزینه‌ی پروژه‌ات را تخمین بزن</h2><div class="card calc"><div>${items.map(([n,v])=>`<label><input type="checkbox" value="${v}" data-n="${n}"><span>${n}</span></label>`).join('')}<label><input type="checkbox" id="rush"><span>تحویل فوری</span></label></div><p id="total" style="font-size:2em;font-weight:700"></p><p>برآورد اولیه است؛ قیمت نهایی بعد از گفت‌وگو مشخص می‌شود.</p><a class="btn p" id="order">ارسال در واتساپ</a></div>`;
 $('#app').append(s);
 const up=()=>{const on=all('.calc [data-n]:checked'),sum=Math.round(on.reduce((a,i)=>a+ +i.value,0)*($('#rush').checked?1.3:1)*10)/10;
  $('#total').textContent=sum.toLocaleString('fa-IR')+' میلیون تومان';
  $('#order').href='https://wa.me/989938277055?text='+encodeURIComponent(`سلام، برآورد سایت: ${on.map(i=>i.dataset.n).join('، ')||'—'}${$('#rush').checked?' (فوری)':''}، ${sum} میلیون تومان`)};
 s.onchange=up;up()}
// scroll progress and reveal
const bar=document.body.appendChild(document.createElement('div'));bar.id='prog';
addEventListener('scroll',()=>bar.style.transform=`scaleX(${scrollY/(document.body.scrollHeight-innerHeight)||0})`,{passive:true});
if(!calm&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
 all('.card,.list a,.logos figure,.stats div').forEach(el=>{el.classList.add('rv');io.observe(el)})}
})();
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
// pixel constellation behind the whole page
const c=document.body.appendChild(document.createElement('canvas'));c.id='sky';const x=c.getContext('2d');let W,H,mx=-999,my=-999,star=null,t=0;
const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};size();addEventListener('resize',size);
const P=Array.from({length:Math.min(70,innerWidth/12)},()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.0004,vy:(Math.random()-.5)*.0004}));
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;document.body.style.setProperty('--px',mx+'px');document.body.style.setProperty('--py',my+'px')});
(function run(){x.clearRect(0,0,W,H);t++;
 P.forEach((p,i)=>{p.x=(p.x+p.vx+1)%1;p.y=(p.y+p.vy+1)%1;const a=p.x*W,b=p.y*H;x.fillStyle='#4aa8ff99';x.fillRect(a,b,3,3);
  for(const q of [...P.slice(i+1),{x:mx/W,y:my/H}]){const d=Math.hypot(a-q.x*W,b-q.y*H);if(d<110){x.strokeStyle=`rgba(60,130,255,${.28*(1-d/110)})`;x.beginPath();x.moveTo(a,b);x.lineTo(q.x*W,q.y*H);x.stroke()}}});
 if(t%260===0)star={x:Math.random()*W,y:Math.random()*H*.4,l:0};
 if(star){star.l+=1;const a=star.x-star.l*9,b=star.y+star.l*4,g=x.createLinearGradient(a,b,a+110,b-49);g.addColorStop(0,'#fff');g.addColorStop(1,'#1594ff00');x.strokeStyle=g;x.lineWidth=2;x.beginPath();x.moveTo(a,b);x.lineTo(a+110,b-49);x.stroke();x.lineWidth=1;if(star.l>60)star=null}
 requestAnimationFrame(run)})();
// 3D tilt
document.querySelectorAll('.card,.bank').forEach(el=>{if(el.querySelector('input,select,textarea'))return;
 el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*10}deg)`});
 el.addEventListener('pointerleave',()=>el.style.transform='')});
})();

document.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(e=>e.setAttribute('aria-label',e.placeholder));
document.querySelector('#plan')?.setAttribute('aria-label','انتخاب پلن');
