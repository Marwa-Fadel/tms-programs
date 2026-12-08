# TMS Programs — تاسك تدريبي للمعمارية

ميزة `programs` مبنية وفق Feature-based Clean Architecture
(NestJS + Prisma 7 + PostgreSQL).

## الـ Endpoints

| Method | Path            | الوصف                                   |
| ------ | --------------- | --------------------------------------- |
| GET    | `/api/programs` | قائمة البرامج مرتبة حسب الاسم              |
| POST   | `/api/programs` | إنشاء برنامج `{ name, description? }`   |

## قواعد العمل (طبقة application)

- يُنظَّف الاسم بـ `trim`، ويُرفض إن كان فارغاً: `400` مع `PROGRAM_NAME_REQUIRED`
- الاسم فريد: `409` مع `PROGRAM_NAME_ALREADY_EXISTS`

## هيكلية الميزة

```text
src/features/programs/
  programs.module.ts
  domain/program.types.ts                      ← الأنواع والعقد والـ Symbol
  application/programs.application.service.ts  ← منطق العمل والأخطاء
  infrastructure/programs-prisma.repository.ts ← استعلامات Prisma فقط
  presentation/http/
    programs.controller.ts                     ← خفيف بدون منطق
    dto/create-program.dto.ts                  ← قواعد التحقق
```