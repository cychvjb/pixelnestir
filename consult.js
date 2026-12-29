(()=>{if(document.body.dataset.page!=='consult')return;
const radios=(n,a)=>`<div class="calc">${a.map((t,i)=>`<label><input type="radio" name="${n}" value="${t}" ${i?'':'checked'}><span>${t}</span></label>`).join('')}</div>`;
document.querySelector('#app').innerHTML=`<section style="max-width:640px"><h1>مشاوره‌ی رایگان</h1><div class="card"><div class="steps"><i></i></div><form novalidate>
<fieldset><h3>برای چه کاری کمک می‌خواهی؟</h3>${radios('service',DATA.services.map(s=>s.title))}</fieldset>
<fieldset hidden><h3>بودجه‌ات حدوداً چقدر است؟</h3>${radios('budget',['هنوز نمی‌دانم','تا ۱۰ میلیون','۱۰ تا ۴۰ میلیون','بیشتر از ۴۰ میلیون'])}<textarea name="message" rows="4" maxlength="600" placeholder="درباره‌ی پروژه‌ات بگو"></textarea></fieldset>
<fieldset hidden><h3>چطور با تو تماس بگیریم؟</h3><input name="name" placeholder="نام" autocomplete="name" required><input name="phone" placeholder="شماره موبایل" required><input name="website" class="trap" tabindex="-1" autocomplete="off"></fieldset>
<p id="msg" role="status"></p><button type="button" class="btn" id="back" hidden>قبلی</button><button class="btn p" id="next">بعدی</button></form></div></section>`;
const f=document.querySelector('form'),steps=[...f.querySelectorAll('fieldset')],$=s=>document.querySelector(s);let n=0;
const show=()=>{steps.forEach((s,i)=>s.hidden=i!==n);$('#back').hidden=!n;$('#next').textContent=n===2?'ارسال درخواست':'بعدی';$('.steps i').style.width=(n+1)/3*100+'%';$('#msg').textContent=''};
$('#back').onclick=()=>{n--;show()};show();
f.onsubmit=async e=>{e.preventDefault();if(n<2){n++;return show()}
 const d=Object.fromEntries(new FormData(f));
 if(!d.name.trim()||!d.phone.trim())return $('#msg').textContent='نام و راه تماس را وارد کن.';
 if(!/^(\+98|0098|0)?9\d{9}$/.test(d.phone.replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[\s-]/g,'')))return $('#msg').textContent='شماره موبایل را کامل وارد کن، مثل ۰۹۱۲۳۴۵۶۷۸۹.';
 const url='https://wa.me/989938277055?text='+encodeURIComponent(`درخواست مشاوره\n\nنام: ${d.name}\nتماس: ${d.phone}\nخدمت: ${d.service}\nبودجه: ${d.budget}\n\n${d.message}`);
 f.innerHTML=`<div class="done"><b>✓</b><h2>پیامت آماده است</h2><p>در واتساپ دکمه‌ی ارسال را بزن تا به دست ما برسد.</p><a class="btn p" id="wa" href="${url}">باز کردن واتساپ</a></div>`;
 location.href=url};
})();
