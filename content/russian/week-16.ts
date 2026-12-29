import type { CourseContent } from '../../src/server/content/format';

import { line, pick, word, typed } from './helpers';

// ----------------------------------------------------------------------

const SELF_TEST =
  "O'zbekchasini o'qing → **ovoz chiqarib** ruschasini ayting → keyin javobni ochib, tinglang.";

const NOT_OFFICIAL =
  "Bu rasmiy sertifikat emas: natija tayyorgarligingizni taxminan ko'rsatadi. Rasmiy sertifikatni faqat vakolatli test markazlari beradi.";

export const week16: CourseContent['modules'][number] = {
  slug: 'h16-yakun',
  title: '16-hafta. Yakun: A1 sinovi va Jasurning imtihoni',
  description:
    "Yangi mavzu yo'q: katta takror, A1 namunasidagi besh qismli sinov va serial yakuni. Jasur administrator bo'ladimi — buni siz hal qilasiz.",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'takror-odamlar-va-joylar',
      title: 'Katta takror 1: odamlar va joylar',
      summary:
        "1–5-haftalar: tanishuv, oila, ish, joylar. Barcha kelishiklar bitta jadvalda va imtihon ko'rsatmalarining birinchi beshta so'zi.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 15-hafta',
          minutes: 5,
          data: {
            questions: [
              pick('… встре́тимся в семь! (boshliqqa)', ['Дава́й', 'Дава́йте'], 1, 'вы → дава́йте.'),
              typed('Е́сли … дождь, мы бу́дем до́ма. (быть)', 'бу́дет', 'Kelajak → бу́дет.'),
              typed('Мой брат … из Каза́ни. (прие́хать)', 'прие́хал', 'он → -л.'),
              typed('… хо́лодно. (я)', 'мне', 'his → кому́.'),
              pick('Она́ игра́ет … гита́ре.', ['на', 'в'], 0, "cholg'u → на."),
              pick(
                'Nimani eshitdingiz?',
                ['Он уже́ ушёл.', 'Он уже́ пришёл.', 'Он ещё не пришёл.'],
                1,
                'U allaqachon keldi.',
                'Он уже́ пришёл.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Imtihon so'zlari: 1-qism",
          minutes: 3,
          core: true,
          body: "Rasmiy sinovda ko'rsatmalar ruscha yoziladi. Shu beshta so'zni bilsangiz, vazifani tushunasiz.",
          data: {
            vocab: true,
            words: [
              word('зада́ние', 'topshiriq, mashq', {
                hint: 'zadaniye',
                example: 'Зада́ние но́мер оди́н.',
              }),
              word('Прочита́йте!', "O'qing!", { hint: 'prachitayti', example: 'Прочита́йте текст.' }),
              word('Вы́берите!', 'Tanlang!', { hint: 'vibiriti', example: 'Вы́берите отве́т.' }),
              word('пра́вильный', "to'g'ri", {
                hint: 'pravilniy',
                example: 'Вы́берите пра́вильный отве́т.',
              }),
              word('вариа́нт', 'variant', { hint: 'variant', example: 'вариа́нт А' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '76-epizod: «В субботу экзамен»',
          minutes: 7,
          core: true,
          body: `15-iyun, dushanba. Lena ketgan. Qabul stoli ustida — uning kaliti. Rustam aka qo'lida daftar bilan keldi.

**Yordamchi so'zlar** (yodlash shart emas): **настоя́щий** — haqiqiy; **ведь** — axir; **шпио́н** — ayg'oqchi; **па́спорт** — pasport.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Daftar',
                lines: [
                  line(
                    'rustam',
                    'Жасу́р, ты по́мнишь наш догово́р?',
                    'Jasur, kelishuvimiz esingdami?'
                  ),
                  line(
                    'jasur',
                    'По́мню. Шестна́дцать неде́ль. И экза́мен.',
                    "Esimda. O'n olti hafta. Va imtihon."
                  ),
                  line(
                    'rustam',
                    'Экза́мен в суббо́ту. Го́сти, телефо́н, пробле́мы. Всё по-ру́сски. Я бу́ду то́лько смотре́ть.',
                    'Imtihon shanba kuni. Mehmonlar, telefon, muammolar. Hammasi ruscha. Men faqat qarab turaman.'
                  ),
                  line('jasur', 'А е́сли я сде́лаю оши́бку?', 'Agar xato qilsam-chi?'),
                  line(
                    'rustam',
                    'Оши́бка — не пробле́ма. Пробле́ма — молча́ть.',
                    'Xato — muammo emas. Muammo — jim turish.'
                  ),
                ],
              },
              {
                title: '2-sahna. Dima — mehmon',
                lines: [
                  line(
                    'dima',
                    'До́брый день! Я тури́ст. Меня́ зову́т… Барс Ко́тов.',
                    'Xayrli kun! Men sayyohman. Ismim… Bars Kotov.'
                  ),
                  line(
                    'jasur',
                    'О́чень прия́тно. Отку́да вы, господи́н Ко́тов?',
                    'Juda xursandman. Qayerdansiz, janob Kotov?'
                  ),
                  line(
                    'dima',
                    'Из Нори́льска. У меня́ есть жена́, три сы́на и хвост.',
                    "Norilskdan. Xotinim, uchta o'g'lim va dumim bor."
                  ),
                  line(
                    'jasur',
                    'Поня́тно. Ва́ша ко́мната — на второ́м этаже́, спра́ва. Па́спорт, пожа́луйста.',
                    "Tushunarli. Xonangiz ikkinchi qavatda, o'ng tomonda. Pasport, iltimos."
                  ),
                  line(
                    'dima',
                    'Па́спорт у ба́бушки. Она́ рабо́тает… шпио́ном!',
                    "Pasport buvimda. U… ayg'oqchi bo'lib ishlaydi!"
                  ),
                  line('jasur', 'Ди́ма!', 'Dima!'),
                ],
              },
            ],
            choice: pick(
              'Yangi mehmon keldi. Birinchi gapingiz:',
              ['Па́спорт!', 'До́брый день! Как вас зову́т?', 'Что?'],
              1,
              'Avval salom va ism, hujjat — keyin.'
            ),
            after:
              "Kechgacha «janob Kotov» yetti marta kirib keldi: professor, haydovchi, hatto qirolicha bo'lib. Yettinchi safar Jasur o'ylamasdan javob berdi. Mashq mana shu.",
          },
        },
        {
          type: 'grammar',
          title: 'Kelishiklar bitta jadvalda',
          minutes: 6,
          body: `16 hafta davomida bittalab o'rgandingiz. Endi hammasi bir joyda. **Bu jadvalni saqlab qo'ying.**

**Odamlar:**

| Savol | брат | ма́ма |
|---|---|---|
| Кто? | брат | ма́ма |
| У кого́? | у бра́т**а** | у ма́м**ы** |
| Кому́? | бра́т**у** | ма́м**е** |
| С кем? | с бра́т**ом** | с ма́м**ой** |

**Joylar:**

| Savol | го́род | шко́ла |
|---|---|---|
| Где? | в го́род**е** | в шко́л**е** |
| Куда́? | в го́род | в шко́л**у** |
| Отку́да? | из го́род**а** | из шко́л**ы** |

**Narsalar:**

| Vazifa | хлеб | ры́ба |
|---|---|---|
| Я хочу́… | хлеб | ры́б**у** |
| Нет… | хле́б**а** | ры́б**ы** |
| С чем? | с хле́б**ом** | с ры́б**ой** |

**Qisqa kalit (ayol jinsi):** -а → **-у** (nimani, qayerga), **-ы** (yo'q, kimda), **-е** (qayerda, kimga), **-ой** (bilan).

> Qaysi shaklni eslay olmasangiz, gapni to'xtatmang: noto'g'ri qo'shimcha bilan ham sizni tushunishadi.`,
          data: {
            hide: 'ru',
            words: [
              word('Я живу́ в го́роде с семьёй.', 'Men shaharda oilam bilan yashayman.'),
              word('У бра́та нет маши́ны.', "Akamning mashinasi yo'q."),
              word(
                'Я иду́ в шко́лу, а он идёт из шко́лы.',
                'Men maktabga ketyapman, u esa maktabdan kelyapti.'
              ),
              word('Я звоню́ ма́ме ка́ждый день.', "Onamga har kuni qo'ng'iroq qilaman."),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Aralash mashq: 1–5-haftalar',
          minutes: 8,
          core: true,
          body: "Izoh oxirida hafta raqami bor: xato qilsangiz, o'sha haftani qayta oching.",
          data: {
            questions: [
              pick('… вас зову́т?', ['Как', 'Что', 'Кто'], 0, 'Как вас зову́т? (1-hafta).'),
              pick('Она́ … .', ['студе́нт', 'студе́нтка'], 1, 'она́ → студе́нтка (2-hafta).'),
              typed('Я … Узбекиста́на.', 'из', 'Отку́да? → из (2-hafta).'),
              pick('Э́то … ма́ма.', ['мой', 'моя́', 'моё'], 1, 'она́ → моя́ (3-hafta).'),
              typed('… меня́ есть сестра́.', 'у', 'У меня́ есть… (3-hafta).'),
              typed('Raqam bilan yozing:', ['17', 'семна́дцать'], '17 (3-hafta).', 'семна́дцать'),
              typed('Мы … по-ру́сски. (говори́ть)', 'говори́м', 'мы → -им (4-hafta).'),
              typed('Они́ … в ба́нке. (рабо́тать)', 'рабо́тают', 'они́ → -ют (4-hafta).'),
              typed('Я живу́ в … . (Ташке́нт)', 'Ташке́нте', 'где? → -е (5-hafta).'),
              pick(
                'Nimani eshitdingiz?',
                ['Апте́ка сле́ва.', 'Апте́ка спра́ва.', 'Апте́ка пря́мо.'],
                0,
                'Dorixona chapda (5-hafta).',
                'Апте́ка сле́ва.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Ikkinchi to'lqin: 9- va 10-hafta",
          minutes: 6,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Вчера́ я был до́ма.', 'Kecha uyda edim. (erkak)'),
              word('Что вы де́лали в суббо́ту?', 'Shanba kuni nima qildingiz?'),
              word('Я встаю́ в семь часо́в.', 'Soat yettida turaman.'),
              word('Куда́ вы идёте?', 'Qayerga ketyapsiz?'),
              word('Я е́ду на рабо́ту на метро́.', 'Ishga metroda ketyapman.'),
              word('Извини́те, как пройти́ к метро́?', 'Kechirasiz, metroga qanday boraman?'),
              word('Биле́т туда́ и обра́тно, пожа́луйста.', 'Borish-qaytish chiptasi, iltimos.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Gapiring: men, oilam, shahrim',
          minutes: 5,
          body: `Tayyorlanmasdan, birdaniga gapiring. Har mavzuga **bir daqiqa**, jami uch daqiqa:

1. **Men.** Ism, yosh, qayerdan, kasb, til.
2. **Oilam.** Kim bor, kim nima qiladi, qayerda yashaydi.
3. **Mening joyim.** Uy, ko'cha, yonida nima bor, ishga qanday borasiz.

Ovozga yozing. Keyin tinglab, faqat **bitta** narsani tuzating va qayta ayting.

**Tekshiring:** «мой / моя́» to'g'rimi? «в … -е» bormi? Bir daqiqa to'ldimi?`,
        },
        {
          type: 'quiz',
          title: 'Imtihon shaklida: 4 savol',
          minutes: 4,
          data: {
            questions: [
              pick(
                'Вы́берите пра́вильный вариа́нт: Мой брат рабо́тает в … .',
                ['больни́ца', 'больни́цу', 'больни́це'],
                2,
                'где? → -е.'
              ),
              pick(
                'Вы́берите пра́вильный вариа́нт: Э́то ко́мната … .',
                ['сестра́', 'сестры́', 'сестре́'],
                1,
                'чья? → -ы.'
              ),
              pick(
                '«Прочита́йте зада́ние» — bu…',
                ["Topshiriqni o'qing", 'Javobni tanlang', 'Matnni yozing'],
                0,
                "Прочита́йте — o'qing."
              ),
              pick(
                'Nima qilish kerak?',
                ["To'g'ri javobni tanlash", "Matnni o'qish", 'Tinglash'],
                0,
                'Вы́берите пра́вильный отве́т.',
                'Вы́берите пра́вильный отве́т.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: kelishiklarni bitta jadvalda ko'rdim va o'zim haqimda uch daqiqa gapirdim.

**Ertaga:** telefon. Adashgan sayyoh, bozor va poyezd. Go'shakda — yana Dimaning ovozi. Yo unikimasmi?`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'takror-xarid-vaqt-yol',
      title: "Katta takror 2: xarid, vaqt, yo'l",
      summary:
        "6–10-haftalar: uy, bozor, soat, kecha nima qildim va qayerga boraman. Fe'llar bitta jadvalda.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Я живу́ с … . (ма́ма)', 'ма́мой', 'с кем? → -ой.'),
              typed('Я звоню́ … . (брат)', 'бра́ту', 'кому́? → -у.'),
              pick('«зада́ние» — bu…', ['topshiriq', 'variant', 'javob'], 0, 'зада́ние — topshiriq.'),
              typed('Он прие́хал из … . (Москва́)', 'Москвы́', 'отку́да? → -ы.'),
              pick('Э́то … окно́.', ['мой', 'моя́', 'моё'], 2, 'окно́ — оно́ → моё.'),
              pick(
                'Nimani eshitdingiz?',
                ['У бра́та есть маши́на.', 'У бра́та нет маши́ны.', 'Брат в маши́не.'],
                1,
                "Akamning mashinasi yo'q.",
                'У бра́та нет маши́ны.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Imtihon so'zlari: 2-qism",
          minutes: 3,
          core: true,
          data: {
            vocab: true,
            words: [
              word('Напиши́те!', 'Yozing!', {
                hint: 'napishiti',
                example: 'Напиши́те письмо́ дру́гу.',
              }),
              word('Послу́шайте!', 'Tinglang!', {
                hint: 'paslushayti',
                example: 'Послу́шайте диало́г.',
              }),
              word('приме́р', 'misol, namuna', { hint: 'primyer', example: 'Вот приме́р.' }),
              word('текст', 'matn', { hint: 'tekst', example: 'Прочита́йте текст.' }),
              word('часть', 'qism', { hint: 'chast', example: 'Часть пе́рвая.' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '77-epizod: «Это не Дима»',
          minutes: 7,
          core: true,
          body: `Seshanba. Mashq davom etadi. Telefon jiringlaydi. Jasur ishonchi komil: bu yana Dima.

**Yordamchi so'zlar** (yodlash shart emas): **заблуди́лся** — adashib qoldim; **мечта́ть** — orzu qilmoq; **голосо́м** — ovoz bilan.`,
          data: {
            scenes: [
              {
                title: "1-sahna. «Dima»ning qo'ng'irog'i",
                lines: [
                  line(
                    'viktor',
                    'Алло́! Э́то хо́стел? Я заблуди́лся!',
                    'Allo! Bu xostelmi? Men adashib qoldim!',
                    'Mehmon'
                  ),
                  line(
                    'jasur',
                    'Ди́ма, хорошо́! Стра́шный го́лос. Где вы, господи́н Ко́тов?',
                    "Dima, zo'r! Qo'rqinchli ovoz. Qayerdasiz, janob Kotov?"
                  ),
                  line(
                    'viktor',
                    'Како́й Ко́тов? Я Пётр Ники́тин! Я на ры́нке, ря́дом ры́ба и лук!',
                    'Qanaqa Kotov? Men Pyotr Nikitinman! Bozordaman, yonimda baliq va piyoz!',
                    'Mehmon'
                  ),
                  line(
                    'dima',
                    'Жасу́р, с кем ты говори́шь? Я здесь.',
                    'Jasur, kim bilan gaplashyapsan? Men shu yerdaman-ku.'
                  ),
                  line('jasur', 'Ой!!!', 'Voy!!!'),
                ],
              },
              {
                title: '2-sahna. Haqiqiy mehmon',
                lines: [
                  line(
                    'jasur',
                    'Извини́те, Пётр! Иди́те пря́мо, пото́м поверни́те нале́во. Хо́стел — че́рез две мину́ты.',
                    "Kechirasiz, Pyotr! To'g'riga yuring, keyin chapga buriling. Xostel — ikki daqiqada."
                  ),
                  line(
                    'viktor',
                    'Поня́тно. А ско́лько сто́ит ко́мната?',
                    'Tushunarli. Xona qancha turadi?',
                    'Mehmon'
                  ),
                  line(
                    'jasur',
                    'Сто пятьдеся́т ты́сяч. За́втрак с восьми́ до десяти́.',
                    "Bir yuz ellik ming. Nonushta sakkizdan o'ngacha."
                  ),
                  line(
                    'viktor',
                    'Отли́чно. Я ви́жу зелёную дверь и… большо́го кота́.',
                    "A'lo. Yashil eshikni va… katta mushukni ko'ryapman.",
                    'Mehmon'
                  ),
                  line('jasur', 'Э́то Ба́рсик. Он вас встре́тит!', 'Bu Barsik. U sizni kutib oladi!'),
                ],
              },
            ],
            choice: pick(
              "Odam yo'l so'radi: bozordan chapga, keyin to'g'riga. Siz aytasiz:",
              ['Поверни́те нале́во, пото́м иди́те пря́мо.', 'Я иду́ нале́во.', 'Нале́во был ры́нок.'],
              0,
              'Buyruq shakli: поверни́те, иди́те.'
            ),
            after:
              "Pyotr Nikitin uch kunga qoldi. Ketar chog'ida mehmonlar daftariga yozdi: «Администратор — с юмором». Rustam aka buni o'qib, jimgina kuldi.",
          },
        },
        {
          type: 'grammar',
          title: "Fe'llar bitta jadvalda",
          minutes: 6,
          body: `**1. Hozirgi zamon: ikki guruh**

| | рабо́тать | говори́ть |
|---|---|---|
| я | рабо́та**ю** | говор**ю́** |
| ты | рабо́та**ешь** | говор**и́шь** |
| он | рабо́та**ет** | говор**и́т** |
| мы | рабо́та**ем** | говор**и́м** |
| вы | рабо́та**ете** | говор**и́те** |
| они́ | рабо́та**ют** | говор**я́т** |

**2. Zamonlar:**

| | Jarayon | Natija |
|---|---|---|
| Вчера́ | де́лал(а) | сде́лал(а) |
| Сего́дня | де́лаю | — |
| За́втра | бу́ду де́лать | сде́лаю |

**3. Harakat:**

| | Piyoda | Transportda |
|---|---|---|
| hozir ketyapman | иду́ | е́ду |
| odatda boraman | хожу́ | е́зжу |
| borib keldim | ходи́л | е́здил |
| keldim | пришёл | прие́хал |
| ketdi | ушёл | уе́хал |

**4. Buyruq:** чита́й(те), говори́(те), **не** кури́(те).

> Fe'lni tanlashda ikki savol: **qachon?** va **tugadimi?** Shu ikkitasi yetarli.`,
          data: {
            hide: 'ru',
            words: [
              word(
                'Вчера́ я рабо́тал, а сего́дня отдыха́ю.',
                'Kecha ishladim, bugun esa dam olyapman. (erkak)'
              ),
              word(
                'Обы́чно я хожу́ пешко́м, а сего́дня е́ду на такси́.',
                'Odatda piyoda yuraman, bugun esa taksida ketyapman.'
              ),
              word('За́втра я сде́лаю отчёт.', 'Ertaga hisobotni qilaman.'),
              word('Не говори́те, а пиши́те!', 'Gapirmang, yozing!'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Aralash mashq: 6–10-haftalar',
          minutes: 8,
          core: true,
          body: "Izoh oxirida hafta raqami bor: xato qilsangiz, o'sha haftani qayta oching.",
          data: {
            questions: [
              pick(
                'У нас … ко́мната.',
                ['чи́стый', 'чи́стая', 'чи́стое'],
                1,
                'ко́мната — она́ → -ая (6-hafta).'
              ),
              typed(
                'Narx?',
                ['85000', '85 000', 'во́семьдесят пять ты́сяч'],
                '85 000 (6-hafta).',
                'во́семьдесят пять ты́сяч'
              ),
              typed('Я хочу́ … . (ры́ба)', 'ры́бу', 'nimani? → -у (7-hafta).'),
              typed('Мы … плов. (есть)', 'еди́м', 'мы еди́м (7-hafta).'),
              pick(
                'Магази́н рабо́тает … девяти́ … шести́.',
                ['с, до', 'в, на', 'от, у'],
                0,
                'с … до … (8-hafta).'
              ),
              pick('… пя́тницу я отдыха́ю.', ['В', 'На', 'С'], 0, 'Kun → в (8-hafta).'),
              typed('Вчера́ она́ … до́ма. (быть)', 'была́', 'она́ → была́ (9-hafta).'),
              typed(
                'Они́ … плов. (пригото́вить, kecha)',
                'пригото́вили',
                'они́ → -ли (9- va 14-hafta).'
              ),
              pick('Я … в Самарка́нд на по́езде.', ['иду́', 'е́ду'], 1, 'Transport → е́ду (10-hafta).'),
              pick(
                'Nimani eshitdingiz?',
                ['Поверни́те напра́во.', 'Поверни́те нале́во.', 'Иди́те пря́мо.'],
                0,
                "O'ngga buriling (10-hafta).",
                'Поверни́те напра́во.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Ikkinchi to'lqin: 11- va 12-hafta",
          minutes: 6,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('У меня́ нет вре́мени.', "Vaqtim yo'q."),
              word('Мне два́дцать оди́н год.', 'Yigirma bir yoshdaman.'),
              word('Кто после́дний?', 'Oxirgi kim? (navbatda)'),
              word('Где ключ от ко́мнаты?', 'Xonaning kaliti qayerda?'),
              word('Позвони́те мне за́втра.', "Menga ertaga qo'ng'iroq qiling."),
              word('Вас пло́хо слы́шно.', 'Sizni yomon eshityapman.'),
              word('Мне на́до позвони́ть.', "Qo'ng'iroq qilishim kerak."),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Gapiring: kecha, bugun, ertaga',
          minutes: 5,
          body: `**1. Bitta kun — uch zamon.** Uch daqiqa to'xtamasdan gapiring:

- **Вчера́** я… — soat bilan, kamida 4 gap
- **Сего́дня** я… — kamida 3 gap
- **За́втра** я… — kamida 3 gap

**2. Bozorda, ikki rol (2 daqiqa).** Salom → narx → «До́рого!» → chegirma → «Да́йте, пожа́луйста…» → to'lov → rahmat.

Ovozga yozing.

**Tekshiring:** o'tgan zamonda jins to'g'rimi (-л / -ла)? «Да́йте» dan keyin -у bormi? Soatni aytdingizmi?`,
        },
        {
          type: 'quiz',
          title: 'Imtihon shaklida: 4 savol',
          minutes: 4,
          data: {
            questions: [
              pick(
                'Вы́берите пра́вильный вариа́нт: Ка́ждый день я … в парк.',
                ['иду́', 'хожу́', 'ушёл'],
                1,
                'Odat → хожу́.'
              ),
              pick(
                'Вы́берите пра́вильный вариа́нт: Да́йте, пожа́луйста, … .',
                ['вода́', 'воды́', 'во́ду'],
                2,
                'nimani? → -у.'
              ),
              pick('«часть» — bu…', ['qism', 'soat', 'matn'], 0, 'часть — qism. (час — soat!)'),
              pick(
                'Nima qilish kerak?',
                ['Tinglash', 'Yozish', "O'qish"],
                1,
                'Напиши́те письмо́.',
                'Напиши́те письмо́.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: uch zamonda gapirdim va fe'llarni bitta jadvalda ko'rdim.

**Ertaga:** oxirgi takror. Hujjat, telefon, sog'liq va ish. Dimaning yangi roli — juda og'ir bemor.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'takror-hujjat-ish-sogliq',
      title: "Katta takror 3: hujjat, telefon, sog'liq, ish",
      summary:
        '11–15-haftalar: kattalar hayotining eng muhim vaziyatlari. Ertangi sinovga oxirgi tayyorgarlik.',
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Вчера́ мы … в кино́. (ходи́ть)', 'ходи́ли', 'borib keldik → ходи́ли.'),
              typed('Они́ … по-ру́сски. (говори́ть)', 'говоря́т', 'они́ → -ят.'),
              pick(
                '«Послу́шайте!» — bu…',
                ['Tinglang!', 'Yozing!', 'Tanlang!'],
                0,
                'Послу́шайте — tinglang.'
              ),
              typed('Я пью чай с … . (са́хар)', 'са́харом', 'с + -ом.'),
              pick('За́втра я … вам.', ['напишу́', 'писа́л', 'бу́ду написа́ть'], 0, 'Natija + kelajak.'),
              pick(
                'Nimani eshitdingiz?',
                [
                  'Обы́чно я е́зжу на авто́бусе.',
                  'Сейча́с я е́ду на авто́бусе.',
                  'Вчера́ я е́хал на авто́бусе.',
                ],
                0,
                'Odatda avtobusda yuraman.',
                'Обы́чно я е́зжу на авто́бусе.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Imtihon so'zlari: 3-qism",
          minutes: 3,
          core: true,
          data: {
            vocab: true,
            words: [
              word('экза́мен', 'imtihon', { hint: 'ekzamin', example: 'За́втра экза́мен.' }),
              word('у́ровень', 'daraja', {
                hint: 'urovin',
                example: 'у́ровень А1',
                audio: 'у́ровень',
              }),
              word('сертифика́т', 'sertifikat', {
                hint: 'sirtifikat',
                example: 'Мне ну́жен сертифика́т.',
              }),
              word('балл', 'ball', { hint: 'bal', example: 'два́дцать ба́ллов' }),
              word('оце́нка', 'baho', { hint: 'atsenka', example: 'Хоро́шая оце́нка!' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '78-epizod: «Тяжёлый больной»',
          minutes: 7,
          core: true,
          body: `Chorshanba. Dima divanda yotibdi, boshida ho'l sochiq. Nilufar «shifokor», Jasur «administrator». Oxirgi mashq.

**Yordamchi so'zlar** (yodlash shart emas): **тяжёлый** — og'ir; **умира́ю** — o'lyapman; **диа́гноз** — tashxis; **лень** — dangasalik.`,
          data: {
            scenes: [
              {
                title: "1-sahna. Og'ir bemor",
                lines: [
                  line(
                    'dima',
                    'Администра́тор! Мне пло́хо! Я умира́ю!',
                    "Administrator! Ahvolim yomon! O'lyapman!"
                  ),
                  line('jasur', 'Споко́йно. Что у вас боли́т?', "Xotirjam. Qayeringiz og'riyapti?"),
                  line(
                    'dima',
                    'Всё! Голова́, нога́ и у́хо сосе́да!',
                    "Hammasi! Bosh, oyoq va qo'shnimning qulog'i!"
                  ),
                  line(
                    'jasur',
                    'Не дви́гайтесь. Я уже́ позвони́л врачу́. Она́ придёт че́рез мину́ту.',
                    "Qimirlamang. Shifokorga qo'ng'iroq qilib bo'ldim. U bir daqiqada keladi."
                  ),
                  line(
                    'nilufar',
                    'Здра́вствуйте! Диа́гноз поня́тен: э́то лень. Лека́рство — рабо́та, три ра́за в день!',
                    'Assalomu alaykum! Tashxis aniq: bu dangasalik. Dori — ish, kuniga uch mahal!'
                  ),
                ],
              },
              {
                title: '2-sahna. Imtihondan oldin',
                lines: [
                  line(
                    'nilufar',
                    'Жасу́р, ты гото́в. Почему́ ты гру́стный?',
                    'Jasur, sen tayyorsan. Nega xafasan?'
                  ),
                  line(
                    'jasur',
                    'Я бою́сь. А е́сли я забу́ду все слова́?',
                    "Qo'rqyapman. Agar hamma so'zni unutsam-chi?"
                  ),
                  line(
                    'nilufar',
                    'Тогда́ скажи́: «Одну́ мину́ту, пожа́луйста». И поду́май.',
                    "Unda ayt: «Bir daqiqa, iltimos». Va o'yla."
                  ),
                  line('dima', 'И́ли позови́ меня́!', 'Yoki meni chaqir!'),
                  line(
                    'jasur',
                    'Спаси́бо, Ди́ма. Тогда́ я то́чно скажу́ сам!',
                    "Rahmat, Dima. Unda aniq o'zim aytaman!"
                  ),
                ],
              },
            ],
            choice: pick(
              "Suhbatda so'zni unutdingiz. Eng yaxshi yo'l:",
              [
                'Jim turish',
                "«Одну́ мину́ту, пожа́луйста» — va boshqa so'z bilan aytish",
                'Ketib qolish',
              ],
              1,
              "Vaqt so'rash va aylanib o'tish — haqiqiy til mahorati."
            ),
            after:
              "Kechasi Jasur daftarining birinchi sahifasini ochdi. Qiyshiq harflar bilan: «Кто там? Это я». O'sha kuni u shu gapni o'n marta mashq qilgandi. U kulib yubordi va chiroqni o'chirdi.",
          },
        },
        {
          type: 'grammar',
          title: 'Eng kerakli 12 qolip',
          minutes: 6,
          body: `Qolipni bilsangiz, ichiga istalgan so'zni qo'yasiz. **Bu ro'yxatni ham saqlang.**

| Vaziyat | Qolip |
|---|---|
| Bor | У меня́ **есть** биле́т. |
| Yo'q | У меня́ **нет** биле́т**а**. |
| Kerak | Мне **ну́жен** врач. Мне **нужна́** по́мощь. |
| Qilish kerak | Мне **на́до** идти́. |
| Istak | Я **хочу́** записа́ться. |
| Qo'ldan kelish | Я **уме́ю** гото́вить. |
| Imkon | **Мо́жно** войти́? **Нельзя́** кури́ть. |
| Og'riq | У меня́ **боли́т** зуб. |
| Yoqadi | Мне **нра́вится** го́род. |
| Kasb | Я рабо́таю по́вар**ом**. |
| Taklif | **Дава́йте** встре́тимся. |
| Shart | **Е́сли** бу́дет вре́мя, я приду́. |

**Sizni qutqaradigan to'rt ibora:**

- Повтори́те, пожа́луйста.
- Говори́те ме́дленно, пожа́луйста.
- Я не понима́ю сло́во «…».
- Как э́то по-ру́сски?

> Imtihonda ham, hayotda ham bu to'rttasi — xato emas, balki **malaka**.`,
          data: {
            hide: 'ru',
            words: [
              word('Мне ну́жен врач.', 'Menga shifokor kerak.'),
              word('Мо́жно войти́?', "Kirsam bo'ladimi?"),
              word('Говори́те ме́дленно, пожа́луйста.', 'Sekin gapiring, iltimos.'),
              word('Как э́то по-ру́сски?', "Bu ruscha qanday bo'ladi?"),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Aralash mashq: 11–15-haftalar',
          minutes: 8,
          core: true,
          body: "Izoh oxirida hafta raqami bor: xato qilsangiz, o'sha haftani qayta oching.",
          data: {
            questions: [
              typed('У меня́ нет … . (па́спорт)', 'па́спорта', 'нет + -а (11-hafta).'),
              pick('Мне два́дцать два … .', ['год', 'го́да', 'лет'], 1, '2–4 → го́да (11-hafta).'),
              typed('Скажи́те … , пожа́луйста. (он)', 'ему́', 'кому́? → ему́ (12-hafta).'),
              pick('Мне … спра́вка.', ['ну́жен', 'нужна́', 'ну́жно'], 1, 'спра́вка — она́ (12-hafta).'),
              pick('У неё … зу́бы.', ['боли́т', 'боля́т'], 1, "ko'plik → боля́т (13-hafta)."),
              typed(
                'вы: … , пожа́луйста! (подожда́ть → подожду́т)',
                'подожди́те',
                'undosh → -ите (13-hafta).'
              ),
              typed('Он хо́чет стать … . (врач)', 'врачо́м', 'кем? → -ом (14-hafta).'),
              pick('Я уже́ … письмо́.', ['писа́л', 'написа́л'], 1, 'уже́ → natija (14-hafta).'),
              pick(
                'Я учу́ ру́сский, … рабо́тать здесь.',
                ['что́бы', 'что', 'е́сли'],
                0,
                'maqsad → что́бы (15-hafta).'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Он бу́дет за́втра.', 'Его́ не бу́дет за́втра.', 'Его́ не́ было вчера́.'],
                1,
                "U ertaga bo'lmaydi (13-hafta).",
                'Его́ не бу́дет за́втра.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Ikkinchi to'lqin: 13- va 14-hafta",
          minutes: 6,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('У меня́ боли́т го́рло.', "Tomog'im og'riyapti."),
              word('Я хочу́ записа́ться к врачу́.', 'Shifokor qabuliga yozilmoqchiman.'),
              word('У вас есть что́-нибудь от ка́шля?', "Yo'talga qarshi biror narsa bormi?"),
              word('За́втра меня́ не бу́дет.', "Ertaga men bo'lmayman."),
              word('У меня́ есть о́пыт рабо́ты.', 'Ish tajribam bor.'),
              word('Я ещё не сде́лал.', "Hali qilganim yo'q. (erkak)"),
              word('Прове́рьте, пожа́луйста, зака́з.', 'Buyurtmani tekshiring, iltimos.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Gapiring: besh vaziyat, besh daqiqa',
          minutes: 5,
          body: `Har vaziyatga bir daqiqa. O'qing, uch soniya o'ylang va gapiring:

1. **Telefon.** Boshliqni so'rashyapti, u yo'q. Xabarni yozib oling.
2. **Shifokor.** Belingiz uch kundan beri og'riyapti.
3. **Idora.** Hujjatingiz yo'qolgan. Nima bo'ldi, nima kerak?
4. **Ish.** Bugun nima qildingiz, nima hali tayyor emas?
5. **Do'st.** Uni shanbaga taklif qiling. Yomg'ir yog'sa-chi?

**Tekshiring:** har birida salom bormi? Muloyim so'z bormi? To'xtab qolganda «Одну́ мину́ту» dedingizmi?`,
        },
        {
          type: 'quiz',
          title: 'Imtihon shaklida: 4 savol',
          minutes: 4,
          data: {
            questions: [
              pick(
                'Вы́берите пра́вильный вариа́нт: Он рабо́тает … .',
                ['води́тель', 'води́теля', 'води́телем'],
                2,
                'кем? → -ем.'
              ),
              pick(
                'Вы́берите пра́вильный вариа́нт: Я помога́ю … .',
                ['сестра́', 'сестре́', 'сестру́'],
                1,
                'кому́? → -е.'
              ),
              pick('«оце́нка» — bu…', ['baho', 'daraja', 'qism'], 0, 'оце́нка — baho.'),
              pick(
                'Imtihon qachon?',
                ['Payshanba, soat 9 da', 'Juma, soat 9 da', 'Payshanba, soat 10 da'],
                0,
                'в четве́рг, в де́вять.',
                'Экза́мен в четве́рг, в де́вять часо́в.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: butun kursni takrorlab bo'ldim.

**Ertaga — sinov, 1-kun:** lug'at-grammatika, o'qish, tinglash. Qulaylik uchun: tinch joy, quloqchin, 45 daqiqa. Bugun kechqurun yangi narsa o'rganmang — yaxshi uxlang.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'sinov-oqish-va-tinglash',
      title: "Sinov 1: lug'at-grammatika, o'qish, tinglash",
      summary:
        "A1 namunasidagi sinovning uch qismi, qisqartirilgan. Yordamsiz ishlang: natija shunda rost bo'ladi.",
      items: [
        {
          type: 'exercise',
          title: 'Boshlashdan oldin',
          minutes: 2,
          body: `**Sinov besh qismdan iborat.** Bugun uchtasi, ertaga ikkitasi.

| Qism | Savol | O'tish chegarasi |
|---|---|---|
| 1. Lug'at va grammatika | 20 | 14 |
| 2. O'qish | 8 | 6 |
| 3. Tinglash | 10 | 7 |
| 4. Yozish | 10 ball | 7 |
| 5. Gapirish | 10 ball | 7 |

Rasmiy imtihonda ham **har bir** qismdan kamida 66 foiz kerak.

**Qoidalar:** lug'at va eski darslarni ochmang; «Tekshirish» tugmasini hamma savolga javob bergandan keyin bosing; **birinchi** natijani daftarga yozing.

${NOT_OFFICIAL}`,
        },
        {
          type: 'quiz',
          title: "1-qism. Lug'at va grammatika: 20 savol",
          minutes: 15,
          core: true,
          body: "Вы́берите пра́вильный вариа́нт. *(To'g'ri variantni tanlang.)*",
          data: {
            questions: [
              pick(
                'Моя́ сестра́ … в шко́ле.',
                ['рабо́таю', 'рабо́тает', 'рабо́тают'],
                1,
                'она́ → -ет (4-hafta).'
              ),
              pick('Э́то … кни́га.', ['мой', 'моё', 'моя́'], 2, 'кни́га — она́ (3-hafta).'),
              pick(
                'Мы живём в … .',
                ['Самарка́нд', 'Самарка́нде', 'Самарка́нда'],
                1,
                'где? → -е (5-hafta).'
              ),
              pick(
                'Я хочу́ купи́ть … .',
                ['ку́рица', 'ку́рицу', 'ку́рицы'],
                1,
                'nimani? → -у (7-hafta).'
              ),
              pick(
                'У нас … кварти́ра.',
                ['большо́й', 'большо́е', 'больша́я'],
                2,
                'она́ → -ая (6-hafta).'
              ),
              pick('Сейча́с пять … .', ['час', 'часа́', 'часо́в'], 2, '5 → часо́в (8-hafta).'),
              pick('… сре́ду у меня́ уро́к.', ['В', 'На', 'О'], 0, 'Kun → в (8-hafta).'),
              pick(
                'Вчера́ Мади́на … по́здно.',
                ['пришёл', 'пришла́', 'придёт'],
                1,
                'она́ → пришла́ (15-hafta).'
              ),
              pick(
                'Ка́ждое у́тро я … на рабо́ту пешко́м.',
                ['хожу́', 'е́ду', 'иду́'],
                0,
                'Odat + piyoda → хожу́ (10-hafta).'
              ),
              pick(
                'За́втра мы … в Бухару́ на по́езде.',
                ['идём', 'е́дем', 'хо́дим'],
                1,
                'Transport → е́дем (10-hafta).'
              ),
              pick('В ко́мнате нет … .', ['окно́', 'окна́', 'окну́'], 1, 'нет + -а (11-hafta).'),
              pick('Мое́й ма́ме со́рок пять … .', ['лет', 'го́да', 'год'], 0, '5 → лет (11-hafta).'),
              pick('Я ча́сто звоню́ … .', ['друг', 'дру́га', 'дру́гу'], 2, 'кому́? → -у (12-hafta).'),
              pick('… нра́вится э́тот фильм?', ['Вы', 'Вам', 'Вас'], 1, 'кому́? → вам (12-hafta).'),
              pick(
                'У меня́ … но́ги.',
                ['боли́т', 'боле́ть', 'боля́т'],
                2,
                "ko'plik → боля́т (13-hafta)."
              ),
              pick(
                '…, пожа́луйста, дверь!',
                ['Закро́йте', 'Закрыва́ет', 'Закры́л'],
                0,
                'Buyruq, вы (13-hafta).'
              ),
              pick(
                'Мой оте́ц рабо́тает … .',
                ['по́вар', 'по́вара', 'по́варом'],
                2,
                'кем? → -ом (14-hafta).'
              ),
              pick(
                'Я пью ко́фе … .',
                ['с молоко́м', 'с молока́', 'молоко́'],
                0,
                'с чем? → -ом (14-hafta).'
              ),
              pick(
                'Он до́лго … кни́гу и наконе́ц прочита́л её.',
                ['прочита́л', 'чита́л', 'чита́ет'],
                1,
                'до́лго → jarayon (14-hafta).'
              ),
              pick(
                '… за́втра бу́дет тепло́, пойдём в парк.',
                ['Что́бы', 'Хотя́', 'Е́сли'],
                2,
                'agar → е́сли (15-hafta).'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: "2-qism. O'qish: 8 savol",
          minutes: 12,
          body: `Прочита́йте текст. *(Matnni o'qing. Urg'u belgilari yo'q — imtihondagidek.)*

> Привет, Анвар!
>
> Спасибо за письмо. Ты спрашиваешь, как мои дела. Всё хорошо! Я живу в Казани уже три месяца. Сначала было трудно: я плохо понимал людей, потому что они говорят очень быстро. Теперь я понимаю почти всё.
>
> Я снял комнату недалеко от метро. Комната маленькая, но тёплая и чистая. Хозяйку зовут Вера Павловна, ей шестьдесят лет. Она живёт одна, поэтому я иногда помогаю ей: хожу в магазин или в аптеку. А она готовит мне суп и пироги!
>
> Я работаю поваром в кафе. Моя смена начинается в восемь утра и заканчивается в четыре. В команде пять человек. Мне нравится моя работа, но зарплата пока небольшая. Во вторник и в четверг вечером я хожу на курсы русского языка.
>
> В воскресенье у меня выходной. В прошлое воскресенье я был в центре с другом. Мы видели Кремль, гуляли и ели мороженое, хотя было холодно и шёл снег. Потом у меня два дня болело горло!
>
> В июле у меня будет отпуск. Я уже купил билет на поезд и приеду домой десятого июля. Я очень скучаю! Скажи моей сестре, что я купил ей подарок. Но не говори какой: это секрет.
>
> Если у тебя есть время, встреть меня, пожалуйста, на вокзале. Поезд приходит в семь утра.
>
> До встречи! Тимур

*(моро́женое — muzqaymoq; хозя́йка — uy egasi, ayol)*`,
          data: {
            questions: [
              pick(
                'Где живёт Тиму́р?',
                ['В Ташке́нте', 'В Каза́ни', 'В Москве́'],
                1,
                '«Я живу в Казани уже три месяца».'
              ),
              pick(
                'Почему́ снача́ла бы́ло тру́дно?',
                ['Лю́ди говоря́т о́чень бы́стро.', 'Не́ было рабо́ты.', 'Бы́ло хо́лодно.'],
                0,
                '«они говорят очень быстро».'
              ),
              pick(
                'Кто така́я Ве́ра Па́вловна?',
                ['Сестра́ Тиму́ра', 'Хозя́йка ко́мнаты', 'По́вар в кафе́'],
                1,
                '«Хозяйку зовут Вера Павловна».'
              ),
              pick(
                'Кем рабо́тает Тиму́р?',
                ['Продавцо́м', 'Учи́телем', 'По́варом'],
                2,
                '«Я работаю поваром в кафе».'
              ),
              pick(
                'Когда́ у него́ ку́рсы?',
                ['Во вто́рник и в четве́рг', 'В воскресе́нье', 'Ка́ждый день'],
                0,
                '«Во вторник и в четверг вечером».'
              ),
              pick(
                'Почему́ у него́ боле́ло го́рло?',
                ['Он мно́го говори́л.', 'Он ел моро́женое, а бы́ло хо́лодно.', 'Он рабо́тал но́чью.'],
                1,
                "Muzqaymoq + sovuq. Bu matnda to'g'ridan-to'g'ri aytilmagan: xulosa qilish kerak."
              ),
              typed(
                'Како́го числа́ он прие́дет? (raqam bilan)',
                ['10', '10 июля', 'деся́того', 'деся́того ию́ля'],
                '«приеду домой десятого июля».'
              ),
              pick(
                'Что до́лжен сде́лать Анва́р?',
                ['Купи́ть биле́т', 'Встре́тить Тиму́ра на вокза́ле', 'Купи́ть пода́рок сестре́'],
                1,
                '«встреть меня, пожалуйста, на вокзале».'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: '3-qism. Tinglash: 10 savol',
          minutes: 12,
          body: "Послу́шайте и вы́берите отве́т. *(Tinglang va javobni tanlang.)* Imtihondagidek: har yozuvni **ikki martadan ko'p tinglamang**.",
          data: {
            questions: [
              pick(
                'Bu odam kim?',
                ["O'qituvchi", 'Shifokor', 'Haydovchi'],
                1,
                'рабо́таю врачо́м.',
                'Здра́вствуйте! Меня́ зову́т Еле́на, я рабо́таю врачо́м в де́тской больни́це.'
              ),
              typed(
                'Uyning raqami?',
                ['38', 'три́дцать во́семь'],
                'дом три́дцать во́семь.',
                'Мой а́дрес: у́лица Садо́вая, дом три́дцать во́семь.'
              ),
              pick(
                "Do'kon qachon yopiladi?",
                ['Soat 9 da', 'Soat 8 da', 'Soat 10 da'],
                0,
                'до девяти́ ве́чера.',
                'Магази́н рабо́тает с восьми́ утра́ до девяти́ ве́чера.'
              ),
              pick(
                'U nima sotib oldi?',
                ['Non va sut', 'Non va baliq', 'Sut va baliq'],
                0,
                'хлеб и молоко́.',
                'Я была́ в магази́не, купи́ла хлеб и молоко́. Ры́бы не́ было.'
              ),
              pick(
                'Dorixonaga qanday boriladi?',
                ["To'g'riga, keyin o'ngga", "To'g'riga, keyin chapga", "Chapga, keyin to'g'riga"],
                1,
                'пря́мо, пото́м нале́во.',
                'Апте́ка? Иди́те пря́мо, пото́м поверни́те нале́во.'
              ),
              pick(
                'Nega u kelmadi?',
                ['Ishladi', 'Kasal edi', 'Unutdi'],
                1,
                'он заболе́л.',
                'Вчера́ Али́ не пришёл на рабо́ту, потому́ что заболе́л.'
              ),
              typed(
                "Poyezd soat nechada jo'naydi?",
                ['6:40', '6.40', '6 40', 'шесть со́рок'],
                'в шесть со́рок.',
                'По́езд в Самарка́нд — в шесть со́рок утра́.'
              ),
              pick(
                'Ular qayerda uchrashadi?',
                ['Kafeda', 'Metro oldida', 'Parkda'],
                1,
                'у метро́.',
                'Дава́й встре́тимся у метро́, а пото́м пойдём в кафе́.'
              ),
              pick(
                'Dorini qanday ichish kerak?',
                [
                  'Kuniga 2 marta, ovqatdan oldin',
                  'Kuniga 3 marta, ovqatdan keyin',
                  'Kuniga 2 marta, ovqatdan keyin',
                ],
                2,
                'два ра́за в день, по́сле еды́.',
                'Принима́йте два ра́за в день, по́сле еды́.'
              ),
              pick(
                'Ertaga ob-havo qanday?',
                ['Iliq, quyoshli', "Sovuq, yomg'irli", 'Issiq, shamolli'],
                1,
                'хо́лодно, дождь.',
                'Сего́дня тепло́, а за́втра бу́дет хо́лодно и дождь.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugungi natija',
          minutes: 4,
          core: true,
          body: `**Daftarga yozing:**

| Qism | Mening ballim | Chegara |
|---|---|---|
| 1. Lug'at va grammatika | … / 20 | 14 |
| 2. O'qish | … / 8 | 6 |
| 3. Tinglash | … / 10 | 7 |

**Chegaradan past bo'lsa — nima qilish kerak?**

- **Grammatika:** xato javoblar izohidagi hafta raqamlarini yozib chiqing. Eng ko'p takrorlangan ikki haftani qayta oching.
- **O'qish:** 9-, 11- va 14-haftalarning 4–5-kunlaridagi matnlarni qayta o'qing.
- **Tinglash:** 3-kunlardagi tinglash mashqlarini **matnga qaramay** qaytaring.

Shoshilmang: past natija — kurs tugadi degani emas, qayerga qarash kerakligini ko'rsatadi.

**Ertaga:** yozish va gapirish. Telefon ovoz yozuvchisini tayyorlab qo'ying.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'sinov-yozish-va-gapirish',
      title: 'Sinov 2: yozish va gapirish',
      summary:
        "Xat, monolog va uchta vaziyat. Bu qismlarni dastur tekshirmaydi: o'zingizni aniq ro'yxat bo'yicha baholaysiz.",
      items: [
        {
          type: 'exercise',
          title: '4-qism. Yozish: xat',
          minutes: 14,
          core: true,
          body: `**Зада́ние.** Напиши́те письмо́ дру́гу. *(Do'stingizga xat yozing: 7–10 gap, 10 daqiqa, lug'atsiz.)*

Do'stingiz so'radi: «Как твои дела? Где ты живёшь и работаешь? Что ты делаешь в свободное время? Когда мы встретимся?» Xatda **hammasiga** javob bering:

1. salom va ahvol;
2. qayerda va kim bilan yashaysiz;
3. kim bo'lib ishlaysiz yoki o'qiysiz;
4. bo'sh vaqtda nima qilasiz;
5. o'tgan hafta nima qildingiz;
6. uchrashuv taklifi: kun, soat, joy;
7. xayrlashuv.

**Avval yozing, keyin pastga qarang!**

---

**Namuna (9 gap):**

> Привет, Анвар! У меня всё хорошо. Я живу в Ташкенте с семьёй. Я работаю водителем. Мне нравится моя работа, но я часто устаю. В свободное время я играю в футбол и смотрю фильмы. На прошлой неделе я ездил в Самарканд: там очень красиво! Давай встретимся в субботу в шесть часов у метро. Жду ответа! Тимур

**Baholash, 10 ball:**

- yetti banddan har biri bor — **1 balldan** (7 ball)
- uchta zamon ham ishlatilgan — **1 ball**
- qo'shimchalarda 5 tadan kam xato — **1 ball**
- gaplar bog'langan: но, поэтому, потому что, если — **1 ball**`,
        },
        {
          type: 'exercise',
          title: '5-qism. Gapirish: monolog',
          minutes: 13,
          body: `**Зада́ние.** Расскажи́те о себе́. *(O'zingiz haqingizda: kamida 7 gap, 1,5–2 daqiqa.)*

**Tayyorgarlik — 4 daqiqa.** Qog'ozga faqat **tayanch so'zlar** yozing, to'liq gap emas:

- и́мя, во́зраст, го́род
- семья́
- рабо́та и́ли учёба
- обы́чный день
- что нра́вится
- пла́ны

*(во́зраст — yosh; учёба — o'qish)*

**Gapiring — 2 daqiqa.** Ovozga yozing. To'xtamang, qaytadan boshlamang.

**Tinglang va baholang — 4 daqiqa.** Har bandga 1 ball, jami 4:

- 7 va undan ko'p gap aytdim
- kamida ikkita zamon bor edi
- 5 soniyadan uzoq to'xtamadim
- o'zimni tinglab, hamma so'zni tushundim (talaffuz)

**Yana bir marta — 3 daqiqa.** Bitta kamchilikni tuzatib, qayta yozing. Ballga **birinchi** yozuv kiradi, ikkinchisi — o'sishingiz uchun.`,
        },
        {
          type: 'exercise',
          title: '5-qism. Gapirish: uchta vaziyat',
          minutes: 8,
          body: `Har vaziyatni o'qing, **yarim daqiqa** o'ylang, keyin gapiring. Kamida 3 gap. Ovozga yozing.

**1. Do'konda.** Do'stingizga sovg'a olmoqchisiz. Sotuvchidan so'rang: nima bor, qancha turadi, karta bilan to'lasa bo'ladimi.

**2. Ko'chada.** Shifoxonaga borishingiz kerak. O'tkinchidan yo'lni so'rang va tushunganingizni **qaytarib ayting**.

**3. Telefonda.** Uchrashuvga kechikyapsiz. Qo'ng'iroq qiling: kechirim so'rang, sababini ayting, qachon yetib borishingizni ayting.

**Baholang.** Har vaziyat — 2 ball, jami 6:

- 1 ball — vazifa bajarildi (suhbatdosh nima kerakligini tushunadi)
- 1 ball — muloyim: salom, «пожа́луйста» yoki «извини́те» bor

Tugatgach, quyidagi namunalarni oching.`,
        },
        {
          type: 'words',
          title: 'Vaziyatlar: namuna javoblar',
          minutes: 4,
          body: "Faqat **o'zingiz gapirib bo'lgandan keyin** oching. Boshqacha aytgan bo'lsangiz ham, ma'no tushunarli bo'lsa — to'g'ri.",
          data: {
            hide: 'ru',
            words: [
              word(
                'Здра́вствуйте! Я ищу́ пода́рок для дру́га. Что у вас есть?',
                "1. Salom + do'stga sovg'a qidiryapman + nima bor?"
              ),
              word('Ско́лько э́то сто́ит? Мо́жно ка́ртой?', '1. Narxi + karta'),
              word('Извини́те, как пройти́ в больни́цу?', "2. Kechirasiz + yo'l"),
              word('Пря́мо и нале́во? Спаси́бо большо́е!', '2. Qaytarish + rahmat'),
              word('Алло́! Извини́те, я опа́здываю: авто́буса нет.', '3. Kechirim + sabab'),
              word('Я бу́ду че́рез два́дцать мину́т.', '3. Qachon yetaman'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Umumiy natija',
          minutes: 5,
          core: true,
          body: `**Besh qismni bir jadvalga yig'ing:**

| Qism | Ballim | Chegara |
|---|---|---|
| 1. Lug'at va grammatika | … / 20 | 14 |
| 2. O'qish | … / 8 | 6 |
| 3. Tinglash | … / 10 | 7 |
| 4. Yozish | … / 10 | 7 |
| 5. Gapirish (4 + 6) | … / 10 | 7 |

**Nechta qismda chegaradan o'tdingiz?**

- **5 ta** — A1 vaziyatlariga tayyorsiz. Rasmiy imtihonni o'ylab ko'rsa bo'ladi.
- **3–4 ta** — yaxshi asos. Zaif qismga **2 hafta**, kuniga 20 daqiqa.
- **0–2 ta** — shoshilmang. **4 hafta** takror: har hafta kursning to'rt haftasini «Qisqa kun» rejimida o'ting, keyin sinovni qaytaring.

**Halol eslatma:** yozish va gapirishni o'zingiz baholadingiz. Ruschani yaxshi biladigan odamga xatingiz va yozuvingizni ko'rsating — bu eng foydali 10 daqiqa bo'ladi.

${NOT_OFFICIAL}`,
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: ruscha xat yozdim va o'zim haqimda ikki daqiqa gapirdim. 16 hafta oldin siz «метро» so'zini o'qigan edingiz.

**Ertaga:** shanba, 20-iyun. Jasurning imtihoni. Bu safar uning o'rnida **siz** qaror qilasiz.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'jasurning-imtihoni',
      title: 'Jasurning imtihoni',
      summary:
        "Serial yakuni. Beshta vaziyat, beshta qaror — hammasini siz qabul qilasiz. Jasur administrator bo'ladimi?",
      items: [
        {
          type: 'dialog',
          title: '79-epizod. 1-qaror: erta mehmon',
          minutes: 4,
          core: true,
          body: `20-iyun, shanba, 8:00. Rustam aka burchakdagi kresloga o'tirdi. Tizzasida daftar va Barsik. «Meni yo'q deb hisobla».

**Qoida:** har epizod oxirida qaror bor. To'g'ri qarorlaringizni sanab boring: kerak bo'ladi!

**Yordamchi so'zlar** (yodlash shart emas): **бронь** — bron; **ра́но** — erta; **бага́ж** — yuk.`,
          data: {
            scenes: [
              {
                lines: [
                  line(
                    'sveta',
                    'До́брое у́тро! У меня́ бронь на сего́дня. Я о́чень уста́ла.',
                    'Xayrli tong! Bugunga bronim bor. Juda charchadim.',
                    'Mehmon'
                  ),
                  line(
                    'jasur',
                    'До́брое у́тро! Как ва́ша фами́лия?',
                    'Xayrli tong! Familiyangiz nima?'
                  ),
                  line(
                    'sveta',
                    'Орло́ва. По́езд пришёл ра́но.',
                    'Orlova. Poyezd erta keldi.',
                    'Mehmon'
                  ),
                  line(
                    'jasur',
                    'Госпожа́ Орло́ва… Да, есть. Но ко́мната ещё не гото́ва.',
                    'Orlova xonim… Ha, bor. Lekin xona hali tayyor emas.'
                  ),
                  line(
                    'sveta',
                    'Не гото́ва?! И что мне де́лать?',
                    'Tayyor emasmi?! Men nima qilay?',
                    'Mehmon'
                  ),
                ],
              },
            ],
            choice: pick(
              "1-QAROR. Xona bir soatdan keyin tayyor bo'ladi. Jasur nima deydi?",
              [
                'Не зна́ю. Жди́те.',
                'Извини́те! Ко́мната бу́дет гото́ва че́рез час. Дава́йте я возьму́ бага́ж, а вы пока́ вы́пейте чай.',
                'Приходи́те за́втра.',
              ],
              1,
              'Kechirim + aniq vaqt + yechim. Charchagan mehmonga choy — eng yaxshi javob.'
            ),
            after:
              "Orlova choy ichib, jilmaydi. Burchakda qalam qog'ozga tegdi: tq-tq. Rustam aka nimadir yozdi. Va telefon jiringladi…",
          },
        },
        {
          type: 'dialog',
          title: '80-epizod. 2-qaror: yomon aloqa',
          minutes: 4,
          core: true,
          body: `8:40. Telefon. Shovqin, shamol va kimningdir uzuq-yuluq ovozi.

**Yordamchi so'zlar** (yodlash shart emas): **шум** — shovqin; **заброни́ровать** — bron qilmoq.`,
          data: {
            scenes: [
              {
                lines: [
                  line(
                    'jasur',
                    'Хо́стел «Чино́р», Жасу́р, слу́шаю вас.',
                    '«Chinor» xosteli, Jasur, eshitaman.'
                  ),
                  line(
                    'viktor',
                    'Алло́! Мне нужна́ ко́мната… два́дцать… ию́… на дво…',
                    'Allo! Menga xona kerak… yigirma… iyu… ikki…',
                    'Ovoz'
                  ),
                  line(
                    'jasur',
                    'Извини́те, вас пло́хо слы́шно!',
                    'Kechirasiz, sizni yomon eshityapman!'
                  ),
                  line(
                    'viktor',
                    'Два́дцать… ию́ля… и́ли… алло́?',
                    'Yigirma… iyul… yoki… allo?',
                    'Ovoz'
                  ),
                ],
              },
            ],
            choice: pick(
              '2-QAROR. Sana aniq eshitilmadi: iyunmi yoki iyul? Jasur nima qiladi?',
              [
                "«Хорошо́, договори́лись!» — deb taxminan yozib qo'yadi",
                "Go'shakni qo'yadi",
                '«Повтори́те, пожа́луйста, число́. И ваш но́мер: я вам перезвоню́.»',
              ],
              2,
              "Tushunmadingizmi — so'rang. Taxminan yozilgan bron keyin katta muammo bo'ladi."
            ),
            after:
              "Qayta qo'ng'iroqda ma'lum bo'ldi: yigirma beshinchi iyul, ikki kishiga. Taxmin qilganida, xona bo'sh turardi, mehmonlar esa ko'chada qolardi. Tq-tq, — dedi qalam.",
          },
        },
        {
          type: 'dialog',
          title: '81-epizod. 3-qaror: 7-xonadagi bola',
          minutes: 4,
          body: `11:15. Zinadan yugurgan qadam tovushi.

**Yordamchi so'zlar** (yodlash shart emas): **ребёнок** — bola; **горя́чий** — issiq, qaynoq; **помоги́те** — yordam bering.`,
          data: {
            scenes: [
              {
                lines: [
                  line(
                    'madina',
                    'Помоги́те! У сы́на высо́кая температу́ра! Три́дцать де́вять и пять!',
                    "Yordam bering! O'g'limning isitmasi baland! O'ttiz to'qqiz yarim!",
                    'Ona'
                  ),
                  line(
                    'jasur',
                    'Ско́лько ему́ лет? Что ещё боли́т?',
                    "U necha yoshda? Yana qayeri og'riyapti?"
                  ),
                  line(
                    'madina',
                    'Ему́ три го́да. Он пло́хо ды́шит!',
                    'Uch yoshda. Nafas olishi yomon!',
                    'Ona'
                  ),
                  line('dima', 'Жасу́р, у меня́ есть лук…', 'Jasur, menda piyoz bor…'),
                ],
              },
            ],
            choice: pick(
              '3-QAROR. Uch yoshli bola, 39,5 daraja, nafasi qiyin. Jasur nima qiladi?',
              [
                'Dorixonadan tabletka olib kelib beradi',
                'Darhol 103 ga: «Ребёнку три го́да, температу́ра, пло́хо ды́шит. А́дрес: Навои́, двена́дцать»',
                "Piyozni sinab ko'radi",
              ],
              1,
              "Nafas qiyin bo'lsa, vaqt yo'q: tez yordam + kim, nima bo'ldi, manzil. Dorini administrator emas, shifokor beradi."
            ),
            after:
              "Tez yordam sakkiz daqiqada keldi. Shifokor bolani tekshirib, onaga dedi: «Вы вовремя позвонили». Rustam aka bu safar hech narsa yozmadi. U o'rnidan turib, tomog'ini qirdi va yana o'tirdi.",
          },
        },
        {
          type: 'dialog',
          title: "82-epizod. 4-qaror: g'azablangan mijoz",
          minutes: 4,
          core: true,
          body: `16:30. Baland bo'yli erkak stolga mushtladi. Barsik kreslo tagiga kirib ketdi.

**Yordamchi so'zlar** (yodlash shart emas): **безобра́зие** — bedodlik; **верни́те де́ньги** — pulni qaytaring; **сосе́д** — qo'shni.`,
          data: {
            scenes: [
              {
                lines: [
                  line(
                    'viktor',
                    'Безобра́зие! В ду́ше нет горя́чей воды́! Верни́те де́ньги!',
                    "Bedodlik! Dushda issiq suv yo'q! Pulni qaytaring!",
                    'Mijoz'
                  ),
                  line(
                    'jasur',
                    'Здра́вствуйте. Я вас понима́ю. В како́й вы ко́мнате?',
                    'Assalomu alaykum. Sizni tushunaman. Qaysi xonadasiz?'
                  ),
                  line(
                    'viktor',
                    'В пя́той! И сосе́д поёт но́чью!',
                    "Beshinchida! Qo'shnim esa kechasi kuylaydi!",
                    'Mijoz'
                  ),
                  line(
                    'dima',
                    'Э́то не сосе́д. Э́то А́нна Серге́евна.',
                    "Bu qo'shni emas. Bu Anna Sergeyevna."
                  ),
                ],
              },
            ],
            choice: pick(
              '4-QAROR. Mijoz baqiryapti. Jasur nima deydi?',
              [
                'Не кричи́те! Э́то не моя́ пробле́ма.',
                'Извини́те, пожа́луйста. Ма́стер придёт че́рез полчаса́. А сейча́с я дам вам ключ от второ́го ду́ша. Хорошо́?',
                'Вы не пра́вы.',
              ],
              1,
              'Kechirim + aniq muddat + hozirgi yechim. Bahslashish — eng qimmat javob.'
            ),
            after:
              "Erkak jim qoldi. Keyin asta so'radi: «А она может спеть вечером ещё раз? Очень красиво…» Qalam uzoq yozdi.",
          },
        },
        {
          type: 'quiz',
          title: '5-qaror: xabarni siz yozasiz',
          minutes: 4,
          body: `19:00. Smena tugadi. Jasur Rustam akaga hisobot yozyapti, lekin qo'li titrayapti. **Bo'sh joylarni siz to'ldiring.**

> **Отчёт. 20 июня. Администратор (?): Жасур**`,
          data: {
            questions: [
              typed('У́тром … госпожа́ Орло́ва. (прие́хать)', 'прие́хала', 'она́ + poyezd → прие́хала.'),
              typed('Я дал ей чай, потому́ что ко́мната ещё … была́ гото́ва.', 'не', 'ещё не.'),
              typed('Я позвони́л … . (врач)', 'врачу́', 'кому́? → -у.'),
              typed('У ребёнка была́ высо́кая … . (harorat)', 'температу́ра', 'температу́ра.'),
              typed('Ма́стер уже́ … душ. (почини́ть)', 'почини́л', 'уже́ → natija.'),
              typed('За́втра я … рабо́тать с девяти́. (быть)', 'бу́ду', 'бу́ду + -ть.'),
            ],
          },
        },
        {
          type: 'dialog',
          title: '83-epizod: «Кто там?»',
          minutes: 6,
          core: true,
          body: `**Qarorlaringizni sanang** (to'rtta tanlov va hisobot: 6 tadan 4 ta to'g'ri bo'lsa — bitta qaror hisoblanadi):

- **4–5 ta to'g'ri** — quyidagi yakun sizniki. Halol topdingiz!
- **2–3 ta** — Rustam aka: «Ещё одна неделя, и ты готов». Bir haftadan keyin shu kunni qayta o'ting — keyin yakunni oching.
- **0–1 ta** — Rustam aka: «Не спеши. Я подожду». U rostdan ham kutadi. Avval 4-kundagi tavsiya bo'yicha takrorlang.

**Yordamchi so'zlar** (yodlash shart emas): **поздравля́ю** — tabriklayman; **страни́ца** — sahifa; **го́рдость** — g'urur.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Daftar',
                lines: [
                  line('rustam', 'Жасу́р. Сади́сь.', "Jasur. O'tir."),
                  line(
                    'jasur',
                    'Руста́м-ака́… Я сде́лал мно́го оши́бок?',
                    "Rustam aka… Ko'p xato qildimmi?"
                  ),
                  line('rustam', 'Вот моя́ тетра́дь. Чита́й.', "Mana daftarim. O'qi."),
                  line(
                    'jasur',
                    '«Во́семь часо́в: хорошо́. Оди́ннадцать часо́в: о́чень хорошо́. Шестна́дцать три́дцать…» Здесь нарисо́ван кот?',
                    "«Soat sakkiz: yaxshi. O'n bir: juda yaxshi. O'n olti yarim…» Bu yerda mushuk chizilganmi?"
                  ),
                  line(
                    'rustam',
                    'Мне бы́ло ску́чно. Ты всё де́лал сам. Поздравля́ю, администра́тор.',
                    "Zerikdim. Hammasini o'zing qilding. Tabriklayman, administrator."
                  ),
                ],
              },
              {
                title: '2-sahna. Eshik',
                lines: [
                  line(
                    'dima',
                    'Ура́!!! Торт! На э́тот раз — це́лый!',
                    'Ura!!! Tort! Bu safar — butun!'
                  ),
                  line(
                    'anna',
                    'Ти́хо! Слы́шите? У две́ри кто́-то есть.',
                    'Jim! Eshityapsizmi? Eshik oldida kimdir bor.'
                  ),
                  line('jasur', 'Кто там?', 'Kim u?'),
                  line(
                    'sveta',
                    'Э́то… я. Камо́ла. Я… рабо́та… Не говорю́ по-ру́сски.',
                    'Bu… men. Kamola. Men… ish… Ruscha gapirmayman.',
                    'Kamola'
                  ),
                  line(
                    'jasur',
                    'Не бо́йся, Камо́ла. Проходи́! Чай и́ли ко́фе?',
                    "Qo'rqma, Kamola. Kir! Choymi yoki qahva?"
                  ),
                ],
              },
            ],
            choice: pick(
              "Oxirgi qaror. Kamola ruscha bitta so'z ham bilmaydi. Jasur unga birinchi qaysi iborani o'rgatadi?",
              ['Повтори́те, пожа́луйста.', 'Испыта́тельный срок.', 'Э́то не моя́ пробле́ма.'],
              0,
              "Bu iborani Jasurga ham bir vaqtlar o'rgatishgan. Endi navbat unga keldi."
            ),
            after:
              "Barsik ostonada o'tirib, yangi qizga uzoq qaradi. Keyin o'rnidan turib, uning oyog'iga suykaldi. Demak, qoldi. Jasur kalitni bo'yniga ildi, daftarning toza sahifasini ochdi va yuqorisiga yozdi: «День 1». Endi bu — boshqa odamning hikoyasi.",
          },
        },
        {
          type: 'words',
          title: 'Epilog: xostel chatidan',
          minutes: 4,
          body: "Kechqurun chatga xabarlar tushdi. O'qing, tinglang, keyin tarjimani oching.",
          data: {
            hide: 'uz',
            words: [
              word(
                'Ле́на: «Поздравля́ю, колле́га! Я зна́ла!»',
                'Lena: «Tabriklayman, hamkasb! Bilardim!»'
              ),
              word(
                'Сардо́р: «Брат, я рабо́таю ма́стером, а ты администра́тором. Ма́ма пла́чет и гото́вит плов».',
                "Sardor: «Uka, men usta bo'lib ishlayapman, sen administrator. Onam yig'layapti va osh damlayapti»."
              ),
              word(
                'И́ра: «Я прие́ду в а́вгусте. С па́спортом!»',
                'Ira: «Avgustda kelaman. Pasport bilan!»'
              ),
              word(
                'Серге́й Петро́вич: «Нам нужны́ де́сять мест в сентябре́. Говори́ть бу́ду то́лько с Жасу́ром».',
                "Sergey Petrovich: «Sentabrda bizga o'nta joy kerak. Faqat Jasur bilan gaplashaman»."
              ),
              word(
                'Ди́ма: «Кто съел торт? Э́то не я. Че́стно!»',
                'Dima: «Tortni kim yedi? Men emas. Rostdan!»'
              ),
              word(
                'Жасу́р: «Спаси́бо вам всем. Я ещё учу́сь».',
                "Jasur: «Hammangizga rahmat. Men hali o'rganyapman»."
              ),
            ],
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-16-yakuniy',
      title: 'Yakuniy natija va keyingi qadam',
      summary:
        "Oxirgi 15 savol, «qila olaman» ro'yxati, yakuniy missiya va bundan keyin nima qilish rejasi.",
      items: [
        {
          type: 'quiz',
          title: 'Oxirgi nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `Har haftadan bittadan savol: 1-haftadan 15-haftagacha. 15 tadan 11 ta va undan ko'p — kurs o'zlashtirildi.

${NOT_OFFICIAL}`,
          data: {
            questions: [
              pick(
                "Ertalab qo'shningizga:",
                ['До́брое у́тро!', 'До́брый ве́чер!', 'Споко́йной но́чи!'],
                0,
                'Ertalab → До́брое у́тро! (1-hafta).'
              ),
              pick(
                '«Отку́да вы?»',
                ['Я из Андижа́на.', 'Я в Андижа́не.', 'Я по́вар.'],
                0,
                'Отку́да? → из (2-hafta).'
              ),
              pick(
                '… э́то телефо́н? — Мой.',
                ['Чей', 'Чья', 'Чьё'],
                0,
                'телефо́н — он → чей (3-hafta).'
              ),
              typed('Ты … по-англи́йски? (говори́ть)', 'говори́шь', 'ты → -ишь (4-hafta).'),
              typed('Ключ на … . (стол)', 'столе́', 'где? → -е (5-hafta).'),
              pick('Э́то … окно́.', ['большо́й', 'больша́я', 'большо́е'], 2, 'окно́ — оно́ (6-hafta).'),
              typed('Он … чай. (пить)', 'пьёт', 'он пьёт (7-hafta).'),
              typed(
                'Soat necha?',
                ['11', 'оди́ннадцать', 'оди́ннадцать часо́в', '11:00'],
                '11:00 (8-hafta).',
                'Сейча́с оди́ннадцать часо́в.'
              ),
              pick('Вчера́ мы … в теа́тре.', ['был', 'была́', 'бы́ли'], 2, 'мы → бы́ли (9-hafta).'),
              typed('Я иду́ в … . (апте́ка)', 'апте́ку', 'куда́? → -у (10-hafta).'),
              typed('ко́фе без … (молоко́)', 'молока́', 'без + -а (11-hafta).'),
              pick(
                'Nimani eshitdingiz?',
                ['Что ему́ переда́ть?', 'Что ей переда́ть?', 'Что вам переда́ть?'],
                0,
                "Unga (erkak) nima deb qo'yay? (12-hafta).",
                'Что ему́ переда́ть?'
              ),
              pick(
                '«Не тро́гайте!» — bu…',
                ['Tegmang!', 'Kirmang!', 'Kutmang!'],
                0,
                'Не тро́гайте — tegmang (13–14-hafta).'
              ),
              typed('Я пишу́ … . (ру́чка)', 'ру́чкой', 'asbob, «с» siz → -ой (14-hafta).'),
              pick(
                'Мы пойдём гуля́ть, … идёт дождь.',
                ['хотя́', 'что́бы', 'что'],
                0,
                'garchi → хотя́ (15-hafta).'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: "«Qila olaman» ro'yxati",
          minutes: 5,
          body: `Har qatorni **ovoz chiqarib sinang**: bitta gap ayting. Aytolsangiz — belgilang ✓, qiynalsangiz — hafta raqamini yozib qo'ying.

**Odamlar bilan**

- Tanishaman, oilam haqida gapiraman (1–3)
- O'z kunim va kechagi kunim haqida aytaman (4, 9)
- Taklif qilaman va odob bilan rad etaman (15)

**Shaharda**

- Yo'l so'rayman va tushuntiraman (5, 10)
- Bozorda savdolashaman, kafeda buyurtma beraman (7)
- Vaqt, sana va narxni quloqdan tushunaman (6, 8, 11)

**Muhim vaziyatlarda**

- Anketa to'ldiraman, hujjat haqida gaplashaman (11)
- Telefonda gaplashaman, xabar yozaman (12)
- Shifokorga nima og'riyotganini aytaman (13)

**Ishda**

- O'zim haqimda 10 gap aytaman (14)
- Ish tugadimi yoki yo'qmi — hisobot beraman (14)

**11 tadan 8 tasi ✓ bo'lsa** — kurs maqsadiga yetdingiz.`,
        },
        // ---------------------------------------------- Kundalik hayot
        {
          type: 'dialog',
          title: 'Namuna: yangi shaharda birinchi kun',
          minutes: 4,
          goal: 'life',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Bir kun, uch suhbat',
                lines: [
                  line(
                    'madina',
                    'Здра́вствуйте! Я ва́ша но́вая сосе́дка, Мади́на.',
                    "Assalomu alaykum! Men yangi qo'shningizman, Madina.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'О́чень прия́тно! Отку́да вы?',
                    'Juda xursandman! Qayerdansiz?',
                    "Qo'shni"
                  ),
                  line(
                    'madina',
                    'Из Узбекиста́на. Скажи́те, где здесь хоро́ший магази́н?',
                    "O'zbekistondan. Ayting-chi, bu yerda yaxshi do'kon qayerda?",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'За угло́м, пять мину́т пешко́м. А е́сли ну́жен ры́нок, лу́чше на авто́бусе.',
                    "Burchak ortida, piyoda besh daqiqa. Bozor kerak bo'lsa, avtobusda yaxshiroq.",
                    "Qo'shni"
                  ),
                  line(
                    'madina',
                    'Спаси́бо! Приходи́те к нам в суббо́ту на плов!',
                    'Rahmat! Shanba kuni biznikiga oshga keling!',
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'С удово́льствием! Что принести́?',
                    'Jon deb! Nima olib kelay?',
                    "Qo'shni"
                  ),
                  line(
                    'madina',
                    'Ничего́ не на́до. Ждём вас в шесть!',
                    'Hech narsa kerak emas. Oltida kutamiz!',
                    'Siz'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Yakuniy missiya: butun bir kun ruscha',
          minutes: 10,
          goal: 'life',
          body: `Tasavvur qiling: yangi shahar, birinchi kuningiz. **To'xtamasdan** olti vaziyatdan o'ting. Har biriga bir daqiqadan ko'p emas, o'rtada bir necha soniya o'ylang:

1. **Ertalab.** Qo'shni bilan tanishuv.
2. **Do'kon.** Uchta narsa, narx, to'lov.
3. **Yo'l.** Metroga qanday borish — so'rang va qaytaring.
4. **Dorixona.** Boshingiz og'riyapti.
5. **Telefon.** Onangizga: nima qildingiz, ertaga nima qilasiz.
6. **Kechqurun.** Qo'shnini shanbaga oshga taklif qiling.

**Boshidan oxirigacha bitta ovoz yozuvi.** Iloji bo'lsa, savollarni ruscha biladigan odam bersin.

**O'zingizni baholang**, har vaziyatga 1 ball: suhbatdosh nima kerakligini tushunardimi?

**6 tadan 5 ta** — missiya bajarildi. Yozuvni saqlang: olti oydan keyin qayta tinglaysiz va kulasiz.`,
        },
        // ---------------------------------------------- Ish
        {
          type: 'dialog',
          title: 'Namuna: yangi ishda birinchi kun',
          minutes: 4,
          goal: 'work',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Bir kun, uch suhbat',
                lines: [
                  line(
                    'madina',
                    'До́брое у́тро! Я но́вый сотру́дник, Мади́на.',
                    'Xayrli tong! Men yangi xodimman, Madina.',
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Добро́ пожа́ловать! Вы бу́дете рабо́тать с А́нной.',
                    'Xush kelibsiz! Anna bilan ishlaysiz.',
                    'Boshliq'
                  ),
                  line(
                    'madina',
                    'Хорошо́. Каки́е у меня́ зада́чи на сего́дня?',
                    'Yaxshi. Bugungi vazifalarim qanday?',
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Прове́рьте зака́зы и позвони́те клие́нту. Е́сли есть вопро́сы, спроси́те А́нну.',
                    "Buyurtmalarni tekshiring va mijozga qo'ng'iroq qiling. Savol bo'lsa, Annadan so'rang.",
                    'Boshliq'
                  ),
                  line(
                    'madina',
                    'Поня́тно. Я всё сде́лаю до обе́да.',
                    'Tushunarli. Hammasini tushlikkacha qilaman.',
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Ну как? Всё гото́во?',
                    "Xo'sh, qalay? Hammasi tayyormi?",
                    'Boshliq'
                  ),
                  line(
                    'madina',
                    'Зака́зы я прове́рила. А клие́нт перезвони́т за́втра.',
                    "Buyurtmalarni tekshirdim. Mijoz esa ertaga qayta qo'ng'iroq qiladi.",
                    'Siz'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Yakuniy missiya: butun bir ish kuni ruscha',
          minutes: 10,
          goal: 'work',
          body: `Tasavvur qiling: yangi ish, birinchi kuningiz. **To'xtamasdan** olti vaziyatdan o'ting. Har biriga bir daqiqadan ko'p emas, o'rtada bir necha soniya o'ylang:

1. **Ertalab.** Jamoa bilan tanishuv: ism, tajriba, nimani bilasiz.
2. **Topshiriq.** Boshliqdan vazifani oling va **qaytarib ayting**.
3. **Telefon.** Mijoz boshliqni so'rayapti, u yo'q.
4. **Muammo.** Biror narsa ishlamayapti. Xavfsizlik + kimga aytasiz?
5. **Hamkasb.** Birga tushlikka taklif qiling.
6. **Kechqurun.** Hisobot: nima tayyor, nima hali yo'q, ertaga nima qilasiz.

**Boshidan oxirigacha bitta ovoz yozuvi.** Iloji bo'lsa, savollarni ruscha biladigan odam bersin.

**O'zingizni baholang**, har vaziyatga 1 ball: suhbatdosh nima kerakligini tushunardimi?

**6 tadan 5 ta** — missiya bajarildi. Yozuvni saqlang: olti oydan keyin qayta tinglaysiz va kulasiz.`,
        },
        {
          type: 'exercise',
          title: 'Keyingi qadam va fikringiz',
          minutes: 5,
          body: `**Til ishlatilmasa, unutiladi.** Eng kichik reja, haftasiga taxminan 1,5 soat:

| Qachon | Nima | Vaqt |
|---|---|---|
| Har kuni | 5 ta gapni ovoz chiqarib | 5 daqiqa |
| Haftada 2 marta | sekin ruscha video | 15 daqiqa |
| Haftada 1 marta | bir odam bilan suhbat | 20 daqiqa |

**Sinov natijangizga qarab:**

- **5 qismdan 5 tasi** — A2 ga o'ting. Bu kursning A2 davomi hali tayyor emas; bepul boshlash uchun Pushkin institutining rasmiy portali bor: pushkininstitute.ru.
- **3–4 qism** — ikki hafta takror, keyin sinovni qaytaring.
- **0–2 qism** — to'rt hafta takror. Kurs shu yerda, u kutadi.

**Kurs haqida fikringiz.** To'rt savolga qisqa javob yozing va kursni sizga bergan odamga yuboring:

1. Qaysi hafta eng foydali bo'ldi?
2. Qayerda zerikdingiz yoki qiynaldingiz?
3. Qaysi ovoz yoki gap tushunarsiz edi?
4. Haqiqiy hayotda ruscha qayerda ishlatdingiz?

**Oxirgi so'z.** 112 kun oldin eshik taqilladi va kimdir so'radi: «Кто там?» Endi siz javob bera olasiz — ruscha.

**Поздравля́ем! Вы молоде́ц!**`,
        },
      ],
    },
  ],
};
