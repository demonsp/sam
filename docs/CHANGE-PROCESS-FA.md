# روش ساخت نسخه و پچ — SAM POKER

> برای عامل بعدی: این دستورکار دقیق هر دور است. گام‌ها را به ترتیب انجام بده؛ هیچ‌کدام را جا نینداز.

## الف) نسخه کامل جدید (مثل v123)
1. درخت نسخه قبل را از ZIP ریلیز استخراج کن (محیط `/tmp` ممکن است بین جلسه‌ها پاک شده باشد):
   `unzip releases/SAM-STREAM-READY-vPREV-FIXED.zip -d /tmp/build-vNNN`
   سپس پوشه را کپی و rename کن: `SAM-STREAM-VPREV` ← `SAM-STREAM-VNNN`.
2. تغییرات را با اسکریپت پایتون روی درخت اعمال کن (جایگزینی دقیق + assert روی تعداد). فایل‌های نتیجه کاربر (`TABLE-ASSIGN-RESULT.txt`، `TABLE-WATCH.log`، `DIAGNOSE-RESULT.txt`) را هرگز دست نزن.
3. بامپ سراسری نسخه در همه فایل‌های متنی (پسوندهای ‎`.ps1 .bat .js .html .css .txt .md .ini .json`‎): جایگزینی `SAM-STREAM-VPREV ← VNNN`، `VPREV ← VNNN`، `vPREV ← vNNN`؛ BOM فایل‌ها حفظ شود؛ داخل آرشیو `SAM-STREAMER-XL.streamDeckProfile` (ZIP) هم manifestهای JSON همین جایگزینی را بگیرند. توجه: عنوان‌های تاریخی چنلج هم بامپ می‌شوند؛ در گام چنلج عنوان قبلی را با عنوان جدید «تنزل» بده و بلوک جدید را بالای آن بگذار.
4. چنلج داخل پکیج: بالای بخش «تازه‌های این نسخه» در `START-HERE.txt` و بالای عنوان نسخه در `README-FIXED-FA.txt` بلوک جدید بنویس (خلاصه کاربرپسند، بدون ادعای بی‌نقصی).
5. تست: اسکریپت `/tmp/test-vNNN.py` را از نسخه قبل مشتق کن (مسیرها و لیترال‌های نسخه + assertهای مخصوص تغییر این دور). معیار قبول: `PASS 0 issues`.
   jsdom: اگر `/tmp/jsdom-test` نیست: `npm install jsdom` (رجیستری npm در دسترس است)؛ هارنس روی هر ۹۳ HTML؛ فقط دو خطای محیطی `fetch is not defined` (alerts-control، chat-fallback) مجاز است.
6. ZIP کامل بساز: `zip -qr SAM-STREAM-READY-vNNN-FIXED.zip SAM-STREAM-VNNN`؛ MD5 و حجم را ثبت کن.
7. `releases/SAM-LATEST.txt` را **حتماً با فرمت کلید=مقدار** بنویس:
   ```
   version=vNNN
   file=SAM-STREAM-READY-vNNN-FIXED.zip
   url=https://raw.githubusercontent.com/demonsp/sam/arena/05773d05-sam/releases/SAM-STREAM-READY-vNNN-FIXED.zip
   md5=<32 رقم>
   size=<بایت>
   ```
   (فرمت قدیمی بدون «=» فقط برای سازگاری عقب‌رو توسط پارسر آپدیتر خوانده می‌شود؛ هرگز برنگردان.)
8. ابزار آپدیت را از درخت تازه بساز (۹ فایل): `UPDATE-NOW.bat update-sam.ps1 UPDATE-FA.txt APPLY-PATCH.bat apply-patch.ps1 RESTORE-PATCH.bat restore-patch.ps1 ROLLBACK-PREVIOUS.bat rollback-previous.ps1` ← `releases/SAM-UPDATE-TOOL.zip`.
9. هر سه اسپک را در `obs-patched/` کپی کن. در `releases/` فقط دو ZIP کامل آخر را نگه دار (قدیمی‌ترها را حذف کن؛ تاریخچه در گیت‌هاب می‌ماند).
10. در `README.md` بخش نسخه جدید را با لینک خام، حجم و MD5 **واقعی** بالای بخش نسخه قبل بگذار (نام موقت نماند). در `docs/obs-fixes-fa.md` بخش نسخه را به **انتهای** فایل اضافه کن. دفتر باگ (`docs/BUG-HUNT-LOG-FA.md`) را با یافته‌های این دور به‌روز کن.
11. کامیت و پوش: `git add -A` → کامیت با پیام `vNNN: ...` → `git push origin arena/05773d05-sam`.
12. روی گیت‌هاب را راستی‌آزمایی کن (curl به raw در سندباکس خراب است): `git ls-remote origin arena/05773d05-sam` و `git show FETCH_HEAD:releases/SAM-STREAM-READY-vNNN-FIXED.zip | md5sum` باید با MD5 اعلامی یکی باشد؛ `SAM-LATEST.txt` روی گیت‌هاب هم چک شود.
13. تحویل به کاربر به فارسی با لینک خام ZIP. هرگز ادعای «بی‌نقص/تمام» نکن؛ تست‌های انجام‌شده و موارد باز را صادقانه بگو.

## ب) پچ کوچک برای رفع سریع مشکل مشتری (SAM-PATCH.zip)
وقتی مشتری نسخه فعلی را نصب کرده و کانفیگ کرده و فقط چند فایل باید عوض شود:
1. درخت نسخه فعلی را مثل گام ۱ استخراج کن و فقط همان فایل‌ها را ویرایش کن.
2. یک ZIP بساز که **ورودی‌هایش مسیر نسبی از ریشه پکیج** باشد (مثلاً `01-MAIN-SCENES/05-STARTING-B-CHAT.html`)؛ در صورت نیاز فایل `PATCH-NOTES.txt` در ریشه ZIP بگذار (قبل از اعمال به مشتری نشان داده می‌شود).
3. **هرگز** فایل‌های شخصی را داخل پچ نگذار: `ALERTS/alert-config.json`، توکن‌ها/رازهای ALERTS، `SAM-WEBSOCKET.txt`، `99-FULL-PACK/assets/user-settings.js` و لاگ‌های نتیجه. (اپلای‌پچ حتی اگر باشند ردشان می‌کند، ولی پچ تمیز نفرست.)
4. پچ را در ریپو بگذار: `releases/SAM-PATCH.zip` و کامیت/پوش کن؛ لینک خامش را طبق قاعده تحویل فقط-گیت‌هاب به کاربر بده.
5. دستور مشتری: `SAM-PATCH.zip` را کنار `APPLY-PATCH.bat` در پوشه فعلی‌اش بگذارد، OBS بسته باشد، `APPLY-PATCH.bat` را بزند. برگشت: `RESTORE-PATCH.bat`.
6. اگر تغییر بزرگ بود (اسپک/صحنه تازه/تغییر نام)، پچ نگذار؛ نسخه کامل بساز (بخش الف) — آپدیت درجا از همان نسخه کامل می‌آید.

- شناسه آیتم (`id`) در هر صحنه/گروه باید یکتا باشد؛ بعد از کلون صحنه حتماً renumber ترتیبی انجام بده. هات‌کی `SelectScene` را فقط روی صحنه اصلی نگه دار (لیست در PROJECT-MEMORY) و F6 را فقط روی CAM 1 همان صحنه هدف بگیر. تست v124 هر سه را قفل می‌کند.

## قوانین تغییر نام (اسم‌ها API هستند)
- صحنه/سورس را بی‌دلیل rename نکن. اگر لازم شد: جایگزینی سراسری نام قدیمی ← جدید در همه فایل‌های متنی (اسپک‌ها، ps1ها، HTMLها، manifestهای Stream Deck داخل `STREAM-DECK-XL/` **و** داخل `SAM-STREAMER-XL.streamDeckProfile`)؛ روی `assign/diagnose` (و هر ps1 دارای ایموجی) BOM ‏UTF-8‏ بگذار؛ تست نبود نام لخت قدیمی اجرا شود.
- هنگام بامپ نسخه، فایل‌های نتیجه کاربر (`TABLE-ASSIGN-RESULT.txt` و...) استثنا هستند و نباید عوض شوند.

## چیدمان ریپو
- `releases/` : ZIPهای کامل (دو نسخه آخر) + `SAM-LATEST.txt` + `SAM-UPDATE-TOOL.zip` (+ در صورت صدور پچ `SAM-PATCH.zip`).
- `obs-patched/` : کپی اسپک‌های نسخه جاری برای مرجع.
- `docs/` : مستندات پروژه (همین فایل‌ها). `README.md` : چنلج کاربرپسند نسخه‌ها.
