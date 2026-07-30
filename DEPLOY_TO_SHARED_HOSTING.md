# راهنمای استقرار سایت روی Shared Hosting

## ✅ تبریک! سایت شما به SPA (Single Page Application) تبدیل شد

سایت شما اکنون کاملاً مستقل از Cloudflare است و می‌تواند روی هر Shared Hosting معمولی (cPanel، DirectAdmin و...) اجرا شود.

---

## 📁 فایل‌های آماده برای آپلود

تمام فایل‌های مورد نیاز در پوشه **`build/client`** قرار دارند:

```
build/client/
├── .htaccess          # تنظیمات routing
├── index.html         # صفحه اصلی
├── assets/            # فایل‌های JS، CSS، تصاویر
└── ...
```

---

## 🚀 مراحل استقرار

### مرحله ۱: آپلود فایل‌ها

1. **وارد cPanel یا File Manager هاستتان شوید**

2. **محتویات پوشه `build/client` را آپلود کنید**
   - همه فایل‌ها و پوشه‌های داخل `D:\projects\salayan\portfolio-master\build\client` 
   - به داخل پوشه `public_html` یا `www` یا `htdocs` (بسته به هاست شما)

3. **مطمئن شوید فایل `.htaccess` هم آپلود شده است**
   - این فایل برای routing صحیح ضروری است
   - اگر قبلاً `.htaccess` داشتید، محتوای جدید رو به اون اضافه کنید

### مرحله ۲: بررسی فایل .htaccess

فایل `.htaccess` باید شامل این کدها باشه:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Redirect all requests to index.html for client-side routing
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>
```

### مرحله ۳: تنظیم فرم تماس (اختیاری)

فرم تماس از سرویس **EmailJS** استفاده می‌کنه که رایگان هست:

1. **ثبت‌نام در EmailJS:**
   - بروید به https://www.emailjs.com/
   - یک اکانت رایگان بسازید

2. **ایجاد سرویس:**
   - یک Email Service جدید اضافه کنید (Gmail، Outlook و...)
   - Service ID رو کپی کنید

3. **ایجاد Template:**
   - یک Email Template بسازید
   - Template ID رو کپی کنید

4. **دریافت Public Key:**
   - از بخش Account Settings، Public Key رو کپی کنید

5. **ویرایش فایل contact:**
   - فایل `assets/route-[hash].js` رو که شامل کد فرم تماس هست پیدا کنید
   - این مقادیر رو پیدا و جایگزین کنید:
     ```javascript
     const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'; 
     const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
     const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
     ```

   **نکته:** این کار نیاز به rebuild داره. بعد از تغییر، دوباره `npm run build` بزنید.

---

## 🔧 بهینه‌سازی (اختیاری)

### فعال‌سازی GZIP Compression

فایل `.htaccess` از قبل شامل تنظیمات GZIP هست:

```apache
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>
```

### تنظیم Browser Caching

تنظیمات caching هم از قبل در `.htaccess` موجود هست.

---

## ✅ بررسی نهایی

بعد از آپلود، سایتتون رو باز کنید و این موارد رو چک کنید:

- ✓ صفحه اصلی لود می‌شه؟
- ✓ منوها کار می‌کنن؟
- ✓ تصاویر نمایش داده می‌شن؟
- ✓ انیمیشن‌ها کار می‌کنن؟
- ✓ تغییر تم (Dark/Light) کار می‌کنه؟
- ✓ فرم تماس کار می‌کنه؟ (اگر EmailJS رو تنظیم کردید)

---

## ⚠️ مشکلات رایج و راه‌حل‌ها

### مشکل ۱: صفحات داخلی 404 می‌دن
**راه‌حل:** مطمئن بشید فایل `.htaccess` در ریشه سایت آپلود شده

### مشکل ۲: تصاویر لود نمی‌شن
**راه‌حل:** مطمئن بشید پوشه `assets` کامل آپلود شده

### مشکل ۳: فرم تماس کار نمی‌کنه
**راه‌حل:** اگر EmailJS رو تنظیم نکردید، فرم کار نمی‌کنه. باید حتماً تنظیمش کنید.

### مشکل ۴: خطای "Forbidden" یا "500"
**راه‌حل:** 
- مجوزها (Permissions) رو چک کنید: پوشه‌ها 755 و فایل‌ها 644
- با پشتیبانی هاست تماس بگیرید تا `mod_rewrite` فعال باشه

---

## 📝 نکات مهم

1. **بدون نیاز به Node.js:** سایت کاملاً استاتیک هست و نیازی به Node.js روی سرور نیست

2. **بدون نیاز به Database:** همه چیز client-side هست

3. **سرعت بالا:** فایل‌ها به صورت استاتیک سرو می‌شن

4. **سازگاری:** با تمام shared hostingها کار می‌کنه

5. **امنیت:** تمام کدها client-side اجرا می‌شن

---

## 🔄 بروزرسانی سایت

برای بروزرسانی:

1. تغییرات رو در کد ایجاد کنید
2. دستور `npm run build` رو بزنید
3. محتویات جدید `build/client` رو آپلود کنید

---

## 📧 پشتیبانی

اگر مشکلی داشتید:

1. فایل‌های console browser رو چک کنید (F12)
2. مطمئن بشید `.htaccess` درست کار می‌کنه
3. با پشتیبانی هاستتون تماس بگیرید

---

**موفق باشید!** 🎉

