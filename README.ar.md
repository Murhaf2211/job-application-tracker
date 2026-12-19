[English](README.md) · [Deutsch](README.de.md) · **العربية**

<div dir="rtl" lang="ar">

# متتبّع طلبات التوظيف (Job Application Tracker)

تطبيق ويب متكامل (Full-Stack) لإدارة طلبات التوظيف: تسجيل الشركات مع الشخص المسؤول والمسمّى الوظيفي وبيانات التواصل والحالة وتاريخ التقديم وموعد المقابلة، وتعديلها، وعرضها بوضوح في جداول مجمّعة حسب الحالة (قيد الانتظار / بانتظار الرد / سلبي / إيجابي). ويُبرز التقويم مواعيد مقابلات الطلبات التي تتقدّم بشكل إيجابي.

أُنشئ عام 2024 ضمن تدريبي المتقدّم كمطوّر Java.

واجهة المستخدم متاحة بالإنجليزية (الافتراضية) والألمانية والعربية، ويمكن التبديل بينها من شريط التنقّل.

## التقنيات

**الخادم (Backend)**
- Java 21 وSpring Boot 3.3.4 (Spring Web وSpring Security وSpring Data MongoDB)
- مصادقة JWT وتشفير كلمات المرور بـ BCrypt
- MongoDB
- Maven وJUnit 5 وMockito وJaCoCo
- GitHub Actions (البناء وتحليل SonarCloud)

**الواجهة (Frontend)**
- React 18 مع TypeScript وVite
- React Router وAxios وBootstrap / React-Bootstrap وReact Calendar

## الميزات

- تسجيل ودخول بـ JWT؛ واجهة الشركات لا تُتاح إلا برمز صالح
- إنشاء الشركات وتعديلها وحذفها (CRUD عبر REST API)
- جداول واضحة مفصولة حسب حالة الطلب
- عرض تقويم مع إبراز مواعيد المقابلات
- رابط للبحث عن عنوان الشركة في خرائط Google
- اختبارات وحدة لطبقة الخدمات في الخادم

## واجهة REST API

| الطريقة | المسار | الوصف |
|---|---|---|
| GET | `/api/companies` | جلب كل الشركات |
| POST | `/api/companies` | إنشاء شركة جديدة |
| PUT | `/api/companies/{id}` | تحديث شركة |
| DELETE | `/api/companies/{id}` | حذف شركة |
| GET | `/api/companies/status/{status}` | تصفية الشركات حسب الحالة |
| POST | `/api/register` | تسجيل مستخدم جديد (عام، يعيد JWT) |
| POST | `/api/login` | تسجيل الدخول (عام، يعيد JWT) |

## التشغيل محلياً

المتطلبات: Java 21 وMaven وNode.js/npm وقاعدة MongoDB يمكن الوصول إليها.

الخادم (المنفذ 8080):

<div dir="ltr">

```bash
export MONGO_URI="<MongoDB connection string>"
export JWT_SECRET="<random secret, at least 32 characters>"
cd backend
mvn spring-boot:run
```

</div>

متغيّر `JWT_SECRET` إلزامي: بدون مفتاح من 32 حرفاً على الأقل لن يبدأ الخادم. ويمكن اختيارياً ضبط `JWT_EXPIRATION_MS` لمدّة صلاحية الرمز بالمللي ثانية (الافتراضي: 24 ساعة).

الواجهة (خادم Vite للتطوير، يحوّل طلبات `/api` إلى `localhost:8080`):

<div dir="ltr">

```bash
cd frontend
npm install
npm run dev
```

</div>

اختبارات الخادم:

<div dir="ltr">

```bash
cd backend
mvn test
```

</div>

## النسخة التجريبية الحية / النشر

**النسخة الحية:** https://job-application-tracker-ql55.onrender.com (خطة Render المجانية – أول زيارة بعد الخمول قد تستغرق حتى دقيقة، Cold Start)

يعمل التطبيق كخدمة Docker واحدة: يقدّم خادم Spring Boot واجهة React المبنية كملفات ثابتة ويوفّر REST API تحت `/api/**` في الوقت نفسه. لا حاجة لمضيف واجهة منفصل ولا لإعداد CORS. قاعدة البيانات عنقود MongoDB Atlas مجاني، والاستضافة خطة Render المجانية.

### خطوات النشر

1. **MongoDB Atlas:** إنشاء عنقود مجاني (M0) ومستخدم قاعدة بيانات والسماح بالوصول من *Network Access* (للتجربة `0.0.0.0/0` لأن Render بلا عناوين IP ثابتة)، ثم نسخ سلسلة الاتصال (`mongodb+srv://...`).
2. **Render:** التسجيل في [render.com](https://render.com) وربط GitHub واختيار *New → Blueprint* ثم هذا المستودع؛ يقرأ Render ملف `render.yaml` وينشئ خدمة Docker مجانية.
3. **متغيّرات البيئة** عند النشر (تُطلب ولا تُحفظ في المستودع):
   - `MONGO_URI` – سلسلة الاتصال من Atlas
   - `JWT_SECRET` – مفتاح عشوائي من 32 حرفاً على الأقل
4. انتظار النشر وإدخال الرابط الذي يخصّصه Render أعلاه كنسخة حية.

ملاحظة: في خطة Render المجانية تتوقف الخدمة عند الخمول، لذا قد تستغرق أول زيارة بعد توقف حتى دقيقة (Cold Start).

## ملاحظة عن حالة المشروع

التسجيل والدخول منفّذان بالكامل: كلمات المرور مشفّرة بـ BCrypt والواجهة محمية بـ JWT. هذا مشروع تعلّم وتخرّج وليس تطبيقاً إنتاجياً. الشركات حالياً مشتركة بين المستخدمين (لا فصل لكل مستخدم بعد).

</div>
