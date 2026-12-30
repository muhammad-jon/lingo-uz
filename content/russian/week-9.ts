import type { CourseContent } from '../../src/server/content/format';

import { drill } from './drill';
import { build } from './build';
import { picture } from './pictures';
import { line, pick, word, typed, phrase } from './helpers';

// ----------------------------------------------------------------------

const SELF_TEST =
  "O'zbekchasini o'qing → **ovoz chiqarib** ruschasini ayting → keyin javobni ochib, tinglang.";
const BUILD = "So'zlarni to'g'ri tartibda bosing. Diqqat: ortiqcha so'z ham bor.";

export const week9: CourseContent['modules'][number] = {
  slug: 'h09-otgan-zamon',
  title: "9-hafta. Kecha nima bo'ldi: o'tgan zamon",
  description:
    "55 so'z va ibora: kecha qayerda edim, nima qildim, kun tartibim. Bo'sh qozon siri o'tgan zamon bilan ochiladi.",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'otgan-zamon-edim',
      title: '«Где вы были?»: edim, edingiz',
      summary:
        "Osh qozoni bo'sh. Jasur tergov boshladi: «Где вы бы́ли но́чью?» Siz «был, была́, бы́ли» ni o'rganasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 8-hafta',
          minutes: 5,
          data: {
            questions: [
              pick('«вчера́» — bu…', ['kecha', 'ertaga', 'bugun'], 0, 'вчера́ — kecha.'),
              typed('Встре́ча в … . (среда́)', 'сре́ду', '-а → -у.'),
              typed(
                'Soat necha?',
                ['2:30', '02:30', '2.30', '2 30', 'два три́дцать'],
                '2:30.',
                'два три́дцать'
              ),
              pick('четы́ре …', ['час', 'часа́', 'часо́в'], 1, '2, 3, 4 → часа́.'),
              pick('Она́ … .', ['за́нят', 'занята́', 'за́няты'], 1, 'она́ занята́.'),
              pick(
                'Nimani eshitdingiz?',
                ['Окно́ откры́то.', 'Окно́ закры́то.', 'Здесь откры́то.'],
                0,
                'Deraza ochiq.',
                'Окно́ откры́то.'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '41-epizod: «Где вы были ночью?»',
          minutes: 8,
          core: true,
          body: `Shanba, ertalab. Osh yo'q, deraza ochiq. Jasur daftar oldi: tergov boshlandi!

**Yordamchi so'zlar** (yodlash shart emas): **запи́ска** — xat, qog'ozcha; **голо́дная** — och (ayol); **зна́чит** — demak.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Birinchi guvohlar',
                lines: [
                  line('jasur', 'Ди́ма, где ты был но́чью?', 'Dima, kechasi qayerda eding?'),
                  line('dima', 'Я был в ко́мнате. А что?', "Xonada edim. Nima bo'ldi?"),
                  line(
                    'jasur',
                    'Пло́ва нет! Ле́на, а где ты была́?',
                    "Osh yo'q! Lena, sen-chi, qayerda eding?"
                  ),
                  line('lena', 'Я то́же была́ в ко́мнате.', 'Men ham xonada edim.'),
                  line(
                    'jasur',
                    'Руста́м-ака́, а где вы бы́ли?',
                    'Rustam aka, siz-chi, qayerda edingiz?'
                  ),
                  line(
                    'rustam',
                    'Я?.. Я был до́ма. Коне́чно, до́ма.',
                    'Menmi?.. Uyda edim. Albatta, uyda.'
                  ),
                ],
              },
              {
                title: '2-sahna. Dalil',
                lines: [
                  line('jasur', 'Смотри́, Ди́ма! Здесь запи́ска!', 'Qara, Dima! Bu yerda xat bor!'),
                  line(
                    'dima',
                    '«Спаси́бо! Бы́ло о́чень вку́сно! Я была́ голо́дная».',
                    '«Rahmat! Juda mazali edi! Och edim».'
                  ),
                  line(
                    'jasur',
                    '«Была́»! Не «был»! Зна́чит, э́то не ты.',
                    '«Была́»! «Был» emas! Demak, bu sen emassan.'
                  ),
                  line('dima', 'Коне́чно, не я! Э́то она́!', 'Albatta, men emas! Bu — ayol kishi!'),
                  line('jasur', 'Она́… А кто она́?', 'Ayol… Lekin kim u?'),
                ],
              },
            ],
            choice: pick(
              'Xatda: «Я была́ голо́дная». Kim yozgan?',
              ['Erkak kishi', 'Ayol kishi', "Bilib bo'lmaydi"],
              1,
              "«была́» — ayol. Erkak «был» deb yozardi. O'zbekchada «och edim» — ikkalasi uchun bir xil!"
            ),
            after:
              "Grammatika birinchi dalilni topdi: xatni ayol kishi yozgan. Gumondorlar uchta: Lena, Anna Sergeyevna va qozonlik mehmon Ira. Ertaga so'roq davom etadi.",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: qachon edi?",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('позавчера́', "avvalgi kun, o'tgan kuni", {
                hint: 'pazafchira',
                example: 'Позавчера́ я был до́ма.',
              }),
              word('давно́', 'ancha oldin', { hint: 'davno', example: 'Э́то бы́ло давно́.' }),
              word('неда́вно', 'yaqinda (vaqt haqida)', {
                hint: 'nidavna',
                example: 'Я был там неда́вно.',
              }),
              word('ра́ньше', 'ilgari', { hint: 'ranshe', example: 'Ра́ньше здесь был ры́нок.' }),
              word('год', 'yil', { hint: 'got', example: 'оди́н год' }),
              word('наза́д', '…oldin', { hint: 'nazat', example: 'неде́лю наза́д — bir hafta oldin' }),
              word('на про́шлой неде́ле', "o'tgan hafta", {
                hint: 'na proshlay nidyeli',
                example: 'На про́шлой неде́ле был пра́здник.',
              }),
              word('конце́рт', 'konsert', { hint: 'kantsert', example: 'Вчера́ был конце́рт.' }),
              word('экску́рсия', 'ekskursiya', {
                hint: 'ekskursiya',
                example: 'Экску́рсия была́ в Самарка́нде.',
              }),
              word('пое́здка', 'safar', { hint: 'payestka', example: 'Пое́здка была́ хоро́шая.' }),
              word('о́тдых', 'hordiq', { hint: 'oddix', example: 'О́тдых был отли́чный!' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Был, была́, бы́ло, бы́ли',
          minutes: 6,
          body: `Hozir: «Я ∅ до́ма». O'tgan zamonda "edi" paydo bo'ladi: «Я **был** до́ма».

**Shaxs muhim emas, jins muhim!**

| Kim? | Edi | Misol |
|---|---|---|
| он (я, ты — erkak) | **был** | Ди́ма **был** до́ма. |
| она́ (я, ты — ayol) | **была́** | Ле́на **была́** до́ма. |
| оно́ | **бы́ло** | Молоко́ **бы́ло** здесь. |
| они́, мы, **вы** | **бы́ли** | Где **вы бы́ли**? |

**Bir kishiga «вы» desangiz ham — «бы́ли».**

**Yo'q edi:** не́ был, не **была́**, не́ было, не́ были. «Я **не́ был** в Москве́» — Moskvada bo'lmaganman.

**Baho berish:** «**Бы́ло** вку́сно», «**Бы́ло** хо́лодно» — kim haqida emas, umuman. Doim **бы́ло**.

**Menda bor edi:** У меня́ **был** вопро́с. У меня́ **была́** маши́на. Jins egasiga emas, **narsaga** qaraydi!

> O'zbekchada "edi**m**, edi**ng**": shaxs bor, jins yo'q. Ruschada teskari: jins bor, shaxs yo'q. Shuning uchun «я, ты» ni tushirib qoldirmang.`,
          data: {
            hide: 'ru',
            words: [
              word('Я был до́ма.', 'Uyda edim. (erkak)'),
              word('Я была́ до́ма.', 'Uyda edim. (ayol)'),
              word('Где вы бы́ли вчера́?', 'Kecha qayerda edingiz?'),
              word('Бы́ло о́чень вку́сно!', 'Juda mazali edi!'),
              word('Мы бы́ли на рабо́те.', 'Biz ishda edik.'),
              word('У меня́ была́ сме́на.', 'Smenam bor edi.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Kim qayerda edi?',
          minutes: 4,
          data: {
            questions: [
              typed('А́нна Серге́евна … до́ма.', 'была́', 'она́ → была́.'),
              typed('Жасу́р … на рабо́те.', 'был', 'он → был.'),
              pick(
                'Руста́м-ака́, где вы …?',
                ['был', 'была́', 'бы́ли'],
                2,
                "вы → бы́ли, bir kishi bo'lsa ham."
              ),
              pick('Вчера́ … хорошо́.', ['был', 'бы́ло', 'бы́ли'], 1, 'Umumiy baho → бы́ло.'),
              pick(
                'У Ди́мы … маши́на.',
                ['был', 'была́', 'бы́ло'],
                1,
                "маши́на — она́. Dima erkak, lekin fe'l mashinaga qaraydi."
              ),
              typed('Конце́рт … в суббо́ту.', 'был', 'конце́рт — он → был.'),
            ],
          },
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: был, была́ yoki бы́ли?',
          minutes: 2,
          body: `**Был, бы́ло, бы́ли** — urg'u boshida. Faqat ayollarda oxiriga sakraydi: **была́**.

«Ы» ni unutmang: til orqaga, lab yoyiq. «Был» — edi, «бил» — urdi.`,
          data: drill('был была́ бы́ло бы́ли', [
            ['был', 'бил был', 'был'],
            ['была́', 'был была́ бы́ли', 'была́'],
            ['бы́ло', 'бы́ло бы́ли', 'бы́ло'],
            ['Где вы бы́ли?', 'был была́ бы́ли', 'бы́ли'],
            ['Она́ была́ до́ма.', 'был была́ бы́ли', 'была́'],
            ['Конце́рт был вчера́.', 'был бы́ло бы́ли', 'был'],
            ['Бы́ло вку́сно!', 'бы́ло бы́ли', 'бы́ло'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            [
              'Kecha qayerda edingiz?',
              'Где вы бы́ли вчера́?',
              {
                extra: 'была́',
                also: [
                  'Где вчера́ вы бы́ли?',
                  'Вчера́ где вы бы́ли?',
                  'Вы где бы́ли вчера́?',
                  'Где бы́ли вы вчера́?',
                ],
              },
            ],
            [
              'Lena ishda edi.',
              'Ле́на была́ на рабо́те.',
              { extra: 'был', also: ['На рабо́те была́ Ле́на.'] },
            ],
            [
              'Smenam bor edi.',
              'У меня́ была́ сме́на.',
              { extra: 'был', also: ['Сме́на была́ у меня́.', 'У меня́ сме́на была́.'] },
            ],
            [
              'Juda mazali edi!',
              'Бы́ло о́чень вку́сно!',
              { extra: 'вку́сный', also: ['О́чень вку́сно бы́ло!'] },
            ],
            ['Bu ancha oldin edi.', 'Э́то бы́ло давно́.', { extra: 'был', also: ['Давно́ э́то бы́ло.'] }],
          ]),
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick('«давно́» — bu…', ['yaqinda', 'ancha oldin', 'kecha'], 1, 'давно́ — ancha oldin.'),
              typed('Ле́на … на рабо́те.', 'была́', 'она́ → была́.'),
              typed('Мы … в кафе́.', 'бы́ли', 'мы → бы́ли.'),
              pick(
                'Nimani eshitdingiz?',
                ['Она́ была́ до́ма.', 'Он был до́ма.', 'Они́ бы́ли до́ма.'],
                0,
                'U uyda edi. (ayol)',
                'Она́ была́ до́ма.'
              ),
              pick(
                '"O\'tgan hafta"',
                ['на про́шлой неде́ле', 'неде́лю наза́д', 'ка́ждая неде́ля'],
                0,
                'на про́шлой неде́ле.'
              ),
              typed('Kechasi qayerda edingiz? — Где вы … но́чью?', 'бы́ли', 'вы → бы́ли.'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 5,
          data: {
            copy: [
              phrase('вчера́', 'kecha'),
              phrase('давно́', 'ancha oldin'),
              phrase('неда́вно', 'yaqinda'),
              phrase('год наза́д', 'bir yil oldin'),
              phrase('он был', 'u edi (erkak)'),
              phrase('она́ была́', 'u edi (ayol)'),
            ],
            dictation: [
              phrase('Где вы бы́ли?', 'Qayerda edingiz?'),
              phrase('Я была́ на конце́рте.', 'Konsertda edim. (ayol)'),
              phrase('Бы́ло о́чень хорошо́!', 'Juda yaxshi edi!'),
            ],
            own: {
              task: "Jasurga guvohlik bering: kecha ertalab, kunduzi va kechqurun qayerda edingiz? Uchta gap. Erkak bo'lsangiz «был», ayol bo'lsangiz «была́».",
              sample:
                'У́тром я был до́ма. Днём я был на рабо́те. Ве́чером мы бы́ли в кафе́. Бы́ло вку́сно!',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: kecha qayerda bo'lganimni aytaman; «был» va «была́» dan kim gapirayotganini bilaman.

**Ertaga:** oshxonada yangi iz: toza yuvilgan likopchalar. Mushuk idish yuva oladimi?`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'otgan-zamon-fellar',
      title: '«Я работал», «я работала»',
      summary:
        "Bitta qoida bilan yuzlab fe'l o'tgan zamonga o'tadi. Avval o'zingiz topasiz, keyin so'roqda ishlatasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 4,
          data: {
            questions: [
              typed('Мы … в Самарка́нде.', 'бы́ли', 'мы → бы́ли.'),
              pick('«Я была́ на рабо́те». Kim gapiryapti?', ['Erkak', 'Ayol'], 1, 'была́ — ayol.'),
              pick(
                '«ра́ньше» — bu…',
                ['ilgari', 'erta', 'keyin'],
                0,
                'ра́ньше — ilgari. ра́но — erta.'
              ),
              typed('… вку́сно! (edi)', 'Бы́ло', 'Umumiy baho → бы́ло.'),
              pick('Мы … плов. (hozir)', ['еди́м', 'едя́т', 'ест'], 0, 'мы еди́м.'),
              pick(
                'Nimani eshitdingiz?',
                ['Где вы бы́ли?', 'Где ты был?', 'Где она́ была́?'],
                0,
                'Qayerda edingiz?',
                'Где вы бы́ли?'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: "O'zingiz toping: kim gapiryapti?",
          minutes: 4,
          body: `Jasur va Nilufar bir xil ish qilishgan, lekin har xil aytishadi:

- **Jasur:** Вчера́ я рабо́та**л**, чита́**л** и гото́ви**л**.
- **Nilufar:** Вчера́ я рабо́та**ла**, чита́**ла** и гото́ви**ла**.
- **Birga:** Вчера́ мы рабо́та**ли**, чита́**ли** и гото́ви**ли**.`,
          data: {
            questions: [
              pick(
                "Erkak kishi fe'l oxiriga nima qo'shadi?",
                ['-л', '-ла', '-ли'],
                0,
                'рабо́та-ть → рабо́та-л.'
              ),
              pick('Ayol kishi-chi?', ['-л', '-ла', '-ло'], 1, 'рабо́та-ла.'),
              typed('Nilufar: «Вчера́ я … му́зыку». (слу́шать)', 'слу́шала', 'слу́ша-ть → слу́ша-ла.'),
              typed('Dima: «Я … в суббо́ту». (отдыха́ть)', 'отдыха́л', 'отдыха́-ть → отдыха́-л.'),
              pick('Де́ти … до́ма.', ['игра́л', 'игра́ла', 'игра́ли'], 2, 'де́ти = они́ → -ли.'),
            ],
          },
        },
        {
          type: 'grammar',
          title: "O'tgan zamon: -л, -ла, -ло, -ли",
          minutes: 6,
          core: true,
          body: `**Qoida:** **-ть** ni oling, o'rniga qo'ying:

| Kim | Qo'shimcha | рабо́тать | говори́ть |
|---|---|---|---|
| он | **-л** | рабо́та**л** | говори́**л** |
| она́ | **-ла** | рабо́та**ла** | говори́**ла** |
| оно́ | **-ло** | рабо́та**ло** | говори́**ло** |
| они́, мы, вы | **-ли** | рабо́та**ли** | говори́**ли** |

Hozirgi zamonda 6 ta oxir bor edi, bu yerda 4 ta. O'tgan zamon — **osonroq**!

**Qisqa fe'llar.** Ayollarda urg'u oxiriga sakraydi:

| он | она́ | они́ |
|---|---|---|
| жил | жил**а́** | жи́ли |
| спал | спал**а́** | спа́ли |
| пил | пил**а́** | пи́ли |
| **ел** | е́ла | е́ли |

**-ся** qoladi: он учи́л**ся**, она́ учи́ла**сь** (unlidan keyin -сь). Сме́на начала́сь — smena boshlandi.

> "Ishladi**m**, ishladi**ng**" farqini faqat olmosh ko'rsatadi: **я** рабо́тал, **ты** рабо́тал. Olmoshni tashlamang!`,
          data: {
            hide: 'ru',
            words: [
              word('Вчера́ я рабо́тал.', 'Kecha ishladim. (erkak)'),
              word('Вчера́ я рабо́тала.', 'Kecha ishladim. (ayol)'),
              word('Что вы де́лали в суббо́ту?', 'Shanba kuni nima qildingiz?'),
              word('Она́ спала́.', 'U uxladi. (ayol)'),
              word('Мы е́ли плов и пи́ли чай.', 'Osh yedik va choy ichdik.'),
              word('Я жил в Кока́нде.', "Qo'qonda yashaganman. (erkak)"),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: uy va ish fe'llari",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('ви́деть', "ko'rmoq (ko'zi tushmoq)", {
                hint: 'vidit',
                example: "Я ви́жу. Я ви́дел кота́. — Mushukni ko'rdim.",
              }),
              word('писа́ть', 'yozmoq', { hint: 'pisat', example: 'Я пишу́. Она́ писа́ла.' }),
              word('помога́ть', 'yordam bermoq', {
                hint: 'pamagat',
                example: 'Он всегда́ помога́ет.',
              }),
              word('ждать', 'kutmoq', { hint: 'jdat', example: 'Я жду. Мы жда́ли час.' }),
              word('убира́ть', "yig'ishtirmoq", { hint: 'ubirat', example: 'Я убира́л ко́мнату.' }),
              word('мыть', "yuvmoq (idish, qo'l)", {
                hint: 'mit',
                example: 'Я мо́ю. Он мыл маши́ну.',
              }),
              word('стира́ть', 'kir yuvmoq', { hint: 'stirat', example: 'В суббо́ту я стира́ла.' }),
              word('открыва́ть', 'ochmoq', { hint: 'atkrivat', example: 'Кто открыва́л окно́?' }),
              word('закрыва́ть', 'yopmoq', { hint: 'zakrivat', example: 'Я закрыва́ла дверь.' }),
              word('приноси́ть', 'olib kelmoq', {
                hint: 'prinasit',
                example: 'Курье́р приноси́л зака́з.',
              }),
              word('забыва́ть', 'unutmoq', { hint: 'zabivat', example: 'Я всегда́ забыва́ю но́мер.' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '42-epizod: «Кто мыл посуду?»',
          minutes: 7,
          body: `Jasur oshxonada toza likopchalarni topdi. Uchta! Mushuk idish yuvmaydi…

**Yordamchi so'zlar** (yodlash shart emas): **посу́да** — idish-tovoq; **таре́лка** — likopcha; **что́-то** — nimadir; **стра́нно** — g'alati.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Lena',
                lines: [
                  line('jasur', 'Ле́на, ты е́ла плов но́чью?', 'Lena, kechasi osh yedingmi?'),
                  line(
                    'lena',
                    'Нет! Я не е́ла! Я чита́ла и писа́ла.',
                    "Yo'q! Yemadim! O'qidim va yozdim."
                  ),
                  line('jasur', 'А кто мыл посу́ду?', 'Idishni kim yuvdi?'),
                  line(
                    'lena',
                    'Не зна́ю. Но я слы́шала: на ку́хне говори́ли!',
                    'Bilmayman. Lekin eshitdim: oshxonada gaplashishdi!'
                  ),
                  line('jasur', 'Говори́ли? Не «говори́ла»?', 'Gaplashishdimi? Bitta odam emasmi?'),
                  line(
                    'lena',
                    'Да, говори́ли! В два часа́ но́чи!',
                    'Ha, gaplashishdi! Tungi soat ikkida!'
                  ),
                ],
              },
              {
                title: '2-sahna. Anna Sergeyevna va Ira',
                lines: [
                  line(
                    'anna',
                    'Жасу́р, но́чью я спала́. Но мой кот не спал до́ма!',
                    'Jasur, kechasi uxladim. Lekin mushugim uyda uxlamadi!'
                  ),
                  line(
                    'jasur',
                    'Поня́тно… И́ра, а что вы де́лали но́чью?',
                    'Tushunarli… Ira, siz kechasi nima qildingiz?'
                  ),
                  line(
                    'olga',
                    'Я? Я… отдыха́ла. Я ждала́ утра́.',
                    'Menmi? Men… dam oldim. Tongni kutdim.',
                    'Ira'
                  ),
                  line('jasur', 'А вы ви́дели кота́?', "Mushukni ko'rdingizmi?"),
                  line(
                    'olga',
                    'Ба́рсик? Нет, я не ви́дела Ба́рсика!',
                    "Barsikni? Yo'q, Barsikni ko'rmadim!",
                    'Ira'
                  ),
                  line(
                    'jasur',
                    'Стра́нно. Я не говори́л, что он Ба́рсик…',
                    "G'alati. Uning ismi Barsik ekanini aytmagan edim-ku…"
                  ),
                ],
              },
            ],
            choice: pick(
              'Lena: «На ку́хне говори́ли». Demak, oshxonada…',
              ['bitta erkak bor edi', 'bitta ayol bor edi', 'bir necha kishi bor edi'],
              2,
              "-ли — ko'plik. Demak, kamida ikki kishi!"
            ),
            after:
              "Uchta likopcha, ko'plikdagi fe'l va tilidan ilingan Ira. Lekin ikkinchi odam kim? Jasur o'ylab turganda telefoni jiringladi: Qozondan, akasi Sardordan ovozli xabar.",
          },
        },
        {
          type: 'quiz',
          title: "O'tgan zamonga o'tkazing",
          minutes: 3,
          data: {
            questions: [
              typed('Он рабо́тает. → Вчера́ он … .', 'рабо́тал', 'он → -л.'),
              typed('Она́ пи́шет. → Вчера́ она́ … . (писа́ть)', 'писа́ла', 'писа́-ть → писа́-ла.'),
              typed('Мы ждём. → Вчера́ мы … . (ждать)', 'жда́ли', 'жда-ть → жда́-ли.'),
              pick('Ди́ма … ку́хню.', ['убира́л', 'убира́ла', 'убира́ли'], 0, 'он → -л.'),
              pick('Ба́бушка … в Хиве́.', ['жил', 'жила́', 'жи́ло'], 1, 'она́ → жила́.'),
              typed('Она́ … ры́бу. (есть)', 'е́ла', 'ел, е́ла, е́ли.'),
            ],
          },
        },
        {
          type: 'drill',
          title: "Quloq mashqi: erkakmi, ayolmi, ko'pmi?",
          minutes: 2,
          body: `Jasur kabi tergov qiling: bitta harfdan kim ekanini toping. Fe'l **oxiriga** quloq tuting. Qisqa fe'llarda urg'u ham yordam beradi: спал — спал**а́**.`,
          data: drill('ждал ждала́ жда́ли пил пила́ пи́ли', [
            ['Она́ ждала́.', 'ждал ждала́ жда́ли', 'ждала́'],
            ['Мы жда́ли час.', 'ждал ждала́ жда́ли', 'жда́ли'],
            ['писа́л', 'писа́л писа́ла', 'писа́л'],
            ['Я чита́ла.', 'чита́л чита́ла чита́ли', 'чита́ла'],
            ['Де́ти спа́ли.', 'спал спала́ спа́ли', 'спа́ли'],
            ['Кто мыл маши́ну?', 'мыл мы́ла мы́ли', 'мыл'],
            ['говори́ли', 'говори́ла говори́ли', 'говори́ли'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            [
              'Kecha Dima ishladi.',
              'Вчера́ Ди́ма рабо́тал.',
              {
                extra: 'рабо́тала',
                also: ['Ди́ма вчера́ рабо́тал.', 'Ди́ма рабо́тал вчера́.', 'Вчера́ рабо́тал Ди́ма.'],
              },
            ],
            [
              'Eshikni kim yopdi?',
              'Кто закрыва́л дверь?',
              { extra: 'закрыва́ть', also: ['Дверь кто закрыва́л?', 'Кто дверь закрыва́л?'] },
            ],
            [
              'U oshxonada yordam berdi. (ayol)',
              'Она́ помога́ла на ку́хне.',
              { extra: 'помога́л', also: ['На ку́хне она́ помога́ла.', 'Она́ на ку́хне помога́ла.'] },
            ],
            [
              'Yarim soat kutdik.',
              'Мы жда́ли полчаса́.',
              { extra: 'ждала́', also: ['Полчаса́ мы жда́ли.', 'Мы полчаса́ жда́ли.'] },
            ],
            [
              'Osh yedik va choy ichdik.',
              'Мы е́ли плов и пи́ли чай.',
              { extra: 'пил', also: ['Мы пи́ли чай и е́ли плов.'] },
            ],
          ]),
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              typed('Вчера́ Жасу́р … . (гото́вить)', 'гото́вил', 'он → -л.'),
              typed('Ле́на … кни́гу. (чита́ть)', 'чита́ла', 'она́ → -ла.'),
              {
                ...pick(
                  'U nima qilyapti?',
                  ['убира́ет', 'стира́ет', 'пи́шет'],
                  0,
                  "убира́ть — yig'ishtirmoq."
                ),
                image: picture('ubirat'),
              },
              pick(
                'Nimani eshitdingiz?',
                ['Он ждал.', 'Она́ ждала́.', 'Они́ жда́ли.'],
                1,
                'U kutdi. (ayol)',
                'Она́ ждала́.'
              ),
              pick('Го́сти … чай.', ['пил', 'пила́', 'пи́ли'], 2, 'го́сти = они́ → пи́ли.'),
              pick('«закрыва́ть» — bu…', ['ochmoq', 'yopmoq', 'yuvmoq'], 1, 'закрыва́ть — yopmoq.'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 4,
          data: {
            copy: [
              phrase('писа́ть', 'yozmoq'),
              phrase('ждать', 'kutmoq'),
              phrase('помога́ть', 'yordam bermoq'),
              phrase('убира́ть', "yig'ishtirmoq"),
              phrase('открыва́ть', 'ochmoq'),
              phrase('закрыва́ть', 'yopmoq'),
            ],
            dictation: [
              phrase('Я рабо́тала и чита́ла.', "Ishladim va o'qidim. (ayol)"),
              phrase('Он мыл посу́ду.', 'U idish yuvdi.'),
              phrase('Мы жда́ли час.', 'Bir soat kutdik.'),
            ],
            own: {
              task: "Kecha uyda kim nima qildi? Uchta gap yozing: o'zingiz, bitta ayol, bitta erkak haqida.",
              sample: 'Я рабо́тал и убира́л ко́мнату. Ма́ма гото́вила у́жин. Мой брат мыл маши́ну.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: istalgan fe'lni o'tgan zamonga o'tkazaman; kecha nima qilganimni aytaman.

**Ertaga:** Sardorning ovozli xabari. U o'z kunini aytib beradi va bilmasdan sirni ochib qo'yadi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'kun-tartibi',
      title: 'Mening kunim: turaman, yuvinaman',
      summary:
        "Uyg'onishdan uxlashgacha: kun tartibi fe'llari. Quloq kuni: Sardorning ovozli xabarini tushunasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Вчера́ она́ … до́ма. (спать)', 'спала́', "спала́ — urg'u oxirida."),
              pick('«ждать» — bu…', ['kutmoq', 'yozmoq', "ko'rmoq"], 0, 'ждать — kutmoq.'),
              typed('Они́ … маши́ну. (мыть)', 'мы́ли', 'мы-ть → мы́-ли.'),
              pick(
                '«позавчера́» — bu…',
                ['ertaga', "o'tgan kuni", 'yaqinda'],
                1,
                'позавчера́ — kechadan oldingi kun.'
              ),
              typed(
                'Soat necha?',
                ['6:15', '06:15', '6.15', '6 15', 'шесть пятна́дцать'],
                '6:15.',
                'шесть пятна́дцать'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Мы ви́дели.', 'Мы пи́ли.', 'Мы жда́ли.'],
                0,
                "Biz ko'rdik.",
                'Мы ви́дели.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: kun tartibi",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('буди́льник', 'budilnik', { hint: 'budilnik', example: 'Где мой буди́льник?' }),
              word('просыпа́ться', "uyg'onmoq", {
                hint: 'prasipatsa',
                example: 'Я просыпа́юсь в шесть.',
              }),
              word('встава́ть', "o'rnidan turmoq", { hint: 'fstavat', example: 'Я встаю́ ра́но.' }),
              word('умыва́ться', "yuvinmoq (yuz-qo'l)", {
                hint: 'umivatsa',
                example: 'Пото́м я умыва́юсь.',
              }),
              word('чи́стить', 'tozalamoq', { hint: 'chistit', example: 'Я чи́щу зу́бы.' }),
              word('зу́бы', 'tishlar', { hint: 'zubi', example: 'чи́стить зу́бы' }),
              word('одева́ться', 'kiyinmoq', { hint: 'adivatsa', example: 'Ребёнок одева́ется.' }),
              word('оде́жда', 'kiyim', { hint: 'adyejda', example: 'тёплая оде́жда' }),
              word('собира́ться', 'tayyorlanmoq, otlanmoq', {
                hint: 'sabiratsa',
                example: 'Я бы́стро собира́юсь.',
              }),
              word('возвраща́ться', 'qaytmoq', {
                hint: 'vazvrashatsa',
                example: 'Я возвраща́юсь в семь.',
              }),
              word('ложи́ться спать', 'uyquga yotmoq', {
                hint: 'lajitsa spat',
                example: 'Я ложу́сь спать по́здно.',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '43-epizod: Sardorning ovozli xabari',
          minutes: 8,
          core: true,
          body: `**Avval matnga qaramay tinglang.** Sardor — Jasurning akasi, Qozonda zavodda ishlaydi. Bugun uning dam olish kuni.

**Yordamchi so'zlar** (yodlash shart emas): **брат** — aka-uka; **гро́мкий** — baland ovozli; **кста́ти** — aytgancha.`,
          data: {
            scenes: [
              {
                title: '1-qism. Mening kunim',
                lines: [
                  line(
                    'viktor',
                    'Приве́т, брат! Как дела́? Э́то мой день в Каза́ни.',
                    'Salom, uka! Ishlar qalay? Mana mening Qozondagi kunim.',
                    'Sardor'
                  ),
                  line(
                    'viktor',
                    'Я просыпа́юсь в пять три́дцать. Буди́льник гро́мкий!',
                    "Besh yarimda uyg'onaman. Budilnik baland ovozli!",
                    'Sardor'
                  ),
                  line(
                    'viktor',
                    'Я встаю́, умыва́юсь, чи́щу зу́бы и одева́юсь.',
                    'Turaman, yuvinaman, tish tozalayman va kiyinaman.',
                    'Sardor'
                  ),
                  line(
                    'viktor',
                    'Сме́на начина́ется в семь часо́в.',
                    'Smena soat yettida boshlanadi.',
                    'Sardor'
                  ),
                  line(
                    'viktor',
                    'Ве́чером я возвраща́юсь, гото́влю у́жин и ложу́сь спать в де́сять.',
                    "Kechqurun qaytaman, ovqat pishiraman va soat o'nda uxlashga yotaman.",
                    'Sardor'
                  ),
                ],
              },
              {
                title: '2-qism. Aytgancha…',
                lines: [
                  line(
                    'viktor',
                    'Кста́ти! В Ташке́нте сейча́с моя́ колле́га И́ра!',
                    'Aytgancha! Hozir Toshkentda hamkasbim Ira bor!',
                    'Sardor'
                  ),
                  line(
                    'viktor',
                    'Она́ всегда́ ложи́тся спать по́здно и ест но́чью!',
                    'U doim kech yotadi va kechasi ovqat yeydi!',
                    'Sardor'
                  ),
                  line(
                    'jasur',
                    'И́ра?! На́ша И́ра?! Ест но́чью?!',
                    'Ira?! Bizning Ira?! Kechasi yeydi?!'
                  ),
                  line('dima', 'Жасу́р… Она́ сейча́с на ку́хне.', 'Jasur… U hozir oshxonada.'),
                ],
              },
            ],
            choice: pick(
              "Sardor soat nechada uyg'onadi?",
              ['5:30', '7:00', '10:00'],
              0,
              "пять три́дцать — 5:30. Yettida smena boshlanadi, o'nda uxlaydi."
            ),
            after:
              "Sir deyarli ochildi. Lekin Lena ko'plikda aytgan edi: «говори́ли». Demak, Ira yolg'iz bo'lmagan. Jasur oshxonaga yo'l oldi.",
          },
        },
        {
          type: 'grammar',
          title: "Fe'l + -ся: o'zimni yuvaman",
          minutes: 6,
          body: `**-ся** — "o'zi, o'zini". O'zbekcha **-n** ga juda o'xshaydi:

| -ся siz | -ся bilan |
|---|---|
| мыть (yuv**moq**) | умыва́ть**ся** (yuvi**n**moq) |
| одева́ть (kiyi**ntir**moq) | одева́ть**ся** (kiyi**n**moq) |

**Oddiy fe'lni tuslang, oxiriga -ся qo'shing.** Unlidan keyin — **-сь**:

| Kim | умыва́ться |
|---|---|
| я | умыва́ю**сь** |
| ты | умыва́ешь**ся** |
| он / она́ | умыва́ет**ся** |
| мы | умыва́ем**ся** |
| вы | умыва́ете**сь** |
| они́ | умыва́ют**ся** |

**O'tgan zamon:** он умыва́л**ся**, она́ умыва́ла**сь**, они́ умыва́ли**сь**.

**Ikki qaysar fe'l:**

- встава́ть → я **встаю́**, ты **встаёшь**, он **встаёт**
- ложи́ться → я **ложу́сь**, ты **ложи́шься**, он **ложи́тся**`,
          data: {
            hide: 'ru',
            words: [
              word('Я встаю́ в семь часо́в.', 'Soat yettida turaman.'),
              word('Я умыва́юсь и чи́щу зу́бы.', 'Yuvinaman va tish tozalayman.'),
              word('Когда́ вы ложи́тесь спать?', 'Qachon uxlashga yotasiz?'),
              word('Он одева́ется о́чень ме́дленно.', 'U juda sekin kiyinadi.'),
              word('Вчера́ я возвраща́лся по́здно.', 'Kecha kech qaytdim. (erkak)'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Eshiting: bu qaysi payt?',
          minutes: 4,
          data: {
            questions: [
              pick(
                'Nima qilyapti?',
                ['Kiyinyapti', 'Yuvinyapti', 'Uxlayapti'],
                1,
                'Он умыва́ется.',
                'Он умыва́ется.'
              ),
              typed(
                'Soat nechada turadi?',
                ['6:00', '06:00', '6', '6.00', 'в шесть часо́в', 'шесть часо́в'],
                'Она́ встаёт в шесть часо́в.',
                'Она́ встаёт в шесть часо́в.'
              ),
              typed(
                'Soat nechada yotadi?',
                ['11:00', '11', '11.00', '23:00', 'в оди́ннадцать часо́в', 'оди́ннадцать часо́в'],
                'Он ложи́тся в оди́ннадцать часо́в.',
                'Он ложи́тся в оди́ннадцать часо́в.'
              ),
              pick(
                "Bu qachon bo'lgan?",
                ['Hozir', 'Kecha', 'Har kuni'],
                1,
                'Вчера́ мы встава́ли ра́но.',
                'Вчера́ мы встава́ли ра́но.'
              ),
              typed('Я … в семь. (просыпа́ться)', 'просыпа́юсь', 'я → -юсь.'),
              typed('Де́ти … . (одева́ться)', 'одева́ются', 'они́ → -ются.'),
            ],
          },
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: "tsa" deymiz, "tsya" emas',
          minutes: 2,
          body: `Yozuvda farq bor, o'qishda **yo'q**: -тся ham, -ться ham uzun "**tsa**".

- одева́**ться** — "adivatsa" (kiyinmoq)
- одева́е**тся** — "adivayetsa" (kiyinadi)

**-шься** esa "**shsa**": ложи́шься.`,
          data: drill('умыва́ться умыва́ется ложи́тся ложи́шься', [
            ['умыва́ться', 'умыва́ться умыва́ется', 'умыва́ться'],
            ['Он умыва́ется.', 'умыва́ться умыва́ется', 'умыва́ется'],
            ['Я одева́юсь.', 'одева́юсь одева́ется одева́ются', 'одева́юсь'],
            ['Де́ти одева́ются.', 'одева́юсь одева́ется одева́ются', 'одева́ются'],
            ['Он ложи́тся спать.', 'ложу́сь ложи́шься ложи́тся', 'ложи́тся'],
            ['Когда́ ты ложи́шься спать?', 'ложу́сь ложи́шься ложи́тся', 'ложи́шься'],
            ['Я встаю́.', 'встаю́ встаёт', 'встаю́'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            [
              'Qachon turasiz?',
              'Когда́ вы встаёте?',
              { extra: 'встаю́', also: ['Вы когда́ встаёте?', 'Когда́ встаёте вы?'] },
            ],
            [
              "Soat yettida uyg'onaman.",
              'Я просыпа́юсь в семь часо́в.',
              { extra: 'часа́', also: ['В семь часо́в я просыпа́юсь.', 'Я в семь часо́в просыпа́юсь.'] },
            ],
            [
              'Yuvinaman va tish tozalayman.',
              'Я умыва́юсь и чи́щу зу́бы.',
              { extra: 'умыва́ется', also: ['Я чи́щу зу́бы и умыва́юсь.'] },
            ],
            [
              'U juda sekin kiyinadi.',
              'Он одева́ется о́чень ме́дленно.',
              {
                extra: 'одева́юсь',
                also: ['Он о́чень ме́дленно одева́ется.', 'О́чень ме́дленно он одева́ется.'],
              },
            ],
            [
              'Uyquga kech yotaman.',
              'Я ложу́сь спать по́здно.',
              { extra: 'ложи́тся', also: ['Я по́здно ложу́сь спать.', 'По́здно я ложу́сь спать.'] },
            ],
          ]),
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              {
                ...pick(
                  'U nima qilyapti?',
                  ['умыва́ется', 'одева́ется', 'ложи́тся спать'],
                  0,
                  'умыва́ться — yuvinmoq.'
                ),
                image: picture('umyvatsya'),
              },
              typed('Я … в шесть. (встава́ть)', 'встаю́', 'я встаю́ — «-ва-» tushadi.'),
              typed('Он … . (умыва́ться)', 'умыва́ется', 'он → -ется.'),
              pick('Я чи́щу … .', ['зу́бы', 'оде́жда', 'буди́льник'], 0, 'чи́стить зу́бы.'),
              pick(
                'Nimani eshitdingiz?',
                ['Я одева́юсь.', 'Я умыва́юсь.', 'Я собира́юсь.'],
                0,
                'Kiyinyapman.',
                'Я одева́юсь.'
              ),
              pick(
                '«возвраща́ться» — bu…',
                ['otlanmoq', 'qaytmoq', "uyg'onmoq"],
                1,
                'возвраща́ться — qaytmoq.'
              ),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 5,
          data: {
            copy: [
              phrase('я просыпа́юсь', "uyg'onaman"),
              phrase('я встаю́', 'turaman'),
              phrase('я умыва́юсь', 'yuvinaman'),
              phrase('чи́щу зу́бы', 'tish tozalayman'),
              phrase('я одева́юсь', 'kiyinaman'),
              phrase('я возвраща́юсь', 'qaytaman'),
            ],
            dictation: [
              phrase('Я встаю́ в шесть часо́в.', 'Soat oltida turaman.'),
              phrase('Он умыва́ется.', 'U yuvinyapti.'),
              phrase('Когда́ вы возвраща́етесь?', 'Qachon qaytasiz?'),
            ],
            own: {
              task: "Sardorga javob yozing: «Э́то мой день». To'rtta ish va kamida ikkita vaqt bo'lsin.",
              sample:
                'Приве́т, Сардо́р! Э́то мой день. Я просыпа́юсь в семь часо́в. Я умыва́юсь, а пото́м за́втракаю. Рабо́та начина́ется в де́вять. Ве́чером я возвраща́юсь и ложу́сь спать в оди́ннадцать.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: kunimni ertalabdan kechgacha aytib beraman; ovozli xabardan vaqt va ishlarni ushlab olaman.

**Ertaga:** Ira hammasini tan oladi. Lekin uning yonida o'tirgan odamni eshitib, Jasur stuldan yiqilib tushay deydi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'sabab-va-ketma-ketlik',
      title: 'Avval, keyin, shuning uchun',
      summary:
        "Ira tan oladi, sir ochiladi. Voqeani tartib bilan aytishni o'rganasiz va o'z hikoyangizni ovozga yozasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 4,
          data: {
            questions: [
              typed('Я … ра́но. (встава́ть, hozir)', 'встаю́', 'я встаю́.'),
              pick('«оде́жда» — bu…', ['kiyim', 'idish', 'tish'], 0, 'оде́жда — kiyim.'),
              typed('Вчера́ она́ … по́здно. (возвраща́ться)', 'возвраща́лась', 'она́ → -лась.'),
              pick(
                'Я не рабо́таю, … сего́дня воскресе́нье.',
                ['потому́ что', 'но', 'и́ли'],
                0,
                'потому́ что — chunki.'
              ),
              pick('«пото́м» — bu…', ['avval', 'keyin', 'birga'], 1, 'пото́м — keyin.'),
              pick(
                'Nimani eshitdingiz?',
                ['Он ложи́тся спать.', 'Он лю́бит спать.', 'Он хо́чет спать.'],
                0,
                'U uxlashga yotyapti.',
                'Он ложи́тся спать.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: nima bo'ldi?",
          minutes: 6,
          core: true,
          body: "Oxirgi olti so'z — tayyor o'tgan zamon shakllari. Ayollar **-а** qo'shadi: уста́л → уста́л**а**.",
          data: {
            vocab: true,
            words: [
              word('Что случи́лось?', "Nima bo'ldi?", { hint: 'shto sluchilas' }),
              word('снача́ла', 'avval', { hint: 'snachala', example: 'Снача́ла чай, пото́м рабо́та.' }),
              word('по́сле', '…dan keyin', {
                hint: 'posli',
                example: 'по́сле рабо́ты — ishdan keyin (tayyor ibora)',
              }),
              word('поэ́тому', 'shuning uchun', {
                hint: 'paetamu',
                example: 'Я за́нят, поэ́тому не гуля́ю.',
              }),
              word('к сча́стью', 'baxtimizga, xayriyat', {
                hint: 'k shastyu',
                example: 'К сча́стью, всё хорошо́.',
              }),
              word('уста́л', 'charchadi (она́ уста́ла)', { hint: 'ustal', example: 'Я о́чень уста́л.' }),
              word('заболе́л', "kasal bo'ldi (она́ заболе́ла)", {
                hint: 'zabalyel',
                example: 'Он заболе́л.',
              }),
              word('опозда́л', 'kech qoldi (она́ опозда́ла)', {
                hint: 'apazdal',
                example: 'Извини́те, я опозда́л.',
              }),
              word('забы́л', 'unutdi (она́ забы́ла)', { hint: 'zabil', example: 'Я забы́л па́спорт.' }),
              word('потеря́л', "yo'qotdi (она́ потеря́ла)", {
                hint: 'patiryal',
                example: 'Я потеря́л ключ.',
              }),
              word('нашёл', 'topdi (она́ нашла́)', {
                hint: 'nashol',
                example: 'К сча́стью, я нашёл ключ.',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '44-epizod: «Что случилось?»',
          minutes: 8,
          core: true,
          body: `Oshxona. Ira choy ichyapti. Jasur, Dima va Lena kirib keldi.

**Yordamchi so'zlar** (yodlash shart emas): **пра́вда** — rost, haqiqat; **таре́лка** — likopcha; **откры́ла** — ochdi.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Ira gapiradi',
                lines: [
                  line('jasur', 'И́ра, что случи́лось но́чью?', "Ira, kechasi nima bo'ldi?"),
                  line(
                    'olga',
                    'Хорошо́… Пра́вда. Вчера́ я потеря́ла де́ньги.',
                    "Mayli… Rostini aytaman. Kecha pulimni yo'qotdim.",
                    'Ira'
                  ),
                  line(
                    'olga',
                    'Поэ́тому я не у́жинала. А но́чью я о́чень хоте́ла есть!',
                    'Shuning uchun kechki ovqat yemadim. Kechasi esa juda ochdim!',
                    'Ira'
                  ),
                  line(
                    'olga',
                    'Снача́ла я е́ла немно́го. Пото́м я откры́ла окно́, а там был кот!',
                    'Avval ozgina yedim. Keyin derazani ochdim, u yerda mushuk bor edi!',
                    'Ira'
                  ),
                  line('lena', 'И Ба́рсик то́же ел плов?', 'Barsik ham osh yedimi?'),
                  line(
                    'olga',
                    'Нет! Он ел то́лько мя́со. Всё мя́со!',
                    "Yo'q! U faqat go'shtni yedi. Hamma go'shtni!",
                    'Ira'
                  ),
                ],
              },
              {
                title: '2-sahna. Uchinchi likopcha',
                lines: [
                  line(
                    'jasur',
                    'А кто ещё был на ку́хне? Там бы́ло три таре́лки!',
                    'Oshxonada yana kim bor edi? U yerda uchta likopcha bor edi!'
                  ),
                  line('olga', 'Ещё был… ваш нача́льник.', "Yana… boshlig'ingiz bor edi.", 'Ira'),
                  line('jasur', 'Руста́м-ака́?! Вы бы́ли до́ма!', 'Rustam aka?! Siz uyda edingiz-ku!'),
                  line('rustam', 'Был. Но до́ма не́ было пло́ва…', "Edim. Lekin uyda osh yo'q edi…"),
                  line(
                    'dima',
                    'И́ра! Я нашёл де́ньги на ле́стнице! Э́то ва́ши?',
                    'Ira! Zinapoyadan pul topdim! Bu siznikimi?'
                  ),
                  line(
                    'olga',
                    'Да! Мои́! К сча́стью, вы нашли́! Спаси́бо!',
                    'Ha! Meniki! Xayriyat, topibsiz! Rahmat!',
                    'Ira'
                  ),
                ],
              },
            ],
            choice: pick(
              "Do'stingiz xafa ko'rinyapti. Nima deb so'raysiz?",
              ['Что случи́лось?', 'Ско́лько сто́ит?', 'Кото́рый час?'],
              0,
              "«Что случи́лось?» — Nima bo'ldi?"
            ),
            after:
              "Ish yopildi! Aybdorlar uchta: Ira, Rustam aka va Barsik. Jazo: Rustam aka hammaga yangi osh pishiradi. Barsik esa… negadir ko'rinmay qoldi.",
          },
        },
        {
          type: 'grammar',
          title: 'Потому́ что va поэ́тому',
          minutes: 5,
          body: `Bitta voqea, ikki tomondan:

| Avval natija | Avval sabab |
|---|---|
| Я не рабо́тал, **потому́ что** заболе́л. | Я заболе́л, **поэ́тому** не рабо́тал. |
| …, **chunki** kasal bo'ldim | …, **shuning uchun** ishlamadim |

- **потому́ что** + sabab ("chunki")
- **поэ́тому** + natija ("shuning uchun")

**Voqeani tartib bilan aytish:**

1. **Снача́ла** я за́втракал.
2. **Пото́м** я рабо́тал.
3. **По́сле рабо́ты** я гуля́л.

«По́сле» dan keyin so'z o'zgaradi (qoidasi 11-haftada). Hozir to'rtta tayyor ibora: **по́сле рабо́ты, по́сле обе́да, по́сле у́жина, по́сле уро́ка**.

**Tayyor shakllar.** «Уста́л, забы́л, нашёл» — bir marta bo'lib, natija bergan ish. Bu haqda 14-haftada batafsil. **Нашёл** qoidadan chetda: он нашёл, она́ нашла́, они́ нашли́.`,
          data: {
            hide: 'ru',
            words: [
              word('Я уста́л, поэ́тому отдыха́ю.', 'Charchadim, shuning uchun dam olyapman. (erkak)'),
              word('Она́ не рабо́тала, потому́ что заболе́ла.', "U ishlamadi, chunki kasal bo'ldi."),
              word(
                'Снача́ла я убира́л, а пото́м гото́вил.',
                "Avval yig'ishtirdim, keyin pishirdim. (erkak)"
              ),
              word('По́сле рабо́ты мы бы́ли в кафе́.', 'Ishdan keyin kafeda edik.'),
              word('Извини́те, я забы́ла докуме́нты.', 'Kechirasiz, hujjatlarni unutibman. (ayol)'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Chunki yoki shuning uchun?',
          minutes: 3,
          data: {
            questions: [
              pick(
                'Я опозда́л, … авто́бус не рабо́тал.',
                ['потому́ что', 'поэ́тому'],
                0,
                'Keyin sabab kelyapti → потому́ что.'
              ),
              pick(
                'Она́ уста́ла, … спит.',
                ['потому́ что', 'поэ́тому'],
                1,
                'Keyin natija kelyapti → поэ́тому.'
              ),
              pick(
                '… чай, пото́м рабо́та.',
                ['По́сле', 'Снача́ла', 'Поэ́тому'],
                1,
                'Снача́ла …, пото́м ….'
              ),
              typed('Она́ … ключ. (потеря́л → она́)', 'потеря́ла', 'она́ → -ла.'),
              typed('Она́ … де́ньги. (нашёл → она́)', 'нашла́', 'нашёл → нашла́.'),
              pick(
                '«к сча́стью» — bu…',
                ['afsuski', 'xayriyat', 'shuning uchun'],
                1,
                'к сча́стью — xayriyat, baxtimizga.'
              ),
            ],
          },
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            [
              'Charchadim, shuning uchun dam olyapman. (erkak)',
              'Я уста́л, поэ́тому отдыха́ю.',
              { extra: 'потому́' },
            ],
            ['Avval choy, keyin ish.', 'Снача́ла чай, пото́м рабо́та.', { extra: 'по́сле' }],
            [
              'Ishdan keyin kafeda edik.',
              'По́сле рабо́ты мы бы́ли в кафе́.',
              {
                extra: 'рабо́та',
                also: [
                  'Мы бы́ли в кафе́ по́сле рабо́ты.',
                  'Мы по́сле рабо́ты бы́ли в кафе́.',
                  'В кафе́ мы бы́ли по́сле рабо́ты.',
                  'По́сле рабо́ты бы́ли мы в кафе́.',
                ],
              },
            ],
            [
              "Kalitni yo'qotdim. (ayol)",
              'Я потеря́ла ключ.',
              { extra: 'потеря́л', also: ['Ключ я потеря́ла.', 'Я ключ потеря́ла.'] },
            ],
            [
              "U ishlamadi, chunki kasal bo'ldi. (ayol)",
              'Она́ не рабо́тала, потому́ что заболе́ла.',
              { extra: 'поэ́тому' },
            ],
          ]),
        },
        {
          type: 'words',
          title: "Gapirish: kecha nima bo'ldi?",
          minutes: 5,
          body: `Yo'qolgan kalit hikoyasi. O'zbekcha rejaga qarab **ruscha ayting** va ovozingizni yozing. Keyin namunani ochib, solishtiring. Namunada erkak gapiradi: ayol bo'lsangiz, **-л** o'rniga **-ла** deng.

Ikkinchi urinishda **o'zingizning** haqiqiy voqeangizni ayting: siz nimani yo'qotgan yoki unutgansiz?`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word('Вчера́ у́тром я был до́ма.', '1. Qachon va qayerda edingiz', { voice: 'jasur' }),
              word('Снача́ла я за́втракал, пото́м одева́лся.', '2. Avval nima, keyin nima qildingiz', {
                voice: 'jasur',
              }),
              word('Но я потеря́л ключ!', "3. Lekin nima bo'ldi", { voice: 'jasur' }),
              word(
                'К сча́стью, мой брат нашёл ключ в холоди́льнике.',
                '4. Xayriyat, kim va qayerdan topdi',
                { voice: 'jasur' }
              ),
              word('Поэ́тому я опозда́л.', '5. Natijasi: shuning uchun…', { voice: 'jasur' }),
              word(
                'Извини́те, я опозда́л, потому́ что потеря́л ключ.',
                "6. Boshliqdan uzr so'rang, sababini ayting",
                { voice: 'jasur' }
              ),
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
              typed('"Nima bo\'ldi?" deb yozing.', 'Что случи́лось?', 'Что случи́лось?'),
              pick(
                '«снача́ла» — bu…',
                ['avval', 'keyin', 'boshlanish'],
                0,
                'снача́ла — avval. нача́ло — boshlanish.'
              ),
              pick('Он заболе́л, … он до́ма.', ['поэ́тому', 'потому́ что'], 0, 'Natija → поэ́тому.'),
              pick('«Я забы́ла но́мер». Kim gapiryapti?', ['Erkak', 'Ayol'], 1, '-ла — ayol.'),
              pick(
                'Nimani eshitdingiz?',
                ['Я уста́л.', 'Я опозда́л.', 'Я потеря́л.'],
                0,
                'Charchadim.',
                'Я уста́л.'
              ),
              typed('… рабо́ты я отдыха́ю. (ishdan keyin)', 'По́сле', 'по́сле рабо́ты.'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 5,
          data: {
            copy: [
              phrase('снача́ла', 'avval'),
              phrase('пото́м', 'keyin'),
              phrase('по́сле рабо́ты', 'ishdan keyin'),
              phrase('поэ́тому', 'shuning uchun'),
              phrase('к сча́стью', 'xayriyat'),
              phrase('Что случи́лось?', "Nima bo'ldi?"),
            ],
            dictation: [
              phrase('Я уста́л.', 'Charchadim. (erkak)'),
              phrase('Она́ нашла́ де́ньги.', 'U pul topdi. (ayol)'),
              phrase(
                'Я опозда́ла, потому́ что спала́.',
                'Kech qoldim, chunki uxlayotgan edim. (ayol)'
              ),
            ],
            own: {
              task: "Boshliqqa uzr xati yozing: kech qoldingiz. Nima bo'ldi, nega va endi qayerdasiz?",
              sample:
                'Здра́вствуйте! Извини́те, я опозда́л, потому́ что авто́бус не рабо́тал. Снача́ла я ждал полчаса́. Сейча́с я на рабо́те.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: voqeani tartib bilan aytaman; sabab va natijani bog'layman; uzr so'rab, sababini tushuntiraman.

**Ertaga:** Jasurning kundaligi. U hafta haqida haqiqiy fikrini yozib qo'ygan…`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'kechagi-kun-hikoyasi',
      title: "Kechagi kun: o'qiymiz va yozamiz",
      summary:
        "Qiziqarli, zerikarli, dahshatli: kun haqida fikr bildirasiz. Jasurning kundaligini o'qib, o'zingiznikini yozasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 4,
          data: {
            questions: [
              typed('Извини́те, я … . (kech qoldim; erkak)', 'опозда́л', 'опозда́л / опозда́ла.'),
              pick('«нашла́» — bu…', ["yo'qotdi", 'topdi', 'unutdi'], 1, 'нашёл / нашла́ — topdi.'),
              pick('Я не гуля́ю, … я уста́л.', ['поэ́тому', 'потому́ что'], 1, 'Sabab → потому́ что.'),
              typed('Они́ … в кафе́. (быть)', 'бы́ли', 'они́ → бы́ли.'),
              typed('Мы … в де́сять. (ложи́ться)', 'ложи́мся', 'мы → -имся.'),
              pick(
                'Nimani eshitdingiz?',
                ['Что случи́лось?', 'Что э́то бы́ло?', 'Кто э́то был?'],
                0,
                "Nima bo'ldi?",
                'Что случи́лось?'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: qanday edi?",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('интере́сно', 'qiziqarli', {
                hint: 'intiryesna',
                example: 'Бы́ло о́чень интере́сно!',
              }),
              word('ску́чно', 'zerikarli', {
                hint: 'skushna',
                example: 'Мне ску́чно. — Zerikyapman.',
              }),
              word('тру́дно', 'qiyin', { hint: 'trudna', example: 'Снача́ла бы́ло тру́дно.' }),
              word('легко́', 'oson', { hint: 'lixko', example: 'Э́то легко́!' }),
              word('ве́село', 'quvnoq, maza', {
                hint: 'vyesila',
                example: 'На пра́здник бы́ло ве́село.',
              }),
              word('прекра́сно', 'ajoyib', { hint: 'prikrasna', example: 'Всё прекра́сно!' }),
              word('ужа́сно', 'dahshatli', { hint: 'ujasna', example: 'Бы́ло ужа́сно хо́лодно.' }),
              word('стра́нно', "g'alati", { hint: 'stranna', example: 'Э́то стра́нно.' }),
              word('вдруг', "to'satdan", {
                hint: 'vdruk',
                example: 'Вдруг я ви́жу: ко́мната откры́та!',
              }),
              word('опя́ть', "yana, tag'in", { hint: 'apyat', example: 'Ты опя́ть опозда́л!' }),
              word('наконе́ц', 'nihoyat', { hint: 'nakanyets', example: 'Наконе́ц выходно́й!' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '45-epizod: «Где Барсик?»',
          minutes: 7,
          core: true,
          body: `Yakshanba, bayram. Hamma Rustam akaning oshini maqtayapti.

**Yordamchi so'zlar** (yodlash shart emas): **дневни́к** — kundalik; **секре́т** — sir.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Yangi osh',
                lines: [
                  line('dima', 'Руста́м-ака́, плов прекра́сный!', 'Rustam aka, osh ajoyib!'),
                  line(
                    'rustam',
                    'Спаси́бо. А гото́вить бы́ло тру́дно!',
                    'Rahmat. Lekin pishirish qiyin edi!'
                  ),
                  line('lena', 'Жасу́р, что ты пи́шешь?', 'Jasur, nima yozyapsan?'),
                  line(
                    'jasur',
                    'Э́то мой дневни́к. Я пишу́ по-ру́сски ка́ждый день.',
                    'Bu mening kundaligim. Har kuni ruscha yozaman.'
                  ),
                  line(
                    'lena',
                    'Пра́вда? Интере́сно! А что ты писа́л вчера́?',
                    'Rostdanmi? Qiziq! Kecha nima yozding?'
                  ),
                  line('jasur', 'Э́то секре́т!', 'Bu sir!'),
                ],
              },
              {
                title: "2-sahna. To'satdan",
                lines: [
                  line('anna', 'Жасу́р! Жасу́р!', 'Jasur! Jasur!'),
                  line('jasur', 'А́нна Серге́евна? Что случи́лось?', "Anna Sergeyevna? Nima bo'ldi?"),
                  line(
                    'anna',
                    'Вы не ви́дели Ба́рсика? Его́ нет до́ма!',
                    "Barsikni ko'rmadingizmi? U uyda yo'q!"
                  ),
                  line('jasur', 'Стра́нно. Вчера́ он был здесь.', "G'alati. Kecha shu yerda edi."),
                  line(
                    'anna',
                    'А сего́дня его́ нет! Я ждала́ всю ночь!',
                    "Bugun esa yo'q! Tun bo'yi kutdim!"
                  ),
                  line(
                    'jasur',
                    'Не ду́майте о плохо́м! Ба́рсик всегда́ возвраща́ется!',
                    "Yomonini o'ylamang! Barsik doim qaytadi!"
                  ),
                ],
              },
            ],
            choice: pick(
              'Kecha kinoda edingiz, sizga juda yoqdi:',
              ['Бы́ло ску́чно.', 'Бы́ло о́чень интере́сно!', 'Бы́ло ужа́сно.'],
              1,
              'Бы́ло + baho: «Бы́ло интере́сно».'
            ),
            after:
              "Kechqurun ham Barsik qaytmadi. Anna Sergeyevnaning stolida to'la likopcha baliq turibdi, hech kim tegmagan. Bu Barsikka o'xshamaydi. Ertaga butun jamoa qidiruvga chiqadi: avtobusda, metroda, taksida…",
          },
        },
        {
          type: 'grammar',
          title: '«Бы́ло интере́сно»: baho berish',
          minutes: 5,
          body: `**Qanday? — -о** bilan tugaydi va **o'zgarmaydi**:

| Hozir | O'tgan zamon |
|---|---|
| Здесь интере́сн**о**. | Там **бы́ло** интере́сно. |
| Мне ску́чн**о**. | Мне **бы́ло** ску́чно. |
| Э́то легк**о́**. | Э́то **бы́ло** легко́. |

**Narsa haqida** gapirsangiz, sifat kerak va u moslashadi:

- **Бы́ло** интере́сно. — Qiziq edi. (umuman)
- Фильм **был** интере́сн**ый**. — Film qiziq edi. (фильм — film)
- Кни́га **была́** интере́сн**ая**.

**Мне…** — "menga" (tayyor ibora, qoidasi 12-haftada): **Мне** ску́чно. **Мне** тру́дно. **Мне** ве́село.

> "Kitob qiziq edi" va "qiziq edi" o'zbekchada bir xil. Ruschada egasi bor-yo'qligiga qarang.`,
          data: {
            hide: 'ru',
            words: [
              word('На экску́рсии бы́ло интере́сно.', "Ekskursiyada qiziq bo'ldi."),
              word('Мне бы́ло тру́дно.', 'Menga qiyin edi.'),
              word('Пое́здка была́ прекра́сная!', 'Safar ajoyib edi!'),
              word('Сего́дня мне ве́село.', "Bugun kayfiyatim zo'r."),
              word('Наконе́ц я до́ма!', 'Nihoyat uydaman!'),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing: Jasurning kundaligi",
          minutes: 4,
          body: `> **Суббота, вечер**
>
> Сегодня был странный день. Утром я был на кухне и хотел есть плов. Но плова не было! Окно было открыто.
>
> Сначала я думал, что это Барсик. Потом я нашёл записку: «Я была голодная». Была! Значит, это женщина. Я говорил с Леной, но она ночью читала. Потом мой брат Сардор рассказал об Ире.
>
> Ира потеряла деньги, поэтому не ужинала. Ночью она ела плов. А рядом был… мой начальник! Он тоже ел. А Барсик ел мясо.
>
> К счастью, Дима нашёл деньги. Теперь всё хорошо. Мне было трудно говорить по-русски весь день, но очень интересно. Наконец я понимаю грамматику: «был» и «была» — это важно!

**Yordamchi:** же́нщина — ayol; весь день — kun bo'yi; рассказа́л — aytib berdi; тепе́рь — endi; ва́жно — muhim.`,
        },
        {
          type: 'quiz',
          title: 'Kundalikni tushundingizmi?',
          minutes: 3,
          body: "Kundalikka qaytib qarasangiz ham bo'ladi.",
          data: {
            questions: [
              pick(
                'Jasur avval kimdan gumon qildi?',
                ['Barsikdan', 'Iradan', 'Lenadan'],
                0,
                'Снача́ла я ду́мал, что э́то Ба́рсик.'
              ),
              pick(
                'Xatni ayol yozganini qayerdan bildi?',
                ['Xatda ismi bor edi', 'Lena aytdi', "«Была» so'zidan"],
                2,
                '«Я была́ голо́дная»: erkak «был» deb yozardi.'
              ),
              pick(
                'Ira nega kechki ovqat yemagan?',
                ['Kasal edi', "Pulini yo'qotgan edi", 'Kech qolgan edi'],
                1,
                'И́ра потеря́ла де́ньги, поэ́тому не у́жинала.'
              ),
              pick(
                'Pulni kim topdi?',
                ['Dima', 'Rustam aka', 'Sardor'],
                0,
                'К сча́стью, Ди́ма нашёл де́ньги.'
              ),
              pick(
                "Kun Jasurga qanday o'tdi?",
                ['Zerikarli', 'Oson', 'Qiyin, lekin qiziq'],
                2,
                'Мне бы́ло тру́дно, но о́чень интере́сно.'
              ),
            ],
          },
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            [
              "Kecha maza bo'ldi!",
              'Вчера́ бы́ло ве́село!',
              {
                extra: 'был',
                also: [
                  'Бы́ло вчера́ ве́село!',
                  'Ве́село бы́ло вчера́!',
                  'Бы́ло ве́село вчера́!',
                  'Вчера́ ве́село бы́ло!',
                ],
              },
            ],
            [
              'Menga qiyin edi.',
              'Мне бы́ло тру́дно.',
              { extra: 'я', also: ['Тру́дно мне бы́ло.', 'Мне тру́дно бы́ло.', 'Бы́ло мне тру́дно.'] },
            ],
            [
              "Yana kalitni unutdingmi? (o'g'il bolaga)",
              'Ты опя́ть забы́л ключ?',
              {
                extra: 'забы́ла',
                also: [
                  'Ты ключ опя́ть забы́л?',
                  'Опя́ть ты забы́л ключ?',
                  'Опя́ть ты ключ забы́л?',
                  'Опя́ть забы́л ты ключ?',
                ],
              },
            ],
            ['Nihoyat uydaman!', 'Наконе́ц я до́ма!', { extra: 'дом', also: ['Я наконе́ц до́ма!'] }],
            [
              'Avval qiyin edi, hozir oson.',
              'Снача́ла бы́ло тру́дно, а сейча́с легко́.',
              { extra: 'тру́дный', also: ['Бы́ло снача́ла тру́дно, а сейча́с легко́.'] },
            ],
          ]),
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick(
                '«ску́чно» — bu…',
                ['qiziqarli', 'zerikarli', 'quvnoq'],
                1,
                'ску́чно ("skushna") — zerikarli.'
              ),
              pick(
                '«легко́» ning aksi:',
                ['тру́дно', 'ве́село', 'стра́нно'],
                0,
                'легко́ — oson, тру́дно — qiyin.'
              ),
              typed('Вчера́ … интере́сно. (быть)', 'бы́ло', 'Umumiy baho → бы́ло.'),
              pick('Кни́га … интере́сная.', ['был', 'была́', 'бы́ло'], 1, 'кни́га — она́ → была́.'),
              pick(
                'Nimani eshitdingiz?',
                ['Мне тру́дно.', 'Мне ску́чно.', 'Мне ве́село.'],
                0,
                'Menga qiyin.',
                'Мне тру́дно.'
              ),
              pick('"To\'satdan"', ['вдруг', 'опя́ть', 'наконе́ц'], 0, "вдруг — to'satdan."),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 7,
          data: {
            copy: [
              phrase('интере́сно', 'qiziqarli'),
              phrase('ску́чно', 'zerikarli'),
              phrase('тру́дно', 'qiyin'),
              phrase('легко́', 'oson'),
              phrase('вдруг', "to'satdan"),
              phrase('наконе́ц', 'nihoyat'),
            ],
            dictation: [
              phrase('Бы́ло о́чень интере́сно.', "Juda qiziq bo'ldi."),
              phrase('Мне бы́ло ску́чно.', 'Zerikdim.'),
              phrase('Наконе́ц выходно́й!', 'Nihoyat dam olish kuni!'),
            ],
            own: {
              task: "Kundaligingizning birinchi sahifasi: kecha qayerda edingiz, avval va keyin nima qildingiz, qanday o'tdi va nega? 6–7 gap. Keyin har bir fe'l tagiga chizing: oxiri jinsingizga mosmi?",
              sample:
                'Вчера́ я был на рабо́те. У́тром я за́втракал и чита́л. Снача́ла бы́ло ску́чно. По́сле рабо́ты мы бы́ли в кафе́ и пи́ли ко́фе. Бы́ло ве́село, потому́ что мы говори́ли по-ру́сски!',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: kunimga baho beraman; ruscha kundalik o'qiyman va yozaman.

**Maslahat:** endi har kuni daftarga ikki-uch gap yozib boring. Bir haftadan keyin birinchi sahifani qayta o'qing.

**Ertaga:** yengil kun. Maks va Yuliya o'tgan haftasini aytib berishadi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-9-kundalik',
      title: 'Dam: sekin ruscha kundaliklar',
      summary:
        "Yangi so'z yo'q. O'tgan hafta haqida jonli suhbat, tong tartibi va Barsikning o'z kundaligi.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: 1–9-haftalar',
          minutes: 5,
          core: true,
          data: {
            questions: [
              typed('Она́ … му́зыку. (слу́шать, kecha)', 'слу́шала', 'она́ → -ла.'),
              typed('Я … в семь. (просыпа́ться, hozir)', 'просыпа́юсь', 'я → -юсь.'),
              pick('… маши́на (Lenaning mashinasi)', ['её', 'его́', 'мой'], 0, 'её — uning (ayol).'),
              typed('Да́йте, пожа́луйста, … . (вода́)', 'во́ду', 'nimani? → -у.'),
              pick('Мы бы́ли … .', ['на рабо́те', 'на рабо́та', 'на рабо́ту'], 0, 'qayerda? → -е.'),
              pick(
                '«запрещено́» — bu…',
                ['bepul', 'taqiqlanadi', 'ochiq'],
                1,
                'запрещено́ — taqiqlanadi.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Я забы́л но́мер.', 'Я зна́ю но́мер.', 'Я забы́ла но́мер.'],
                2,
                'Raqamni unutdim. (ayol)',
                'Я забы́ла но́мер.'
              ),
            ],
          },
        },
        {
          type: 'video',
          title: '«Что ты делала на прошлой неделе?»',
          minutes: 8,
          core: true,
          url: 'https://www.youtube.com/watch?v=OF2jMnSDUeU',
          sourceName: 'Russian With Max',
          body: `Maks va Yuliya o'tgan haftasi haqida gaplashadi. **-л** va **-ла** ni jonli suhbatda eshitasiz: **я гуля́ла, я гото́вила, я рабо́тал**. Boshida qisqa inglizcha kirish bor.

Yordamchi so'zlar: **борщ** — borsh; **байда́рка** — baydarka (qayiq); **парк роз** — gulzor bog'; **понра́вился** — yoqdi.

**Vazifa.** 3-daqiqagacha diqqat bilan tinglang (keyin tezlashadi). Yuliya nima pishirdi? Maks nima sotib oldi? Pastda savollar bor.`,
        },
        {
          type: 'video',
          title: 'Har kungi tong, sekin va rasm bilan',
          minutes: 7,
          url: 'https://www.youtube.com/watch?v=gHCvEKxeXvk',
          sourceName: 'Comprehensible Russian',
          body: `3-kundagi fe'llarning hammasi: **просыпа́юсь, чи́щу зу́бы, одева́юсь, за́втракаю, возвраща́юсь**.

Yordamchi so'zlar: **принима́ю душ** — dush qabul qilaman; **кра́шусь** — pardoz qilaman; **де́тский сад** — bog'cha.

**Vazifa.** U soat nechada uyg'onadi va soat nechada nonushta qiladi? Vaqtlarni yozib oling.`,
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi: Barsikning kundaligi',
          minutes: 3,
          core: true,
          body: "O'qing, tinglang, keyin tarjimani oching. Barsik hozir qayerda bo'lishi mumkin?",
          data: {
            hide: 'uz',
            words: [
              word(
                'Я — Ба́рсик. Я кот, и у меня́ был прекра́сный день.',
                "Men Barsikman. Men mushukman, ajoyib kunim bo'ldi."
              ),
              word('Но́чью я ел мя́со. Бы́ло о́чень вку́сно!', "Kechasi go'sht yedim. Juda mazali edi!"),
              word(
                'У́тром я спал на дива́не. По́сле обе́да я опя́ть спал.',
                'Ertalab divanda uxladim. Tushdan keyin yana uxladim.'
              ),
              word(
                'Мне бы́ло ску́чно, поэ́тому я гуля́л на у́лице.',
                "Zerikdim, shuning uchun ko'chada sayr qildim."
              ),
              word(
                'Вдруг я ви́жу: больша́я маши́на! А там — ры́ба!',
                "To'satdan qarasam: katta mashina! Ichida esa — baliq!"
              ),
              word('Дверь была́ откры́та. А пото́м… она́ закры́та!', 'Eshik ochiq edi. Keyin… yopiq!'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tushundingizmi?',
          minutes: 2,
          body: 'Birinchi ikki savol — Maks va Yuliya videosidan, qolgani hikoyadan.',
          data: {
            questions: [
              pick('Yuliya nima pishirdi?', ['borsh', 'osh', 'baliq'], 0, 'борщ — borsh.'),
              pick(
                'Maks nima sotib oldi?',
                ['mashina', 'kichik qayiq', 'telefon'],
                1,
                'байда́рка — baydarka, kichik qayiq.'
              ),
              pick(
                "Barsik nega ko'chaga chiqdi?",
                ['Och edi', 'Zerikdi', 'Uni haydashdi'],
                1,
                'Мне бы́ло ску́чно, поэ́тому я гуля́л.'
              ),
              pick(
                'Barsik hozir qayerda?',
                ['divanda', 'oshxonada', 'yopiq mashinada'],
                2,
                'Дверь была́ откры́та. А пото́м… она́ закры́та!'
              ),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 3,
          data: {
            dictation: [
              phrase('Но́чью я ел мя́со.', "Kechasi go'sht yedim. (erkak)"),
              phrase('Мне бы́ло ску́чно.', 'Zerikdim.'),
              phrase('Дверь была́ откры́та.', 'Eshik ochiq edi.'),
            ],
            own: {
              task: "Mushuk, it yoki boshqa hayvon nomidan kundalik yozing: u kecha nima qildi? Uchta gap, kulgili bo'lsin.",
              sample: 'Я кот. Вчера́ я спал на столе́ и ел ры́бу. Бы́ло прекра́сно!',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Rolda gapirish: osh ishi',
          minutes: 2,
          body: `4-kunni ochib, 44-epizodda «Rolda gapirish» ni bosing.

1. Avval **Ira** bo'ling: uyaladi, lekin rostini aytadi.
2. Keyin **Jasur** bo'ling: haqiqiy tergovchi. Bu safar faqat o'zbekchasiga qarang.
3. Oxirida o'zingiz so'roq bering: kecha kechasi qayerda edingiz va nima qildingiz?`,
        },
        {
          type: 'words',
          title: "Ikkinchi to'lqin: 2-hafta",
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Как тебя́ зову́т?', 'Isming nima?'),
              word('Отку́да вы, Ви́ктор?', 'Qayerdansiz, Viktor?'),
              word('Я то́же из Узбекиста́на.', "Men ham O'zbekistondanman."),
              word('Ви́ктор, кто вы по профе́ссии?', 'Viktor, kasbingiz nima?'),
              word('Как дела́? Так себе́. Нет ко́фе.', "Ishlar qalay? O'rtacha. Qahva yo'q."),
              word('Извини́те, пять и́ли де́вять?', "Kechirasiz, beshmi yoki to'qqiz?"),
            ],
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-9',
      title: '9-nazorat va missiya: kechagi kun',
      summary:
        "15 savolli test. Keyin missiya: dam olish kuningiz yoki o'tgan smenangiz haqida gapirasiz.",
      items: [
        {
          type: 'quiz',
          title: '9-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Xato qilsangiz, natija tagida qaysi kunni takrorlash kerakligi chiqadi.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              typed('Ле́на … до́ма. (быть)', 'была́', 'она́ → была́ (1-kun).'),
              typed('Где вы … вчера́? (быть)', 'бы́ли', 'вы → бы́ли (1-kun).'),
              pick(
                '«неда́вно» — bu…',
                ['yaqinda', 'ancha oldin', 'ilgari'],
                0,
                'неда́вно — yaqinda (1-kun).'
              ),
              typed('Вчера́ он … . (рабо́тать)', 'рабо́тал', 'он → -л (2-kun).'),
              pick('Ба́бушка … в Кока́нде.', ['жил', 'жила́', 'жи́ли'], 1, 'она́ → жила́ (2-kun).'),
              pick(
                '«помога́ть» — bu…',
                ['kutmoq', 'yordam bermoq', 'unutmoq'],
                1,
                'помога́ть — yordam bermoq (2-kun).'
              ),
              typed('Я … в шесть. (встава́ть)', 'встаю́', 'я встаю́ (3-kun).'),
              typed('Она́ … . (одева́ться)', 'одева́ется', 'она́ → -ется (3-kun).'),
              typed(
                'Soat nechada qaytadi?',
                ['7:00', '07:00', '7', '7.00', '19:00', 'в семь часо́в', 'семь часо́в'],
                'Он возвраща́ется в семь часо́в (3-kun).',
                'Он возвраща́ется в семь часо́в.'
              ),
              pick(
                'Я уста́л, … отдыха́ю.',
                ['потому́ что', 'поэ́тому'],
                1,
                'Natija → поэ́тому (4-kun).'
              ),
              pick(
                '"Yo\'qotdim." (ayol)',
                ['Я потеря́л.', 'Я потеря́ла.', 'Я нашла́.'],
                1,
                '-ла (4-kun).'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Снача́ла чай.', 'Пото́м чай.', 'Опя́ть чай.'],
                0,
                'Avval choy (4-kun).',
                'Снача́ла чай.'
              ),
              typed('В кино́ … интере́сно. (быть)', 'бы́ло', 'Umumiy baho → бы́ло (5-kun).'),
              pick(
                '«наконе́ц» — bu…',
                ["to'satdan", 'nihoyat', 'yana'],
                1,
                'наконе́ц — nihoyat (5-kun).'
              ),
              pick(
                'Kim gapiryapti?',
                ['Erkak', 'Ayol', 'Bir necha kishi'],
                1,
                'Я ждала́ час — ayol (2-kun).',
                'Я ждала́ час.'
              ),
            ],
          },
        },
        // ---------------------------------------------- Kundalik hayot
        {
          type: 'words',
          title: "Missiya so'zlari: dam olish kuni",
          minutes: 4,
          goal: 'life',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('на выходны́х', 'dam olish kunlari', { hint: 'na vixadnix' }),
              word('в гостя́х', 'mehmonda', { hint: 'v gastyax', example: 'Мы бы́ли в гостя́х.' }),
              word('на приро́де', "tabiat qo'ynida", { hint: 'na prirodi' }),
              word('фильм', 'film', { hint: 'film' }),
              word('друзья́', "do'stlar", { hint: 'druzya' }),
              word('танцева́ть', 'raqsga tushmoq', { hint: 'tantsivat' }),
              word('фотографи́ровать', 'suratga olmoq', { hint: 'fatagrafiravat' }),
              word('Как прошли́ выходны́е?', "Dam olish kunlari qanday o'tdi?", {
                hint: 'kak prashli vixadniye',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: "Namuna: dam olish kunlari qanday o'tdi?",
          minutes: 4,
          goal: 'life',
          body: "Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting. Erkak bo'lsangiz, -ла o'rniga -л deng.",
          data: {
            scenes: [
              {
                title: 'Dushanba, tushlikda',
                lines: [
                  line(
                    'dima',
                    'Приве́т! Как прошли́ выходны́е?',
                    "Salom! Dam olish kunlari qanday o'tdi?",
                    "Do'st"
                  ),
                  line(
                    'madina',
                    'Отли́чно! В суббо́ту мы бы́ли на приро́де.',
                    "Zo'r! Shanba kuni tabiat qo'ynida edik.",
                    'Siz'
                  ),
                  line('dima', 'Интере́сно! А что вы де́лали?', 'Qiziq! Nima qildingiz?', "Do'st"),
                  line(
                    'madina',
                    'Снача́ла гото́вили шашлы́к, пото́м танцева́ли!',
                    'Avval shashlik pishirdik, keyin raqsga tushdik!',
                    'Siz'
                  ),
                  line('dima', 'А в воскресе́нье?', 'Yakshanba-chi?', "Do'st"),
                  line(
                    'madina',
                    'Я уста́ла, поэ́тому весь день была́ до́ма. А ты?',
                    "Charchadim, shuning uchun kun bo'yi uyda bo'ldim. Sen-chi?",
                    'Siz'
                  ),
                  line(
                    'dima',
                    'А я рабо́тал. Бы́ло ску́чно!',
                    "Men esa ishladim. Zerikarli bo'ldi!",
                    "Do'st"
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Suhbatni davom ettiring',
          minutes: 3,
          goal: 'life',
          data: {
            questions: [
              pick(
                '— Как прошли́ выходны́е? — …',
                ['Отли́чно! Мы бы́ли в гостя́х.', 'В понеде́льник.', 'Я рабо́таю.'],
                0,
                "Baho + qayerda bo'lganingiz."
              ),
              typed('Мы … весь ве́чер. (танцева́ть)', 'танцева́ли', 'мы → -ли.'),
              pick(
                "Do'stingiz gapiryapti. Qiziqish bildiring:",
                ['Интере́сно! А пото́м?', 'Э́то пло́хо.', 'До свида́ния!'],
                0,
                '«А пото́м?» suhbatni davom ettiradi.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Мы бы́ли в гостя́х.', 'Го́сти бы́ли у нас.', 'Мы бы́ли на приро́де.'],
                0,
                'Mehmonda edik.',
                'Мы бы́ли в гостя́х.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: dam olish kunim',
          minutes: 6,
          goal: 'life',
          body: `Do'stingiz so'rayapti: «Как прошли́ выходны́е?» O'zbekcha rejaga qarab **ruscha ayting** va ovozingizni yozing. Voqealar o'zingizniki bo'lsin. Namunada ayol gapiradi: erkak bo'lsangiz, **-ла** o'rniga **-л** deng.

**O'zingizni baholang**, har biriga 1 ball:

- Fe'llar jinsga mos.
- «Снача́ла» va «пото́м» bor.
- Sabab bor: «потому́ что» yoki «поэ́тому».
- «Бы́ло…» bilan baho berdim.
- 5 soniyadan uzoq to'xtamadim.`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word(
                'Отли́чно! В суббо́ту мы бы́ли в гостя́х.',
                "1. Baho bering va qayerda bo'lganingizni ayting",
                { voice: 'madina' }
              ),
              word(
                'Снача́ла мы гото́вили плов, пото́м пи́ли чай.',
                '2. Avval nima, keyin nima qildingiz',
                { voice: 'madina' }
              ),
              word('Там бы́ли мой брат и сестра́.', '3. U yerda kim bor edi', { voice: 'madina' }),
              word('Бы́ло ве́село, потому́ что мы танцева́ли.', "4. Qanday o'tdi va nega", {
                voice: 'madina',
              }),
              word(
                'В воскресе́нье я уста́ла, поэ́тому была́ до́ма.',
                '5. Ikkinchi kun: natijasi bilan',
                { voice: 'madina' }
              ),
              word(
                'А ты что де́лал? Интере́сно! А пото́м?',
                "6. Do'stingizdan so'rang va qiziqish bildiring",
                { voice: 'madina' }
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: haqiqiy suhbat',
          minutes: 4,
          goal: 'life',
          body: `Bu topshiriq ekrandan tashqarida bajariladi.

1. Ovozingizni ruscha biladigan do'stingizga yuboring yoki uni uyda bir kishiga aytib bering.
2. Unga bitta savol bering: «Что ты де́лал / де́лала вчера́?» Javobdan kamida bitta fe'lni ilib oling va yozing.
3. Javobga munosabat bildiring: «Интере́сно!», «Пра́вда?», «А пото́м?»
4. Sherik topilmasa, telefoningizdagi oxirgi uchta suratga qarang va har biriga bitta gap ayting: qayerda edingiz, nima qildingiz?`,
        },
        // ---------------------------------------------- Ish
        {
          type: 'words',
          title: "Missiya so'zlari: smena hisoboti",
          minutes: 4,
          goal: 'work',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('отчёт', 'hisobot', { hint: 'atchot' }),
              word('пробле́ма', 'muammo', { hint: 'prablema', example: 'Была́ пробле́ма.' }),
              word('слома́лся', 'buzildi (она́ слома́лась)', {
                hint: 'slamalsa',
                example: 'Лифт слома́лся.',
              }),
              word('клие́нт спра́шивал', "mijoz so'radi", { hint: 'kliyent sprashival' }),
              word('рабо́тало норма́льно', 'yaxshi ishladi', { hint: 'rabotala narmalna' }),
              word('принима́ть зака́зы', 'buyurtma qabul qilmoq', { hint: 'prinimat zakazi' }),
              word('Всё в поря́дке.', 'Hammasi joyida.', { hint: 'fsyo f paryatki' }),
              word('Как прошла́ сме́на?', "Smena qanday o'tdi?", { hint: 'kak prashla smyena' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: "Namuna: smena qanday o'tdi?",
          minutes: 4,
          goal: 'work',
          body: "Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting. Erkak bo'lsangiz, -ла o'rniga -л deng.",
          data: {
            scenes: [
              {
                title: 'Ertalab, boshliq oldida',
                lines: [
                  line(
                    'viktor',
                    'До́брое у́тро! Как прошла́ сме́на?',
                    "Xayrli tong! Smena qanday o'tdi?",
                    'Boshliq'
                  ),
                  line(
                    'madina',
                    'До́брое у́тро! Норма́льно. Но но́чью была́ пробле́ма.',
                    "Xayrli tong! Yaxshi. Lekin kechasi muammo bo'ldi.",
                    'Siz'
                  ),
                  line('viktor', 'Что случи́лось?', "Nima bo'ldi?", 'Boshliq'),
                  line(
                    'madina',
                    'Слома́лся лифт. Я звони́ла в два часа́, но ма́стер был за́нят.',
                    "Lift buzildi. Soat ikkida qo'ng'iroq qildim, lekin usta band edi.",
                    'Siz'
                  ),
                  line('viktor', 'А сейча́с?', 'Hozir-chi?', 'Boshliq'),
                  line(
                    'madina',
                    'Ма́стер уже́ здесь. А ещё я убира́ла зал и принима́ла зака́зы.',
                    "Usta endi shu yerda. Yana zalni yig'ishtirdim va buyurtma qabul qildim.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Отли́чно. Спаси́бо! Отдыха́йте!',
                    'Juda yaxshi. Rahmat! Dam oling!',
                    'Boshliq'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Boshliqqa nima deysiz?',
          minutes: 3,
          goal: 'work',
          data: {
            questions: [
              pick(
                "— Как прошла́ сме́на? (muammo yo'q)",
                ['Норма́льно, всё в поря́дке.', 'В де́вять часо́в.', 'Я нача́льник.'],
                0,
                'всё в поря́дке — hammasi joyida.'
              ),
              pick(
                'Маши́на … .',
                ['слома́лся', 'слома́лась', 'слома́лись'],
                1,
                'маши́на — она́ → слома́лась.'
              ),
              pick(
                'Kech qoldingiz. Sababini ayting:',
                [
                  'Извини́те, я опозда́л, потому́ что авто́бус слома́лся.',
                  'Я опозда́л, поэ́тому авто́бус.',
                  'Авто́бус хоро́ший.',
                ],
                0,
                'потому́ что + sabab.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Клие́нт ждал час.', 'Клие́нт спал час.', 'Клие́нт был здесь.'],
                0,
                'Mijoz bir soat kutdi.',
                'Клие́нт ждал час.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: smena hisoboti',
          minutes: 6,
          goal: 'work',
          body: `Boshliq so'rayapti: «Как прошла́ сме́на?» O'zbekcha rejaga qarab **ruscha ayting** va ovozingizni yozing. Ishlar o'zingizniki bo'lsin. Namunada ayol gapiradi: erkak bo'lsangiz, **-ла** o'rniga **-л** deng.

**O'zingizni baholang**, har biriga 1 ball:

- Fe'llar jinsga mos.
- Vaqt aytildi.
- Muammo va yechim bor.
- «Вы» bilan gapirdim.
- 5 soniyadan uzoq to'xtamadim.`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word(
                'До́брое у́тро! Сме́на начала́сь в де́вять часо́в.',
                '1. Salom bering, smena qachon boshlanganini ayting',
                { voice: 'madina' }
              ),
              word(
                'Снача́ла я убира́ла зал, пото́м принима́ла зака́зы.',
                '2. Avval nima, keyin nima qildingiz',
                { voice: 'madina' }
              ),
              word(
                'По́сле обе́да была́ пробле́ма: слома́лся лифт.',
                "3. Qachon va qanday muammo bo'ldi",
                { voice: 'madina' }
              ),
              word('Я звони́ла, но ма́стер был за́нят. Мы жда́ли час.', '4. Siz nima qildingiz', {
                voice: 'madina',
              }),
              word('Сейча́с всё в поря́дке.', '5. Hozirgi holat', { voice: 'madina' }),
              word('Я уста́ла, но сме́на прошла́ норма́льно. До свида́ния!', '6. Xulosa va xayrlashuv', {
                voice: 'madina',
              }),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: haqiqiy hisobot',
          minutes: 4,
          goal: 'work',
          body: `Bu topshiriq ekrandan tashqarida bajariladi.

1. Bugungi yoki kechagi ish kuningizdan 6 ta fe'l yozing, faqat o'tgan zamonda.
2. Hamkasbingiz yoki oila a'zongiz boshliq bo'lsin. U so'raydi: «Как прошла́ сме́на?», «Что случи́лось?»
3. Hisobotni 4 qatorli xabarga aylantiring. Boshi: «Здра́вствуйте! Отчёт. …»
4. Ishda bitta iborani haqiqatan ishlating: «Всё в поря́дке».`,
        },
        {
          type: 'notebook',
          title: 'Yozish: ilgari va hozir',
          minutes: 5,
          data: {
            dictation: [
              phrase('Где вы бы́ли вчера́?', 'Kecha qayerda edingiz?'),
              phrase(
                'Я уста́ла, поэ́тому отдыха́ю.',
                'Charchadim, shuning uchun dam olyapman. (ayol)'
              ),
              phrase('Наконе́ц мы нашли́ ключ!', 'Nihoyat kalitni topdik!'),
            ],
            own: {
              task: '«Ра́ньше я…, а сейча́с я…»: uchta gap yozing. Ilgari nima qilmas edingiz, hozir nima qilasiz?',
              sample:
                'Ра́ньше я не говори́л по-ру́сски, а сейча́с немно́го говорю́. Ра́ньше я встава́л по́здно, а сейча́с встаю́ в шесть. Ра́ньше бы́ло тру́дно, а сейча́с интере́сно!',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Hafta yakuni',
          minutes: 2,
          body: `**Bu hafta siz:**

- o'tgan zamonda gapira olasiz: 4 ta qo'shimcha, yuzlab fe'l;
- kun tartibingizni aytasiz;
- voqeani tartib va sababi bilan so'zlaysiz;
- 120 so'zli ruscha kundalikni o'qidingiz.

**Endi ikki zamon sizniki:** Сейча́с я рабо́та**ю**. Вчера́ я рабо́та**л** / рабо́та**ла**.

**Keyingi hafta:** Barsik baliq tashiydigan mashinada yopilib qoldi! Butun shahar bo'ylab qidiruv: avtobus, metro, taksi. «Куда́ вы идёте?» — harakat fe'llari va yo'l so'rash.`,
        },
      ],
    },
  ],
};
