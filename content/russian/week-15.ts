import type { CourseContent } from '../../src/server/content/format';

import { line, pick, word, typed } from './helpers';

// ----------------------------------------------------------------------

const SELF_TEST =
  "O'zbekchasini o'qing → **ovoz chiqarib** ruschasini ayting → keyin javobni ochib, tinglang.";

export const week15: CourseContent['modules'][number] = {
  slug: 'h15-rejalar-va-taklif',
  title: '15-hafta. Rejalar, taklif va ob-havo',
  description:
    "50 so'z va ibora: ob-havo, «Дава́йте пойдём!», bo'sh vaqt, «е́сли» va «когда́», kim keldi, kim ketdi. Xostel Lenaga syurpriz tayyorlaydi.",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'ob-havo',
      title: 'Ob-havo: sovuq, issiq',
      summary:
        "«Идёт дождь», «Мне хо́лодно»: ob-havoni aytasiz va tushunasiz. Kechani tomda o'tkazsa bo'ladimi?",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 14-hafta',
          minutes: 5,
          data: {
            questions: [
              typed('Я рабо́таю … . (администра́тор)', 'администра́тором', 'кем? → +ом.'),
              typed('чай с … (лимо́н)', 'лимо́ном', 'с + ом.'),
              pick('Я уже́ … отчёт.', ['писа́л', 'написа́л'], 1, 'уже́ → natija.'),
              pick('За́втра я … вам.', ['позвоню́', 'бу́ду позвони́ть'], 0, 'Natija + kelajak.'),
              typed('… на́до рабо́тать. (он)', 'ему́', 'он → ему́ (12-hafta).'),
              pick(
                'Nimani eshitdingiz?',
                ['Я уме́ю гото́вить.', 'Я бу́ду гото́вить.', 'Я люблю́ гото́вить.'],
                0,
                'Ovqat pishirishni bilaman.',
                'Я уме́ю гото́вить.'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '71-epizod: «Снег в июне»',
          minutes: 8,
          core: true,
          body: `8-iyun, dushanba. Lena shanba kuni ketadi: Peterburgga, o'qishga. Hali o'zi bilmaydi, lekin juma kuni uni syurpriz kutyapti. Oshxonada maxfiy majlis.

**Yordamchi so'zlar** (yodlash shart emas): **на кры́ше** — tomda; **сюрпри́з** — syurpriz; **зо́нт** — soyabon; **Нори́льск** — Norilsk (shimoldagi juda sovuq shahar).`,
          data: {
            scenes: [
              {
                title: '1-sahna. Maxfiy majlis',
                lines: [
                  line(
                    'jasur',
                    'Ти́хо! Ле́на на ресе́пшене. В пя́тницу де́лаем сюрпри́з на кры́ше!',
                    'Jim! Lena qabulda. Juma kuni tomda syurpriz qilamiz!'
                  ),
                  line(
                    'anna',
                    'На кры́ше? А кака́я бу́дет пого́да?',
                    "Tomdami? Ob-havo qanday bo'ladi?"
                  ),
                  line(
                    'dima',
                    'Сейча́с посмотрю́… Ой. В пя́тницу хо́лодно. И снег!',
                    'Hozir qarayman… Voy. Juma kuni sovuq. Va qor!'
                  ),
                  line(
                    'rustam',
                    'Снег?! В ию́не?! Сейча́с три́дцать пять гра́дусов!',
                    "Qor?! Iyundami?! Hozir o'ttiz besh daraja!"
                  ),
                  line(
                    'jasur',
                    'Ди́ма, покажи́ телефо́н. Э́то пого́да в Нори́льске!',
                    "Dima, telefoningni ko'rsat. Bu Norilskdagi ob-havo-ku!"
                  ),
                ],
              },
              {
                title: '2-sahna. Toshkentdagi ob-havo',
                lines: [
                  line(
                    'jasur',
                    'Вот Ташке́нт. Среда́ — жа́рко, со́лнце. Четве́рг — ве́тер…',
                    'Mana Toshkent. Chorshanba — issiq, quyosh. Payshanba — shamol…'
                  ),
                  line('anna', 'А пя́тница?', 'Juma-chi?'),
                  line('jasur', 'Пя́тница… дождь.', "Juma… yomg'ir."),
                  line(
                    'dima',
                    'Но́чью бу́дет тепло́! Мо́жно с зо́нтом!',
                    "Kechasi iliq bo'ladi! Soyabon bilan bo'laveradi!"
                  ),
                  line(
                    'lena',
                    'О чём говори́те? Кому́ зонт?',
                    'Nima haqida gaplashyapsizlar? Kimga soyabon?'
                  ),
                  line('rustam', 'Э́то… для Ба́рсика! Ему́ хо́лодно!', 'Bu… Barsikka! U sovqotyapti!'),
                ],
              },
            ],
            choice: pick(
              'Siz sovqotyapsiz. Nima deysiz?',
              ['Я холо́дный.', 'Мне хо́лодно.', 'У меня́ хо́лодно.'],
              1,
              "His → мне + хо́лодно. («Я холо́дный» — o'zim sovuqman, muzdekman.)"
            ),
            after:
              "Lena yelkasini qisdi: tashqarida 35 daraja, Barsik esa muzlatkich yonida yotibdi. Majlis tugadi. Reja bor, joy bor. Faqat osmonga ishonib bo'lmaydi.",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: ob-havo",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('пого́да', 'ob-havo', { hint: 'pagoda', example: 'Кака́я сего́дня пого́да?' }),
              word('хо́лодно', 'sovuq (havo haqida)', {
                hint: 'xoladna',
                example: 'Сего́дня хо́лодно.',
              }),
              word('жа́рко', 'issiq (jazirama)', { hint: 'jarka', example: 'Мне жа́рко.' }),
              word('тепло́', 'iliq (havo haqida)', { hint: 'tiplo', example: 'До́ма тепло́.' }),
              word('дождь', "yomg'ir", { hint: 'dosht', example: 'Идёт дождь.' }),
              word('снег', 'qor', { hint: 'snyek', example: 'Идёт снег.' }),
              word('ве́тер', 'shamol', {
                hint: 'vyetir',
                example: 'Сего́дня си́льный ве́тер. (kuchli)',
              }),
              word('со́лнце', 'quyosh', { hint: 'sontse', example: 'Сего́дня со́лнце.' }),
              word('зима́', 'qish', { hint: 'zima', example: 'весна́ — bahor' }),
              word('ле́то', 'yoz', { hint: 'lyeta', example: 'о́сень — kuz' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Хо́лодно, мне хо́лодно, идёт дождь',
          minutes: 7,
          body: `**1. Ob-havo — bitta so'zning o'zi gap:** Хо́лодно. Жа́рко. Тепло́. "Bugun" qo'shsangiz: Сего́дня хо́лодно.

**2. Odam his qilsa — «кому́»** (12-hafta):

| Ob-havo | His |
|---|---|
| Сего́дня хо́лодно. | **Мне** хо́лодно. |
| Здесь жа́рко. | **Ей** жа́рко. |

**3. Uch zamon:**

| Вчера́ | Сего́дня | За́втра |
|---|---|---|
| **бы́ло** хо́лодно | хо́лодно | **бу́дет** хо́лодно |
| **был** дождь | **идёт** дождь | **бу́дет** дождь |

Ruschada yomg'ir va qor "**yuradi**": **идёт** дождь, **идёт** снег. Shamol va quyosh uchun «идёт» ishlatilmaydi: «Сего́дня ве́тер».

**4. Fasllar — qachon?** Bu yerda ham o'tgan haftaning shakli:

- зима́ → зим**о́й** (qishda)
- весна́ → весн**о́й** (bahorda)
- ле́то → ле́т**ом** (yozda)
- о́сень → о́сен**ью** (kuzda)

> **Daraja:** «три́дцать гра́дусов» — 30 daraja. Minus: «ми́нус пять».`,
          data: {
            hide: 'ru',
            words: [
              word('Кака́я за́втра пого́да?', 'Ertaga ob-havo qanday?'),
              word('Вчера́ бы́ло жа́рко.', 'Kecha issiq edi.'),
              word('За́втра бу́дет дождь.', "Ertaga yomg'ir bo'ladi."),
              word('Вам не хо́лодно?', 'Sovqotmayapsizmi?'),
              word('Ле́том в Ташке́нте о́чень жа́рко.', 'Yozda Toshkentda juda issiq.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: "Ob-havo ma'lumoti",
          minutes: 5,
          data: {
            questions: [
              pick('Сейча́с … снег.', ['идёт', 'де́лает', 'есть'], 0, 'Qor «yuradi»: идёт снег.'),
              typed('… жа́рко. (я)', 'мне', 'his → кому́: мне.'),
              typed('Вчера́ … хо́лодно. (быть)', 'бы́ло', 'хо́лодно bilan → бы́ло.'),
              typed('За́втра … дождь. (быть)', 'бу́дет', 'он бу́дет.'),
              pick('… у нас хо́лодно. (qishda)', ['Зима́', 'Зимо́й'], 1, 'qachon? → зимо́й.'),
              typed(
                'Necha daraja?',
                ['28', 'два́дцать во́семь'],
                '28.',
                'За́втра два́дцать во́семь гра́дусов, со́лнце.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Talaffuz: gap urg'usi",
          minutes: 4,
          body: `Gapda bitta so'z kuchliroq aytiladi — eng muhim yangilik. O'sha so'zda ovoz ko'tariladi yoki tushadi.

«Со́**лн**це» da «л» o'qilmaydi: "son-tse". «До**ждь**» oxiri — "sht".`,
          data: {
            words: [
              word('Сего́дня хо́лодно.', "Bugun SOVUQ. (kuchli so'z — хо́лодно)"),
              word('За́втра бу́дет дождь.', "Ertaga YOMG'IR bo'ladi."),
              word('Мне не хо́лодно.', 'Men sovqotMAyapman.'),
              word('со́лнце', 'quyosh: "sontse"'),
            ],
          },
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 4,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Кака́я сего́дня пого́да?', 'Bugun ob-havo qanday?'),
              word('Идёт дождь.', "Yomg'ir yog'yapti."),
              word('Мне хо́лодно.', 'Sovqotyapman.'),
              word('Сего́дня тепло́ и со́лнце.', 'Bugun iliq va quyoshli.'),
              word('Зимо́й идёт снег.', "Qishda qor yog'adi."),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick(
                '"Sovqotyapman"',
                ['Я хо́лодно.', 'Мне хо́лодно.', 'Меня́ хо́лодно.'],
                1,
                'мне + хо́лодно.'
              ),
              pick('«ве́тер» — bu…', ['shamol', 'qor', 'quyosh'], 0, 'ве́тер — shamol.'),
              typed('Вчера́ … жа́рко. (быть)', 'бы́ло', 'жа́рко bilan → бы́ло.'),
              pick(
                'Nimani eshitdingiz?',
                ['Идёт дождь.', 'Идёт снег.', 'Был дождь.'],
                0,
                "Yomg'ir yog'yapti.",
                'Идёт дождь.'
              ),
              pick('«ле́том» — bu…', ['yozda', 'qishda', 'kuzda'], 0, 'ле́том — yozda.'),
              pick('«тепло́» — bu…', ['iliq', 'issiq', 'sovuq'], 0, 'тепло́ — iliq.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: ob-havoni aytaman va tushunaman. Derazaga qarang va bitta gap ayting: «Сего́дня…»

**Ertaga:** hammani taklif qilish kerak. Lenadan boshqa hammani! Dima esa Lenaning o'zidan so'raydi: «Какой торт ты любишь?»`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'taklif-qilish',
      title: '«Давай пойдём!» — taklif',
      summary:
        "Taklif qilish, rozi bo'lish va xafa qilmasdan rad etish. «Дава́й» qolipini o'zingiz topasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('Сейча́с … дождь.', ['идёт', 'е́дет'], 0, 'дождь идёт.'),
              typed('… жа́рко? (вы)', 'вам', 'вы → вам.'),
              typed('За́втра … тепло́. (быть)', 'бу́дет', 'kelasi zamon → бу́дет.'),
              pick('«со́лнце» — bu…', ['quyosh', "yomg'ir", 'shamol'], 0, 'со́лнце — quyosh.'),
              typed('Мы … в парк пешко́м. (идти́)', 'идём', 'мы идём (10-hafta).'),
              pick(
                'Nimani eshitdingiz?',
                ['Вчера́ бы́ло хо́лодно.', 'За́втра бу́дет хо́лодно.', 'Сего́дня хо́лодно.'],
                0,
                'Kecha sovuq edi.',
                'Вчера́ бы́ло хо́лодно.'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: "O'zingiz toping: «давай» qanday ishlaydi?",
          minutes: 5,
          body: `Qatorlarga qarang:

- **Дава́й** пойдём в кино́! — Kinoga **boraylik**! (do'stga)
- **Дава́йте** пойдём в кино́! — Kinoga **boraylik**! (sizga yoki ko'pchilikka)
- **Дава́й** встре́тимся в семь! — Yettida **uchrashaylik**!
- **Дава́й** гуля́ть! — **Sayr qilaylik**!`,
          data: {
            questions: [
              pick(
                "«Дава́й» o'zbekchada nimaga mos?",
                ['…aylik', '…moqchiman', "…ib bo'ldim"],
                0,
                'пойдём → boraylik.'
              ),
              pick(
                'Boshliq va hamkasblarga:',
                ['Дава́й', 'Дава́йте'],
                1,
                "вы → -те (13-hafta buyrug'i kabi)."
              ),
              pick(
                '«пойдём, встре́тимся» — kimning shakli?',
                ['я', 'мы', 'они́'],
                1,
                'Birga qilamiz → мы.'
              ),
              pick('Дава́й … чай!', ['пить', 'пьёт', 'пил'], 0, "Jarayon → -ть shakli ham bo'ladi."),
              typed('… пойдём в парк! (вы)', 'дава́йте', 'вы → дава́йте.'),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Taklif → rozilik → rad',
          minutes: 7,
          core: true,
          body: `**1. Taklif: дава́й(те) + мы shakli** (bir martalik ish)

- Дава́й **пойдём**! — Boraylik!
- Дава́йте **встре́тимся** в шесть! — Oltida uchrashaylik!
- Дава́й **пригото́вим** плов! — Osh damlaylik!

**Davomli ish: дава́й + -ть:** Дава́й **смотре́ть** фильм! Дава́й **говори́ть** по-ру́сски!

**2. Muloyim savol:** «Вы **не хоти́те** пойти́ в кафе́?» «**Мо́жет быть**, в суббо́ту?»

**3. Javoblar:**

| Rozi | O'ylab ko'raman | Rad |
|---|---|---|
| Дава́й! | Мо́жет быть. | К сожале́нию, не могу́. |
| С удово́льствием! | Я поду́маю. | Я за́нят (занята́). |
| Хоро́шая иде́я! | Я напишу́ ве́чером. | Дава́й в друго́й раз! |

**4. Kelishuv formulasi:** nima → qachon → qayerda → «**Договори́лись!**»

> Rad etganda sabab + yangi taklif ayting: «Не могу́, я рабо́таю. **Дава́й в воскресе́нье?**» Shunda do'stlik saqlanadi.`,
          data: {
            hide: 'ru',
            words: [
              word('Дава́й пойдём в кино́!', 'Kinoga boraylik!'),
              word('Дава́йте встре́тимся в шесть.', 'Oltida uchrashaylik.'),
              word('Хоро́шая иде́я!', 'Yaxshi fikr!'),
              word('Дава́й в друго́й раз.', 'Kel, boshqa safar.'),
              word('Я приглаша́ю вас на у́жин.', 'Sizni kechki ovqatga taklif qilaman.'),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: taklif",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('дава́й, дава́йте', 'kel, keling (…aylik)', {
                hint: 'davay, davayti',
                example: 'Дава́й пить чай!',
              }),
              word('пойдём', 'boraylik, yuring', { hint: 'paydyom', example: 'Пойдём домо́й!' }),
              word('встре́тимся', 'uchrashamiz, uchrashaylik', {
                hint: 'fstryetimsya',
                example: 'Встре́тимся за́втра!',
              }),
              word('приглаша́ть', 'taklif qilmoq', {
                hint: 'priglashat',
                example: 'Я приглаша́ю вас!',
              }),
              word('иде́я', "fikr, g'oya", { hint: 'idyeya', example: 'У меня́ есть иде́я!' }),
              word('Мо́жет быть.', 'Balki.', { hint: 'mojit bit', example: 'Мо́жет быть, за́втра.' }),
              word('Договори́лись!', 'Kelishdik!', { hint: 'dagavarilis' }),
              word('Жду!', 'Kutaman!', { hint: 'jdu', example: 'Жду тебя́ в семь.' }),
              word('вечери́нка', 'kecha (bazm)', {
                hint: 'vichirinka',
                example: 'В пя́тницу вечери́нка.',
              }),
              word('пра́здновать', 'nishonlamoq', {
                hint: 'praznavat',
                example: 'Мы пра́зднуем день рожде́ния.',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '72-epizod: «Это торт для кота»',
          minutes: 7,
          body: `Seshanba. Jasur mehmonlarni taklif qilyapti, Dima esa «razvedka»da.

**Yordamchi so'zlar** (yodlash shart emas): **торт** — tort; **шокола́дный** — shokoladli; **секре́т** — sir; **стра́нный** — g'alati.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Taklif',
                lines: [
                  line(
                    'jasur',
                    'Нилуфа́р, приглаша́ю тебя́ на вечери́нку! В пя́тницу, в семь.',
                    'Nilufar, seni bazmga taklif qilaman! Juma, soat yettida.'
                  ),
                  line(
                    'nilufar',
                    'С удово́льствием! А что мы пра́зднуем?',
                    'Jon deb! Nimani nishonlaymiz?'
                  ),
                  line('jasur', 'Ле́на уезжа́ет. Но э́то секре́т!', 'Lena ketyapti. Lekin bu sir!'),
                  line(
                    'nilufar',
                    'Поня́тно. Дава́й я пригото́влю сала́т?',
                    'Tushunarli. Kel, salat tayyorlayman?'
                  ),
                  line(
                    'jasur',
                    'Хоро́шая иде́я! Договори́лись. Жду!',
                    'Yaxshi fikr! Kelishdik. Kutaman!'
                  ),
                ],
              },
              {
                title: '2-sahna. Dimaning razvedkasi',
                lines: [
                  line(
                    'dima',
                    'Ле́на, како́й торт ты лю́бишь?',
                    "Lena, qanaqa tortni yaxshi ko'rasan?"
                  ),
                  line('lena', 'Шокола́дный. А что?', 'Shokoladlisini. Nima edi?'),
                  line('dima', 'Ничего́! Э́то… торт для кота́.', 'Hech narsa! Bu… mushuk uchun tort.'),
                  line(
                    'lena',
                    'Для кота́ — шокола́дный торт? Ему́ нельзя́!',
                    'Mushukka shokoladli tort? Unga mumkin emas!'
                  ),
                  line(
                    'dima',
                    'Тогда́ мы его́ съеди́м. То есть… до свида́ния!',
                    "Unda uni biz yeymiz. Ya'ni… xayr!"
                  ),
                  line('lena', 'Стра́нный день…', "G'alati kun…"),
                ],
              },
            ],
            choice: pick(
              "Do'stingiz kinoga chaqirdi, siz ishlaysiz. Eng yaxshi javob:",
              ['Нет.', 'К сожале́нию, я рабо́таю. Дава́й в воскресе́нье?', 'Дава́й!'],
              1,
              'Afsus + sabab + yangi taklif.'
            ),
            after:
              "Kechga borib ro'yxat tayyor bo'ldi: Nilufar, Madina, Viktor, Anna Sergeyevna. Qozondan esa Sardor yozdi: «Я тоже хочу! Но я далеко…» Va g'alati kulgich qo'ydi.",
          },
        },
        {
          type: 'quiz',
          title: 'Taklif va javob',
          minutes: 5,
          data: {
            questions: [
              pick("… пойдём в кафе́! (do'stingizga)", ['Дава́й', 'Дава́йте'], 0, 'ты → дава́й.'),
              pick(
                '«Пойдём в парк?» — rozi:',
                ['С удово́льствием!', 'К сожале́нию…', 'В друго́й раз.'],
                0,
                'Jon deb!'
              ),
              typed('Я … вас на обе́д. (приглаша́ть)', 'приглаша́ю', 'я → -ю.'),
              pick('Дава́йте … в во́семь.', ['встре́тимся', 'встре́тился'], 0, 'birga → мы shakli.'),
              typed(
                'Soat nechada uchrashamiz?',
                ['6', 'шесть', 'в шесть', '18', '18:00'],
                'в шесть.',
                'Дава́й встре́тимся в шесть часо́в!'
              ),
              pick(
                'Bu odam nima dedi?',
                ['Rozi', 'Balki', 'Rad etdi'],
                2,
                'К сожале́нию, я занята́.',
                'К сожале́нию, я занята́.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 4,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Дава́й пойдём гуля́ть!', 'Yur, sayrga boraylik!'),
              word('Дава́йте встре́тимся за́втра.', 'Keling, ertaga uchrashaylik.'),
              word('Я приглаша́ю тебя́ в го́сти.', 'Seni mehmonga taklif qilaman.'),
              word('Мо́жет быть, в суббо́ту?', 'Balki shanba kuni?'),
              word('Договори́лись! Жду!', 'Kelishdik! Kutaman!'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick(
                '"Kinoga boraylik!" (siz)',
                ['Дава́йте пойдём в кино́!', 'Дава́йте идти́те в кино́!', 'Вы пойдёте в кино́.'],
                0,
                'дава́йте + пойдём.'
              ),
              pick('«Мо́жет быть» — bu…', ['Balki', 'Albatta', 'Afsuski'], 0, 'Мо́жет быть — balki.'),
              pick(
                '«приглаша́ть» — bu…',
                ['taklif qilmoq', 'nishonlamoq', 'kutmoq'],
                0,
                'приглаша́ть — taklif qilmoq.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Встре́тимся в семь!', 'Встре́тимся в во́семь!', 'Мы встре́тились в семь.'],
                0,
                'Yettida uchrashamiz!',
                'Встре́тимся в семь!'
              ),
              typed('…! Жду тебя́ в семь. (Kelishdik)', 'договори́лись', 'Договори́лись!'),
              pick('Дава́й … фильм!', ['смотре́ть', 'смо́трит'], 0, 'дава́й + -ть.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: taklif qilaman, rozi bo'laman yoki odob bilan rad etaman.

**Ertaga:** bazmga musiqa kerak. Kim nima qila oladi? Rustam aka… raqsga tushadi?!`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'bosh-vaqt',
      title: "Bo'sh vaqt",
      summary:
        "Bo'sh vaqtda nima bilan shug'ullanasiz? «Занима́юсь спо́ртом», «игра́ю в футбо́л». Xostelning yashirin iste'dodlari.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('… встре́тимся за́втра! (вы)', 'дава́йте', 'вы → дава́йте.'),
              pick('«вечери́нка» — bu…', ['kecha, bazm', 'ertalab', 'sayr'], 0, 'вечери́нка — bazm.'),
              typed('Я рабо́таю с … . (кома́нда)', 'кома́ндой', 'а → ой.'),
              pick('Мне … му́зыка.', ['нра́вится', 'люблю́'], 0, 'мне нра́вится (12-hafta).'),
              pick(
                "Я … говори́ть по-ру́сски. (o'rganganman)",
                ['уме́ю', 'зна́ю'],
                0,
                "Ko'nikma → уме́ть."
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Хоро́шая иде́я!', 'Хоро́шая пого́да!', 'Хоро́шая вечери́нка!'],
                0,
                'Yaxshi fikr!',
                'Хоро́шая иде́я!'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: qiziqishlar",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('спорт', 'sport', { hint: 'sport', example: 'Я люблю́ спорт.' }),
              word('футбо́л', 'futbol', { hint: 'fudbol', example: 'Мы игра́ем в футбо́л.' }),
              word('му́зыка', 'musiqa', { hint: 'muzika', example: 'Мне нра́вится э́та му́зыка.' }),
              word('фильм', 'film', { hint: 'film', example: 'Э́то хоро́ший фильм.' }),
              word('занима́ться', "shug'ullanmoq", {
                hint: 'zanimatsa',
                example: 'Я занима́юсь спо́ртом.',
              }),
              word('пла́вать', 'suzmoq', { hint: 'plavat', example: 'Я не уме́ю пла́вать.' }),
              word('танцева́ть', 'raqsga tushmoq', {
                hint: 'tantsivat',
                example: 'Она́ хорошо́ танцу́ет.',
              }),
              word('петь', 'kuylamoq', { hint: 'pyet', example: 'Он лю́бит петь. Он поёт.' }),
              word('рисова́ть', 'rasm chizmoq', { hint: 'risavat', example: 'Де́ти рису́ют.' }),
              word('путеше́ствовать', 'sayohat qilmoq', {
                hint: 'putishestvavat',
                example: 'Я люблю́ путеше́ствовать.',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '73-epizod: «Тайные таланты»',
          minutes: 8,
          core: true,
          body: `Chorshanba kechqurun, tomda repetitsiya. Lena pastda, smenada. Hamma nima qila olishini ko'rsatishi kerak.

**Yordamchi so'zlar** (yodlash shart emas): **тала́нт** — iste'dod; **гита́ра** — gitara; **мо́лодость** — yoshlik; **сосе́ди** — qo'shnilar.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Kim nima qiladi?',
                lines: [
                  line(
                    'jasur',
                    'Ну что, кто чем занима́ется? Ви́ктор?',
                    "Xo'sh, kim nima bilan shug'ullanadi? Viktor?"
                  ),
                  line(
                    'viktor',
                    'Я игра́ю на гита́ре. Два́дцать лет!',
                    'Men gitara chalaman. Yigirma yildan beri!'
                  ),
                  line('jasur', 'Су́пер! А вы, А́нна Серге́евна?', "Zo'r! Siz-chi, Anna Sergeyevna?"),
                  line(
                    'anna',
                    'Я пою́. В мо́лодости я пе́ла ка́ждый ве́чер!',
                    'Men kuylayman. Yoshligimda har oqshom kuylardim!'
                  ),
                  line(
                    'dima',
                    'А я… уме́ю есть. Э́то тала́нт?',
                    "Men esa… yeyishni bilaman. Bu iste'dodmi?"
                  ),
                ],
              },
              {
                title: '2-sahna. Rustam akaning siri',
                lines: [
                  line(
                    'jasur',
                    'Руста́м-ака́, а вы чем занима́етесь?',
                    "Rustam aka, siz-chi, nima bilan shug'ullanasiz?"
                  ),
                  line('rustam', 'Рабо́той.', 'Ish bilan.'),
                  line('jasur', 'А в свобо́дное вре́мя?', "Bo'sh vaqtda-chi?"),
                  line(
                    'rustam',
                    'Рабо́той… Ла́дно. Я танцу́ю. Но э́то секре́т!',
                    'Ish bilan… Mayli. Raqsga tushaman. Lekin bu sir!'
                  ),
                  line('dima', 'Вы?! Танцу́ете?! Покажи́те!', "Siz?! Raqsga tushasiz?! Ko'rsating!"),
                  line(
                    'lena',
                    'Что за му́зыка на кры́ше? Сосе́ди звоня́т!',
                    "Tomdagi bu qanaqa musiqa? Qo'shnilar qo'ng'iroq qilishyapti!"
                  ),
                ],
              },
            ],
            choice: pick(
              "Tanishuvda so'rashdi: «Чем вы занима́етесь в свобо́дное вре́мя?»",
              ['Я занима́юсь спо́ртом и чита́ю.', 'Я свобо́ден.', 'В семь часо́в.'],
              0,
              "Bo'sh vaqtdagi mashg'ulotni so'rashyapti."
            ),
            after:
              "«Это Барсик танцует!» — deb qichqirdi Dima pastga. Lena tepaga chiqmadi. Lekin zinada bir zum to'xtab, tingladi: Anna Sergeyevna shu qadar chiroyli kuylardiki…",
          },
        },
        {
          type: 'grammar',
          title: 'Чем занима́етесь? В футбо́л и́ли на гита́ре?',
          minutes: 7,
          body: `**1. Занима́ться + чем?** — o'tgan haftadagi "bilan" shakli, «с» **siz**:

| Nima? | Чем? |
|---|---|
| спорт | занима́юсь спо́рт**ом** |
| му́зыка | занима́юсь му́зык**ой** |
| ру́сский язы́к | занима́юсь ру́сск**им** язык**о́м** (tayyor) |

я занима́**юсь**, ты занима́**ешься**, он занима́**ется**, мы занима́**емся**, вы занима́**етесь**, они́ занима́**ются**.

**2. Игра́ть: ikki xil predlog**

- **o'yin** → **в**: игра́ть **в** футбо́л, **в** ша́хматы
- **cholg'u** → **на**: игра́ть **на** гита́ре, **на** дута́ре

**3. Uchta «injiq» fe'l:**

| | танцева́ть | рисова́ть | петь |
|---|---|---|---|
| я | танцу́ю | рису́ю | пою́ |
| он | танцу́ет | рису́ет | поёт |
| они́ | танцу́ют | рису́ют | пою́т |

**-ова- / -ева- → -у-**: рис**ова́**ть → рис**у́**ю. Siz buni bilasiz: пра́здн**ова**ть → пра́здн**у**ю.

> **В свобо́дное вре́мя** — bo'sh vaqtda (tayyor ibora). Suhbatda ham, tanishuvda ham birinchi savollardan biri.`,
          data: {
            hide: 'ru',
            words: [
              word('Чем вы занима́етесь?', "Nima bilan shug'ullanasiz?"),
              word('Мой сын игра́ет в футбо́л.', "O'g'lim futbol o'ynaydi."),
              word('Она́ игра́ет на гита́ре.', 'U gitara chaladi.'),
              word(
                'Я хорошо́ пою́, но пло́хо танцу́ю.',
                'Yaxshi kuylayman, lekin yomon raqsga tushaman.'
              ),
              word('В свобо́дное вре́мя я чита́ю.', "Bo'sh vaqtimda kitob o'qiyman."),
            ],
          },
        },
        {
          type: 'quiz',
          title: "Tinglang: kim nima bilan shug'ullanadi?",
          minutes: 6,
          body: "Har yozuvni ko'pi bilan ikki marta tinglang.",
          data: {
            questions: [
              pick(
                'Bu odam nima qiladi?',
                ["Futbol o'ynaydi", 'Suzadi', 'Raqsga tushadi'],
                1,
                'пла́ваю → suzadi.',
                'По́сле рабо́ты я пла́ваю.'
              ),
              pick(
                "Ukasi nima bilan shug'ullanadi?",
                ['Musiqa bilan', 'Sport bilan', 'Rasm bilan'],
                0,
                'занима́ется му́зыкой.',
                'Мой брат занима́ется му́зыкой, он игра́ет на гита́ре.'
              ),
              pick(
                'Unga nima yoqmaydi?',
                ['Sayohat', 'Raqs', 'Kino'],
                1,
                'не лю́бит танцева́ть.',
                'Она́ лю́бит петь, но не лю́бит танцева́ть.'
              ),
              typed(
                'Haftada necha marta sport qiladi?',
                ['3', 'три', 'три ра́за'],
                'три ра́за в неде́лю.',
                'Я занима́юсь спо́ртом три ра́за в неде́лю.'
              ),
              pick(
                'Ular dam olish kuni nima qilishadi?',
                ["Film ko'rishadi", 'Sayohat qilishadi', "Futbol o'ynashadi"],
                2,
                'игра́ют в футбо́л.',
                'В воскресе́нье они́ всегда́ игра́ют в футбо́л.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: 'Talaffuz: uzun gapni ergashib ayting',
          minutes: 3,
          body: "Gapni bo'laklab o'rganing: avval oxirgi bo'lak, keyin undan oldingisi. Oxirida butun gapni ovozga ergashib ayting.",
          data: {
            words: [
              word('в футбо́л', '1-bosqich'),
              word('игра́ю в футбо́л', '2-bosqich'),
              word('с дру́гом игра́ю в футбо́л', '3-bosqich'),
              word(
                'В суббо́ту я с дру́гом игра́ю в футбо́л.',
                "Shanba kuni do'stim bilan futbol o'ynayman."
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 4,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Я занима́юсь спо́ртом.', "Sport bilan shug'ullanaman."),
              word('Я люблю́ путеше́ствовать.', "Sayohat qilishni yaxshi ko'raman."),
              word('Вы уме́ете пла́вать?', 'Suzishni bilasizmi?'),
              word('Дава́й посмо́трим фильм!', "Kel, film ko'raylik!"),
              word('Она́ хорошо́ поёт.', 'U yaxshi kuylaydi.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              typed('Я занима́юсь … . (спорт)', 'спо́ртом', 'чем? → +ом.'),
              pick('Он игра́ет … гита́ре.', ['в', 'на'], 1, "cholg'u → на."),
              pick('Они́ игра́ют … футбо́л.', ['в', 'на'], 0, "o'yin → в."),
              typed('Она́ … . (танцева́ть)', 'танцу́ет', '-ева- → -у-.'),
              pick(
                'Nimani eshitdingiz?',
                ['Я люблю́ петь.', 'Я люблю́ пить.', 'Я люблю́ есть.'],
                0,
                "Kuylashni yaxshi ko'raman. (пить — ichmoq!)",
                'Я люблю́ петь.'
              ),
              pick(
                '«рисова́ть» — bu…',
                ['rasm chizmoq', 'suzmoq', 'sayohat qilmoq'],
                0,
                'рисова́ть — rasm chizmoq.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: bo'sh vaqtim haqida gapiraman. O'zingiz haqingizda: «В свобо́дное вре́мя я…»

**Ertaga:** agar yomg'ir yog'sa-chi? Agar Barsik tortni yesa-chi? Jasurda to'rtta reja bor.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'agar-va-qachon',
      title: '«Если…», «когда…»',
      summary:
        "«Е́сли бу́дет дождь…»: ikki gapni bog'laysiz. Reja A, B, V va G — har qanday vaziyatga.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Он занима́ется … . (му́зыка)', 'му́зыкой', 'а → ой.'),
              pick('Мы игра́ем … футбо́л.', ['в', 'на'], 0, "o'yin → в."),
              typed('Я … . (петь)', 'пою́', 'я пою́.'),
              typed('За́втра … ве́тер. (быть)', 'бу́дет', 'он бу́дет.'),
              pick(
                'Я не приду́, … я рабо́таю.',
                ['потому́ что', 'поэ́тому'],
                0,
                'Sabab → потому́ что (4-hafta).'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Она́ танцу́ет.', 'Они́ танцу́ют.', 'Я танцу́ю.'],
                1,
                'Ular raqsga tushishyapti.',
                'Они́ танцу́ют.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: bog'lovchilar",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('е́сли', 'agar', { hint: 'yesli', example: 'Е́сли хо́чешь, пойдём.' }),
              word('что', "…ki, …ligini (bog'lovchi)", {
                hint: 'shto',
                example: 'Я зна́ю, что он до́ма.',
              }),
              word('хотя́', 'garchi', { hint: 'xatya', example: 'Он рабо́тает, хотя́ бо́лен.' }),
              word('что́бы', '…uchun (maqsad)', {
                hint: 'shtobi',
                example: 'Я учу́сь, что́бы рабо́тать.',
              }),
              word('пе́ред', 'oldidan', { hint: 'pyerit', example: 'пе́ред рабо́той — ish oldidan' }),
              word('во вре́мя', 'paytida', {
                hint: 'va vryemya',
                example: 'во вре́мя обе́да — tushlik paytida',
              }),
              word('сра́зу', 'darrov', { hint: 'srazu', example: 'Я сра́зу позвоню́.' }),
              word('тогда́', "unda, o'shanda", { hint: 'tagda', example: 'Тогда́ пойдём за́втра.' }),
              word('та́кже', 'shuningdek', {
                hint: 'tagje',
                example: 'Я говорю́ по-ру́сски, а та́кже по-узбе́кски.',
              }),
              word('наприме́р', 'masalan', { hint: 'naprimyer', example: 'Наприме́р, в суббо́ту.' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '74-epizod: «План А, Б, В и Г»',
          minutes: 8,
          core: true,
          body: `Payshanba. Ertaga bazm. Telefonda ob-havo har soatda o'zgaryapti. Jasur doska oldida, xuddi generaldek.

**Yordamchi so'zlar** (yodlash shart emas): **сто́лик** — stolcha; **спря́таться** — yashirinmoq; **дива́н** — divan; **съест** — yeb qo'yadi.`,
          data: {
            scenes: [
              {
                title: "1-sahna. To'rtta reja",
                lines: [
                  line(
                    'jasur',
                    'План А: е́сли бу́дет тепло́, мы на кры́ше.',
                    "A reja: agar iliq bo'lsa, tomdamiz."
                  ),
                  line('dima', 'А е́сли бу́дет дождь?', "Agar yomg'ir yog'sa-chi?"),
                  line('jasur', 'Тогда́ план Б: мы на ку́хне.', 'Unda B reja: oshxonadamiz.'),
                  line('dima', 'А е́сли Ба́рсик съест торт?', "Agar Barsik tortni yeb qo'ysa-chi?"),
                  line(
                    'jasur',
                    'План В: торт в холоди́льнике, а Ба́рсик — у А́нны Серге́евны.',
                    'V reja: tort muzlatkichda, Barsik esa Anna Sergeyevnanikida.'
                  ),
                  line('dima', 'А е́сли я съем торт?', "Agar tortni men yeb qo'ysam-chi?"),
                ],
              },
              {
                title: '2-sahna. Lena nimadir sezdi',
                lines: [
                  line(
                    'jasur',
                    'Тогда́ план Г. Ты не хо́чешь знать план Г.',
                    'Unda G reja. G rejani bilishni xohlamaysan.'
                  ),
                  line(
                    'rustam',
                    'Когда́ Ле́на придёт, мы сра́зу говори́м: «Сюрпри́з!»',
                    'Lena kelganda, darrov «Syurpriz!» deymiz.'
                  ),
                  line('dima', 'Ти́хо! Она́ идёт!', 'Jim! U kelyapti!'),
                  line(
                    'lena',
                    'Я ду́маю, что вы что́-то де́лаете.',
                    'Menimcha, siz nimadir qilyapsiz.'
                  ),
                  line(
                    'rustam',
                    'Мы рабо́таем. Что́бы го́сти бы́ли дово́льны.',
                    "Ishlayapmiz. Mehmonlar mamnun bo'lishi uchun."
                  ),
                  line(
                    'lena',
                    'Да? А почему́ на доске́ торт?',
                    'Shunaqami? Nega doskada tort chizilgan?'
                  ),
                ],
              },
            ],
            choice: pick(
              'Do\'stingizga: "Agar xohlasang, birga boramiz":',
              ['Когда́ хо́чешь, что пойдём.', 'Е́сли хо́чешь, пойдём вме́сте.', 'Хотя́ хо́чешь, пойдём.'],
              1,
              'agar → е́сли.'
            ),
            after:
              'Lena xonasiga chiqib ketdi. Hech kim unga «Yaxshi bor» demadi, hech kim oxirgi smenasini eslamadi. U chamadonini ochdi va jim qoldi: «Они забыли…»',
          },
        },
        {
          type: 'grammar',
          title: "Ikki gapni bog'laymiz",
          minutes: 6,
          body: `**1. Е́сли — agar.** Kelajak haqida bo'lsa, **ikkala** gap ham kelasi zamonda:

- **Е́сли бу́дет** дождь, мы **бу́дем** до́ма. — Yomg'ir yog'sa, uyda bo'lamiz.

O'zbekcha "-sa" bitta qo'shimcha, ruschada esa alohida so'z + kelasi zamon.

**2. Когда́ — …ganda:** **Когда́** он **придёт**, я позвоню́. — U kelganda, qo'ng'iroq qilaman.

| Е́сли | Когда́ |
|---|---|
| balki keladi, balki yo'q | aniq keladi |

**3. Что — …ligini / …deb:** Я ду́маю, **что** он до́ма. Я зна́ю, **что** ты пра́в.

**4. Что́бы + -ть — …ish uchun:** Я учу́ ру́сский, **что́бы рабо́тать** в Росси́и.

**5. Хотя́ — garchi:** Мы гуля́ем, **хотя́** идёт дождь.

**6. Пе́ред + -ом / -ой; во вре́мя + -а / -ы:** пе́ред сме́н**ой**, пе́ред обе́д**ом**; во вре́мя рабо́т**ы**, во вре́мя обе́д**а**.

> Yozuvda bu so'zlardan oldin **vergul** qo'yiladi. Og'zakida — qisqa to'xtash.`,
          data: {
            hide: 'ru',
            words: [
              word('Е́сли бу́дет вре́мя, я приду́.', "Vaqt bo'lsa, kelaman."),
              word('Когда́ я зако́нчу, я позвоню́.', "Tugatganimda qo'ng'iroq qilaman."),
              word('Я ду́маю, что э́то хоро́шая иде́я.', 'Menimcha, bu yaxshi fikr.'),
              word('Я прие́хал, что́бы рабо́тать.', 'Ishlash uchun keldim. (erkak)'),
            ],
          },
        },
        {
          type: 'exercise',
          title: "Gapiring: agar yomg'ir yog'sa…",
          minutes: 10,
          body: `**1. Tugating.** Har gapni ikki xil davom ettiring, ovoz chiqarib:

- «Е́сли за́втра бу́дет тепло́, …»
- «Е́сли я опозда́ю, …»
- «Когда́ я приду́ домо́й, …»
- «Я учу́ ру́сский, что́бы …»
- «Я ду́маю, что …»

**2. Reja A va reja B.** Dam olish kuningiz uchun:

- План А: qayerga, kim **bilan**, soat nechada.
- «Е́сли бу́дет дождь, …» — План Б.
- «Е́сли не бу́дет де́нег, …» — План В.

**3. Taklif.** Do'stingizga qo'ng'iroq qiling (yoki ikkala rolni o'ynang):

- «Приве́т! Дава́й в суббо́ту…»
- u: «А е́сли бу́дет хо́лодно?»
- «Тогда́…»
- u: «Хорошо́, договори́лись!»

**4. Ovozga yozing** (1 daqiqa): to'liq reja, kamida 6 gap.

**Tekshiring:** «е́сли» dan keyin kelasi zamon bormi: бу́дет, приду́? «что́бы» dan keyin -ть? «С» bilan bitta gap bormi?`,
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 4,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Е́сли бу́дет дождь, мы бу́дем до́ма.', "Agar yomg'ir yog'sa, uyda bo'lamiz."),
              word('Когда́ ты придёшь, позвони́.', "Kelganingda qo'ng'iroq qil."),
              word('Я зна́ю, что вы за́няты.', 'Band ekaningizni bilaman.'),
              word('Тогда́ дава́й за́втра.', 'Unda kel, ertaga.'),
              word('Позвони́ мне пе́ред рабо́той.', "Ishdan oldin menga qo'ng'iroq qil."),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick('… бу́дет хо́лодно, мы не пойдём.', ['Е́сли', 'Что́бы', 'Хотя́'], 0, 'agar → е́сли.'),
              pick(
                'Я учу́сь, … рабо́тать врачо́м.',
                ['что́бы', 'что', 'е́сли'],
                0,
                'maqsad → что́бы + -ть.'
              ),
              pick('Я ду́маю, … он прав.', ['что', 'что́бы'], 0, "…deb o'ylayman → что."),
              typed('Е́сли … вре́мя, я приду́. (быть)', 'бу́дет', 'Kelajak → бу́дет.'),
              pick(
                'Nimani eshitdingiz?',
                ['Тогда́ пойдём за́втра.', 'Когда́ пойдём за́втра?', 'Тогда́ пойдём сего́дня.'],
                0,
                'Unda ertaga boramiz.',
                'Тогда́ пойдём за́втра.'
              ),
              pick('«наприме́р» — bu…', ['masalan', 'darrov', 'garchi'], 0, 'наприме́р — masalan.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: «agar», «qachonki» va «uchun» bilan uzun gap tuzaman.

**Ertaga:** juma, soat yetti. Tomda hamma kutyapti. Lena esa… chamadon bilan eshikdan chiqib ketyapti.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'keldi-ketdi',
      title: 'Keldi, ketdi, qaytdi',
      summary:
        "«Пришёл» va «прие́хал», «ушла́» va «уе́хала»: ikki harfli old qo'shimcha hammasini aytib beradi. Taklifnoma yozasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick(
                '… придёт Али́, мы начнём. (aniq keladi)',
                ['Когда́', 'Хотя́'],
                0,
                '…ganda → когда́.'
              ),
              typed('Е́сли … дождь, я возьму́ зонт. (быть)', 'бу́дет', 'Kelajak → бу́дет.'),
              pick('Я прие́хал, … учи́ться.', ['что́бы', 'что'], 0, 'maqsad → что́бы.'),
              pick('Пешко́м — …', ['идти́', 'е́хать'], 0, 'Piyoda → идти́ (10-hafta).'),
              typed('пе́ред … (сме́на)', 'сме́ной', 'пе́ред + ой.'),
              pick(
                'Nimani eshitdingiz?',
                ['Я ду́маю, что он до́ма.', 'Я зна́ю, что он до́ма.', 'Я ду́маю, что он на рабо́те.'],
                0,
                'Menimcha, u uyda.',
                'Я ду́маю, что он до́ма.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: kelish va ketish",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('приходи́ть', 'kelmoq (piyoda)', {
                hint: 'prixadit',
                example: 'Приходи́те в го́сти!',
              }),
              word('приезжа́ть', 'kelmoq (transportda)', {
                hint: 'priyijjat',
                example: 'Го́сти приезжа́ют в пя́тницу.',
              }),
              word('уйти́', 'ketmoq (piyoda)', { hint: 'uyti', example: 'Он уже́ ушёл.' }),
              word('уе́хать', 'ketmoq (transportda, uzoqqa)', {
                hint: 'uyexat',
                example: 'Она́ уе́хала в Росси́ю.',
              }),
              word('встре́тить', 'kutib olmoq, uchratmoq', {
                hint: 'fstryetit',
                example: 'Я встре́чу вас на вокза́ле.',
              }),
              word('проводи́ть', "kuzatib qo'ymoq", {
                hint: 'pravadit',
                example: 'Я хочу́ проводи́ть го́стя.',
              }),
              word('чемода́н', 'chamadon', { hint: 'chimadan', example: 'Чей э́то чемода́н?' }),
              word('проща́ться', 'xayrlashmoq', {
                hint: 'prashatsa',
                example: 'Я не люблю́ проща́ться.',
              }),
              word('скуча́ть', "sog'inmoq; zerikmoq", {
                hint: 'skuchat',
                example: 'Я бу́ду скуча́ть!',
              }),
              word('До встре́чи!', "Ko'rishguncha!", {
                hint: 'da fstryechi',
                example: 'До встре́чи в суббо́ту!',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '75-epizod: «Сюрприз!»',
          minutes: 8,
          core: true,
          body: `12-iyun, juma, 18:55. Tomda shamlar yoqilgan. Yomg'ir hali boshlanmagan. Pastda, koridorda — chamadon ovozi.

**Yordamchi so'zlar** (yodlash shart emas): **подру́га** — dugona; **забы́ли** — unutishdi; **огнетуши́тель** — o't o'chirgich.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Koridor',
                lines: [
                  line(
                    'jasur',
                    'Ле́на! Ты куда́? С чемода́ном?!',
                    'Lena! Qayerga? Chamadon bilanmi?!'
                  ),
                  line(
                    'lena',
                    'К подру́ге. По́езд у́тром, а здесь… Все забы́ли, что я уезжа́ю.',
                    'Dugonamnikiga. Poyezd ertalab, bu yerda esa… Hamma ketishimni unutibdi.'
                  ),
                  line(
                    'jasur',
                    'Подожди́! Е́сли ты уйдёшь, кто… кто прове́рит кры́шу?',
                    "To'xta! Agar ketsang, kim… kim tomni tekshiradi?"
                  ),
                  line('lena', 'Кры́шу? Сейча́с?', 'Tomnimi? Hozirmi?'),
                  line(
                    'jasur',
                    'Там вода́! И… огнетуши́тель! Бы́стро!',
                    "U yerda suv! Va… o't o'chirgich! Tez!"
                  ),
                ],
              },
              {
                title: '2-sahna. Tom',
                lines: [
                  line('dima', 'Сюрпри́з!!! Мы не забы́ли!', 'Syurpriz!!! Biz unutmadik!'),
                  line(
                    'lena',
                    'Вы… все пришли́! И Ви́ктор, и Нилуфа́р! А э́то кто?',
                    'Siz… hammangiz kelibsiz! Viktor ham, Nilufar ham! Bu kim?'
                  ),
                  line(
                    'viktor',
                    'Здра́вствуйте! Я Сардо́р. Прие́хал из Каза́ни сего́дня у́тром!',
                    'Assalomu alaykum! Men Sardorman. Bugun ertalab Qozondan keldim!',
                    'Sardor'
                  ),
                  line('jasur', 'Брат?! Ты прие́хал?!', 'Aka?! Keldingmi?!'),
                  line(
                    'viktor',
                    'Дире́ктор сказа́л: «Е́сли брат рабо́тает хорошо́, приезжа́й». Вот, прие́хал!',
                    "Direktor aytdi: «Ukang yaxshi ishlayotgan bo'lsa, bor». Mana, keldim!",
                    'Sardor'
                  ),
                  line(
                    'lena',
                    'Ой, дождь… Не ва́жно! Дава́йте танцева́ть!',
                    "Voy, yomg'ir… Muhim emas! Keling, raqsga tushamiz!"
                  ),
                ],
              },
            ],
            choice: pick(
              "Do'stingiz boshqa shaharga, poyezdda ketdi:",
              ['Он ушёл.', 'Он уе́хал.', 'Он пришёл.'],
              1,
              'Transport + ketish → уе́хал.'
            ),
            after:
              "Yomg'ir ostida Rustam aka raqsga tushdi — hammadan yaxshi. Tortni esa stol tagida ikki kishi yeb bo'ldi: biri dumli, biri Dima. Shu kecha hech kim soyabon ochmadi.",
          },
        },
        {
          type: 'grammar',
          title: 'При- va у-: keldi va ketdi',
          minutes: 5,
          body: `Ikki kichik old qo'shimcha: **при-** — keldi, **у-** — ketdi.

| | Piyoda | Transportda |
|---|---|---|
| **keldi** | **при**шёл, **при**шла́, **при**шли́ | **при**е́хал, **при**е́хала |
| **ketdi** | **у**шёл, **у**шла́, **у**шли́ | **у**е́хал, **у**е́хала |

**Kelajak:** я приду́, я уйду́; я прие́ду, я уе́ду.

**Odat yoki hozir:** он прихо́дит, ухо́дит; приезжа́ет, уезжа́ет.

- Он **ка́ждый день прихо́дит** в во́семь. — odat
- Он **уже́ пришёл**. — natija, u shu yerda

**Qayerga, qayerdan:** прие́хал **в** Ташке́нт **из** Каза́ни; уе́хал **из** Ташке́нта **в** Петербу́рг.

> «**Он вы́шел**» — chiqib turibdi, hozir qaytadi. «**Он ушёл**» — ketdi, bugun qaytmaydi. Telefonda bu farq muhim!`,
          data: {
            hide: 'ru',
            words: [
              word('Го́сти уже́ пришли́.', "Mehmonlar kelib bo'lishdi."),
              word('Она́ уе́хала вчера́.', 'U kecha ketdi. (poyezdda, uzoqqa)'),
              word('Когда́ вы прие́хали?', 'Qachon keldingiz?'),
              word('Его́ нет, он ушёл домо́й.', "U yo'q, uyiga ketdi."),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing va yozing: mehmonlar va taklifnoma",
          minutes: 11,
          body: `**1. O'qing: mehmonlar jadvali.** *(Hammasi o'ylab topilgan.)*

> **ХОСТЕЛ «ЧИНОР» — 12 июня, пятница**
>
> Комната 3: Соколова И. — приехала 10 июня, уезжает 15 июня
>
> Комната 5: группа «Восток» — уехала сегодня в 9:00
>
> Комната 7: Каримов С. — приехал из Казани, 8:40
>
> Комната 9: свободна. Гость приезжает завтра, поезд в 6:20. Встретить на вокзале!

**Savollar:** 1) Qaysi guruh ketdi? 2) 7-xonadagi mehmon qayerdan keldi? 3) Ertaga kimni va qayerda kutib olish kerak?

**Javoblar:** 1) «Vostok», ertalab to'qqizda. 2) Qozondan. 3) 9-xona mehmonini, vokzalda, 6:20 da.

**2. O'qing: taklifnoma.**

> Дорогие друзья!
>
> Приглашаем вас на вечеринку в пятницу, 12 июня, в 19:00.
>
> Место: крыша хостела «Чинор». Если будет дождь — кухня.
>
> Будет музыка, плов и торт. Приходите с друзьями!
>
> Это сюрприз: не говорите Лене!
>
> Ждём! Жасур и команда

**3. O'zingiz yozing (6 daqiqa).** O'z bayramingizga taklifnoma. Olti qism: murojaat → nima → qachon → qayerda → «Если…» → «Ждём!»

Keyin bitta qisqa **rad javobi**: rahmat → afsus → sabab → yangi taklif.

**Tekshiring:** sana va soat bormi? «Приглашаю на + -у»: на вечери́нку, на обе́д? Rad javobida yangi taklif bormi?`,
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 4,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Приходи́те в го́сти!', 'Mehmonga keling!'),
              word('Он уже́ ушёл.', 'U allaqachon ketdi.'),
              word('Мой брат прие́хал из Каза́ни.', 'Akam Qozondan keldi.'),
              word('Я вас встре́чу на вокза́ле.', 'Sizni vokzalda kutib olaman.'),
              word('Я бу́ду скуча́ть. До встре́чи!', "Sog'inaman. Ko'rishguncha!"),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick(
                'Сестра́ … из Москвы́ на по́езде.',
                ['пришла́', 'прие́хала'],
                1,
                'Transport → прие́хала.'
              ),
              pick('Его́ нет: он … домо́й.', ['ушёл', 'пришёл'], 0, 'у- → ketdi.'),
              typed('Го́сти уже́ … . (прийти́)', 'пришли́', "ko'plik → пришли́."),
              pick('«чемода́н» — bu…', ['chamadon', 'vokzal', 'soyabon'], 0, 'чемода́н — chamadon.'),
              pick(
                'Nimani eshitdingiz?',
                ['Она́ уе́хала.', 'Она́ прие́хала.', 'Он уе́хал.'],
                0,
                'U (ayol) ketdi.',
                'Она́ уе́хала.'
              ),
              pick(
                '«До встре́чи!» — bu…',
                ["Ko'rishguncha!", 'Kelishdik!', 'Kutaman!'],
                0,
                "До встре́чи — ko'rishguncha."
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: kim keldi, kim ketdi — aytaman; taklifnoma yozaman.

**Ertaga:** perron, poyezd va xat. Lena Jasurga konvert qoldirdi. Ichida — kalit.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-15-kino-kechasi',
      title: 'Dam: kino kechasi',
      summary: "Yangi so'z yo'q. Yomg'irli kun rejasi, dam olish kunining bahsi va Lenaning xati.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: 1–15-haftalar',
          minutes: 5,
          core: true,
          data: {
            questions: [
              typed('… хо́лодно. (она́)', 'ей', 'она́ → ей.'),
              pick("… встре́тимся в пять! (do'stga)", ['Дава́й', 'Дава́йте'], 0, 'ты → дава́й.'),
              typed('Я занима́юсь … . (спорт)', 'спо́ртом', 'чем? → +ом.'),
              pick(
                'Вчера́ он … в Москву́. (poyezdda ketdi)',
                ['ушёл', 'уе́хал'],
                1,
                'Transport → уе́хал.'
              ),
              typed('У меня́ нет … . (вре́мя)', 'вре́мени', 'вре́мя → вре́мени (11-hafta).'),
              pick('Я … гото́влю у́жин ка́ждый день.', ['—', 'бу́ду'], 0, 'Odat → hozirgi zamon.'),
              pick(
                'Nimani eshitdingiz?',
                ['Е́сли хо́чешь, приходи́.', 'Когда́ хо́чешь, приходи́.', 'Е́сли мо́жешь, приходи́.'],
                0,
                'Xohlasang, kel.',
                'Е́сли хо́чешь, приходи́.'
              ),
            ],
          },
        },
        {
          type: 'video',
          title: "Ob-havo o'zgardi!",
          minutes: 7,
          core: true,
          url: 'https://www.youtube.com/watch?v=bzqeKcPPrjA',
          sourceName: 'Learn Russian with Anya and Ivan',
          body: `Ivan derazaga qarab ob-havoni aytadi: quyosh, iliq, shamol yo'q. Parkka boramiz! Lekin to'satdan…

Yordamchi so'zlar: **не́бо** — osmon; **голубо́й** — moviy; **облака́** — bulutlar; **па́смурно** — bulutli; **се́рый** — kulrang.

**Vazifa.** Avval ob-havo qanday edi, keyin qanday bo'ldi? Ular oxirida nima qilishadi?

Javob: avval quyoshli va iliq, keyin sovuq, shamol va yomg'ir. Uyda issiq choy ichib, kino ko'rishadi.`,
        },
        {
          type: 'video',
          title: 'Dam olish kunining bahsi',
          minutes: 7,
          url: 'https://www.youtube.com/watch?v=4aFMlSaiXkg',
          sourceName: 'Learn Russian with Anya and Ivan',
          body: `Biri parkka, biri ko'rgazmaga bormoqchi. Taklif, rad va kelishuv — hammasi ikki yarim daqiqada. Ikki marta ko'ring: ikkinchisida «дава́й» va «мне» larni sanang.

Yordamchi so'zlar: **вы́ставка** — ko'rgazma; **карти́на** — surat; **иску́сство** — san'at; **ску́чно** — zerikarli; **как насчёт…?** — …ga nima deysiz?

**Vazifa.** Ular nimaga kelishishdi? Boris kim?

Javob: ertalab galereya, kunduzi park, kechqurun kino va kafe. Boris — mushuk, u uyda uxlaydi.`,
        },
        {
          type: 'words',
          title: "Ikkinchi to'lqin: 8-hafta",
          minutes: 6,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Извини́те, ско́лько вре́мени?', 'Kechirasiz, soat necha?'),
              word('Я рабо́таю с девяти́ до шести́.', "To'qqizdan oltigacha ishlayman."),
              word('Когда́ у вас выходно́й?', 'Dam olish kuningiz qachon?'),
              word('Вы свобо́дны за́втра?', "Ertaga bo'shmisiz?"),
              word('За́втра у меня́ сме́на.', 'Ertaga smenam bor.'),
              word('Когда́ начина́ется сме́на?', 'Smena qachon boshlanadi?'),
              word('Во вто́рник у меня́ выходно́й.', 'Seshanba kuni dam olaman.'),
            ],
          },
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi: Lenaning xati',
          minutes: 5,
          core: true,
          body: "Shanba, ertalab. Poyezd ketdi. Jasurning qo'lida konvert qoldi. O'qing, tinglang, keyin tarjimani oching.",
          data: {
            hide: 'uz',
            words: [
              word(
                'Жасу́р, приве́т! Когда́ ты чита́ешь э́то письмо́, я уже́ в по́езде.',
                "Jasur, salom! Bu xatni o'qiyotganingda, men poyezddaman."
              ),
              word(
                'Ты по́мнишь пе́рвый день? Ты знал три сло́ва: «приве́т», «чай» и «кот».',
                "Birinchi kunni eslaysanmi? Sen uchta so'z bilarding: «salom», «choy» va «mushuk»."
              ),
              word(
                'А тепе́рь ты говори́шь, пи́шешь и да́же шу́тишь по-ру́сски!',
                'Endi esa ruscha gapirasan, yozasan va hatto hazil qilasan!'
              ),
              word(
                'В конве́рте — мой ключ. Тепе́рь он твой.',
                'Konvertda — mening kalitim. Endi u seniki.'
              ),
              word(
                'Е́сли бу́дет тру́дно, не бо́йся и говори́: «Повтори́те, пожа́луйста».',
                "Qiyin bo'lsa, qo'rqma va ayt: «Takrorlang, iltimos»."
              ),
              word('Я бу́ду скуча́ть. До встре́чи! Ле́на.', "Sog'inaman. Ko'rishguncha! Lena."),
            ],
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-15',
      title: '15-nazorat va missiya: taklif',
      summary:
        "15 savolli test. Keyin missiya: do'stlar bilan uchrashuv yoki jamoa tadbirini tashkil qilish.",
      items: [
        {
          type: 'quiz',
          title: '15-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Izoh oxirida qaysi kunni takrorlash kerakligi yozilgan.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              pick('Сего́дня … дождь.', ['идёт', 'хо́дит'], 0, 'идёт дождь (1-kun).'),
              typed('… жа́рко. (мы)', 'нам', 'мы → нам (1-kun).'),
              typed('Вчера́ … тепло́. (быть)', 'бы́ло', 'тепло́ bilan → бы́ло (1-kun).'),
              typed(
                'Necha daraja?',
                ['15', 'пятна́дцать'],
                '15 (1-kun).',
                'Сего́дня пятна́дцать гра́дусов и ве́тер.'
              ),
              pick(
                'Boshliqqa: "Uchrashaylik!"',
                ['Дава́й встре́тимся!', 'Дава́йте встре́тимся!'],
                1,
                'вы → дава́йте (2-kun).'
              ),
              pick(
                '«Договори́лись!» — bu…',
                ['Kelishdik!', 'Balki', 'Boshqa safar'],
                0,
                'Kelishdik! (2-kun)'
              ),
              pick(
                'Bu odam rozimi?',
                ['Ha', "Yo'q", 'Hali bilmaydi'],
                2,
                'Мо́жет быть — balki (2-kun).',
                'Мо́жет быть. Я напишу́ ве́чером.'
              ),
              typed('Она́ занима́ется … . (му́зыка)', 'му́зыкой', 'чем? → ой (3-kun).'),
              pick('Он игра́ет … футбо́л.', ['в', 'на'], 0, "o'yin → в (3-kun)."),
              typed('Они́ … . (танцева́ть)', 'танцу́ют', '-ева- → -у- (3-kun).'),
              pick('… бу́дет снег, мы не пое́дем.', ['Е́сли', 'Что́бы'], 0, 'agar → е́сли (4-kun).'),
              pick('Я пришёл, … поговори́ть.', ['что', 'что́бы'], 1, 'maqsad → что́бы (4-kun).'),
              pick(
                'Де́душка … из Самарка́нда на авто́бусе.',
                ['пришёл', 'прие́хал'],
                1,
                'Transport → прие́хал (5-kun).'
              ),
              typed('Ле́на вчера́ … . (уе́хать)', 'уе́хала', 'она́ → -ла (5-kun).'),
              pick(
                'Nimani eshitdingiz?',
                ['Он уже́ ушёл.', 'Он уже́ пришёл.', 'Она́ уже́ ушла́.'],
                0,
                'U allaqachon ketdi (5-kun).',
                'Он уже́ ушёл.'
              ),
            ],
          },
        },
        // ---------------------------------------------- Kundalik hayot
        {
          type: 'words',
          title: "Missiya so'zlari: do'stlar bilan",
          minutes: 4,
          goal: 'life',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('пикни́к', 'piknik', { hint: 'piknik' }),
              word('шашлы́к', 'shashlik', { hint: 'shashlik' }),
              word('Что принести́?', 'Nima olib kelay?', { hint: 'shto prinisti' }),
              word('Не опа́здывайте!', 'Kech qolmang!', { hint: 'ni apazdivayti' }),
              word('Я за!', 'Men roziman!', { hint: 'ya za' }),
              word('биле́ты в кино́', 'kino chiptalari', { hint: 'bilyeti f kino' }),
              word('Бы́ло ве́село!', "Maroqli bo'ldi!", { hint: 'bila vyesila' }),
              word('Спаси́бо за приглаше́ние!', 'Taklif uchun rahmat!', {
                hint: 'spasiba za priglasheniye',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: 'Namuna: piknikka taklif',
          minutes: 4,
          goal: 'life',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Telefonda',
                lines: [
                  line(
                    'madina',
                    'Приве́т, Ди́ма! Дава́й в воскресе́нье пое́дем на пикни́к!',
                    'Salom, Dima! Kel, yakshanba kuni piknikka boramiz!',
                    'Siz'
                  ),
                  line(
                    'dima',
                    'Хоро́шая иде́я! А кака́я бу́дет пого́да?',
                    "Yaxshi fikr! Ob-havo qanday bo'ladi?"
                  ),
                  line(
                    'madina',
                    'Тепло́ и со́лнце. Е́сли бу́дет дождь, пойдём в кино́.',
                    "Iliq va quyoshli. Yomg'ir yog'sa, kinoga boramiz.",
                    'Siz'
                  ),
                  line('dima', 'Я за! Что принести́?', 'Men roziman! Nima olib kelay?'),
                  line(
                    'madina',
                    'Фру́кты и во́ду. Мы с бра́том пригото́вим шашлы́к.',
                    'Meva va suv. Akam bilan shashlik tayyorlaymiz.',
                    'Siz'
                  ),
                  line('dima', 'Где и когда́ встре́тимся?', 'Qayerda va qachon uchrashamiz?'),
                  line(
                    'madina',
                    'В де́сять у метро́. Не опа́здывай! До встре́чи!',
                    "O'nda, metro oldida. Kech qolma! Ko'rishguncha!",
                    'Siz'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: "Do'stlarga nima deysiz?",
          minutes: 3,
          goal: 'life',
          data: {
            questions: [
              pick(
                'Mehmonga taklif qilishdi. Eng yaxshi savol:',
                ['Что принести́?', 'Ско́лько сто́ит?', 'Заче́м?'],
                0,
                'Nima olib kelay? — odobli savol.'
              ),
              pick(
                'Mehmondan qaytib, xabar yozasiz:',
                ['Спаси́бо за приглаше́ние! Бы́ло ве́село!', 'Договори́лись!', 'Мо́жет быть.'],
                0,
                'Rahmat + taassurot.'
              ),
              typed(
                'Soat nechada uchrashishadi?',
                ['11', 'оди́ннадцать', 'в оди́ннадцать'],
                'в оди́ннадцать.',
                'Встре́тимся в оди́ннадцать у па́рка.'
              ),
              pick(
                'Дава́й … на пикни́к! (mashinada)',
                ['пойдём', 'пое́дем'],
                1,
                'Transport → пое́дем.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: uchrashuv tashkil qiling',
          minutes: 10,
          goal: 'life',
          body: `Tanlang: piknik, kino, tug'ilgan kun yoki uyda osh.

**1-qadam. Ob-havo.** Shanba-yakshanba ob-havosini telefoningizda **ruscha** ko'ring va ikki gapda ayting.

**2-qadam. Qo'ng'iroq.** Do'stingizga: taklif → qachon → qayerda → «Е́сли бу́дет дождь…» → «Договори́лись!»

**3-qadam. Ikkinchi do'st rad etdi.** U band. Siz yangi kun taklif qiling.

**4-qadam. Guruhga xabar.** 5 gap: nima, qachon, qayerda, nima olib kelish kerak, «Ждём!»

**5-qadam. Bazmdan keyin.** Uch gap: kim keldi, nima qildingiz, qanday bo'ldi.

**2-qadamni ovozga yozib oling.**

**O'zingizni baholang**, har biriga 1 ball: «дава́й» + to'g'ri shakl · «е́сли + бу́дет» · vaqt va joy aniq · rad javobiga xafa bo'lmadim, yangi taklif aytdim · 5 soniyadan uzoq to'xtamadim.`,
        },
        // ---------------------------------------------- Ish
        {
          type: 'words',
          title: "Missiya so'zlari: jamoa tadbiri",
          minutes: 4,
          goal: 'work',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('совеща́ние', "yig'ilish, majlis", { hint: 'savishaniye' }),
              word('перенести́', "ko'chirmoq (boshqa kunga)", {
                hint: 'pirinisti',
                example: 'Дава́йте перенесём встре́чу.',
              }),
              word('пове́стка', 'kun tartibi (majlisda)', { hint: 'pavyestka' }),
              word('Вам удо́бно в сре́ду?', 'Chorshanba sizga qulaymi?', {
                hint: 'vam udobna f sryedu',
              }),
              word('корпорати́в', 'jamoa bazmi (ishda)', { hint: 'karparatif' }),
              word('уча́стники', 'ishtirokchilar', { hint: 'uchasniki' }),
              word('организова́ть', 'tashkil qilmoq', { hint: 'arganizavat' }),
              word('Прошу́ подтверди́ть.', "Tasdiqlashingizni so'rayman.", {
                hint: 'prashu pattvirdit',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: "Namuna: uchrashuvni ko'chirish",
          minutes: 4,
          goal: 'work',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Mijoz bilan telefonda',
                lines: [
                  line(
                    'madina',
                    'До́брый день! Дава́йте встре́тимся на э́той неде́ле. Вам удо́бно в сре́ду?',
                    'Xayrli kun! Keling, shu hafta uchrashaylik. Chorshanba qulaymi?',
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'К сожале́нию, в сре́ду я за́нят. Мо́жет быть, в четве́рг?',
                    'Afsuski, chorshanba kuni bandman. Balki payshanba?',
                    'Mijoz'
                  ),
                  line(
                    'madina',
                    'Хорошо́, в четве́рг. В де́сять и́ли в три?',
                    "Yaxshi, payshanba. O'ndami yoki uchda?",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'В три. Я приду́ с партнёром.',
                    'Uchda. Sherigim bilan kelaman.',
                    'Mijoz'
                  ),
                  line(
                    'madina',
                    'Договори́лись. Е́сли вы опозда́ете, позвони́те, пожа́луйста.',
                    "Kelishdik. Agar kechiksangiz, qo'ng'iroq qiling, iltimos.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Коне́чно. Где вас найти́?',
                    'Albatta. Sizni qayerdan topaman?',
                    'Mijoz'
                  ),
                  line(
                    'madina',
                    'Второ́й эта́ж, кабине́т пять. Я вас встре́чу. До встре́чи!',
                    "Ikkinchi qavat, beshinchi xona. Sizni kutib olaman. Ko'rishguncha!",
                    'Siz'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Ishda nima deysiz?',
          minutes: 3,
          goal: 'work',
          data: {
            questions: [
              pick(
                "Majlisni ertaga ko'chirmoqchisiz:",
                ['Дава́йте перенесём встре́чу на за́втра.', 'Встре́чи не́ было.', 'Я ушёл.'],
                0,
                'дава́йте + мы shakli.'
              ),
              typed(
                'Qaysi kabinetda?',
                ['7', 'семь', 'седьмо́й'],
                'кабине́т семь.',
                'Совеща́ние в де́сять, кабине́т семь.'
              ),
              pick(
                "Rahbar yo'q, bugun qaytmaydi. Telefonda:",
                ['Он ушёл, бу́дет за́втра.', 'Он пришёл.', 'Он вы́шел на мину́ту.'],
                0,
                'ушёл — ketdi, bugun qaytmaydi.'
              ),
              pick(
                '«Прошу́ подтверди́ть.» Javob:',
                ['Подтвержда́ю, бу́ду в три.', 'Мо́жет быть.', 'Поня́л?'],
                0,
                'Tasdiq + vaqt.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: "Missiya: yig'ilish yoki jamoa tadbiri",
          minutes: 10,
          goal: 'work',
          body: `Tanlang: majlis, mijoz bilan uchrashuv yoki jamoa bazmi.

**1-qadam. Hamkasb bilan reja.** «Дава́йте организу́ем…» → qachon → qayerda → kim nima qiladi: «Ди́ма ку́пит…», «Я позвоню́…»

**2-qadam. Mijozga qo'ng'iroq.** Kun taklif qiling → u band → boshqa kun → «Договори́лись».

**3-qadam. Rasmiy taklif xabari.** Olti qism: salom → nima → sana va soat → manzil → «Е́сли у вас есть вопро́сы, позвони́те» → «Прошу́ подтверди́ть».

**4-qadam. Tadbir kuni.** Eshik oldida mehmonni kutib oling: 4 gap. Keyin kuzatib qo'ying: 2 gap.

**2-qadamni ovozga yozib oling.**

**O'zingizni baholang**, har biriga 1 ball: «дава́йте» to'g'ri · sana, soat va manzil to'liq · «е́сли» bilan bitta gap · hamma joyda «вы» · 5 soniyadan uzoq to'xtamadim.`,
        },
        {
          type: 'exercise',
          title: 'Hafta yakuni',
          minutes: 5,
          body: `**Bu hafta siz:**

- ob-havo haqida gapirasiz;
- taklif qilasiz, rozi bo'lasiz va odob bilan rad etasiz;
- bo'sh vaqtingiz haqida aytasiz;
- «е́сли», «когда́», «что́бы» bilan uzun gap tuzasiz;
- kim keldi, kim ketdi — aytasiz.

**Yangi mavzular shu yerda tugadi.** 15 haftada siz oltita kelishik, uchta zamon va fe'l juftlarining asosini ko'rdingiz.

**Yozing (2 daqiqa):** Lenaga javob xati, 4 gap: «Приве́т, Ле́на!» → bugungi ob-havo → xostelda nima gap → «Е́сли ты прие́дешь, …»

**Keyingi hafta — oxirgisi.** Katta takror, A1 namunasidagi sinov va Jasurning imtihoni. Rustam aka yo'q, Lena yo'q, telefon jiringlayapti… Bu safar hamma qarorni **siz** qabul qilasiz.`,
        },
      ],
    },
  ],
};
