# Kurs kontenti

Har bir kurs bitta `.ts` fayl va `course` ni eksport qiladi (`CourseContent`, qarang: `src/server/content/format.ts`).

- Yuklash: `npm run content:load`. Qayta yuklash xavfsiz, progress saqlanadi.
- Kun `slug` ini o'zgartirmang: progress unga bog'langan.
- Faylda yo'q kun DB'da bo'lsa, yuklash to'xtaydi. Uni progressi bilan o'chirish: `npm run content:load -- --prune`.
- Begona matnni ko'chirmang: havola va manba nomini bering, izohni o'zimiz yozamiz.

## Ovoz

- Kontentda `say('Приве́т!', 'dima')` yoziladi (`content/russian/voice.ts`), fayl manzili o'zi chiqadi. Urg'u belgisi shart.
- `npm run content:audio` yetishmagan fayllarni `public/audio/` da yaratadi ([uv](https://docs.astral.sh/uv/) kerak), keyin `npm run content:load`.
- Bor fayl qayta yozilmaydi. Jonli ovoz yozilsa, shu nom bilan ustiga qo'ying. Qayta yaratish uchun faylni o'chiring.
- Sintezator xato o'qiydigan so'zlar: `scripts/audio/generate.py` dagi `FIXES`.

## Lug'at

Yangi so'zlar ro'yxatida `data: { vocab: true, words: [...] }` yozing: kun tugatilgach, so'zlar «So'zlarni takrorlash» navbatiga tushadi. Harf, talaffuz va gap mashqlariga qo'ymang. Tarjimasi boshqa so'zniki bilan bir xil bo'lmasin, farqini qavsda yozing: «yaxshi (qanaqa?)» — takrorlashda faqat tarjima ko'rinadi.

## Yozma javobli savol

Testda `options`/`answer` o'rniga `accept: ['де́вять', '9']` yozilsa, o'quvchi javobni o'zi yozadi. Birinchisi namuna sifatida ko'rsatiladi. Katta harf, urg'u, ё/е va tinish belgisi farq qilmaydi. Tayyor yordamchilar: `content/russian/helpers.ts`.

## Harf mashqi

`type: 'drill', data: drill('ша ща', [['ща', 'Ш Щ']])` (`content/russian/drill.ts`): bo'g'inlarni o'qib tekshirish, keyin eshitib harfni topish. To'g'ri javob aytilgan bo'g'indan topiladi, shuning uchun variantlardan faqat bittasi unda bo'lsin. So'z va sonda javobni o'zingiz yozing: `['семь', '7 8', '7']`.

## Gap tuzish, ko'cha yozuvi, ovoz yozish

- `type: 'build', data: build([['Bu — mushuk.', 'Э́то кот.', { extra: 'я' }]])` (`content/russian/build.ts`). Boshqa tartib ham to'g'ri bo'lsa, `also` ga yozing.
- So'zlar ro'yxatida `look: 'signs'` va har so'zda `sign: 'red'`: peshtaxta ko'rinishi. Savolda: `sign: { text: 'МЕТРО', tone: 'red' }`.
- `record: true`: har gap tagida ovoz yozish tugmasi.
- Hafta nazoratida izoh oxiriga `(3-kun)` deb yozing: xato qilgan o'quvchiga shu kun takrorga tavsiya qilinadi.

## O'quvchilar izohlari

- Har bo'lim burchagidagi belgi orqali yoziladi (`feedback` jadvali), admin `/dashboard/feedback` da ko'radi.
- Izoh bo'limga tur va sarlavha orqali bog'langan: sarlavha o'zgarsa, eski izohlar o'quvchi oynasida ko'rinmaydi, admin sahifasida qoladi.
- Tuzatilgandan keyin holatini «Tuzatildi» qiling: o'quvchi shu belgini ko'radi.

## Savollar

- Variantlar ekranda o'zi aralashadi (`src/server/content/option-order.ts`), to'g'ri javobni istalgan o'ringa yozing. "Birinchi bo'g'inda" yoki raqam bilan boshlangan variantlar o'z tartibida qoladi.
- Izohda variantning o'rnini aytmang ("birinchi javob").
- «Javob: …» ni matnga ochiq yozmang: qisqa `quiz` qiling.

## Bajarildi belgisi

Har mashg'ulotning belgisi uning turi va sarlavhasiga bog'langan: sarlavha o'zgarsa, belgi yo'qoladi. Bir kunda ikkita bir xil tur va sarlavha bo'lmasin. `minutes` yozilmagan mashg'ulot ixtiyoriy hisoblanadi va yig'ilgan holda chiqadi.

## Daftar

`type: 'notebook'`: o'quvchi daftarga bosma harflar bilan yozadi. `letters` (yangi harflar), `copy` (5 ta so'z), `dictation` (3 ta gap, ovozi majburiy) va `own` (topshiriq va namuna). Faqat shu kungacha o'tilgan harf va so'zlarni ishlating. Kun oxirida, yakuniy testdan keyin turadi.

## Grammatika

Qoida `type: 'grammar'` bilan yoziladi: darsda ham, kursning «Grammatika» sahifasida ham chiqadi. Sarlavha sahifada ro'yxat bo'lib turadi, shuning uchun qoida nomini yozing («O'ylab ko'ring» emas). `data` (misollar) ixtiyoriy, shakli `words` bilan bir xil.

## Maqsadga qarab almashadigan qism

Elementga `goal: 'life'` (kundalik hayot) yoki `goal: 'work'` (ish) qo'yilsa, uni faqat shu maqsadni tanlagan o'quvchi ko'radi. `goal` yo'q element hammaga ko'rinadi.

- Bir kunda ikkala maqsad uchun ham yozing va umumiy vaqtini teng qiling, aks holda yuklash xato beradi.
- Tanlov tugmasi birinchi `goal` li element oldida o'zi chiqadi. Standart qiymat: `life`.

## Ona tili egasi tekshiruvi

- `.env` (va Coolify) da `REVIEW_KEY` bo'lsin: `openssl rand -hex 16`. Tekshiruvchiga `/ru/review/<kalit>` havolasini yuboring, ro'yxatdan o'tish kerak emas. Boshqa hafta: `?week=2`.
- Havolani bilgan odam belgi qo'ya oladi. Tarqalib ketsa, kalitni almashtiring: belgilar saqlanadi.
- «Xatolar» bo'limida topilgan xatolar izohi bilan turadi. Matnni tuzatib, `content:load` qilsangiz, qator yana «tekshirilmagan» bo'ladi. Faqat ovoz fayli almashsa, belgini qo'lda olib tashlang.
- Muallif ikkilangan joylar: `src/server/review/questions.ts`.
