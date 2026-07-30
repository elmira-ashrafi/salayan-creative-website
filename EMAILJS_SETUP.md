# راهنمای تنظیم فرم تماس با EmailJS

## 📧 EmailJS چیست?

EmailJS یک سرویس رایگان هست که به شما اجازه می‌ده بدون نیاز به backend، ایمیل بفرستید.

---

## 🚀 مراحل تنظیم

### مرحله ۱: ثبت‌نام

1. بروید به https://www.emailjs.com/
2. روی "Sign Up" کلیک کنید
3. با ایمیل یا Google ثبت‌نام کنید
4. اکانتتون رو تأیید کنید

### مرحله ۲: اضافه کردن Email Service

1. بعد از ورود، بروید به **"Email Services"**
2. روی **"Add New Service"** کلیک کنید
3. یکی از گزینه‌ها رو انتخاب کنید:
   - **Gmail** (توصیه می‌شه)
   - **Outlook**
   - **Yahoo**
   - یا هر سرویس دیگه

4. اتصال رو برقرار کنید و **Service ID** رو کپی کنید
   - مثال: `service_abc123xyz`

### مرحله ۳: ایجاد Email Template

1. بروید به **"Email Templates"**
2. روی **"Create New Template"** کلیک کنید
3. یک template با این تنظیمات بسازید:

```
Subject: پیام جدید از سایت - {{from_email}}

Content:
از: {{from_email}}

پیام:
{{message}}
```

4. **Template ID** رو کپی کنید
   - مثال: `template_xyz789abc`

### مرحله ۴: دریافت Public Key

1. بروید به **"Account"** > **"General"**
2. **Public Key** رو پیدا و کپی کنید
   - مثال: `user_abc123xyz789`

### مرحله ۵: وارد کردن اطلاعات در کد

قبل از build، این فایل رو ویرایش کنید:

**فایل: `app/routes/contact/contact.jsx`**

خطوط 35-37 رو پیدا کنید:

```javascript
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; 
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
```

و با اطلاعات واقعی جایگزین کنید:

```javascript
const EMAILJS_SERVICE_ID = 'service_abc123xyz';     // از مرحله ۲
const EMAILJS_TEMPLATE_ID = 'template_xyz789abc';   // از مرحله ۳
const EMAILJS_PUBLIC_KEY = 'user_abc123xyz789';     // از مرحله ۴
```

همچنین خط 98 رو هم ویرایش کنید:

```javascript
to_email: 'your-email@example.com',  // ایمیل خودتون
```

به:

```javascript
to_email: 'info@yourwebsite.com',  // ایمیل واقعی که می‌خواید پیام‌ها بیاد
```

### مرحله ۶: Build مجدد

```bash
npm run build
```

### مرحله ۷: آپلود

محتویات `build/client` رو دوباره آپلود کنید.

---

## ✅ تست فرم تماس

1. بروید به صفحه Contact سایتتون
2. یک پیام تست بفرستید
3. چک کنید ایمیل رو دریافت کردید

---

## 💡 نکات مهم

### محدودیت پلن رایگان:
- **200 ایمیل در ماه**
- برای سایت‌های کوچک کافی هست
- اگر بیشتر نیاز دارید، پلن پولی بگیرید

### امنیت:
- Public Key عمومی هست و مشکلی نداره که در کد باشه
- EmailJS خودش spam prevention داره
- شما honeypot field هم دارید (فیلد name)

### پیکربندی Template:

در EmailJS می‌تونید template رو سفارشی کنید:

**متغیرهای موجود:**
- `{{from_email}}` - ایمیل فرستنده
- `{{message}}` - متن پیام
- `{{to_email}}` - ایمیل شما (دریافت‌کننده)

**مثال بهتر:**

```
Subject: 📬 پیام جدید از {{from_email}}

سلام،

یک پیام جدید از سایت دریافت شد:

───────────────────
از: {{from_email}}
───────────────────

{{message}}

───────────────────
این ایمیل به صورت خودکار ارسال شده است.
```

---

## 🔧 عیب‌یابی

### فرم ارسال نمی‌شه:
1. Console browser رو باز کنید (F12)
2. خطاها رو بخونید
3. مطمئن بشید اطلاعات EmailJS درسته

### ایمیل دریافت نمی‌شه:
1. Spam folder رو چک کنید
2. مطمئن بشید template درست تنظیم شده
3. در EmailJS dashboard، logs رو چک کنید

### خطای 401 Unauthorized:
- Public Key اشتباهه، دوباره کپی کنید

### خطای 400 Bad Request:
- Service ID یا Template ID اشتباهه

---

## 🎯 جایگزین‌های EmailJS

اگر EmailJS رو نمی‌خواید، می‌تونید از این سرویس‌ها استفاده کنید:

1. **Formspree** - https://formspree.io/
2. **Netlify Forms** - اگه روی Netlify deploy کنید
3. **Web3Forms** - https://web3forms.com/
4. **FormSubmit** - https://formsubmit.co/

---

**موفق باشید!** 📧

