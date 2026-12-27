# SAM — SAM POKER Stream Package

ریپازیتوری پروژه‌ی استریم برند **SAM POKER** (تم قرمز/عنکبوتی/پوکر) برای OBS.

## نسخه v39 FIXED آماده (ممیزی کامل) — همین را دانلود کن

**دانلود مستقیم ZIP کامل v39-FIXED:**
https://raw.githubusercontent.com/demonsp/sam/arena/eded9175-sam/releases/SAM-STREAM-READY-v39-FIXED.zip

بعد از دانلود فقط ۳ کار: Extract → دوبار کلیک روی `FIX-PATHS.bat` → در OBS گزینه
Scene Collection → Import و انتخاب `SAM-READY-STREAM-THIS-PC.json`.
بعد فقط پنجره بازی (در سورس‌های GAME) و دوربین Elgato Facecam Neo (در CAM 1/CAM 2) را انتخاب کن.

در v39 همه ایرادهای پیدا شده در کل پکیج رفع شده‌اند: بازی دقیقاً کادر خودش را پر می‌کند
(قانون کم‌ریسک حفظ شده)، کمرا روی 1080p30 + Lanczos، صحنه‌های گمشده یک‌میز و BRB a اضافه شدند،
نسخه SAFE هماهنگ شد، ترنزیشن با کیفیت کامل 1080p و طول کامل دوباره رندر شد، موزیک BRB وصل شد و هدف روی ۰٪ است.

- راهنمای فارسی کامل: `docs/obs-fixes-fa.md`
  - مشاهده: https://github.com/demonsp/sam/blob/arena/eded9175-sam/docs/obs-fixes-fa.md
- JSONهای اصلاح‌شده (مشاهده/بکاپ؛ ایمپورت اصلی از ZIP بالاست):
  - `obs-patched/SAM-READY-STREAM-FIXED.json`
  - `obs-patched/SAM-READY-STREAM-SAFE-FIXED.json`
- نمونه transform: `obs-snippets/game-capture-transform.json`

## وضعیت

- مبنای v39، پکیج v37 است؛ هر دو JSON (اصلی Stinger و SAFE با Fade) اصلاح و داخل ZIP جدید قرار گرفته‌اند.
- انتخاب پنجره بازی، دوربین و میکروفون داخل فایل ذخیره نمی‌شود و برای هر کامپیوتر بعد از ایمپورت انتخاب می‌شود.
