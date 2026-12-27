Object.assign(DATA.brand,{email:'es.ilia2008000@gmail.com',me:'hexmor.official',en:'Iliya Bandei Broujeni',owner:'ایلیا بنده‌ای بروجنی'});
const EXTRA={
brands:['Alma','Charger Ice Cream','Pooshak Ghermez','FiberWall','Danako Coffee','Amlak Sobhan','Fanos Gym','Zells Cafe and Resto','Fanos Coffee','Mario Club'],
teams:['باشگاه فرهنگی ورزشی بروجن','FC Payamsepehr','Yaran Farrokhshahr'],
tags:['LLM, PDF, Web','PHP, JavaScript, UI','Web, Database, Admin panel','Web, Database, Billing'],
ideas:[
['خواندن دست‌خط و متن فارسی','تبدیل عکس کتاب و دست‌نوشته به متن قابل ویرایش.','Computer Vision, Deep Learning'],
['چت‌بات پرسش‌وپاسخ دانشگاهی','پاسخ به سؤال دانشجو با جست‌وجو در آیین‌نامه‌ها و نمایش منبع.','RAG, LLM, Python'],
['تشخیص بیماری گیاهان','شناسایی بیماری از عکس برگ و پیشنهاد راه‌حل.','CNN, PyTorch'],
['تبدیل گفتار فارسی به متن','رونویسی کلاس و جلسه همراه با خلاصه‌ی خودکار.','Speech, NLP'],
['تحلیل احساس نظرات کاربران','دسته‌بندی نظرها به مثبت، منفی و خنثی و یافتن موضوعات پرتکرار.','NLP, Transformers'],
['پیشنهاددهنده‌ی درس و منبع','پیشنهاد مسیر مطالعه بر اساس هدف و سطح.','Recommender, Data']],
certs:[
['One Million Prompters','Dubai Future Foundation'],
['Apply AI at Work','OpenAI Academy, ID 203979751'],
['Claude 101','Claude Academy','https://academy.claude.com/verify/34e2269472dbd2e56c883c13d3bf464c'],
['AI capabilities and limitations','Claude Academy','https://academy.claude.com/verify/3c147ea7f402a2b39dfd5f76833251f5']],
articles:[
['هویت ماندگار از یک ایده‌ی روشن شروع می‌شود: برند شما چه حسی باید منتقل کند و برای چه کسی است.','بعد از آن، لوگو، رنگ و فونت را طوری انتخاب کنید که در اندازه‌ی کوچک و بزرگ خوانا بمانند.','در آخر همه چیز را در یک راهنمای کوتاه بنویسید تا هر پست، پوستر و صفحه یک‌دست دیده شود.'],
['وب امروز به تجربه‌ای سریع و روشن نیاز دارد. حرکت وقتی خوب است که به کاربر کمک کند، نه اینکه حواسش را پرت کند.','تایپوگرافی درشت و جسور می‌تواند جای تصویرهای سنگین را بگیرد و سرعت سایت را بالا نگه دارد.','از همان اول صفحه را برای موبایل طراحی کنید و خوانایی و دسترس‌پذیری را جدی بگیرید.'],
['در طراحی کاربرمحور، تصمیم‌ها بر اساس نیاز واقعی کاربر گرفته می‌شوند، نه سلیقه‌ی طراح.','با چند گفت‌وگوی کوتاه شروع کنید، یک نمونه‌ی ساده بسازید و آن را به کاربر بدهید.','هر جا کاربر گیر کرد، طرح را اصلاح کنید و دوباره امتحان کنید.']]};
DATA.pricing.forEach((p,i)=>{p.price=[9000000,35000000,80000000,0][i]});
EXTRA.teams=['باشگاه نگین رز سپاهان بروجن','FC Payamsepehr','یاران فرخ‌شهر'];
const CARD={no:'6219-8619-8840-3191',name:'زینب شفیعی',bank:'بانک سامان'};
DATA.projects=DATA.resume.projects.map((p,i)=>({...p,cat:EXTRA.tags[i],art:i}));
