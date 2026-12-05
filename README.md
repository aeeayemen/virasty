# Virasty App Showcase & Dynamic CMS

موقع تعريفي واستعراضي ديناميكي لتحميل تطبيق **فيراستي (Virasty)** على منصات **Android** و **iOS** و **Web & Desktop**، مزوّد بلوحة تحكم متكاملة بنفس الهوية البصرية للموقع.

## المميزات الرئيسية
- **واجهة أمامية عصرية ومتجاوبة:** مبنية بـ HTML5 و CSS3 و Vanilla JavaScript مع خط `Cairo` وأيقونات `Font Awesome 6.5.1` وباليت ألوان تقنية احترافية.
- **دعم 3 لغات داخل الصفحة (`AR` / `FA` / `EN`):** تبديل فوري للغة والاتجاه (`RTL` / `LTR`) مع حفظ اختيار المستخدم.
- **سلايدر تفاعلي لشاشات التطبيق:** عرض هواتف واقعية بنسبة `9:19` مع دعم السحب باللمس، التشغيل التلقائي، وإمكانية إضافة صور مخصصة من لوحة التحكم.
- **حركات تمرير خفيفة واحترافية:** ظهور متدرج للأقسام عبر `IntersectionObserver` مع دعم `prefers-reduced-motion`.
- **باك إند متكامل:** مبني بـ **Node.js + Express + MySQL** مع مصادقة **JWT** وتشفير كلمات المرور عبر `bcryptjs`.
- **لوحة تحكم (`/admin`):**
  - إحصائيات نقرات التحميل والروابط النشطة.
  - إدارة روابط التنزيل والمتاجر (إضافة، تعديل، تعطيل/تفعيل، حذف).
  - إدارة شاشات السلايدر ورفع الصور.
  - محرر ترجمات مباشر للغات الثلاث.
  - إدارة إعدادات الهوية والشعار وشاشة التحميل (Preloader).

## التقنيات المستخدمة
- **Frontend:** HTML5, CSS3, JavaScript (ES6+), Font Awesome 6.5.1, Google Fonts (`Cairo`)
- **Backend:** Node.js, Express.js, MySQL (`mysql2`), JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `multer`

## التشغيل المحلي
1. استنساخ المستودع وتثبيت الحزم:
   ```bash
   npm install
   ```
2. إعداد متغيرات البيئة في ملف `.env`:
   ```env
   PORT=3000
   DB_HOST=your-mysql-host
   DB_PORT=3306
   DB_USER=your-mysql-user
   DB_PASSWORD=your-mysql-password
   DB_NAME=your-database-name
   JWT_SECRET=your-secret-key
   JWT_EXPIRES_IN=7d
   ```
3. زراعة البيانات الأولية (اختياري):
   ```bash
   npm run seed
   ```
4. تشغيل الخادم:
   ```bash
   npm start
   ```
- الموقع الرئيسي: `http://localhost:3000`
- لوحة التحكم: `http://localhost:3000/admin/login.html`
