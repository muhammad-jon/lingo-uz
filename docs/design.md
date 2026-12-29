# Ta'lim platformasi: dizayn (demo)

**Maqsad:** bitta kursni kunma-kun roadmap bilan yig'ib, o'zimiz sinab ko'rish. Keyin Udemy'ga o'xshash platformaga kengaytirish.

**Demo doirasi:** kurs roadmapi, kunlik dars (video, maqola, mashq, test), progress. Kun o'tkazilsa reja suriladi.

**Hozir yo'q:** o'qituvchi paneli, savat, to'lov.

## Qarorlar
- **Next.js full stack:** o'qish Server Component'larda, yozish Server Action'larda, Telegram webhook kabi tashqi so'rovlar Route Handler'larda. Alohida backend yo'q.
- **Baza bitta: Coolify'dagi Postgres.** Drizzle baza emas, kod shu bazaga so'rov yuboradigan kutubxona. Jadvallar `src/server/db/schema.ts` da, o'zgarishlar tarixi `drizzle/` da.
- **Kurs kontenti** repo ichida fayl sifatida yoziladi va DB'ga yuklanadi. `slug` lar o'zgarmaydi, shunda qayta yuklaganda progress saqlanadi.
- **Auth faqat Telegram orqali.** Joriy foydalanuvchi `src/server/current-user.ts` dan olinadi, sessiya DB'da (30 kun).
  - *Mini App:* `initData` imzosi serverda tekshiriladi, kirish avtomatik.
  - *Brauzer:* bir martalik token bilan bot havolasi (5 daqiqa). Start'dan keyin botda kodni solishtirib tasdiqlash kerak: busiz kimdir o'z havolasini boshqaga yuborib, uning akkauntiga kirib olishi mumkin edi.
- **Kunlik eslatma** server ichida daqiqada bir tekshiriladi (`src/instrumentation.ts`), faqat production va `APP_URL` bilan. Bir necha nusxa ishlasa ham bazadagi `reminded_on` tufayli xabar bitta ketadi.
- **Materiallar:** videolar embed, maqolalar havola va manba nomi bilan. Begona matn ko'chirilmaydi.
- **Tillar:** `/uz`, `/ru`, `/en` (next-intl). Asosiysi `uz`, tanlangan til cookie'da saqlanadi. Matnlar `messages/*.json` da.
  - Havola va router faqat `src/routes` yoki `src/i18n/navigation` dan olinadi, tilni ular qo'shadi.
  - Kurs kontenti va bot xabarlari hozircha bir tilda.
- **Interfeys** avval telefonga moslanadi.

## Birinchi kurs
Rus tili 0 dan, A1, 16 hafta, kuniga 45 daqiqa. Reja va holati: `docs/course/russian-plan.md`. 1–16-haftalar yuklangan (`content/russian/week-*.ts`). «Grammatika» sahifasi darslardagi `grammar` bloklarini yig'adi, alohida yozilmaydi.

## Bosqichlar
1. Starterni tozalash va DB qatlami
2. Kurs roadmapi
3. Birinchi hafta materiallari va yuklash skripti
4. Roadmap, kunlik dars va progress sahifalari
5. Bir hafta sinov, keyin qolgan haftalar

## Internetga chiqarishdan oldin
- Ruscha matn va ovozlarni ona tili egasi tekshirishi
- Coolify'da deploy va bot webhook'i: [deploy.md](deploy.md)
