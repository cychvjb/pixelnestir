# گزارش بررسی فنی

روش: اجرای محلی در Chromium، بدون اینترنت (فونت CDN بارگذاری نشد). اعداد آزمایشگاهی‌اند، نه امتیاز PageSpeed.

## کارایی (موبایل ۳۷۵، مقایسه با سایت اولیه)
| صفحه | LCP قبل → بعد | CLS قبل → بعد | حجم قبل → بعد |
|---|---|---|---|
| index | 2.3s → 1.5 تا 2.5s (نوسان زیاد) | 0.001 → حداکثر 0.007 | 878KB → 284KB |
| about | 1.6s → 1.2 تا 1.7s | 0.001 → زیر 0.002 | 1013KB → 449KB |

INP اندازه‌گیری نشد. اقدامات: نسخه‌ی WebP لوگوها، کوتاه‌شدن loader و نمایش یک‌باره در هر نشست، فشرده‌سازی مدرک.

## دسترس‌پذیری و نمایش
برچسب برای فیلدها، فوکوس قابل‌دیدن، aria-expanded و Escape برای منو، رفع سرریز افقی در ۷۶۸ (منوی همبرگری تا ۹۶۰)، یک h1 در صفحه‌ی خدمات. کنتراست و صفحه‌خوان تست نشد.

## امنیت
- کلید API در بخش‌های بررسی‌شده دیده نشد؛ CSP موجود است.
- شماره کارت، تلفن و ایمیل شخصی عمومی‌اند؛ اگر عمدی نیست حذف کنید.
- تاریخچه‌ی Git در فایل zip نبود و بررسی نشد. وابستگی npm وجود ندارد.

## اعتبارسنجی
JavaScript با node --check. پروژه build، type check و lint ندارد. اعتبارسنج رسمی HTML و داده‌ی ساختاریافته اجرا نشد (JSON در مرحله‌ی قبل فقط از نظر ساختار بررسی شد). خطای style.css در اجرای محلی مربوط به مسیر /pixelnestir/ در 404.html است.

## باقی‌مانده
- srcset و AVIF، میزبانی محلی فونت.
- متن صفحه‌ها هم در HTML و هم در app.js تکرار شده است؛ بازسازی آن انجام نشد.
- فرم‌ها به واتساپ وابسته‌اند؛ ثبت درخواست روی سرور به بک‌اند نیاز دارد.
- لینک‌های خارجی، واتساپ و پرداخت روی سایت زنده تست شوند.

## انتشار و Search Console
1. محتوای پوشه را در مخزن pixelnestir جایگزین و push کنید (فایل‌های گزارش لازم نیستند).
2. صفحه‌ها، منو و فرم را روی گوشی تست کنید.
3. در Search Console پیشوند URL را تأیید و sitemap.xml را ثبت کنید.
4. با URL Inspection و Rich Results Test صفحه‌ها را بررسی کنید.
5. PageSpeed Insights را اجرا کنید.

## فایل‌های تغییرکرده نسبت به نسخه‌ی اولیه
404.html، SEO-REPORT.md، about.html، app.js، brand1.webp، brand10.webp، brand11.webp، brand12.webp، brand2.webp، brand3.webp، brand4.webp، brand5.webp، brand6.webp، brand7.webp، brand8.webp، brand9.webp، cert1.jpg، club1.webp، club2.webp، consult.html، consult.js، contact.html، corporate-website.html، ecommerce-website.html، fx.js، index.html، journal.html، pay.html، robots.txt، services.html، sitemap.xml، style.css، team1.webp، team2.webp، team3.webp، web-design-borujen.html، web-design-shahrekord.html، work.html
