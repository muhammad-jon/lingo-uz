import type { CourseContent } from '../../src/server/content/format';

import { drill } from './drill';
import { build } from './build';
import { picture } from './pictures';
import { line, pick, word, typed, phrase } from './helpers';

// ----------------------------------------------------------------------

const SELF_TEST =
  "O'zbekchasini o'qing → **ovoz chiqarib** ruschasini ayting → keyin javobni ochib, tinglang.";
const BUILD = "So'zlarni to'g'ri tartibda bosing. Diqqat: ortiqcha so'z ham bor.";

export const week13: CourseContent['modules'][number] = {
  slug: 'h13-sogliq',
  title: "13-hafta. Sog'liq: shifokor va dorixona",
  description:
    "55 so'z va ibora: «У меня́ боли́т…», «Откро́йте рот», dorixona, «я бу́ду лежа́ть». Jasur betob, butun xostel uni davolaydi. Bu til darsi, tibbiy maslahat emas.",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'qayerim-ogriyapti',
      title: '«У меня болит голова»',
      summary:
        "Jasur betob, har kim o'zicha davolamoqchi. Qayeringiz og'riyotganini va haroratni aytishni o'rganasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 12-hafta',
          minutes: 4,
          data: {
            questions: [
              typed('Я звоню́ … . (сестра́)', 'сестре́', 'kimga → -е.'),
              pick('Мне … врач.', ['ну́жен', 'нужна́'], 0, 'врач — он.'),
              typed('Я не … говори́ть. (мочь)', 'могу́', 'я могу́.'),
              pick(
                '«К сожале́нию» — bu…',
                ['Jon deb', 'Afsuski', 'Arzimaydi'],
                1,
                'К сожале́нию — afsuski.'
              ),
              typed('Мне на́до к … . (врач)', 'врачу́', 'к + кому́ → +у.'),
              pick(
                'Nimani eshitdingiz?',
                ['Вам помо́чь?', 'Вам позвони́ть?', 'Вам ну́жно?'],
                0,
                'Yordam beraymi?',
                'Вам помо́чь?'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '61-epizod: «Апчхи!»',
          minutes: 8,
          core: true,
          body: `23-may, shanba. Jasur o'rnidan turolmayapti. Eshik oldida navbat: hamma davolamoqchi.

**Yordamchi so'zlar** (yodlash shart emas): **гра́дусник** — termometr; **ба́бушка говори́ла** — buvim aytardi; **мёд** — asal; **бе́дный** — bechora.

*Bu hafta — til darsi, tibbiy maslahat emas. Betob bo'lsangiz, shifokorga murojaat qiling. O'zbekistonda tez yordam: 103.*`,
          data: {
            scenes: [
              {
                title: '1-sahna. Dimaning davosi',
                lines: [
                  line('dima', 'Жасу́р, что случи́лось?', "Jasur, nima bo'ldi?"),
                  line(
                    'jasur',
                    'У меня́ боли́т голова́. И го́рло боли́т…',
                    "Boshim og'riyapti. Tomog'im ham og'riyapti…"
                  ),
                  line(
                    'dima',
                    'Вот лук! Моя́ ба́бушка говори́ла: лук — э́то здоро́вье!',
                    "Mana piyoz! Buvim aytardi: piyoz — bu sog'liq!"
                  ),
                  line(
                    'jasur',
                    'Ди́ма… Тепе́рь у меня́ боля́т глаза́.',
                    "Dima… Endi ko'zlarim ham og'riyapti."
                  ),
                  line(
                    'anna',
                    'Бе́дный Жасу́р! Вот чай и мёд. А Ба́рсик — на живо́т, он тёплый!',
                    'Bechora Jasur! Mana choy va asal. Barsik esa — qoringa, u iliq!'
                  ),
                ],
              },
              {
                title: '2-sahna. Nilufar keldi',
                lines: [
                  line(
                    'nilufar',
                    'Так! Кот, лук и чай — до свида́ния! Жасу́р, температу́ра есть?',
                    "Xo'sh! Mushuk, piyoz va choy — xayr! Jasur, haroratingiz bormi?"
                  ),
                  line('jasur', 'Не зна́ю. Мне хо́лодно.', 'Bilmayman. Sovqotyapman.'),
                  line(
                    'nilufar',
                    'Вот гра́дусник. Ка́шель есть? У́хо не боли́т?',
                    "Mana termometr. Yo'tal bormi? Qulog'ingiz og'rimayaptimi?"
                  ),
                  line(
                    'jasur',
                    'Ка́шель есть. У́хо не боли́т. Спина́ боли́т.',
                    "Yo'tal bor. Quloq og'rimayapti. Belim og'riyapti."
                  ),
                  line(
                    'nilufar',
                    'Три́дцать во́семь и пять! Ты никуда́ не идёшь!',
                    "O'ttiz sakkiz yarim! Hech qayerga bormaysan!"
                  ),
                  line('jasur', 'Но гру́ппа! Пя́тое ию́ня!', 'Lekin guruh! Beshinchi iyun!'),
                ],
              },
            ],
            choice: pick(
              "Shifokor so'radi: «Что у вас боли́т?» Tomog'ingiz og'riyapti:",
              ['Я боли́т го́рло.', 'У меня́ боли́т го́рло.', 'Мне го́рло.'],
              1,
              "У меня́ боли́т + a'zo."
            ),
            after:
              "Nilufar tibbiyot kollejida o'qiydi va nihoyat haqiqiy bemor topdi! U oq xalatini kiydi, ko'zlari chaqnadi: «Откройте рот!» Dima qo'rqib ketib, og'zini ochdi.",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: tana",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('голова́', 'bosh', { hint: 'galava', example: 'Голова́ боли́т.' }),
              word('го́рло', 'tomoq', { hint: 'gorla', example: 'У меня́ боли́т го́рло.' }),
              word('живо́т', 'qorin', { hint: 'jivot', example: 'Живо́т не боли́т.' }),
              word('спина́', 'bel, orqa', { hint: 'spina', example: 'Спина́ боли́т по́сле рабо́ты.' }),
              word('рука́', "qo'l", { hint: 'ruka', example: "ру́ки — qo'llar" }),
              word('нога́', 'oyoq', { hint: 'naga', example: 'но́ги — oyoqlar' }),
              word('глаз', "ko'z", { hint: 'glas', example: "глаза́ — ko'zlar" }),
              word('у́хо', 'quloq', { hint: 'uxa', example: 'у́ши — quloqlar' }),
              word('температу́ра', 'harorat, isitma', {
                hint: 'timpiratura',
                example: 'У неё температу́ра.',
              }),
              word('ка́шель', "yo'tal", { hint: 'kashel', example: 'У меня́ ка́шель.' }),
              word('боли́т, боля́т', "og'riyapti (bitta, ko'p)", {
                hint: 'balit, balyat',
                example: 'Но́ги боля́т.',
              }),
            ],
          },
        },
        {
          type: 'grammar',
          title: "У меня́ боли́т…: og'riq qolipi",
          minutes: 6,
          body: `O'zbekchada "bosh**im** og'riyapti". Ruschada qolip boshqacha: "**menda** bosh og'riyapti".

**У + kim + боли́т + a'zo:**

| Kimda | Bitta | Ko'p |
|---|---|---|
| у меня́ | боли́т голова́ | боля́т глаза́ |
| у вас | боли́т спина́ | боля́т но́ги |
| у него́ | боли́т рука́ | боля́т у́ши |
| у неё | боли́т зуб | боля́т зу́бы |

A'zo — ega, shuning uchun **o'zgarmaydi**: голова́ (го́лову emas). «Мой» ham kerak emas: "у меня́ боли́т **моя́** голова́" deyilmaydi.

**Bola yoki do'st haqida:** у бра́т**а** боли́т…, у ма́м**ы** боли́т… (11-hafta).

**Kasallik otlari — «есть» siz:**

- У меня́ **ка́шель**. — Yo'talyapman.
- У меня́ **температу́ра**. — Isitmam bor.

**O'tgan zamon:** голова́ боле́л**а**, го́рло боле́л**о**, живо́т боле́л.

> **Мне пло́хо** — ahvolim yomon. **Мне хо́лодно** — sovqotyapman. Yana o'sha «мне»!`,
          data: {
            hide: 'ru',
            words: [
              word('Что у вас боли́т?', "Qayeringiz og'riyapti?"),
              word('У меня́ боли́т живо́т.', "Qornim og'riyapti."),
              word('У него́ боля́т но́ги.', "Uning oyoqlari og'riyapti."),
              word('У сы́на температу́ра.', "O'g'limning isitmasi bor."),
              word('Вчера́ у меня́ боле́ла голова́.', "Kecha boshim og'ridi."),
              word('Мне пло́хо.', 'Ahvolim yomon.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Боли́т yoki боля́т?',
          minutes: 5,
          data: {
            questions: [
              pick('У меня́ … спина́.', ['боли́т', 'боля́т'], 0, 'bitta → боли́т.'),
              pick('У ба́бушки … но́ги.', ['боли́т', 'боля́т'], 1, "ko'p → боля́т."),
              pick('… боли́т го́рло.', ['Я', 'Мне', 'У меня́'], 2, 'У меня́ боли́т…'),
              typed('У … боли́т зуб. (брат)', 'бра́та', 'у + -а (11-hafta).'),
              pick('У меня́ боли́т … .', ['го́лову', 'голова́'], 1, "A'zo — ega, o'zgarmaydi."),
              typed('Вчера́ у неё … голова́. (боле́ть)', 'боле́ла', 'голова́ — она́ → -ла.'),
            ],
          },
        },
        {
          type: 'drill',
          title: "Quloq mashqi: bittami yoki ko'pmi?",
          minutes: 2,
          body: `Ko'plikda urg'u boshiga ko'chadi: **рука́ → ру́ки, нога́ → но́ги, голова́ → го́ловы**. «Глаз» da esa aksincha: **глаз → глаза́**.

Urg'usiz «о» — "a": голова́ — "galava".`,
          data: drill('рука́ ру́ки нога́ но́ги глаз глаза́ боли́т боля́т', [
            ['Голова́ боли́т.', 'боли́т боля́т', 'боли́т'],
            ['Глаза́ боля́т.', 'боли́т боля́т', 'боля́т'],
            ['Э́то моя́ рука́.', 'рука́ ру́ки', 'рука́'],
            ['Но́ги боля́т.', 'нога́ но́ги', 'но́ги'],
            ['глаз', 'глаз глаза́', 'глаз'],
            ['У́ши не боля́т.', 'у́хо у́ши', 'у́ши'],
            ['голова́', 'голова́ го́ловы', 'голова́'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            [
              "Tomog'im og'riyapti.",
              'У меня́ боли́т го́рло.',
              {
                extra: 'боля́т',
                also: [
                  'Го́рло у меня́ боли́т.',
                  'У меня́ го́рло боли́т.',
                  'Го́рло боли́т у меня́.',
                  'Боли́т у меня́ го́рло.',
                ],
              },
            ],
            [
              "Uning oyoqlari og'riyapti. (erkak)",
              'У него́ боля́т но́ги.',
              {
                extra: 'боли́т',
                also: ['У него́ но́ги боля́т.', 'Но́ги у него́ боля́т.', 'Но́ги боля́т у него́.'],
              },
            ],
            [
              "Qayeringiz og'riyapti?",
              'Что у вас боли́т?',
              { extra: 'вы', also: ['У вас что боли́т?', 'Что боли́т у вас?'] },
            ],
            [
              "Kecha boshim og'ridi.",
              'Вчера́ у меня́ боле́ла голова́.',
              {
                extra: 'боли́т',
                also: [
                  'У меня́ вчера́ боле́ла голова́.',
                  'Вчера́ боле́ла у меня́ голова́.',
                  'У меня́ боле́ла голова́ вчера́.',
                  'Вчера́ у меня́ голова́ боле́ла.',
                  'У меня́ вчера́ голова́ боле́ла.',
                  'У меня́ голова́ вчера́ боле́ла.',
                  'У меня́ голова́ боле́ла вчера́.',
                  'Вчера́ голова́ у меня́ боле́ла.',
                  'Голова́ у меня́ боле́ла вчера́.',
                  'Голова́ у меня́ вчера́ боле́ла.',
                ],
              },
            ],
            ['Ahvolim yomon.', 'Мне пло́хо.', { extra: 'я', also: ['Пло́хо мне.'] }],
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
                  "Uning qayeri og'riyapti?",
                  ['спина́', 'живо́т', 'го́рло'],
                  1,
                  'живо́т — qorin.'
                ),
                image: picture('zhivot'),
              },
              pick('У него́ … у́ши.', ['боли́т', 'боля́т'], 1, "у́ши — ko'plik."),
              pick(
                'Nimani eshitdingiz?',
                ['У меня́ боли́т рука́.', 'У меня́ боли́т нога́.', 'У меня́ боля́т ру́ки.'],
                0,
                "Qo'lim og'riyapti.",
                'У меня́ боли́т рука́.'
              ),
              pick('«ка́шель» — bu…', ["yo'tal", 'isitma', 'quloq'], 0, "ка́шель — yo'tal."),
              typed(
                'Harorat? (masalan: 36,6)',
                ['38,5', '38.5', '38 5', 'три́дцать во́семь и пять'],
                '38,5.',
                'Температу́ра три́дцать во́семь и пять.'
              ),
              pick(
                '"Ahvolim yomon"',
                ['Я плохо́й.', 'Мне пло́хо.', 'Я пло́хо.'],
                1,
                'Мне пло́хо. («Я плохо́й» — men yomon odamman!)'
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
              phrase('голова́', 'bosh'),
              phrase('го́рло', 'tomoq'),
              phrase('живо́т', 'qorin'),
              phrase('спина́', 'bel, orqa'),
              phrase('рука́, нога́', "qo'l, oyoq"),
              phrase('ка́шель', "yo'tal"),
            ],
            dictation: [
              phrase('У меня́ боли́т голова́.', "Boshim og'riyapti."),
              phrase('У неё боля́т глаза́.', "Uning ko'zlari og'riyapti. (ayol)"),
              phrase('У вас есть температу́ра?', 'Isitmangiz bormi?'),
            ],
            own: {
              task: "Odam rasmini chizing va tana a'zolarini ruscha yozib chiqing. Tagiga uchta gap: uning nimasi og'riyapti, nimasi og'rimayapti?",
              sample: 'У него́ боли́т го́рло и боля́т у́ши. У него́ температу́ра. Живо́т не боли́т.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: qayerim og'riyotganini va haroratimni aytaman.

**Ertaga:** «Откройте рот! Не дышите!» Nilufar buyruq beradi. Jasurdan tashqari hamma bajaradi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'buyruq-va-korsatma',
      title: '«Скажите», «покажите»: buyruq',
      summary:
        "«Скажи́» va «скажи́те»: buyruq shaklini o'zingiz topasiz. Shifokor va boshliqning ko'rsatmasini tushunasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 4,
          data: {
            questions: [
              pick('У вас … глаза́?', ['боли́т', 'боля́т'], 1, "глаза́ — ko'plik."),
              pick('«спина́» — bu…', ['bel', "qo'l", 'oyoq'], 0, 'спина́ — bel, orqa.'),
              typed('У … температу́ра. (сестра́)', 'сестры́', 'у + -ы.'),
              typed('… нра́вится чай. (она́)', 'ей', 'она́ → ей.'),
              pick('Вы не … помо́чь?', ['могу́ бы', 'могли́ бы'], 1, 'Вы не могли́ бы…?'),
              pick(
                'Nimani eshitdingiz?',
                ['У неё ка́шель.', 'У него́ ка́шель.', 'У меня́ ка́шель.'],
                1,
                "U (erkak) yo'talyapti.",
                'У него́ ка́шель.'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: "O'zingiz toping: bitta fe'l, ikki buyruq",
          minutes: 4,
          body: `Qatorlarni solishtiring:

- они́ чита́**ют** → чита́**й**! чита́**йте**!
- они́ рабо́та**ют** → рабо́та**й**! рабо́та**йте**!
- они́ говор**я́т** → говор**и́**! говор**и́те**!
- они́ смо́тр**ят** → смотр**и́**! смотр**и́те**!`,
          data: {
            questions: [
              pick(
                "«-те» qachon qo'shiladi?",
                ["Do'stga (ты)", "Notanishga yoki ko'pchilikka (вы)", 'Hech qachon'],
                1,
                'вы → -те. Xuddi o\'zbekcha "-ing".'
              ),
              pick(
                "Qo'shimchadan oldin unli bo'lsa (чита́-ют)…",
                ['-й', '-и'],
                0,
                'unli + й: чита́й.'
              ),
              pick("Undosh bo'lsa (говор-я́т)…", ['-й', '-и'], 1, 'undosh + и: говори́.'),
              typed('слу́шают → вы: … !', 'слу́шайте', 'unli → -йте.'),
              typed('пи́шут → вы: … !', 'пиши́те', 'undosh → -ите.'),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Buyruq: -й(те), -и(те)',
          minutes: 6,
          core: true,
          body: `Siz buyruqlarni 1-haftadan beri bilasiz: «извини́те», «да́йте», «повтори́те». Endi qoidasi:

| Они́… | Ты | Вы |
|---|---|---|
| чита́-ют | чита́**й** | чита́**йте** |
| откро́-ют | откро́**й** | откро́**йте** |
| ска́ж-ут | скаж**и́** | скаж**и́те** |
| пока́ж-ут | покаж**и́** | покаж**и́те** |
| возьм-у́т | возьм**и́** | возьм**и́те** |

**-ся li fe'llar:** «вы» da oxiri **-сь**: сади́те**сь** (o'tiring), ложи́те**сь** (yoting), распиши́те**сь**.

**"Qilma": не + buyruq**

- **Не** дыши́те! — Nafas olmang!
- **Не** дви́гайтесь! — Qimirlamang!
- **Не** кури́те! — Chekmang!

**Muloyim qilish:** buyruqqa **пожа́луйста** qo'shing. «Сади́тесь, пожа́луйста» — odobli taklif.

> Shifokor "Откро́йте рот!" desa — bu qo'pollik emas, oddiy ish tili. Lekin siz unga «ты» bilan buyruq bermang.`,
          data: {
            hide: 'ru',
            words: [
              word('Скажи́те, пожа́луйста, где апте́ка?', 'Ayting-chi, dorixona qayerda?'),
              word('Сади́тесь, пожа́луйста.', "O'tiring, iltimos."),
              word('Ди́ма, закро́й дверь!', 'Dima, eshikni yop!'),
              word('Не кури́те здесь.', 'Bu yerda chekmang.'),
              word('Покажи́те, где боли́т.', "Qayeri og'riyotganini ko'rsating."),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: ko'rsatmalar",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('Скажи́те!', 'Ayting!', { hint: 'skajiti', example: 'Скажи́те «а-а-а».' }),
              word('Покажи́те!', "Ko'rsating!", { hint: 'pakajiti', example: 'Покажи́те го́рло.' }),
              word('Откро́йте!', 'Oching!', { hint: 'atkroyti', example: 'Откро́йте рот.' }),
              word('Закро́йте!', 'Yoping!', { hint: 'zakroyti', example: 'Закро́йте глаза́.' }),
              word('Возьми́те!', 'Oling!', { hint: 'vazmiti', example: 'Возьми́те стул.' }),
              word('Положи́те!', "Qo'ying!", { hint: 'palajiti', example: 'Положи́те ве́щи сюда́.' }),
              word('Проходи́те!', "Kiring, o'ting!", {
                hint: 'praxaditi',
                example: 'Проходи́те, пожа́луйста!',
              }),
              word('Сади́тесь!', "O'tiring!", { hint: 'saditis' }),
              word('Ложи́тесь!', 'Yoting!', {
                hint: 'lajitis',
                example: 'Ложи́тесь на спи́ну. (orqangizga)',
              }),
              word('Дыши́те!', 'Nafas oling!', { hint: 'dishiti', example: 'Дыши́те. Не дыши́те.' }),
              word('Не дви́гайтесь!', 'Qimirlamang!', { hint: 'ni dvigaytis' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '62-epizod: «Не двигайтесь!»',
          minutes: 7,
          body: `Yakshanba. Nilufar ertaga kollejda imtihon topshiradi: bemorni ko'rikdan o'tkazish. Jasur — ideal mashq!

**Yordamchi so'zlar** (yodlash shart emas): **рот** — og'iz; **экза́мен** — imtihon; **сле́ва, спра́ва** — chapda, o'ngda.`,
          data: {
            scenes: [
              {
                title: "1-sahna. Ko'rik",
                lines: [
                  line(
                    'nilufar',
                    'Проходи́те! Сади́тесь! Откро́йте рот!',
                    "Kiring! O'tiring! Og'zingizni oching!"
                  ),
                  line(
                    'jasur',
                    'Нилуфа́р, я уже́ лежу́ здесь второ́й день…',
                    'Nilufar, men bu yerda ikkinchi kun yotibman-ku…'
                  ),
                  line('nilufar', 'Не говори́те! Скажи́те «а-а-а»!', 'Gapirmang! «A-a-a» deng!'),
                  line('dima', 'А-а-а!', 'A-a-a!'),
                  line('nilufar', 'Ди́ма, не ты!', 'Dima, sen emas!'),
                ],
              },
              {
                title: '2-sahna. Chuqur nafas',
                lines: [
                  line(
                    'nilufar',
                    'Дыши́те… Не дыши́те… Не дви́гайтесь!',
                    'Nafas oling… Nafas olmang… Qimirlamang!'
                  ),
                  line('jasur', 'Угу́…', 'Hm-m… (nafasini ushlab)'),
                  line(
                    'nilufar',
                    'Где моя́ кни́га? Ди́ма, покажи́ ту кни́гу! Страни́ца со́рок…',
                    "Kitobim qani? Dima, anavi kitobni ko'rsat! Qirqinchi bet…"
                  ),
                  line(
                    'dima',
                    'Нилуфа́р! Он кра́сный! Мо́жно ему́ дыша́ть?!',
                    "Nilufar! U qizarib ketdi! Unga nafas olsa bo'ladimi?!"
                  ),
                  line('nilufar', 'Ой! Дыши́те! Дыши́те!!!', 'Voy! Nafas oling! Nafas oling!!!'),
                  line('jasur', 'За́втра… я иду́… к врачу́…', 'Ertaga… men… shifokorga boraman…'),
                ],
              },
            ],
            choice: pick(
              'Xonangizga mehmon keldi. Muloyim taklif qilasiz:',
              ['Проходи́те, сади́тесь, пожа́луйста!', 'Не дви́гайтесь!', 'Сади́сь!'],
              0,
              'Mehmonga — «вы» va «пожа́луйста».'
            ),
            after:
              'Dima eshikdan boqib turib, har bir buyruqni bajarardi. Oxirida u ham yotib qoldi: «У меня тоже всё болит». Ertaga — haqiqiy poliklinika.',
          },
        },
        {
          type: 'quiz',
          title: 'Buyruq bering',
          minutes: 3,
          data: {
            questions: [
              typed('вы: … ме́дленно! (говори́ть)', 'говори́те', 'undosh → -ите.'),
              typed('ты: … му́зыку! (слу́шать)', 'слу́шай', 'unli → -й.'),
              pick(
                'Eshikni ochib bering (вы):',
                ['Откро́й дверь!', 'Откро́йте дверь!', 'Откры́то!'],
                1,
                'вы → откро́йте.'
              ),
              pick(
                'Shifokor: "Yoting":',
                ['Ложи́тесь!', 'Сади́тесь!', 'Проходи́те!'],
                0,
                'Ложи́тесь — yoting.'
              ),
              pick(
                '«Не дыши́те!» — nima qilasiz?',
                ['Nafasni ushlab turaman', 'Chuqur nafas olaman', 'Gapirmayman'],
                0,
                'Nafas olmang.'
              ),
              pick(
                'Nima deyishdi?',
                ['Stulni oling', "Stulni qo'ying", "Stulga o'tiring"],
                0,
                'Возьми́те стул.',
                'Возьми́те стул, пожа́луйста.'
              ),
            ],
          },
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: qaysi buyruq?',
          minutes: 2,
          body: `Oxiriga quloq tuting: **-те** bo'lsa — «вы», bo'lmasa — «ты».

**Talaffuz:** скаж**и́**те, покаж**и́**те, возьм**и́**те: urg'u **и** da. Откр**о́**йте, закр**о́**йте: urg'u **о** da.`,
          data: drill('скажи́те покажи́те возьми́те положи́те откро́йте закро́йте', [
            ['Скажи́те!', 'скажи́ скажи́те', 'скажи́те'],
            ['Покажи́!', 'покажи́ покажи́те', 'покажи́'],
            ['Закро́йте глаза́!', 'откро́йте закро́йте', 'закро́йте'],
            ['Откро́й окно́!', 'откро́й закро́й', 'откро́й'],
            ['Ложи́тесь!', 'сади́тесь ложи́тесь', 'ложи́тесь'],
            ['Положи́те сюда́!', 'возьми́те положи́те покажи́те', 'положи́те'],
            ['Возьми́те стул!', 'возьми́те положи́те покажи́те', 'возьми́те'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            ["Kiring, o'tiring!", 'Проходи́те, сади́тесь!', { extra: 'ложи́тесь' }],
            [
              "Og'zingizni oching, iltimos.",
              'Откро́йте рот, пожа́луйста.',
              {
                extra: 'откро́й',
                also: ['Откро́йте, пожа́луйста, рот.', 'Пожа́луйста, откро́йте рот.'],
              },
            ],
            ["Qayeri og'riyotganini ko'rsating.", 'Покажи́те, где боли́т.', { extra: 'покажи́' }],
            [
              'Bu yerda chekmang.',
              'Не кури́те здесь.',
              { extra: 'нет', also: ['Здесь не кури́те.'] },
            ],
            [
              "Narsalarni bu yerga qo'ying.",
              'Положи́те ве́щи сюда́.',
              {
                extra: 'здесь',
                also: ['Положи́те сюда́ ве́щи.', 'Ве́щи положи́те сюда́.', 'Сюда́ положи́те ве́щи.'],
              },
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
              typed('вы: … здесь! (рабо́тать)', 'рабо́тайте', 'unli → -йте.'),
              {
                ...pick(
                  'Shifokor nima dedi?',
                  ['Ложи́тесь!', 'Сади́тесь!', 'Проходи́те!'],
                  0,
                  'Ложи́тесь — yoting.'
                ),
                image: picture('lozhites'),
              },
              pick('Do\'stingizga: "Ko\'rsat!"', ['Покажи́!', 'Покажи́те!'], 0, 'ты → покажи́.'),
              pick(
                'Nimani eshitdingiz?',
                ['Закро́йте глаза́.', 'Откро́йте глаза́.', 'Покажи́те глаза́.'],
                0,
                "Ko'zingizni yuming.",
                'Закро́йте глаза́.'
              ),
              pick(
                '"Chekmang!"',
                ['Не кури́те!', 'Нет кури́те!', 'Не кури́ть вы!'],
                0,
                'не + buyruq.'
              ),
              pick('«Сади́тесь» — bu…', ['Yoting', "O'tiring", 'Turing'], 1, "Сади́тесь — o'tiring."),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 4,
          data: {
            copy: [
              phrase('скажи́те', 'ayting'),
              phrase('покажи́те', "ko'rsating"),
              phrase('возьми́те', 'oling'),
              phrase('положи́те', "qo'ying"),
              phrase('сади́тесь', "o'tiring"),
              phrase('не дви́гайтесь', 'qimirlamang'),
            ],
            dictation: [
              phrase('Проходи́те, пожа́луйста!', 'Kiring, marhamat!'),
              phrase('Закро́йте глаза́.', "Ko'zingizni yuming."),
              phrase('Не кури́те здесь.', 'Bu yerda chekmang.'),
            ],
            own: {
              task: "Uyga mehmon keldi. Unga to'rtta muloyim taklif yozing («вы»). Oxirida ukangizga bitta buyruq («ты»).",
              sample:
                'Проходи́те, пожа́луйста! Сади́тесь. Положи́те ве́щи сюда́. Возьми́те чай. А ты закро́й дверь!',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: buyruqni tushunaman va o'zim muloyim ko'rsatma beraman.

**Ertaga:** poliklinika. Kabinet eshigida tanish familiya. Bu… Viktor-ku!`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'shifokor-qabulida',
      title: 'Shifokor qabulida',
      summary:
        'Shifokorning savollari deyarli har doim bir xil. Ularni eshitib tushunasiz va javob berasiz. Viktorning siri ham ochiladi.',
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 4,
          data: {
            questions: [
              typed('вы: … , пожа́луйста! (писа́ть → пи́шут)', 'пиши́те', 'undosh → -ите.'),
              pick('«Ложи́тесь» — bu…', ['Yoting', "O'tiring", 'Kiring'], 0, 'Ложи́тесь — yoting.'),
              typed('У меня́ нет … . (температу́ра)', 'температу́ры', 'нет + -ы.'),
              pick('У меня́ … голова́.', ['боли́т', 'боля́т'], 0, 'bitta → боли́т.'),
              typed(
                'Raqam bilan yozing: xona.',
                ['214', 'две́сти четы́рнадцать'],
                '214.',
                'Кабине́т две́сти четы́рнадцать.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Скажи́те «а».', 'Покажи́те го́рло.', 'Откро́йте рот.'],
                1,
                "Tomog'ingizni ko'rsating.",
                'Покажи́те го́рло.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: poliklinika",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('медсестра́', 'hamshira', {
                hint: 'mitsistra',
                example: 'Медсестра́ в кабине́те.',
              }),
              word('приём', 'qabul', { hint: 'priyom', example: 'Приём в де́сять.' }),
              word('записа́ться', 'yozilmoq (qabulga)', {
                hint: 'zapisatsa',
                example: 'Я хочу́ записа́ться к врачу́.',
              }),
              word('жа́лоба', 'shikoyat', { hint: 'jalaba', example: 'Каки́е у вас жа́лобы?' }),
              word('ана́лиз', 'tahlil', { hint: 'analis', example: 'ана́лиз кро́ви — qon tahlili' }),
              word('давле́ние', 'bosim', { hint: 'davlyeniye', example: 'Давле́ние норма́льное.' }),
              word('аллерги́я', 'allergiya', { hint: 'alirgiya', example: 'У меня́ нет аллерги́и.' }),
              word('реце́пт', 'retsept', { hint: 'ritsept', example: 'Вот ваш реце́пт.' }),
              word('лече́ние', 'davolanish', { hint: 'lichyeniye', example: 'Лече́ние — неде́ля.' }),
              word('здоро́вье', "sog'liq", { hint: 'zdarovye', example: 'Как ва́ше здоро́вье?' }),
              word('бо́льно', "og'riqli", { hint: 'bolna', example: 'Вам бо́льно?' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '63-epizod: «Это уже не секрет»',
          minutes: 8,
          core: true,
          body: `25-may, dushanba. Poliklinika, 214-kabinet. Eshik ochildi. Stol ortida — xostelning 3-haftadagi sirli mehmoni!

**Yordamchi so'zlar** (yodlash shart emas): **грипп** — gripp; **просту́да** — shamollash; **секре́т** — sir; **кровь** — qon.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Tanish yuz',
                lines: [
                  line('viktor', 'Сле́дующий! Проходи́те, сади́тесь.', "Keyingi! Kiring, o'tiring."),
                  line('jasur', 'Ви́ктор?! Вы… здесь?!', 'Viktor?! Siz… shu yerdamisiz?!'),
                  line(
                    'viktor',
                    'Я врач, Жасу́р. Э́то уже́ не секре́т. Каки́е жа́лобы?',
                    'Men shifokorman, Jasur. Bu endi sir emas. Nimadan shikoyatingiz bor?'
                  ),
                  line(
                    'jasur',
                    'У меня́ боли́т го́рло. Ка́шель. Температу́ра три́дцать во́семь.',
                    "Tomog'im og'riyapti. Yo'tal. Harorat o'ttiz sakkiz."
                  ),
                  line('viktor', 'Давно́?', 'Anchadan berimi?'),
                  line('jasur', 'Три дня.', 'Uch kundan beri.'),
                ],
              },
              {
                title: "2-sahna. Eng qo'rqinchlisi",
                lines: [
                  line(
                    'viktor',
                    'Дыши́те. Не дыши́те. Хорошо́. Аллерги́я есть?',
                    'Nafas oling. Nafas olmang. Yaxshi. Allergiya bormi?'
                  ),
                  line(
                    'jasur',
                    'То́лько на лук. Э́то… но́вая аллерги́я.',
                    'Faqat piyozga. Bu… yangi allergiya.'
                  ),
                  line(
                    'viktor',
                    'Э́то просту́да. Но ну́жен ана́лиз кро́ви. Медсестра́ — там.',
                    'Bu — shamollash. Lekin qon tahlili kerak. Hamshira — u yerda.'
                  ),
                  line('jasur', 'Кро́ви?! Э́то бо́льно?!', "Qon?! Og'riydimi?!"),
                  line(
                    'olga',
                    'Не бо́льно! Да́йте ру́ку. Закро́йте глаза́. Всё!',
                    "Og'rimaydi! Qo'lingizni bering. Ko'zingizni yuming. Bo'ldi!",
                    'Hamshira'
                  ),
                  line('jasur', 'Уже́ всё? А я да́же не… Ой.', "Bo'ldimi? Men hatto… Voy."),
                ],
              },
            ],
            choice: pick(
              'Shifokor: «Каки́е у вас жа́лобы?» Nima deysiz?',
              ['У меня́ нет вре́мени.', 'У меня́ боли́т живо́т уже́ два дня.', 'Я хочу́ домо́й.'],
              1,
              "Nima og'riyapti + necha kundan beri. Shifokorga aynan shu kerak."
            ),
            after:
              "«Ой» — Jasurning ko'zi oldi qorong'ilashdi. Hamshira kulib, unga shirin choy berdi. Viktor retsept yozdi va qo'shib qo'ydi: «Купи́ть сего́дня». Ro'yxatni… Dima oldi.",
          },
        },
        {
          type: 'grammar',
          title: 'Shifokorning besh savoli',
          minutes: 4,
          body: `Qabul deyarli har doim shu tartibda boradi. Javobni oldindan tayyorlang:

| Savol | Javob namunasi |
|---|---|
| Каки́е жа́лобы? | У меня́ боли́т го́рло. |
| Давно́? | Уже́ три дня. / Со вчера́шнего дня. |
| Температу́ра есть? | Да, три́дцать во́семь. |
| Аллерги́я есть? | Нет. / Да, на… |
| Что вы принима́ете? | Ничего́. / Вот э́ти табле́тки. |

*(со вчера́шнего дня — kechadan beri, tayyor ibora)*

**Врач + uch old qo'shimcha:**

- иду́ **к врачу́** — shifokorga (kimning oldiga)
- я **у врача́** — shifokorning huzurida
- я **от врача́** — shifokordan keldim

**Себя́ чу́вствовать** — o'zini his qilish (tayyor ibora):

- Как вы **себя́ чу́вствуете**? — O'zingizni qanday his qilyapsiz?
- Я чу́вствую себя́ **хорошо́ / пло́хо / лу́чше**.

"Чу́**в**ствовать" da birinchi «в» o'qilmaydi: "chustvavat".`,
          data: {
            hide: 'ru',
            words: [
              word('Как вы себя́ чу́вствуете?', "O'zingizni qanday his qilyapsiz?"),
              word('Я чу́вствую себя́ лу́чше.', "O'zimni yaxshiroq his qilyapman."),
              word('У меня́ нет аллерги́и.', "Allergiyam yo'q."),
              word('Я хочу́ записа́ться к врачу́.', 'Shifokor qabuliga yozilmoqchiman.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tinglang: siz bemorsiz',
          minutes: 4,
          body: "Shifokor gapiryapti. Nima so'rayapti yoki nima qilish kerak? Har yozuvni ko'pi bilan ikki marta tinglang.",
          data: {
            questions: [
              pick(
                "Shifokor nimani so'radi?",
                ["Qayerim og'riyapti", 'Necha yoshdaman', 'Qayerda ishlayman'],
                0,
                'Что у вас боли́т?',
                'Здра́вствуйте! Что у вас боли́т?'
              ),
              pick(
                'Nima qilasiz?',
                ["Og'zimni ochaman", "Ko'zimni yumaman", "O'tiraman"],
                0,
                'Откро́йте рот и скажи́те «а».',
                'Откро́йте рот и скажи́те «а».'
              ),
              pick(
                "Nimani so'radi?",
                ['Allergiya bormi', 'Isitma bormi', "Yo'tal bormi"],
                0,
                'У вас есть аллерги́я на лека́рства?',
                'У вас есть аллерги́я на лека́рства?'
              ),
              pick(
                'Nima qilasiz?',
                ['Orqamga yotaman', "O'tiraman", 'Chiqaman'],
                0,
                'Ложи́тесь на спи́ну.',
                'Ложи́тесь на спи́ну. Не дви́гайтесь.'
              ),
              typed(
                'Qaysi kabinetga borish kerak?',
                ['12', 'двена́дцать', 'двена́дцатый'],
                'в двена́дцатый кабине́т.',
                'Ана́лиз — двена́дцатый кабине́т.'
              ),
              typed(
                'Keyingi qabul: iyunning nechanchisi?',
                ['1', 'пе́рвое', 'пе́рвого', 'пе́рвого ию́ня'],
                'пе́рвого ию́ня.',
                'Сле́дующий приём — пе́рвого ию́ня, в де́вять часо́в.'
              ),
            ],
          },
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: врач, врача́ yoki врачу́?',
          minutes: 2,
          body: `Oxirgi harf odam qayerda ekanini aytadi: **к врачу́** — boryapti, **у врача́** — hozir o'sha yerda, **от врача́** — qaytdi.`,
          data: drill('врач врача́ врачу́ бо́льно давле́ние лече́ние', [
            ['Я иду́ к врачу́.', 'врач врача́ врачу́', 'врачу́'],
            ['Он был у врача́.', 'врач врача́ врачу́', 'врача́'],
            ['Э́то наш врач.', 'врач врача́ врачу́', 'врач'],
            ['Запи́ска от врача́.', 'врача́ врачу́', 'врача́'],
            ['Вам бо́льно?', 'бо́льно пло́хо', 'бо́льно'],
            ['Давле́ние норма́льное.', 'давле́ние лече́ние', 'давле́ние'],
            ['Как ва́ше здоро́вье?', 'здоро́вье лече́ние', 'здоро́вье'],
          ]),
        },
        {
          type: 'words',
          title: 'Gapirish: siz bemorsiz',
          minutes: 4,
          body: `Shifokor besh savol beradi. O'zbekcha rejaga qarab **ruscha javob bering** va ovozingizni yozing. Keyin namunani ochib, solishtiring.

Ikkinchi urinishda belgilarni o'zgartiring: boshqa joyingiz og'riyapti, harorat va kunlar ham boshqa. Belgilarni o'ylab toping, haqiqiy kasalligingizni aytmang.`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word(
                'Здра́вствуйте! У меня́ боли́т го́рло.',
                '1. Salom bering va shikoyatingizni ayting',
                { voice: 'jasur' }
              ),
              word('Уже́ три дня.', '2. «Давно́?» Necha kundan beri', { voice: 'jasur' }),
              word('Да, три́дцать во́семь.', '3. «Температу́ра есть?»', { voice: 'jasur' }),
              word('Нет, аллерги́и нет.', '4. «Аллерги́я есть?»', { voice: 'jasur' }),
              word('Ничего́. То́лько пью чай.', '5. «Что вы принима́ете?»', { voice: 'jasur' }),
              word(
                'Мне ну́жен реце́пт? Спаси́бо, до свида́ния!',
                "6. Retsept haqida so'rang va xayrlashing",
                { voice: 'jasur' }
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
              'Shifokor qabuliga yozilmoqchiman.',
              'Я хочу́ записа́ться к врачу́.',
              {
                extra: 'врача́',
                also: [
                  'Я к врачу́ хочу́ записа́ться.',
                  'К врачу́ я хочу́ записа́ться.',
                  'Я хочу́ к врачу́ записа́ться.',
                ],
              },
            ],
            [
              "O'zimni yaxshiroq his qilyapman.",
              'Я чу́вствую себя́ лу́чше.',
              {
                extra: 'меня́',
                also: [
                  'Я себя́ чу́вствую лу́чше.',
                  'Я себя́ лу́чше чу́вствую.',
                  'Я лу́чше себя́ чу́вствую.',
                ],
              },
            ],
            [
              "Allergiyam yo'q.",
              'У меня́ нет аллерги́и.',
              {
                extra: 'аллерги́я',
                also: ['Аллерги́и у меня́ нет.', 'У меня́ аллерги́и нет.', 'Нет у меня́ аллерги́и.'],
              },
            ],
            [
              "Bir haftadan beri belim og'riyapti.",
              'У меня́ уже́ неде́лю боли́т спина́.',
              {
                extra: 'боля́т',
                also: [
                  'У меня́ боли́т спина́ уже́ неде́лю.',
                  'У меня́ спина́ боли́т уже́ неде́лю.',
                  'Уже́ неде́лю у меня́ боли́т спина́.',
                  'У меня́ уже́ неде́лю спина́ боли́т.',
                  'Спина́ у меня́ боли́т уже́ неде́лю.',
                  'Спина́ боли́т у меня́ уже́ неде́лю.',
                  'Уже́ неде́лю у меня́ спина́ боли́т.',
                  'Спина́ у меня́ уже́ неде́лю боли́т.',
                ],
              },
            ],
            [
              'Menga retsept kerakmi?',
              'Мне ну́жен реце́пт?',
              {
                extra: 'нужна́',
                also: ['Реце́пт мне ну́жен?', 'Мне реце́пт ну́жен?', 'Ну́жен мне реце́пт?'],
              },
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
              pick('«жа́лоба» — bu…', ['shikoyat', 'tahlil', 'bosim'], 0, 'жа́лоба — shikoyat.'),
              typed('Мне на́до записа́ться к … . (врач)', 'врачу́', 'к + -у.'),
              {
                ...pick(
                  "Hamshira nimani o'lchayapti?",
                  ['температу́ра', 'давле́ние', 'ана́лиз'],
                  1,
                  'давле́ние — bosim.'
                ),
                image: picture('davlenie'),
              },
              pick(
                'Nimani eshitdingiz?',
                ['Вам бо́льно?', 'Вам удо́бно?', 'Вам пло́хо?'],
                0,
                "Og'riyaptimi?",
                'Вам бо́льно?'
              ),
              pick(
                'У вас есть аллерги́я? — …',
                ['Нет аллерги́и.', 'Не аллерги́я.', 'Нет аллерги́я.'],
                0,
                'нет + -ии.'
              ),
              pick(
                '«реце́пт» kim yozadi?',
                ['врач', 'води́тель', 'по́вар'],
                0,
                'Shifokor retsept yozadi. (Oshpazning retsepti ham bor — «реце́пт пло́ва»!)'
              ),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 4,
          data: {
            copy: [
              phrase('приём', 'qabul'),
              phrase('жа́лоба', 'shikoyat'),
              phrase('ана́лиз', 'tahlil'),
              phrase('реце́пт', 'retsept'),
              phrase('здоро́вье', "sog'liq"),
            ],
            dictation: [
              phrase('Каки́е у вас жа́лобы?', 'Nimadan shikoyatingiz bor?'),
              phrase('Я был у врача́.', 'Shifokorda edim. (erkak)'),
              phrase('Мне бо́льно.', "Og'riyapti."),
            ],
            own: {
              task: "Qabuldan oldin varaqqa yozib qo'yamiz: nima og'riyapti, necha kundan beri, harorat, allergiya. To'rtta qisqa gap. Belgilarni o'ylab toping.",
              sample: 'У меня́ боли́т живо́т. Уже́ два дня. Температу́ры нет. У меня́ нет аллерги́и.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: qabulga yozilaman; shifokorning besh savoliga javob beraman.

**Ertaga:** Dima dorixonaga boradi. Ro'yxatda uchta narsa bor. U esa yettita olib keladi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'dorixonada',
      title: 'Dorixonada',
      summary:
        "«Что́-нибудь от ка́шля»: dorixonada so'raysiz va dori ichish tartibini qaytarib aytasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 4,
          data: {
            questions: [
              pick('«приём» — bu…', ['qabul', 'retsept', 'hamshira'], 0, 'приём — qabul.'),
              typed('Я был у … . (врач)', 'врача́', 'у + -а.'),
              pick('Как вы … чу́вствуете?', ['себя́', 'вас', 'мне'], 0, 'себя́ чу́вствовать.'),
              typed('вы: … две табле́тки! (взять → возьму́т)', 'возьми́те', 'undosh → -ите.'),
              typed(
                'Narx?',
                ['45000', '45 000', 'со́рок пять ты́сяч'],
                '45 000.',
                'Со́рок пять ты́сяч.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Вот ваш реце́пт.', 'Где ваш реце́пт?', 'Вам ну́жен реце́пт?'],
                1,
                'Retseptingiz qani?',
                'Где ваш реце́пт?'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: dorilar",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('лека́рство', 'dori', { hint: 'likarstva', example: 'Э́то хоро́шее лека́рство?' }),
              word('табле́тка', 'tabletka', {
                hint: 'tablyetka',
                example: 'одна́ табле́тка, две табле́тки',
              }),
              word('сиро́п', 'sirop', { hint: 'sirop', example: 'сиро́п от ка́шля' }),
              word('мазь', 'surtma (malham)', { hint: 'mas', example: 'мазь для спины́' }),
              word('пла́стырь', 'plastir', {
                hint: 'plastir',
                example: 'Да́йте пла́стырь, пожа́луйста.',
              }),
              word('ка́пли', 'tomchi (dori)', { hint: 'kapli', example: 'ка́пли для глаз' }),
              word('принима́ть', 'ichmoq, qabul qilmoq (dorini)', {
                hint: 'prinimat',
                example: 'Как принима́ть э́то лека́рство?',
              }),
              word('до еды́', 'ovqatdan oldin', {
                hint: 'da yidi',
                example: 'Одна́ табле́тка до еды́.',
              }),
              word('по́сле еды́', 'ovqatdan keyin', {
                hint: 'posli yidi',
                example: 'Принима́йте по́сле еды́.',
              }),
              word('упако́вка', 'quti, qadoq', {
                hint: 'upakofka',
                example: 'Одна́ упако́вка, пожа́луйста.',
              }),
              word('витами́ны', 'vitaminlar', { hint: 'vitamini', example: 'Де́ти пьют витами́ны.' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '64-epizod: «Витамины для кота»',
          minutes: 8,
          core: true,
          body: `Dushanba kechqurun. Dorixona. Dima kirdi, peshtaxta ortida — Nilufar. U kechqurunlari shu yerda ishlaydi.

**Yordamchi so'zlar** (yodlash shart emas): **спи́сок** — ro'yxat; **от всего́** — hamma narsaga qarshi; **раз в день** — kuniga bir marta.

*Dori nomi va miqdori ataylab aytilmagan: ularni faqat shifokor belgilaydi.*`,
          data: {
            scenes: [
              {
                title: '1-sahna. Peshtaxta',
                lines: [
                  line(
                    'dima',
                    'Де́вушка, у вас есть что́-нибудь от всего́?',
                    'Qiz, sizda hamma narsaga qarshi biror narsa bormi?'
                  ),
                  line('nilufar', 'Ди́ма, э́то я. Где реце́пт?', 'Dima, bu menman. Retsept qani?'),
                  line(
                    'dima',
                    'О, Нилуфа́р! Вот. Но я не понима́ю, что здесь напи́сано.',
                    'O, Nilufar! Mana. Lekin bu yerda nima yozilganini tushunmayapman.'
                  ),
                  line(
                    'nilufar',
                    'Никто́ не понима́ет. Э́то же врач! Так: сиро́п от ка́шля, табле́тки от температу́ры…',
                    "Hech kim tushunmaydi. Shifokor-da! Xo'sh: yo'talga sirop, isitmaga tabletka…"
                  ),
                  line(
                    'dima',
                    'И ещё пла́стырь, мазь для спины́ и витами́ны!',
                    'Yana plastir, bel uchun surtma va vitaminlar!'
                  ),
                  line(
                    'nilufar',
                    'Э́то не для Жасу́ра. Э́то для кого́?',
                    'Bu Jasurga emas-ku. Bu kimga?'
                  ),
                ],
              },
              {
                title: '2-sahna. Tartib',
                lines: [
                  line(
                    'dima',
                    'Мазь — для меня́. Витами́ны — для Ба́рсика.',
                    'Surtma — menga. Vitaminlar — Barsikka.'
                  ),
                  line(
                    'nilufar',
                    'Слу́шай! Сиро́п — три ра́за в день, по́сле еды́. Повтори́!',
                    'Eshit! Sirop — kuniga uch marta, ovqatdan keyin. Takrorla!'
                  ),
                  line(
                    'dima',
                    'Сиро́п — по́сле еды́. Три ра́за.',
                    'Sirop — ovqatdan keyin. Uch marta.'
                  ),
                  line(
                    'nilufar',
                    'Табле́тки — то́лько когда́ высо́кая температу́ра. Не ка́ждый час!',
                    "Tabletkalar — faqat isitma baland bo'lganda. Har soatda emas!"
                  ),
                  line(
                    'dima',
                    'Поня́тно. А кот — до еды́ и́ли по́сле еды́?',
                    'Tushunarli. Mushuk-chi — ovqatdan oldinmi yoki keyin?'
                  ),
                  line(
                    'nilufar',
                    'Кот — вме́сто еды́! Шу́тка. Иди́ домо́й, Ди́ма!',
                    "Mushuk — ovqat o'rniga! Hazil. Uyga bor, Dima!"
                  ),
                ],
              },
            ],
            choice: pick(
              "Dorixonada yo'talga qarshi narsa so'raysiz:",
              ['Да́йте ка́шель, пожа́луйста.', 'У вас есть что́-нибудь от ка́шля?', 'Я ка́шель.'],
              1,
              'от + nimadan: от ка́шля.'
            ),
            after:
              'Dima yettita paket bilan qaytdi. Jasur siropini ichdi, Dima belini surtdi, Barsik esa vitaminni… divan tagiga yashirdi. Tunda isitma tushdi.',
          },
        },
        {
          type: 'grammar',
          title: 'От ка́шля, для глаз, три ра́за в день',
          minutes: 6,
          body: `**От** — nimaga qarshi. **Для** — nima uchun. Ikkalasi ham 11-haftadagi shakl:

| Nimaga qarshi (от) | Nima uchun (для) |
|---|---|
| от ка́шл**я** | для го́рл**а** |
| от температу́р**ы** | для спин**ы́** |
| от аллерги́**и** | для глаз (tayyor) |

Og'riqqa qarshi: **от головно́й бо́ли** — bosh og'rig'iga (tayyor ibora).

**Necha marta?**

- оди́н **раз** в день — kuniga bir marta
- два, три, четы́ре **ра́за** в день
- пять **раз** в день

Bu 11-haftadagi qoida: 2–4 dan keyin -а.

**Qachon?** до еды́ · по́сле еды́ · у́тром · на́ ночь (uxlashdan oldin) · че́рез ка́ждые во́семь часо́в (har sakkiz soatda)

> **Doim qaytarib ayting:** «Одна́ табле́тка, два ра́за в день, по́сле еды́. **Пра́вильно?**» Dorida xato qimmatga tushadi.`,
          data: {
            hide: 'ru',
            words: [
              word('У вас есть что́-нибудь от ка́шля?', "Yo'talga qarshi biror narsa bormi?"),
              word('Да́йте, пожа́луйста, ка́пли для глаз.', "Ko'z tomchisi bering, iltimos."),
              word('Два ра́за в день, по́сле еды́.', 'Kuniga ikki marta, ovqatdan keyin.'),
              word('Мо́жно без реце́пта?', "Retseptsiz bo'ladimi?"),
              word('Ско́лько сто́ит э́та мазь?', 'Bu surtma qancha turadi?'),
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: dorixonada',
          minutes: 5,
          body: `Farzandingizga yo'tal siropi kerak. O'zbekcha rejaga qarab **ruscha ayting** va ovozingizni yozing. Keyin namunani ochib, solishtiring.

Ikkinchi urinishda dori o'zingizga: «Для меня́». Keyin tartibni onangizga telefonda tushuntiring: «Ма́ма, принима́й…»

*Miqdorlar shartli. Haqiqiy dorini shifokor aytganicha iching.*`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word(
                'Здра́вствуйте! У вас есть что́-нибудь от ка́шля?',
                '1. Salom bering va nima kerakligini ayting',
                { voice: 'madina' }
              ),
              word('Для ребёнка. Ему́ пять лет.', '2. Kimga ekanini va yoshini ayting', {
                voice: 'madina',
              }),
              word('Нет, аллерги́и нет.', '3. «Аллерги́я есть?»', { voice: 'madina' }),
              word('Мо́жно без реце́пта? Ско́лько сто́ит?', "4. Retsept va narx haqida so'rang", {
                voice: 'madina',
              }),
              word(
                'Три ра́за в день, по́сле еды́. Пра́вильно?',
                '5. Tartibni qaytaring: kuniga 3 marta, ovqatdan keyin',
                { voice: 'madina' }
              ),
              word(
                'Одна́ упако́вка, пожа́луйста. Спаси́бо!',
                "6. Bitta quti so'rang va rahmat ayting",
                { voice: 'madina' }
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: "Yo'riqnomani tushundingizmi?",
          minutes: 3,
          data: {
            questions: [
              pick(
                '«Принима́ть по́сле еды́» — qachon?',
                ['Ovqatdan oldin', 'Ovqatdan keyin', 'Tunda'],
                1,
                'по́сле — keyin.'
              ),
              typed(
                'Kuniga necha marta?',
                ['3', 'три', 'три ра́за'],
                'три ра́за в день.',
                'Принима́йте три ра́за в день.'
              ),
              typed('мазь для … (рука́)', 'руки́', 'к dan keyin → и.'),
              pick('четы́ре … в день', ['раз', 'ра́за'], 1, '2–4 → ра́за.'),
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
              "Sizda yo'talga qarshi biror narsa bormi?",
              'У вас есть что́-нибудь от ка́шля?',
              {
                extra: 'для',
                also: [
                  'Есть у вас что́-нибудь от ка́шля?',
                  'От ка́шля у вас есть что́-нибудь?',
                  'От ка́шля у вас что́-нибудь есть?',
                  'У вас что́-нибудь есть от ка́шля?',
                  'У вас от ка́шля есть что́-нибудь?',
                  'У вас от ка́шля что́-нибудь есть?',
                  'У вас что́-нибудь от ка́шля есть?',
                ],
              },
            ],
            [
              'Kuniga uch marta, ovqatdan keyin.',
              'Три ра́за в день, по́сле еды́.',
              { extra: 'раз', also: ['По́сле еды́, три ра́за в день.'] },
            ],
            [
              'Bu dorini qanday ichish kerak?',
              'Как принима́ть э́то лека́рство?',
              {
                extra: 'э́та',
                also: ['Э́то лека́рство как принима́ть?', 'Как э́то лека́рство принима́ть?'],
              },
            ],
            [
              "Ko'z tomchisi bering, iltimos.",
              'Да́йте, пожа́луйста, ка́пли для глаз.',
              {
                extra: 'от',
                also: ['Да́йте ка́пли для глаз, пожа́луйста.', 'Пожа́луйста, да́йте ка́пли для глаз.'],
              },
            ],
            [
              "Retseptsiz bo'ladimi?",
              'Мо́жно без реце́пта?',
              { extra: 'реце́пт', also: ['Без реце́пта мо́жно?'] },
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
              typed('сиро́п от … (ка́шель)', 'ка́шля', 'ка́шель → ка́шля: «е» tushib qoladi.'),
              {
                ...pick('Bu nima?', ['мазь', 'ка́пли', 'сиро́п'], 1, 'ка́пли — tomchi.'),
                image: picture('kapli'),
              },
              pick('табле́тки … температу́ры', ['от', 'до', 'у'], 0, 'qarshi → от.'),
              pick(
                'Nimani eshitdingiz?',
                ['Одна́ табле́тка до еды́.', 'Одна́ табле́тка по́сле еды́.', 'Две табле́тки до еды́.'],
                0,
                'Ovqatdan oldin bitta tabletka.',
                'Одна́ табле́тка до еды́.'
              ),
              pick('два … в день', ['раз', 'ра́за'], 1, '2 → ра́за.'),
              pick(
                '«принима́ть лека́рство» — bu…',
                ['dori ichmoq', 'dori sotmoq', 'dori yozmoq'],
                0,
                'принима́ть — ichmoq (dorini).'
              ),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 4,
          data: {
            copy: [
              phrase('лека́рство', 'dori'),
              phrase('табле́тка', 'tabletka'),
              phrase('от ка́шля', "yo'talga qarshi"),
              phrase('два ра́за в день', 'kuniga ikki marta'),
              phrase('до еды́', 'ovqatdan oldin'),
              phrase('по́сле еды́', 'ovqatdan keyin'),
            ],
            dictation: [
              phrase('Одна́ табле́тка до еды́.', 'Ovqatdan oldin bitta tabletka.'),
              phrase('Мо́жно без реце́пта?', "Retseptsiz bo'ladimi?"),
              phrase('Ка́пли для глаз.', "Ko'z tomchisi."),
            ],
            own: {
              task: "Buvingizga eslatma yozing: qaysi dori, kuniga necha marta va qachon? Ikkita dori bo'lsin. Miqdorlarni o'ylab toping.",
              sample:
                'Ба́бушка! Сиро́п от ка́шля — три ра́за в день, по́сле еды́. Табле́тки от температу́ры — оди́н раз в день, ве́чером.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: dorixonada nima kerakligini aytaman va ichish tartibini qaytarib aytaman.

**Ertaga:** «Завтра я буду лежать». Boshliqqa eng qiyin xabar: «Men betobman».`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'ertaga-nima-qilaman',
      title: '«Завтра я буду дома»: kelasi zamon',
      summary:
        "Kelasi zamon bitta so'z bilan yasaladi: «бу́ду». Shifokor yo'llanmasini o'qiysiz va boshliqqa xabar yozasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 4,
          data: {
            questions: [
              typed('табле́тки от … (температу́ра)', 'температу́ры', 'от + -ы.'),
              pick('три … в день', ['раз', 'ра́за'], 1, '2–4 → ра́за.'),
              pick(
                '«до еды́» — bu…',
                ['ovqatdan oldin', 'ovqatdan keyin'],
                0,
                'до — …gacha, oldin.'
              ),
              typed('Вчера́ он … до́ма. (быть)', 'был', 'он → был.'),
              pick(
                'Сего́дня вто́рник. Послеза́втра — …',
                ['среда́', 'четве́рг', 'пя́тница'],
                1,
                'послеза́втра — indinga.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Я был у врача́.', 'Я иду́ к врачу́.', 'Я от врача́.'],
                0,
                'Shifokorda edim.',
                'Я был у врача́.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: rejalar",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('бу́ду', "bo'laman, …aman (kelasi zamon)", {
                hint: 'budu',
                example: 'За́втра я бу́ду до́ма.',
              }),
              word('ско́ро', 'tez orada', {
                hint: 'skora',
                example: 'Ско́ро ле́то! — Tez orada yoz!',
              }),
              word('послеза́втра', 'indinga', {
                hint: 'poslizaftra',
                example: 'Приём послеза́втра.',
              }),
              word('че́рез час', 'bir soatdan keyin', {
                hint: 'cheris chas',
                example: 'Я бу́ду че́рез час.',
              }),
              word('план', 'reja', { hint: 'plan', example: 'Како́й у нас план?' }),
              word('больни́чный', 'kasallik varaqasi', {
                hint: 'balnichniy',
                example: 'Я на больни́чном.',
              }),
              word('плани́ровать', 'rejalashtirmoq', {
                hint: 'planiravat',
                example: 'Мы плани́руем о́тпуск.',
              }),
              word('продолжа́ть', 'davom ettirmoq', {
                hint: 'pradaljat',
                example: 'Продолжа́йте лече́ние.',
              }),
              word('лежа́ть', 'yotmoq', { hint: 'lijat', example: 'Он лежи́т до́ма.' }),
              word('лечи́ться', 'davolanmoq', { hint: 'lichitsa', example: 'Вам на́до лечи́ться.' }),
              word('Я верну́сь.', 'Qaytaman.', {
                hint: 'ya virnus',
                example: 'Я верну́сь в понеде́льник.',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '65-epizod: «Кто будет работать?»',
          minutes: 8,
          core: true,
          body: `26-may, seshanba. Isitma tushdi, lekin shifokor uyda qolishni aytgan. Rustam aka eshikni taqillatdi. Jasur yuragi «shuv» etib ketdi.

**Yordamchi so'zlar** (yodlash shart emas): **испыта́тельная сме́на** — sinov smenasi; **бульо́н** — sho'rva suvi; **выздора́вливай** — tuzalib ket.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Boshliq keldi',
                lines: [
                  line(
                    'rustam',
                    'Жасу́р, мо́жно? Вот бульо́н. Я сам гото́вил.',
                    "Jasur, mumkinmi? Mana sho'rva. O'zim tayyorladim."
                  ),
                  line(
                    'jasur',
                    'Спаси́бо… Извини́те, я до пя́тницы на больни́чном.',
                    'Rahmat… Kechirasiz, jumagacha kasallik varaqasidaman.'
                  ),
                  line(
                    'rustam',
                    'Зна́ю. Ты бу́дешь лежа́ть, пить чай и спать. Э́то прика́з.',
                    'Bilaman. Yotasan, choy ichasan va uxlaysan. Bu — buyruq.'
                  ),
                  line('jasur', 'А кто бу́дет рабо́тать но́чью?', 'Kechasi kim ishlaydi?'),
                  line(
                    'rustam',
                    'Ди́ма бу́дет рабо́тать. И Ба́рсик бу́дет помога́ть.',
                    'Dima ishlaydi. Barsik ham yordam beradi.'
                  ),
                  line(
                    'jasur',
                    'Ди́ма?! Но́чью?! Я верну́сь за́втра!',
                    'Dima?! Kechasi?! Men ertaga qaytaman!'
                  ),
                ],
              },
              {
                title: '2-sahna. Reja',
                lines: [
                  line(
                    'rustam',
                    'Лежи́! Слу́шай план. Пя́того ию́ня бу́дет гру́ппа.',
                    "Yot! Rejani eshit. Beshinchi iyunda guruh bo'ladi."
                  ),
                  line('jasur', 'Я по́мню. Де́сять челове́к.', "Esimda. O'n kishi."),
                  line(
                    'rustam',
                    'Ле́ны не бу́дет. Ты бу́дешь оди́н. Администра́тор.',
                    "Lena bo'lmaydi. Yolg'iz sen bo'lasan. Administrator."
                  ),
                  line('jasur', 'Я?.. Администра́тор?..', 'Menmi?.. Administrator?..'),
                  line(
                    'rustam',
                    'Э́то испыта́тельная сме́на. А сейча́с — спать!',
                    'Bu — sinov smenasi. Hozir esa — uxla!'
                  ),
                ],
              },
            ],
            choice: pick(
              "Hamkasbingiz so'radi: «Когда́ вы бу́дете?» Siz bir soatdan keyin yetasiz:",
              ['Я был час наза́д.', 'Я бу́ду че́рез час.', 'Я час.'],
              1,
              'че́рез час — bir soatdan keyin.'
            ),
            after:
              'Jasur shiftga qarab yotdi. Uxlay olmadi: «Администратор…» Telefon yorishdi. Qozondan Sardor: «Братишка, у меня тоже новость. Завтра — собеседование!»',
          },
        },
        {
          type: 'grammar',
          title: 'Бу́ду: kelasi zamon',
          minutes: 5,
          body: `**1. Быть — bo'lmoq:** Вчера́ я **был** до́ма. → За́втра я **бу́ду** до́ма.

| | | | |
|---|---|---|---|
| я | бу́д**у** | мы | бу́д**ем** |
| ты | бу́д**ешь** | вы | бу́д**ете** |
| он | бу́д**ет** | они́ | бу́д**ут** |

**2. Бу́ду + fe'lning lug'atdagi shakli (-ть):**

- Я **бу́ду рабо́тать**. — Ishlayman.
- Она́ **бу́дет чита́ть**. — U o'qiydi.
- Мы **не бу́дем ждать**. — Kutmaymiz.

Faqat «бу́ду» o'zgaradi, ikkinchi fe'l — hech qachon!

**3. Yo'qlik:** Его́ **не́ было** (bo'lmadi) → Его́ **не бу́дет** (bo'lmaydi): Ле́н**ы** не бу́дет.

**Uch zamon bitta jadvalda:**

| Вчера́ | Сего́дня | За́втра |
|---|---|---|
| я рабо́тал | я рабо́таю | я бу́ду рабо́тать |
| я был до́ма | я до́ма | я бу́ду до́ма |

> «Бу́ду» **позвони́ть**, **верну́ться** kabi "bir martalik" fe'llar bilan ishlatilmaydi: «я позвоню́», «я верну́сь». Sababi — keyingi haftada.`,
          data: {
            hide: 'ru',
            words: [
              word('За́втра я бу́ду до́ма.', "Ertaga uyda bo'laman."),
              word('Что вы бу́дете де́лать ве́чером?', 'Kechqurun nima qilasiz?'),
              word('Мы не бу́дем ждать.', 'Kutmaymiz.'),
              word('Она́ бу́дет рабо́тать в суббо́ту.', 'U shanba kuni ishlaydi.'),
              word('За́втра меня́ не бу́дет.', "Ertaga men bo'lmayman."),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing: shifokor yo'llanmasi",
          minutes: 3,
          body: `*(Odam va hujjat o'ylab topilgan.)*

> **ПОЛИКЛИНИКА № 8**
>
> Пациент: ЖАСУР, 20 лет
>
> Жалобы: кашель, болит горло, температура 38
>
> Лечение: сироп от кашля — 3 раза в день, после еды. Много пить, лежать.
>
> Больничный: 25–29 мая
>
> Следующий приём: 1 июня, 9:00, каб. 214

**Jasur boshliqqa shunday yozdi:**

> Доброе утро, Рустам-ака! Я заболел: у меня температура. Врач сказал лежать до пятницы. Я вернусь в понедельник. Ночью будет работать Дима.

*(сказа́л — aytdi)*

**Xabar formulasi:** salom → nima bo'ldi → qachongacha → kim o'rningizda.`,
        },
        {
          type: 'quiz',
          title: "Yo'llanmani tushundingizmi?",
          minutes: 3,
          data: {
            questions: [
              pick(
                'Jasur siropni qachon ichadi?',
                [
                  'Ovqatdan oldin, kuniga 2 marta',
                  'Ovqatdan keyin, kuniga 3 marta',
                  'Faqat kechasi',
                ],
                1,
                '3 раза в день, после еды.'
              ),
              pick(
                'Kasallik varaqasi qaysi kungacha?',
                ['25-maygacha', '1-iyungacha', '29-maygacha'],
                2,
                'Больничный: 25–29 мая.'
              ),
              pick(
                'Keyingi qabul qachon?',
                ['1-iyun, soat 9 da', '29-may, soat 9 da', '1-iyun, soat 2 da'],
                0,
                '1 июня, 9:00. 214 — kabinet raqami.'
              ),
              pick(
                'Jasur qachon ishga qaytadi?',
                ['Juma kuni', 'Dushanba kuni', 'Ertaga'],
                1,
                'Я вернусь в понедельник.'
              ),
              pick(
                'Kechasi kim ishlaydi?',
                ['Lena', 'Rustam aka', 'Dima'],
                2,
                'Ночью будет работать Дима.'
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
              "Ertaga uyda bo'laman.",
              'За́втра я бу́ду до́ма.',
              {
                extra: 'был',
                also: [
                  'Я бу́ду до́ма за́втра.',
                  'Я за́втра бу́ду до́ма.',
                  'До́ма я бу́ду за́втра.',
                  'За́втра бу́ду я до́ма.',
                ],
              },
            ],
            [
              'Kutmaymiz.',
              'Мы не бу́дем ждать.',
              { extra: 'ждём', also: ['Мы ждать не бу́дем.', 'Ждать мы не бу́дем.'] },
            ],
            [
              'Kechqurun nima qilasiz?',
              'Что вы бу́дете де́лать ве́чером?',
              {
                extra: 'де́лаете',
                also: [
                  'Ве́чером что вы бу́дете де́лать?',
                  'Что вы ве́чером бу́дете де́лать?',
                  'Что бу́дете вы де́лать ве́чером?',
                  'Вы что бу́дете де́лать ве́чером?',
                  'Что ве́чером вы бу́дете де́лать?',
                  'Что вы бу́дете ве́чером де́лать?',
                ],
              },
            ],
            [
              'Dushanba kuni qaytaman.',
              'Я верну́сь в понеде́льник.',
              { extra: 'бу́ду', also: ['В понеде́льник я верну́сь.', 'Я в понеде́льник верну́сь.'] },
            ],
            [
              "Ertaga men bo'lmayman.",
              'За́втра меня́ не бу́дет.',
              { extra: 'я', also: ['Меня́ за́втра не бу́дет.', 'Меня́ не бу́дет за́втра.'] },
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
              typed('За́втра мы … до́ма. (быть)', 'бу́дем', 'мы бу́дем.'),
              pick('Я бу́ду … .', ['рабо́таю', 'рабо́тать', 'рабо́тал'], 1, 'бу́ду + -ть.'),
              pick(
                '«послеза́втра» — bu…',
                ['ertaga', 'indinga', 'kecha'],
                1,
                'послеза́втра — indinga.'
              ),
              typed('Они́ … ждать. (kelasi zamon)', 'бу́дут', 'они́ бу́дут.'),
              pick(
                'Nimani eshitdingiz?',
                ['За́втра меня́ не бу́дет.', 'За́втра он не бу́дет.', 'Вчера́ меня́ не́ было.'],
                0,
                "Ertaga men bo'lmayman.",
                'За́втра меня́ не бу́дет.'
              ),
              pick('«лежа́ть» — bu…', ['yotmoq', 'davolanmoq', 'qaytmoq'], 0, 'лежа́ть — yotmoq.'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 7,
          data: {
            copy: [
              phrase('за́втра', 'ertaga'),
              phrase('послеза́втра', 'indinga'),
              phrase('че́рез час', 'bir soatdan keyin'),
              phrase('я бу́ду', "bo'laman"),
              phrase('мы бу́дем', "bo'lamiz"),
              phrase('я верну́сь', 'qaytaman'),
            ],
            dictation: [
              phrase('За́втра я не бу́ду рабо́тать.', 'Ertaga ishlamayman.'),
              phrase('Я на больни́чном до среды́.', 'Chorshanbagacha kasallik varaqasidaman.'),
              phrase('Он бу́дет че́рез час.', "U bir soatdan keyin bo'ladi."),
            ],
            own: {
              task: "Ikkita xabar yozing. Boshliqqa («вы»): betobsiz, ertaga bo'lmaysiz, qachon qaytasiz. Do'stingizga («ты»): shanba kuni uydasiz, keyingi hafta nima qilasiz?",
              sample:
                'Здра́вствуйте! Извини́те, у меня́ температу́ра. За́втра меня́ не бу́дет. Я верну́сь в сре́ду. — Приве́т! В суббо́ту я бу́ду до́ма: я на больни́чном. Но в воскресе́нье бу́ду гуля́ть. А ты?',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: ertangi rejamni aytaman; boshliqqa betob ekanimni yozaman; shifokor yo'llanmasini o'qiyman.

**Ertaga:** Vanya buvisiga dori olib keladi. Paketda esa bitta ortiqcha «dori» bor.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-13-sogliq',
      title: "Dam: sog' bo'ling",
      summary:
        "Yangi so'z yo'q. Vanyaning sirli dorisi, shamollash haqida sekin video va Dimaning tungi smenasi.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: 1–13-haftalar',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick('У меня́ … зу́бы.', ['боли́т', 'боля́т'], 1, "зу́бы — ko'plik."),
              typed('За́втра я … до́ма. (быть)', 'бу́ду', 'я бу́ду.'),
              typed('вы: … , пожа́луйста! (чита́ть)', 'чита́йте', 'unli → -йте.'),
              typed('ка́пли для … (нос)', 'но́са', 'для + -а.'),
              pick('Мне … лека́рство.', ['ну́жен', 'нужна́', 'ну́жно'], 2, 'лека́рство — оно́.'),
              pick(
                'Вчера́ я … в поликли́нику.',
                ['ходи́л', 'хожу́', 'бу́ду'],
                0,
                'borib keldim → ходи́л.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Вам на́до лежа́ть.', 'Вам на́до рабо́тать.', 'Нам на́до лежа́ть.'],
                0,
                'Yotishingiz kerak.',
                'Вам на́до лежа́ть.'
              ),
            ],
          },
        },
        {
          type: 'video',
          title: 'Vanyaning maxfiy dorisi',
          minutes: 7,
          core: true,
          url: 'https://www.youtube.com/watch?v=wROs4Rul6xA',
          sourceName: 'Learn Russian with Anya and Ivan',
          body: `Vanya buvisiga dorixonadan paket olib keldi. Ular birga sanaydi: **табле́тки от головы́, ка́пли для но́са, ка́пли для глаз**. Lekin 30 rubl yetishmayapti…

Yordamchi so'zlar: **па́чка** — pachka; **кладу́** — qo'yyapman; **поря́док** — tartib; **пря́ники** — pryanik (shirinlik).

**Vazifa.** Nechta pachka va nechta quti bor? 30 rubl qayerga ketdi?

Pastda savollar bor.`,
        },
        {
          type: 'video',
          title: 'Shamollash, dorixona, shifokor',
          minutes: 7,
          url: 'https://www.youtube.com/watch?v=YhJkNeikjBI',
          sourceName: 'Comprehensible Russian',
          body: `Muallif juda sekin gapiradi va qo'li bilan ko'rsatadi: qachon dorixonaga, qachon poliklinikaga borish kerak. Haftaning deyarli hamma so'zi bor.

Yordamchi so'zlar: **на́сморк** — tumov; **я ка́шляю** — yo'talaman; **я чиха́ю** — aksiraman; **спрей** — sprey.

**Vazifa.** Harorati nechada? U qachon shifokorga boradi?

Raqamni yozib oling.`,
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi: Dimaning tungi smenasi',
          minutes: 4,
          core: true,
          body: "Dima Jasurning o'rniga bir kecha ishladi va jurnalga yozdi. O'qing, tinglang, keyin tarjimani oching.",
          data: {
            hide: 'uz',
            words: [
              word(
                'Де́вять часо́в. Всё ти́хо. Я бу́ду хоро́ший администра́тор!',
                "Soat to'qqiz. Hammayoq tinch. Men yaxshi administrator bo'laman!"
              ),
              word(
                'Оди́ннадцать часо́в. У го́стя боли́т голова́. Я дал ему́ чай и лук.',
                "Soat o'n bir. Mehmonning boshi og'riyapti. Unga choy va piyoz berdim."
              ),
              word(
                'Час но́чи. Гость говори́т: «Мне не ну́жен лук!» Стра́нно.',
                "Tungi bir. Mehmon: «Piyoz kerak emas!» — deydi. G'alati."
              ),
              word(
                'Три часа́. Ба́рсик лежи́т на журна́ле и не дви́гается.',
                'Soat uch. Barsik jurnal ustida yotibdi va qimirlamayapti.'
              ),
              word(
                'Пять часо́в. Жасу́р пришёл! Он говори́т: «Иди́ спать, Ди́ма».',
                'Soat besh. Jasur keldi! U: «Borib uxla, Dima», — deydi.'
              ),
              word(
                'У него́ нет температу́ры. А у меня́… апчхи́!',
                "Uning isitmasi yo'q. Menda esa… apchxu!"
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tushundingizmi?',
          minutes: 2,
          body: 'Birinchi ikki savol — videolardan, qolgani hikoyadan.',
          data: {
            questions: [
              pick(
                'Vanya 30 rublga nima olgan?',
                ['tabletka', 'pryanik', 'tomchi'],
                1,
                'пря́ники — «eng yaxshi dori»!'
              ),
              pick('Ikkinchi videoda harorat nechada?', ['36,6', '37,5', '38,8'], 2, '38,8.'),
              pick(
                "Dima boshi og'rigan mehmonga nima berdi?",
                ['choy va piyoz', 'tabletka va suv', 'sirop'],
                0,
                'Я дал ему́ чай и лук.'
              ),
              pick(
                'Barsik qayerda yotibdi?',
                ['divanda', 'jurnal ustida', 'stol tagida'],
                1,
                'Ба́рсик лежи́т на журна́ле.'
              ),
              pick('Oxirida kim shamolladi?', ['Jasur', 'mehmon', 'Dima'], 2, 'А у меня́… апчхи́!'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 3,
          data: {
            dictation: [
              phrase('У го́стя боли́т голова́.', "Mehmonning boshi og'riyapti."),
              phrase('Всё ти́хо.', 'Hammayoq tinch.'),
              phrase('У него́ нет температу́ры.', "Uning isitmasi yo'q."),
            ],
            own: {
              task: "Siz tungi navbatchisiz. Jurnalga uchta qator yozing: soat nechada nima bo'ldi? Kulgili bo'lsin.",
              sample:
                'Де́сять часо́в. Всё ти́хо. Час но́чи. Кот ест мой у́жин. Три часа́. У меня́ боли́т голова́.',
            },
          },
        },
        {
          type: 'exercise',
          title: "Rolda gapirish: Nilufarning ko'rigi",
          minutes: 2,
          body: `2-kunni ochib, 62-epizodda «Rolda gapirish» ni bosing.

1. Avval **Nilufar** bo'ling: buyruqlarni ishonch bilan ayting.
2. Keyin yaqiningizga (yoki o'yinchoqqa) uchta buyruq bering: «Откро́йте рот», «Дыши́те», «Не дви́гайтесь».
3. Endi rol almashing: buyruqni eshiting va **bajaring**. Nafas olishni unutmang!`,
        },
        {
          type: 'words',
          title: "Ikkinchi to'lqin: 6-hafta",
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Кака́я у вас ко́мната?', 'Xonangiz qanday?'),
              word('Ма́ленькая, но чи́стая.', 'Kichkina, lekin toza.'),
              word('Э́та розе́тка не рабо́тает.', 'Bu rozetka ishlamayapti.'),
              word('Извини́те, душ не рабо́тает.', 'Kechirasiz, dush ishlamayapti.'),
              word('Ско́лько сто́ит ко́мната?', 'Xona qancha turadi?'),
              word('Я хочу́ снять ко́мнату.', 'Xona ijaraga olmoqchiman.'),
              word('Но́чью здесь шу́мно.', 'Kechasi bu yer shovqin.'),
            ],
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-13',
      title: '13-nazorat va missiya: dorixona',
      summary:
        "15 savolli test. Keyin missiya: shifokor va dorixona yoki ish joyida o'zini yomon his qilish.",
      items: [
        {
          type: 'quiz',
          title: '13-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Xato qilsangiz, natija tagida qaysi kunni takrorlash kerakligi chiqadi.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              pick('У меня́ … го́рло.', ['боли́т', 'боля́т'], 0, 'bitta → боли́т (1-kun).'),
              pick('У неё … ру́ки.', ['боли́т', 'боля́т'], 1, "ko'p → боля́т (1-kun)."),
              pick('«спина́» — bu…', ['bel', 'qorin', 'quloq'], 0, 'спина́ — bel (1-kun).'),
              typed(
                'Harorat?',
                ['37,8', '37.8', '37 8', 'три́дцать семь и во́семь'],
                '37,8 (1-kun).',
                'Температу́ра три́дцать семь и во́семь.'
              ),
              typed('вы: … ме́дленно! (говори́ть)', 'говори́те', 'undosh → -ите (2-kun).'),
              typed('ты: … кни́гу! (чита́ть)', 'чита́й', 'unli → -й (2-kun).'),
              pick(
                '«Ложи́тесь!» — bu…',
                ['Yoting!', "O'tiring!", 'Oching!'],
                0,
                'Ложи́тесь — yoting (2-kun).'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Как вы себя́ чу́вствуете?', 'Что у вас боли́т?', 'Каки́е жа́лобы?'],
                0,
                "O'zingizni qanday his qilyapsiz? (3-kun).",
                'Как вы себя́ чу́вствуете?'
              ),
              pick('«ана́лиз» — bu…', ['tahlil', 'bosim', 'retsept'], 0, 'ана́лиз — tahlil (3-kun).'),
              typed('табле́тки от … (ка́шель)', 'ка́шля', 'от + -я (4-kun).'),
              pick('два … в день', ['раз', 'ра́за'], 1, '2 → ра́за (4-kun).'),
              pick(
                '«по́сле еды́» — bu…',
                ['ovqatdan keyin', 'ovqatdan oldin', 'ovqatsiz'],
                0,
                'по́сле — keyin (4-kun).'
              ),
              typed('За́втра она́ … лежа́ть. (быть)', 'бу́дет', 'она́ бу́дет (5-kun).'),
              pick('Мы бу́дем … .', ['ждём', 'ждать', 'жда́ли'], 1, 'бу́дем + -ть (5-kun).'),
              pick(
                '«Я верну́сь в сре́ду» — bu…',
                ['Chorshanba kuni qaytaman', 'Chorshanba kuni ketaman', 'Chorshanbagacha kutaman'],
                0,
                'верну́сь — qaytaman (5-kun).'
              ),
            ],
          },
        },
        // ---------------------------------------------- Kundalik hayot
        {
          type: 'words',
          title: "Missiya so'zlari: shoshilinch holat",
          minutes: 4,
          goal: 'life',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi. O'zbekistonda tez yordam raqami — **103**.",
          data: {
            vocab: true,
            words: [
              word('ско́рая по́мощь', 'tez yordam', { hint: 'skoraya pomash' }),
              word('на́сморк', 'tumov', { hint: 'nasmark' }),
              word('просту́да', 'shamollash', { hint: 'prastuda' }),
              word('Меня́ тошни́т.', "Ko'nglim ayniyapti.", { hint: 'minya tashnit' }),
              word('Мне тру́дно дыша́ть.', 'Nafas olishim qiyin.', { hint: 'mnye trudna dishat' }),
              word('Он без созна́ния.', 'U hushsiz.', { hint: 'on byes saznaniya' }),
              word('Приезжа́йте сро́чно!', 'Tez keling!', { hint: 'priyizjayti srochna' }),
              word('Выздора́вливайте!', 'Tuzalib keting!', { hint: 'vizdaravlivayti' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: 'Namuna: bola uchun dori',
          minutes: 4,
          goal: 'life',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Dorixonada',
                lines: [
                  line(
                    'madina',
                    'Здра́вствуйте! У сы́на ка́шель и на́сморк.',
                    "Assalomu alaykum! O'g'lim yo'talyapti va tumovi bor.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Ско́лько ему́ лет? Температу́ра есть?',
                    'U necha yoshda? Isitmasi bormi?',
                    'Xodim'
                  ),
                  line(
                    'madina',
                    'Ему́ пять лет. Температу́ры нет.',
                    "Besh yoshda. Isitmasi yo'q.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Аллерги́я есть? Врач смотре́л его́?',
                    "Allergiyasi bormi? Shifokor ko'rdimi?",
                    'Xodim'
                  ),
                  line(
                    'madina',
                    'Аллерги́и нет. Вот реце́пт от врача́.',
                    "Allergiyasi yo'q. Mana shifokordan retsept.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Сиро́п — два ра́за в день, по́сле еды́.',
                    'Sirop — kuniga ikki marta, ovqatdan keyin.',
                    'Xodim'
                  ),
                  line(
                    'madina',
                    'Два ра́за в день, по́сле еды́. Спаси́бо!',
                    'Kuniga ikki marta, ovqatdan keyin. Rahmat!',
                    'Siz'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: "Betob bo'lsangiz, nima deysiz?",
          minutes: 3,
          goal: 'life',
          data: {
            questions: [
              pick(
                'Odam hushsiz yotibdi. Birinchi qadam:',
                [
                  "103 ga qo'ng'iroq: «Он без созна́ния. Приезжа́йте сро́чно!»",
                  'Dorixonaga borish',
                  'Xabar yozish',
                ],
                0,
                'Avval 103, keyin manzilni ayting.'
              ),
              pick(
                'Betob hamkasbingizga:',
                ['Выздора́вливайте!', 'С днём рожде́ния!', 'Прия́тного аппети́та!'],
                0,
                'Tuzalib keting!'
              ),
              pick(
                'Bemor nimadan shikoyat qilyapti?',
                ['Nafas olishi qiyin', "Ko'ngli ayniyapti", "Belida og'riq"],
                0,
                'Мне тру́дно дыша́ть.',
                'Мне тру́дно дыша́ть.'
              ),
              typed('У сы́на нет … . (аллерги́я)', 'аллерги́и', '-ия → -ии.'),
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: qabul va dorixona',
          minutes: 6,
          goal: 'life',
          body: `O'g'lingiz betob. Avval klinikaga qo'ng'iroq, keyin dorixona, oxirida onangizga xabar. O'zbekcha rejaga qarab **ruscha ayting** va ovozingizni yozing. Belgilarni o'ylab toping.

**O'zingizni baholang**, har biriga 1 ball:

- «У» dan keyingi shakl to'g'ri: у сы́на.
- Harorat va kunlar aytildi.
- Dori tartibini to'liq qaytardim.
- «Бу́ду / бу́дет» bor.
- 5 soniyadan uzoq to'xtamadim.`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word(
                'Здра́вствуйте! Я хочу́ записа́ться к врачу́.',
                '1. Salom bering va qabulga yoziling',
                { voice: 'madina' }
              ),
              word(
                'У сы́на ка́шель и температу́ра, три́дцать во́семь.',
                '2. Kim betob va nima bezovta qilyapti',
                { voice: 'madina' }
              ),
              word('Уже́ два дня. Аллерги́и нет.', '3. Necha kundan beri, allergiya bormi', {
                voice: 'madina',
              }),
              word(
                'Вот реце́пт. У вас есть сиро́п от ка́шля?',
                "4. Dorixonada retseptni bering va dorini so'rang",
                { voice: 'madina' }
              ),
              word('Два ра́за в день, по́сле еды́. Пра́вильно?', '5. Tartibni qaytarib ayting', {
                voice: 'madina',
              }),
              word(
                'Ма́ма, за́втра мы бу́дем до́ма. Он бу́дет лежа́ть.',
                '6. Onangizga ertangi rejani ayting',
                { voice: 'madina' }
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: uydagi dori qutisi',
          minutes: 4,
          goal: 'life',
          body: `Bu topshiriq ekrandan tashqarida bajariladi.

1. Uydagi dori qutisini oching. Har narsani ruscha ayting: табле́тки, ка́пли, мазь, пла́стырь. **Hech narsani ichmang**, faqat nomlang.
2. Bitta qutidagi ruscha yozuvni o'qing. «До еды́» yoki «по́сле еды́» ni toping.
3. Yaroqlilik muddatini tekshiring (**срок го́дности**). Muddati o'tgan bo'lsa, uni ishlatmang.
4. Eshik yoniga qog'oz yopishtiring: **103**, manzilingiz ruscha va «Приезжа́йте сро́чно!»`,
        },
        // ---------------------------------------------- Ish
        {
          type: 'words',
          title: "Missiya so'zlari: ish joyida",
          minutes: 4,
          goal: 'work',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi. O'zbekistonda tez yordam raqami — **103**.",
          data: {
            vocab: true,
            words: [
              word('тра́вма', 'jarohat', { hint: 'travma' }),
              word('апте́чка', 'dori qutisi', { hint: 'aptyechka', example: 'Где апте́чка?' }),
              word('ско́рая по́мощь', 'tez yordam', { hint: 'skoraya pomash' }),
              word('Он упа́л.', 'U yiqildi.', { hint: 'on upal' }),
              word('Я поре́зал ру́ку.', "Qo'limni kesib oldim. (ayol: поре́зала)", {
                hint: 'ya paryezal ruku',
              }),
              word('Мо́жно мне уйти́ домо́й?', "Uyga ketsam bo'ladimi?", {
                hint: 'mojna mnye uyti damoy',
              }),
              word('замени́ть', "o'rnini bosmoq", {
                hint: 'zaminit',
                example: 'Кто мо́жет меня́ замени́ть?',
              }),
              word('Выздора́вливайте!', 'Tuzalib keting!', { hint: 'vizdaravlivayti' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: 'Namuna: ishda ahvolim yomonlashdi',
          minutes: 4,
          goal: 'work',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Boshliq bilan',
                lines: [
                  line(
                    'madina',
                    'Извини́те, мне пло́хо. Боли́т голова́, и температу́ра.',
                    "Kechirasiz, ahvolim yomon. Boshim og'riyapti, isitmam ham bor.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Сади́тесь! Воды́? Вы́звать врача́?',
                    "O'tiring! Suv beraymi? Shifokor chaqiraymi?",
                    'Boshliq'
                  ),
                  line(
                    'madina',
                    'Нет, спаси́бо. Мо́жно мне уйти́ домо́й?',
                    "Yo'q, rahmat. Uyga ketsam bo'ladimi?",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Коне́чно. А кто мо́жет вас замени́ть?',
                    "Albatta. O'rningizni kim bosa oladi?",
                    'Boshliq'
                  ),
                  line(
                    'madina',
                    'А́нна бу́дет рабо́тать до шести́. Она́ зна́ет.',
                    'Oltigacha Anna ishlaydi. U biladi.',
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Хорошо́. За́втра вам на́до к врачу́. Спра́вка обяза́тельно!',
                    "Yaxshi. Ertaga shifokorga borishingiz kerak. Ma'lumotnoma shart!",
                    'Boshliq'
                  ),
                  line(
                    'madina',
                    'Да, я напишу́ вам за́втра. Спаси́бо!',
                    'Ha, ertaga sizga yozaman. Rahmat!',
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
                "Hamkasbingiz yiqildi, oyog'i og'riyapti. Telefonda:",
                ['Он упа́л. У него́ боли́т нога́.', 'Он опозда́л.', 'Он на больни́чном.'],
                0,
                "Nima bo'ldi + qayeri og'riyapti."
              ),
              pick(
                "Qo'lingizni kesib oldingiz. Nima so'raysiz?",
                ['Где апте́чка?', 'Где ка́сса?', 'Где ключ?'],
                0,
                'апте́чка — dori qutisi.'
              ),
              typed('За́втра меня́ не … . (быть)', 'бу́дет', 'меня́ не бу́дет.'),
              pick(
                'Boshliq nima dedi?',
                ["Ma'lumotnoma kerak", 'Ariza kerak', 'Imzo kerak'],
                0,
                'Нужна́ спра́вка от врача́.',
                'Нужна́ спра́вка от врача́.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: ishda betob',
          minutes: 6,
          goal: 'work',
          body: `Avval o'zingiz betobsiz, keyin hamkasbingiz yiqiladi. O'zbekcha rejaga qarab **ruscha ayting** va ovozingizni yozing. Bu mashq: haqiqatda 103 ga termang.

**O'zingizni baholang**, har biriga 1 ball:

- «Боли́т / боля́т» to'g'ri.
- Manzil to'liq: ko'cha, uy, qavat.
- «Бу́дет рабо́тать» bor.
- Qaytish kuni aytildi.
- 5 soniyadan uzoq to'xtamadim.`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word('Извини́те, мне пло́хо. У меня́ боли́т голова́.', '1. Ahvolingizni ayting', {
                voice: 'madina',
              }),
              word('Мо́жно мне уйти́ домо́й?', "2. Ruxsat so'rang", { voice: 'madina' }),
              word('А́нна бу́дет рабо́тать до шести́.', "3. O'rningizda kim va qachongacha ishlaydi", {
                voice: 'madina',
              }),
              word('Я верну́сь в сре́ду.', '4. Qachon qaytasiz', { voice: 'madina' }),
              word(
                'Алло́! Мой колле́га упа́л. У него́ боли́т нога́.',
                "5. Tez yordamga: kim, nima bo'ldi, nima og'riyapti",
                { voice: 'madina' }
              ),
              word(
                'У́лица Навои́, дом де́сять, второ́й эта́ж. Приезжа́йте сро́чно!',
                "6. Manzilni ayting va tez kelishni so'rang",
                { voice: 'madina' }
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: ishdagi xavfsizlik',
          minutes: 4,
          goal: 'work',
          body: `Bu topshiriq ekrandan tashqarida bajariladi.

1. Ish joyingizda **апте́чка** qayerda? Toping va ruscha ayting: «Апте́чка в шкафу́».
2. Ish manzilingizni ruscha yozib, telefoningizga saqlang: ko'cha, uy, qavat.
3. Boshliqqa to'rt gapli namuna xabar tayyorlab qo'ying: salom → nima bo'ldi → shifokor nima dedi → qachon qaytasiz. Kerak bo'lganda tayyor turadi.
4. Hamkasbingiz yoki yaqiningiz bilan mashq qiling: u betob, siz «Что у вас боли́т?» deb so'raysiz va «Выздора́вливайте!» deysiz.`,
        },
        {
          type: 'notebook',
          title: 'Yozish: kecha, bugun, ertaga',
          minutes: 5,
          data: {
            dictation: [
              phrase('Что у вас боли́т?', "Qayeringiz og'riyapti?"),
              phrase('Сиро́п — два ра́за в день.', 'Sirop — kuniga ikki marta.'),
              phrase('Послеза́втра я бу́ду рабо́тать.', 'Indinga ishlayman.'),
            ],
            own: {
              task: 'Uch zamonda uchta gap yozing: «Вчера́ я…», «Сего́дня я…», «За́втра я бу́ду…».',
              sample:
                'Вчера́ у меня́ боле́ла голова́. Сего́дня я до́ма, пью чай и чита́ю. За́втра я бу́ду рабо́тать.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Hafta yakuni',
          minutes: 2,
          body: `**Bu hafta siz:**

- qayeringiz og'riyotganini aytasiz;
- shifokor va xodimning buyruqlarini tushunasiz;
- dorixonada so'raysiz va tartibni qaytarasiz;
- kelasi zamonda gapirasiz.

**Endi sizda uchta zamon bor!**

| Вчера́ | Сего́дня | За́втра |
|---|---|---|
| боле́л | лежу́ | бу́ду рабо́тать |

**Keyingi hafta:** ikkita aka-uka, ikkita imtihon. Sardor Qozonda ish suhbatiga boradi, Jasur esa bir o'zi o'n kishilik guruhni kutib oladi. «Я рабо́таю администра́тором!»`,
        },
      ],
    },
  ],
};
