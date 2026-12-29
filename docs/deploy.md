# Coolify'ga chiqarish

Sayt `Dockerfile` orqali yig'iladi. Har deployda konteyner o'zi: jadvallarni yangilaydi → kursni yuklaydi (progress saqlanadi) → saytni ochadi. Birortasi xato bersa, yangi konteyner to'xtaydi va eski versiya ishlayveradi.

## Bir marta sozlash

1. **New Resource → GitHub repo.** Build Pack: `Dockerfile`, Port: `3000`.
2. **Domains:** `https://...` manzilni yozing (DNS'da A yozuvi serverga qaragan bo'lsin).
3. **Environment Variables** (hammasi faqat runtime uchun, "Build Variable" belgisi kerak emas):

   | Nomi | Qiymati |
   |---|---|
   | `DATABASE_URL` | Postgres resursidagi **ichki** manzil ("Postgres URL (internal)"). Ilova va baza bitta tarmoqda bo'lsin |
   | `TELEGRAM_BOT_TOKEN` | BotFather bergan token |
   | `APP_URL` | Sayt manzili, masalan `https://kurs.example.uz` |
   | `REVIEW_KEY` | Tekshiruv sahifasi kaliti: `openssl rand -hex 16` (ixtiyoriy, qarang: `content/README.md`) |

4. **Birinchi deploydan oldin bazadan zaxira nusxa oling** (Postgres → Backups).
5. **Deploy.** Logda `112 kun yuklandi` va `Ready` chiqishi kerak. Tekshirish: `https://.../api/health/` → `{"ok":true}`.
6. **Bot:** Coolify'dagi ilova terminalida bir marta `node ops/bot.mjs webhook`. Shundan keyin shu bot bilan `npm run bot:dev` ishlamaydi, lokal ish uchun BotFather'da alohida bot oching.
   Bu buyruq botga `/eslatma` menyusini ham qo'shadi. Kunlik eslatmalarni sayt o'zi yuboradi, alohida cron kerak emas: `APP_URL` to'g'ri bo'lsa yetarli.
7. **BotFather:** Mini App manzilini (Menu Button) saytga yo'naltiring.

## Keyin

- Yangilash: `main` ga push va deploy. Kontent ham shu bilan birga yangilanadi.
- Kontentdan kun olib tashlangan bo'lsa, yuklash ataylab to'xtaydi. Kunni progressi bilan o'chirishga rozi bo'lsangiz, avval lokalda: `npm run content:load -- --prune`.
- Image'ni qaytarish (Rollback) bazadagi migratsiyani orqaga qaytarmaydi.
