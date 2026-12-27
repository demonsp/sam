# SAM — SAM POKER Stream Package

ریپازیتوری پروژه‌ی استریم برند **SAM POKER** (تم قرمز/عنکبوتی/پوکر) برای OBS.

## نسخه v42 آماده — بازگشت لوگوی اصلی + گروه‌بندی رنگی سورس‌ها + تاگل چت

**دانلود مستقیم ZIP کامل v41:**
https://raw.githubusercontent.com/demonsp/sam/arena/eded9175-sam/releases/SAM-STREAM-READY-v42-FIXED.zip

مسیر استفاده: Extract در `Desktop\sam\SAM-STREAM-V42` → اجرای `INSTALL-EVERYTHING.bat` (پروفایل OBS ‏SAM-STREAMER + داک SAM CHAT خودکار نصب می‌شود) → ایمپورت کالکشن → ایمپورت پروفایل Stream Deck XL → انتخاب یک‌باره‌ی وسایل (پنجره بازی، سه دوربین، میکروفون) و استریم‌کی → **فقط Start Stream**.

تازه‌های v42:

- **لوگوی اصلی برگشت**: شفاف‌سازی اشتباه v41 که بخشی از طرح لوگو را پاک کرده بود کاملاً برگردانده شد (فایل سالم قبلی، تأیید با اسکرین‌شات).
- **همه‌ی سورس‌ها گروه‌بندی و رنگ‌بندی شدند**: ‏🔴 GAME، ‏🔵 CAMERAS (هر سه دوربین)، ‏💬 CHAT، ‏⚪ OVERLAY+MIC — در هر صحنه؛ بدون جابه‌جایی حتی یک پیکسل.
- **تاگل چت**: ‏F6 روشن / Shift+F6 خاموش + دکمه‌های CHAT ON/OFF روی استریم‌دک.

تازه‌های v41 (سر جایش):

- **چت ادغام‌شده‌ی Twitch + Kick بدون هیچ تنظیمی**: صفحه‌ی داخلی `CHAT/chat-fallback.html` برای کانال‌های ‏SamPoker2026 از لحظه‌ی ایمپورت پیام‌ها را در یک لیست نشان می‌دهد (داخل قاب Chat و در داک SAM CHAT). ارتقای اختیاری به فید هاست‌شده‌ی allch.at (شامل YouTube) در راهنما توضیح داده شده.
- **ممیزی قاب‌ها**: قاب‌های خالی «Live Stream» (صحنه ۰۵) و «Supporters» (صحنه‌های ۱۲/۱۳) حذف شدند؛ همه‌ی قاب‌ها حالا سورس دارند.
- **لوگوی شفاف**: پس‌زمینه‌ی مشکی لوگو حذف شد تا روی صحنه‌ها مربع مشکی دیده نشود.
- نام صحنه‌ی ۰۲ یکدست شد: «02 MAIN 4 TABLES 1 CAM» (+ هماهنگی scene_order و دک استریم‌دک).

همه‌ی امکانات v40 سر جایش است: ‏CAM 3 و سوییچ سه زاویه دوربین (F9–F12)، هاتکی کامل صحنه‌ها/میکروفون/دوربین‌ها، پروفایل OBS با هاتکی سراسری، پروفایل دوصفحه‌ای Stream Deck XL ( ‏STREAM، ‏MIC با وضعیت، هر ۱۳ صحنه، دوربین‌ها، TAKE… ) و همه‌ی اصلاحات v39.

- راهنمای فارسی کامل: `docs/obs-fixes-fa.md`
  - مشاهده: https://github.com/demonsp/sam/blob/arena/eded9175-sam/docs/obs-fixes-fa.md
- JSONهای اصلاح‌شده (مشاهده/بکاپ؛ ایمپورت اصلی از ZIP بالاست):
  - `obs-patched/SAM-READY-STREAM-FIXED.json`
  - `obs-patched/SAM-READY-STREAM-SAFE-FIXED.json`
- صفحه‌ی چت داخلی: `obs-patched/CHAT/chat-fallback.html`
- پروفایل Stream Deck XL: ‏`obs-patched/stream-deck/SAM-STREAMER-XL.streamDeckProfile`
- پروفایل OBS + نصب‌کننده: ‏`obs-patched/SAM-PROFILE/`

## وضعیت

- مبنای v42، پکیج v41 است؛ هر دو JSON کامل به‌روزرسانی و داخل ZIP جدید قرار گرفته‌اند.
- انتخاب پنجره بازی، دوربین‌ها، میکروفون و استریم‌کی وابسته به پی‌سی/حساب است و یک بار بعد از ایمپورت انجام می‌شود؛ بقیه‌ی همه‌چیز آماده است.
