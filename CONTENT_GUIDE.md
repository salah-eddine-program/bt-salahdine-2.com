# دليل إضافة المحتوى

يُبنى الموقع كملفات ثابتة. لا توجد لوحة تحكم أو قاعدة بيانات. أضف ملف Markdown داخل مجموعة المحتوى المناسبة، ثم شغّل `npm run build` وراجع `dist/` قبل حفظ التغيير.

## مشروع جديد

أنشئ `src/content/projects/<slug>.md` ببيانات YAML في بداية الملف. الحقول المطلوبة هي `title` و`lang`، أما الفئة والتقنيات والوسوم فلها قيم افتراضية. مثال:

```md
---
title: Project name
description: A factual short description.
lang: en
category: Electronics
technologies: [Arduino, C++]
status: experimental
role: Describe only your verified contribution.
images: [/project/images_project/example.jpg]
tags: [embedded]
---
Write the project details here. Add measurement evidence before making performance claims.
```

حالات المشروع المتاحة: `completed`, `in-progress`, `experimental`, `archived`. لا تحدد حالة قبل مراجعة المستودع أو مستند المشروع.

## التعليم وTP

أضف `src/content/education/<slug>.md` مع `title`, `lang`, `kind`, وحقول مثل `institution`, `startYear`, `endYear`, و`files`. قيم `kind`: `degree`, `tp`, `report`, `thesis`, `certificate`.

## الخبرة والعمل

أضف ملفاً إلى `src/content/work/`. حدد نوع التجربة في `kind`: `employment`, `temporary`, `practical`, `family-business`, أو `volunteering`. أضف تاريخاً ومكاناً عاماً ومهاماً وأدوات عند توفرها.

## التدريس والرحلات والخدمة الوطنية

استخدم `src/content/teaching/` للدروس والتجارب التعليمية، و`src/content/travel/` للرحلات، و`src/content/national-service/` للمعلومات العامة المصرح بنشرها. إحداثيات الرحلات اختيارية ولا تُضاف إلا بعد تأكيدها. لا تضف أي معلومات عسكرية حساسة أو بيانات طلاب.

## مقالة

أضف `src/content/journal/<slug>.md` مع `title`, `summary`, `pubDate`, `category`, `lang`, و`draft`. أبقِ `draft: true` إلى حين المراجعة. يمكن تنظيم المقال حسب الوسوم وربطه بمحتوى آخر باستخدام `related`.

## ترجمة

أنشئ نسخة مستقلة لكل لغة مع `lang: ar`, `fr`, أو `en`. لا تعتمد ترجمة آلية نهائية للمعلومات الشخصية؛ سجل العبارات التي تحتاج مراجعة في `TRANSLATION_REVIEW.md`.

## الصور والوثائق

ضع الصور والملفات القابلة للنشر داخل `public/images/` أو `public/documents/` وأشر إلى مسارها من جذر الموقع، مثل `/images/photo.jpg`. استخدم نصاً بديلاً يصف الصورة. احتفظ بالمصادر الأصلية، ولا تنشر مستندات شخصية أو صوراً لا تملك حق نشرها.
