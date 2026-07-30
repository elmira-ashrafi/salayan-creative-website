# Migration from Cloudflare to Node.js/Express

این سند تغییرات انجام شده برای حذف وابستگی به Cloudflare را شرح می‌دهد.

## تغییرات اصلی

### 1. Dependencies (package.json)
- **حذف شد:**
  - `@remix-run/cloudflare`
  - `@remix-run/cloudflare-pages`
  - `wrangler`
  - `miniflare`

- **اضافه شد:**
  - `@remix-run/node`
  - `@remix-run/express`
  - `express`
  - `compression`
  - `morgan`
  - `dotenv`

### 2. فایل‌های جدید
- **server.js**: سرور Express برای اجرای برنامه
- **.env.example**: نمونه‌ای از متغیرهای محیطی مورد نیاز

### 3. فایل‌های حذف شده
- **wrangler.toml**: تنظیمات Cloudflare Workers
- **functions/[[path]].js**: Handler صفحات Cloudflare

### 4. تغییرات کد

#### vite.config.js
- حذف `cloudflareDevProxyVitePlugin`

#### app/root.jsx
- تغییر import از `@remix-run/cloudflare` به `@remix-run/node`
- تغییر `context.cloudflare.env.SESSION_SECRET` به `process.env.SESSION_SECRET`

#### app/routes/api.set-theme.js
- تغییر import از `@remix-run/cloudflare` به `@remix-run/node`
- تغییر `context.cloudflare.env` به `process.env`

#### app/routes/contact/contact.jsx
- تغییر import از `@remix-run/cloudflare` به `@remix-run/node`
- تغییر همه‌ی `context.cloudflare.env` به `process.env`

#### app/routes/articles/route.jsx
- تغییر import از `@remix-run/cloudflare` به `@remix-run/node`

#### app/routes/articles_._index/route.jsx
- تغییر import از `@remix-run/cloudflare` به `@remix-run/node`

## راه‌اندازی

### 1. نصب Dependencies جدید
```bash
npm install
```

### 2. تنظیم متغیرهای محیطی
```bash
cp .env.example .env
```

سپس `.env` را ویرایش کنید و مقادیر مورد نیاز را وارد کنید:
- `SESSION_SECRET`: یک رشته تصادفی برای رمزنگاری session
- `AWS_ACCESS_KEY_ID`: کلید دسترسی AWS برای SES
- `AWS_SECRET_ACCESS_KEY`: کلید مخفی AWS
- `EMAIL`: آدرس ایمیل برای دریافت پیام‌های فرم تماس
- `FROM_EMAIL`: آدرس ایمیل ارسال‌کننده

### 3. اجرای محیط Development
```bash
npm run dev
```

### 4. ساخت برای Production
```bash
npm run build
```

### 5. اجرای در Production
```bash
npm start
```

## Deploy

این برنامه الان یک برنامه استاندارد Node.js است و می‌تواند روی هر پلتفرمی که از Node.js پشتیبانی می‌کند، deploy شود:

- **Vercel**: فقط پوشه را به Vercel وصل کنید
- **Railway**: پروژه را با Railway متصل کنید
- **DigitalOcean App Platform**: از Dockerfile یا buildpack Node.js استفاده کنید
- **AWS EC2/Elastic Beanstalk**: برنامه Express را deploy کنید
- **Heroku**: از buildpack Node.js استفاده کنید
- **VPS (Ubuntu/Debian)**: با PM2 یا systemd اجرا کنید

### نمونه Deploy با PM2
```bash
npm install -g pm2
pm2 start server.js --name salayan
pm2 startup
pm2 save
```

## نکات مهم

1. همه‌ی متغیرهای محیطی را در پلتفرم deploy خود تنظیم کنید
2. `SESSION_SECRET` را در production حتما تغییر دهید
3. ایمیل `FROM_EMAIL` باید در AWS SES تایید شده باشد
4. Port پیش‌فرض 3000 است، اما با متغیر `PORT` قابل تغییر است

## مزایای این تغییرات

✅ عدم وابستگی به Cloudflare
✅ قابلیت deploy در هر پلتفرم Node.js
✅ استفاده از استانداردهای Node.js
✅ سادگی بیشتر در configuration
✅ انعطاف‌پذیری بیشتر در انتخاب hosting

