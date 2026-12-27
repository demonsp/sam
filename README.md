# SAM — SAM POKER Stream Package

ریپازیتوری پروژه‌ی استریم برند **SAM POKER** (تم قرمز/عنکبوتی/پوکر) برای OBS.

## نسخه v40 آماده — چت ادغام‌شده + سه دوربین + هاتکی کامل + Stream Deck XL

**دانلود مستقیم ZIP کامل v40:**
https://raw.githubusercontent.com/demonsp/sam/arena/eded9175-sam/releases/SAM-STREAM-READY-v40-FIXED.zip

بعد از ایمپورت کالکشن در OBS فقط انتخاب وسایل می‌ماند (پنجره بازی، هر سه دوربین، میکروفون) + یک بار واردکردن آدرس چت و استریم‌کی. از آن به بعد: **فقط Start Stream**.

تازه‌های v40:

- **چت یکپارچه Twitch + Kick + YouTube** در قاب Chat هر صحنه اصلی (سرویس رایگان allch.at؛ بهترین انتخاب برای اینترنت ایران — راهنمای تنظیم داخل ZIP و داک بالا).
- **CAM 3 + سوییچ بین سه زاویه دوربین** با دکمه‌های CAM 1/2/3 و CAM OFF (کیبورد: F9 تا F12، اسلات دوم Shift+F9 تا F12).
- **هاتکی کامل** داخل کالکشن: صحنه‌ها Alt+1..، میکروفون F8، دوربین‌ها؛ و در پروفایل **SAM-STREAMER**: استریم Ctrl+Shift+F9 و… (نصب با `INSTALL-OBS-PROFILE.bat`).
- **پروفایل Stream Deck XL** دوصفحه‌ای «SAM POKER LIVE»: ‏STREAM، RECORD، MIC (با نمایش وضعیت)، هر ۱۳ صحنه، دوربین‌ها، TAKE، VCAM، STUDIO، SHOT — فایل `SAM-STREAMER-XL.streamDeckProfile` داخل ZIP.

همه اصلاحات v39 سر جایش است: بازی دقیقاً کادر خودش را پر می‌کند (قانون کم‌ریسک)، کمرا 1080p30 + Lanczos، صحنه‌های یک‌میز و BRB a، نسخه SAFE هماهنگ، ترنزیشن کامل 1080p.

- راهنمای فارسی کامل: `docs/obs-fixes-fa.md`
  - مشاهده: https://github.com/demonsp/sam/blob/arena/eded9175-sam/docs/obs-fixes-fa.md
- JSONهای اصلاح‌شده (مشاهده/بکاپ؛ ایمپورت اصلی از ZIP بالاست):
  - `obs-patched/SAM-READY-STREAM-FIXED.json`
  - `obs-patched/SAM-READY-STREAM-SAFE-FIXED.json`
- پروفایل Stream Deck XL: ‏`obs-patched/stream-deck/SAM-STREAMER-XL.streamDeckProfile`
- پروفایل OBS: ‏`obs-patched/SAM-PROFILE/SAM-STREAMER/basic.ini`
- نمونه transform: `obs-snippets/game-capture-transform.json`

## وضعیت

- مبنای v40، پکیج v39 FIXED است؛ هر دو JSON (اصلی Stinger و SAFE با Fade) کامل به‌روزرسانی و داخل ZIP جدید قرار گرفته‌اند.
- انتخاب پنجره بازی، دوربین‌ها و میکروفون داخل فایل ذخیره نمی‌شود و برای هر کامپیوتر بعد از ایمپورت انتخاب می‌شود.
