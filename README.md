# SAM — SAM POKER Stream Package

ریپازیتوری پروژه‌ی استریم برند **SAM POKER** (تم قرمز/عنکبوتی/پوکر) برای OBS.

## نسخه FIXED آماده (رفع کمرا + گیم‌کپچر) — همین را دانلود کن

**دانلود مستقیم ZIP کامل v38-FIXED:**
https://raw.githubusercontent.com/demonsp/sam/arena/eded9175-sam/releases/SAM-STREAM-READY-v38-FIXED.zip

بعد از دانلود فقط ۳ کار: Extract → دوبار کلیک روی `FIX-PATHS.bat` → در OBS گزینه
Scene Collection → Import و انتخاب `SAM-READY-STREAM-THIS-PC.json`.
بعد فقط پنجره بازی (در سورس‌های GAME) و دوربین Elgato Facecam Neo (در CAM 1/CAM 2) را انتخاب کن؛
بقیه (پر شدن دقیق کادر بازی، قانون کم‌ریسک، رزولوشن واقعی کمرا، Lanczos) از قبل در فایل تنظیم شده.

- راهنمای فارسی کامل: `docs/obs-fixes-fa.md`
  - مشاهده: https://github.com/demonsp/sam/blob/arena/eded9175-sam/docs/obs-fixes-fa.md
- JSONهای اصلاح‌شده (مشاهده/بکاپ؛ ایمپورت اصلی از ZIP بالاست):
  - `obs-patched/SAM-READY-STREAM-FIXED.json`
  - `obs-patched/SAM-READY-STREAM-SAFE-FIXED.json`
- نمونه transform: `obs-snippets/game-capture-transform.json`

## وضعیت

- مبنای FIXED، پکیج v37 (`SAM-STREAM-READY-v37.zip`) است؛ هر دو JSON (اصلی و SAFE)
  اصلاح و داخل ZIP جدید قرار گرفته‌اند. مسیر فایل‌ها مثل قبل با `FIX-PATHS.bat` تنظیم می‌شود.
- انتخاب پنجره بازی، دوربین و میکروفون داخل فایل ذخیره نمی‌شود و برای هر کامپیوتر بعد از ایمپورت انتخاب می‌شود.
