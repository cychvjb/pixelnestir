const q=s=>document.querySelector(s), map=(a,f)=>a.map(f).join('');
const B=DATA.brand, R=DATA.resume;
const wa='https://wa.me/98'+B.phone.slice(1), ig='https://instagram.com/'+B.ig, tg='https://t.me/'+B.tg.slice(1);
const logos=(a,n)=>`<div class="logos">${map(a,(t,i)=>`<figure><img src="${n}${i+1}.webp" alt="${t}" loading="lazy">${n==='team'?`<figcaption>${t}</figcaption>`:''}</figure>`)}</div>`;
const fa=n=>n.toLocaleString('fa-IR')+' تومان';
const partners=()=>`<section><h2>برندهایی که با آن‌ها کار کرده‌ام</h2>${logos(['Alma','برند همکار','برند همکار',...EXTRA.brands.slice(1)],'brand')}</section><section><h2>مدیریت رسانه</h2>${logos(['عقاب قشقایی','جواد الائمه شهرکرد'],'club')}</section><section><h2>تیم‌ها</h2>${logos(EXTRA.teams,'team')}</section>`;
const cta=`<section><h2>پروژه‌ای در ذهن داری؟</h2><p>از ایده تا اجرا کنارت هستیم.</p><a class="btn p" href="contact.html">شروع پروژه</a></section>`;
const services=()=>`<div class="list">${map(DATA.services,s=>`<a href="contact.html?s=${encodeURIComponent(s.title)}"><h3>${s.title}</h3><p>${s.desc}</p></a>`)}</div>`;
const ART=[
'<i class="doc"></i><i class="doc d2"></i><b>✦</b>',
'<i class="doc inv"></i><b class="stamp">✓</b>',
'<div class="bars"><i></i><i></i><i></i><i></i><i></i></div>',
'<div class="pcs"><i></i><i></i><i></i><i></i><i></i><i></i></div>'];
const work=a=>`<div class="works">${map(a,p=>`<article class="card"><div class="art a${p.art}" aria-hidden="true">${ART[p.art]}</div><h3>${p.title}</h3><p>${p.desc}</p><small class="mut"><bdi>${p.cat}</bdi></small></article>`)}</div>`;
const items=a=>`<div class="grid">${map(a,x=>`<div class="card"><h3>${x.title}</h3>${x.sub?`<small class="mut">${x.sub}</small>`:''}<p>${x.desc}</p></div>`)}</div>`;
const P={
home:()=>`<section class="hero"><div><h1>خلاقیت در طراحی،<br>تعهد در اجرا.</h1><p>پیکسل نست، خانه‌ای برای ایده‌های متفاوت. خلاقیت، طراحی و تکنولوژی را کنار هم می‌گذاریم تا ایده‌ات ماندگار شود.</p><a class="btn p" href="work.html">دیدن نمونه‌کارها</a><a class="btn" href="contact.html">شروع پروژه</a></div><canvas width="660" height="660"></canvas></section><div class="marq" dir="ltr"><div>${map([...Array(24).keys()],i=>`<img src="brand${i%12+1}.webp" alt="">`)}</div></div><section class="stats">${map([[12,'برند همکار'],[5,'باشگاه و تیم ورزشی'],[DATA.services.length,'خدمت تخصصی'],[4,'محصول ساخته‌شده']],([n,t])=>`<div><b>${n.toLocaleString('fa-IR')}</b><span>${t}</span></div>`)}</section><section><h2>چه کاری انجام می‌دهیم</h2>${services()}</section><section><h2>کارهای منتخب</h2>${work(DATA.projects)}</section>${partners()}${cta}`,
services:()=>`<section><h1>خدمات</h1>${services()}</section><section><h2>پلن‌ها</h2><div class="grid">${map(DATA.pricing,p=>`<div class="card ${p.featured?'f':''}"><h3>${p.title}</h3><p>${p.desc}</p><ul>${map(p.feats,f=>`<li>${f}</li>`)}</ul><h3 class="price">${p.price?'از '+fa(p.price):'توافقی'}</h3><a class="btn p" href="${p.price?'pay.html?p='+DATA.pricing.indexOf(p):'contact.html'}">${p.price?'سفارش و پرداخت':'گفت‌وگو'}</a></div>`)}</div></section>`,
work:()=>`<section><h1>نمونه‌کارها</h1>${work(DATA.projects)}</section>${partners()}${cta}`,
about:()=>`<section><h1>${B.owner}</h1><p dir="ltr">${B.en}</p><p>${R.role}. ${R.bio}</p><a class="btn p" href="mailto:${B.email}">ایمیل به من</a><a class="btn" href="${B.resume}">رزومه اصلی</a></section><section><h2>سوابق</h2>${items(R.experience)}</section><section><h2>پروژه‌های منتخب</h2>${items(R.projects.map((p,i)=>({...p,sub:`<bdi>${EXTRA.tags[i]}</bdi>`})))}</section><section><h2>ایده‌هایی که رویشان کار می‌کنم</h2>${items(EXTRA.ideas.map(([title,desc,t])=>({title,desc,sub:`<bdi>${t}</bdi>`})))}</section><section><h2>مهارت‌ها</h2><div class="chips">${map(R.skills,x=>`<span>${x}</span>`)}</div></section><section><h2>مدارک</h2><div class="grid">${map(EXTRA.certs,([t,o,u])=>`<div class="card" dir="ltr"><h3>${t}</h3><p>${o}</p>${[1,0,1,0][EXTRA.certs.findIndex(c=>c[0]===t)]?`<img class="cert" src="cert${EXTRA.certs.findIndex(c=>c[0]===t)+1}.jpg" alt="${t}">`:''}${u?`<a class="btn" href="${u}">Verify</a>`:''}</div>`)}</div></section>`,
journal:()=>`<section style="max-width:800px"><h1>ژورنال</h1>${map(DATA.articles,(a,i)=>`<details class="card"><summary><h3>${a.title}</h3><p>${a.desc}</p></summary>${map(EXTRA.articles[i],p=>`<p>${p}</p><br>`)}</details>`)}</section>`,
pay:()=>{const list=DATA.pricing.filter(p=>p.price);return `<section style="max-width:560px"><h1>پرداخت</h1><p>پلن را انتخاب کن. برای شروع، نیمی از مبلغ پایه را کارت‌به‌کارت کن.</p><select id="plan">${map(list,(p,i)=>`<option value="${i}">پلن ${p.title}، از ${fa(p.price)}</option>`)}</select><h2 id="amt"></h2><div class="bank"><img src="mark.png" alt=""><span>${CARD.bank}</span><b dir="ltr">${CARD.no}</b><span>${CARD.name}</span></div><button class="btn p" id="copy">کپی شماره کارت</button><a class="btn" id="send">ارسال رسید در واتساپ</a><p>قبل از واریز، مبلغ نهایی را با ما هماهنگ کن. بعد از واریز، عکس رسید را در واتساپ بفرست.</p></section>`},
consult:()=>'',
contact:()=>`<section style="max-width:640px"><h1>تماس با ما</h1><p>پیامت را بنویس؛ در واتساپ آماده‌ی ارسال می‌شود.</p><form><input name="n" placeholder="نام" autocomplete="name" required maxlength="60"><input name="c" placeholder="نام شرکت" maxlength="80"><input name="t" placeholder="موبایل یا ایمیل" required minlength="5" maxlength="80"><input name="s" placeholder="خدمت موردنیاز" required maxlength="80"><textarea name="m" rows="5" placeholder="توضیح پروژه" required minlength="10" maxlength="800"></textarea><input name="b" placeholder="بودجه‌ی تقریبی" maxlength="60"><input name="d" placeholder="زمان‌بندی مورد انتظار" maxlength="60"><button class="btn p">ادامه در واتساپ</button></form><p dir="ltr"><a href="tel:${B.phone}">${B.phone}</a></p><p><a href="mailto:${B.email}">${B.email}</a></p><p><a href="https://instagram.com/${B.me}">اینستاگرام ایلیا: <bdi>@${B.me}</bdi></a></p><p>${B.loc}</p></section>`};
const page=document.body.dataset.page;
if(q('#app'))q('#app').innerHTML=P[page]();
q(`nav a[data-p="${page}"]`).className='on';
const menu=o=>{q('header nav').classList.toggle('open',o);q('#mb').setAttribute('aria-expanded',o)};menu(false);
q('#mb').onclick=()=>menu(!q('header nav').classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
q('footer').innerHTML=`<p>${B.tagline}</p><a href="${ig}">اینستاگرام</a><a href="${tg}">تلگرام</a><a href="${wa}">واتساپ</a><p><a href="web-design-borujen.html">طراحی سایت در بروجن</a> <a href="web-design-shahrekord.html">طراحی سایت برای کسب‌وکارهای شهرکرد</a> <a href="corporate-website.html">طراحی سایت شرکتی</a> <a href="ecommerce-website.html">طراحی سایت فروشگاهی</a> </p><p>© PixelNest</p>`;
const sel=q('#plan');
if(sel){const list=DATA.pricing.filter(p=>p.price);const k=Math.trunc(+new URLSearchParams(location.search).get('p'));sel.value=k>=0&&k<list.length?k:0;
 const up=()=>{const p=list[sel.value],v=p.price/2;q('#amt').textContent='پیش‌پرداخت: '+fa(v);q('#send').href=wa+'?text='+encodeURIComponent(`سلام، برای پلن ${p.title} مبلغ ${fa(v)} واریز می‌کنم. رسید را می‌فرستم.`)};sel.onchange=up;up();
 q('#copy').onclick=async e=>{const n=CARD.no.replace(/-/g,'');try{await navigator.clipboard.writeText(n);e.target.textContent='کپی شد ✓'}catch{e.target.textContent=n}}}
const f=page==='contact'&&q('form');
if(f){f.s.value=new URLSearchParams(location.search).get('s')?.slice(0,80)||'';f.onsubmit=e=>{e.preventDefault();location.href=wa+'?text='+encodeURIComponent([['نام','n'],['شرکت','c'],['تماس','t'],['خدمت','s'],['توضیح','m'],['بودجه','b'],['زمان','d']].map(([l,k])=>l+': '+(f[k].value.trim()||'-')).join('\n'))}}
const ld=q('#loader');
if(ld){const done=()=>{ld.classList.add('out');setTimeout(()=>ld.remove(),600)};let seen;try{seen=sessionStorage.getItem('pn');sessionStorage.setItem('pn','1')}catch{}seen?ld.remove():setTimeout(done,600)}

document.addEventListener&&document.addEventListener('pointermove',e=>{const k=e.target.closest&&e.target.closest('.card');if(!k)return;const r=k.getBoundingClientRect();k.style.setProperty('--mx',e.clientX-r.left+'px');k.style.setProperty('--my',e.clientY-r.top+'px')});

document.querySelectorAll&&document.querySelectorAll('a[href^="http"]').forEach(a=>a.rel='noopener noreferrer');
