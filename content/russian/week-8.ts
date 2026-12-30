import type { CourseContent } from '../../src/server/content/format';

import { drill } from './drill';
import { build } from './build';
import { picture } from './pictures';
import { line, pick, word, typed, phrase } from './helpers';

// ----------------------------------------------------------------------

const SELF_TEST =
  "O'zbekchasini o'qing → **ovoz chiqarib** ruschasini ayting → keyin javobni ochib, tinglang.";

const BUILD = "So'zlarni to'g'ri tartibda bosing. Diqqat: ortiqcha so'z ham bor.";

export const week8: CourseContent['modules'][number] = {
  slug: 'h08-vaqt-va-oraliq-nazorat',
  title: '8-hafta. Vaqt, jadval va oraliq nazorat',
  description:
    "45 so'z va ibora: hafta kunlari, soat, ish jadvali, e'lonlar. Yarim yo'l: 5 qismli oraliq nazorat.",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'hafta-kunlari',
      title: 'Hafta kunlari',
      summary:
        "Jasur bilan Dima bitta smenaga keldi: kim adashdi? Hafta kunlarini va «в сре́ду» shaklini o'rganasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 7-hafta',
          minutes: 5,
          data: {
            questions: [
              typed('Да́йте, пожа́луйста, … . (ры́ба)', 'ры́бу', '-а → -у.'),
              pick('«ски́дка» — bu…', ['qaytim', 'chegirma', 'hisob'], 1, 'ски́дка — chegirma.'),
              typed('Narxni yozing.', ['300', 'три́ста'], 'три́ста — 300.', 'три́ста'),
              typed('Я … чай. (пить)', 'пью', 'я пью.'),
              pick('кило́ …', ['мя́со', 'мя́са', 'мя́су'], 1, 'кило́ мя́са — tayyor ibora.'),
              pick(
                'Nimani eshitdingiz?',
                ['Счёт, пожа́луйста!', 'Чек, пожа́луйста!', 'Чай, пожа́луйста!'],
                0,
                'Hisob, iltimos!',
                'Счёт, пожа́луйста!'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '36-epizod: «Сегодня среда!»',
          minutes: 8,
          core: true,
          body: `Ertalab, hostel. Jasur ishga keldi. Lekin uning stulida Dima o'tiribdi.

**Yordamchi so'zlar** (yodlash shart emas): **дни неде́ли** — hafta kunlari; **повтори́** — takrorla; **вот ви́дишь** — ko'rdingmi.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Ikki kishi, bitta stul',
                lines: [
                  line(
                    'jasur',
                    'До́брое у́тро! Ди́ма? Что ты здесь де́лаешь?',
                    'Xayrli tong! Dima? Bu yerda nima qilyapsan?'
                  ),
                  line(
                    'dima',
                    'Я рабо́таю. Сего́дня моя́ сме́на.',
                    'Ishlayapman. Bugun mening smenam.'
                  ),
                  line(
                    'jasur',
                    'Нет, моя́! Вот: «Жасу́р — четве́рг».',
                    "Yo'q, meniki! Mana: «Jasur — payshanba»."
                  ),
                  line(
                    'dima',
                    'Да, четве́рг. А сего́дня среда́!',
                    'Ha, payshanba. Bugun esa chorshanba!'
                  ),
                  line(
                    'jasur',
                    'Как среда́?! Четы́ре… четве́рг… Э́то не сего́дня?',
                    "Qanaqasiga chorshanba?! To'rt… «chetverg»… Bu bugun emasmi?"
                  ),
                  line('dima', 'Нет! Четве́рг — за́втра.', "Yo'q! Payshanba — ertaga."),
                ],
              },
              {
                title: '2-sahna. Rustam aka keldi',
                lines: [
                  line(
                    'rustam',
                    'Жасу́р! Почему́ ты здесь? У тебя́ сего́дня выходно́й!',
                    'Jasur! Nega bu yerdasan? Bugun dam olish kuning-ku!'
                  ),
                  line(
                    'jasur',
                    'Извини́те! Я пло́хо зна́ю дни неде́ли.',
                    'Kechirasiz! Hafta kunlarini yomon bilaman.'
                  ),
                  line(
                    'rustam',
                    'Повтори́: понеде́льник, вто́рник, среда́, четве́рг, пя́тница!',
                    'Takrorla: dushanba, seshanba, chorshanba, payshanba, juma!'
                  ),
                  line(
                    'jasur',
                    'Понеде́льник, вто́рник, среда́, четве́рг, пя́тница!',
                    'Dushanba, seshanba, chorshanba, payshanba, juma!'
                  ),
                  line(
                    'rustam',
                    'Хорошо́! Ты рабо́таешь в четве́рг. За́втра!',
                    'Yaxshi! Sen payshanba kuni ishlaysan. Ertaga!'
                  ),
                  line('dima', 'А я за́втра сплю!', 'Men esa ertaga uxlayman!'),
                ],
              },
            ],
            choice: pick(
              'Jadvalda: «Ва́ша сме́на — вто́рник». Qachon kelasiz?',
              ['Dushanba kuni', 'Seshanba kuni', 'Chorshanba kuni'],
              1,
              'вто́рник — seshanba. Ruslar dushanbadan sanaydi: второ́й (ikkinchi) → вто́рник.'
            ),
            after:
              "Jasur nega adashdi? «Четверг» so'zi «четыре» ga o'xshaydi, «chorshanba» esa «chor», ya'ni to'rt. Lekin bular ikki xil kun! Ertaga ish soat to'qqizda. Endi u aniq kech qolmaydi… shundaymi?",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: hafta kunlari",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('понеде́льник', 'dushanba', {
                hint: 'panidyelnik',
                example: 'В понеде́льник я рабо́таю.',
              }),
              word('вто́рник', 'seshanba', { hint: 'ftornik', example: 'второ́й → вто́рник' }),
              word('среда́', 'chorshanba', { hint: 'srida', example: 'Сего́дня среда́.' }),
              word('четве́рг', 'payshanba', { hint: 'chitvyerk', example: 'четы́ре → четве́рг' }),
              word('пя́тница', 'juma', { hint: 'pyatnitsa', example: 'пять → пя́тница' }),
              word('суббо́та', 'shanba', { hint: 'subota', example: 'Суббо́та — выходно́й.' }),
              word('воскресе́нье', 'yakshanba', {
                hint: 'vaskrisyenye',
                example: 'В воскресе́нье я отдыха́ю.',
              }),
              word('сего́дня', 'bugun', { hint: 'sivodnya', example: 'Что ты де́лаешь сего́дня?' }),
              word('за́втра', 'ertaga', { hint: 'zaftra', example: 'За́втра пя́тница.' }),
              word('вчера́', 'kecha', {
                hint: 'fchira',
                example: 'Вчера́ — вто́рник, сего́дня — среда́.',
              }),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Qaysi kuni? «В понеде́льник», «в сре́ду»',
          minutes: 5,
          body: `O'zbekcha "dushanba **kuni**" — ruscha «**в** понеде́льник».

| Kun (nima?) | Qaysi kuni? (когда́?) |
|---|---|
| понеде́льник | **в** понеде́льник |
| вто́рник | **во** вто́рник |
| сред**а́** | **в** сре́д**у** |
| четве́рг | **в** четве́рг |
| пя́тниц**а** | **в** пя́тниц**у** |
| суббо́т**а** | **в** суббо́т**у** |
| воскресе́нье | **в** воскресе́нье |

Bu tanish qoida: 7-haftadagi kabi **-а → -у** (ры́ба → ры́бу).

**Tuzoq!** Ruslar haftani dushanbadan sanaydi:

- **втор**о́й (2-) → **вто́р**ник = seshanba ("se" — uch!)
- **чет**ы́ре (4) → **чет**ве́рг = payshanba ("panj" — besh!)
- **пят**ь (5) → **пя́т**ница = juma

> Сего́дня, за́втра, вчера́ oldiga «в» qo'yilmaydi: «Я рабо́таю **за́втра**».`,
          data: {
            hide: 'ru',
            words: [
              word('Я рабо́таю в понеде́льник.', 'Dushanba kuni ishlayman.'),
              word('Во вто́рник у меня́ выходно́й.', 'Seshanba kuni dam olaman.'),
              word('В сре́ду мы у́чим ру́сский язы́к.', "Chorshanba kuni rus tilini o'rganamiz."),
              word('В пя́тницу ве́чером я гуля́ю.', 'Juma kuni kechqurun sayr qilaman.'),
              word('Что вы де́лаете в суббо́ту?', 'Shanba kuni nima qilasiz?'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Qaysi kun?',
          minutes: 4,
          data: {
            questions: [
              pick(
                'четве́рг — bu…',
                ['chorshanba', 'payshanba', 'juma'],
                1,
                'четве́рг — payshanba, chorshanba emas!'
              ),
              typed('Я рабо́таю в … . (среда́)', 'сре́ду', '-а → -у.'),
              pick('… вто́рник', ['в', 'во', 'на'], 1, "во вто́рник — talaffuz oson bo'lishi uchun."),
              pick(
                'Сего́дня пя́тница. За́втра — …',
                ['суббо́та', 'четве́рг', 'воскресе́нье'],
                0,
                'Jumadan keyin — shanba.'
              ),
              pick(
                'Сего́дня понеде́льник. Вчера́ — …',
                ['вто́рник', 'суббо́та', 'воскресе́нье'],
                2,
                'Dushanbadan oldin — yakshanba.'
              ),
              typed('В … я отдыха́ю. (суббо́та)', 'суббо́ту', '-а → -у.'),
            ],
          },
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: qaysi kun?',
          minutes: 2,
          body: `**Сего́дня** — "sivodnya": **г → v** (его́ kabi). **Вто́рник, вчера́, за́втра** — "ftornik, fchira, zaftra": «в» jarangsiz undosh oldida "f". **Четве́рг** oxirida "k": "chitvyerk".`,
          data: drill('понеде́льник вто́рник среда́ четве́рг пя́тница суббо́та воскресе́нье', [
            ['В четве́рг.', 'вто́рник четве́рг', 'четве́рг'],
            ['Во вто́рник.', 'вто́рник четве́рг', 'вто́рник'],
            ['В сре́ду.', 'среда́ пя́тница суббо́та', 'среда́'],
            ['В пя́тницу.', 'среда́ пя́тница', 'пя́тница'],
            ['В суббо́ту.', 'суббо́та воскресе́нье', 'суббо́та'],
            ['Вчера́.', 'вчера́ за́втра', 'вчера́'],
            ['За́втра понеде́льник.', 'понеде́льник воскресе́нье', 'понеде́льник'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: `${BUILD} Kun nomining oxiriga qarang.`,
          data: build([
            [
              'Dushanba kuni ishlayman.',
              'Я рабо́таю в понеде́льник.',
              { extra: 'во', also: ['В понеде́льник я рабо́таю.', 'Я в понеде́льник рабо́таю.'] },
            ],
            [
              'Chorshanba kuni dam olaman.',
              'В сре́ду у меня́ выходно́й.',
              { extra: 'среда́', also: ['У меня́ выходно́й в сре́ду.', 'У меня́ в сре́ду выходно́й.'] },
            ],
            [
              'Ertaga smenam bor.',
              'За́втра у меня́ сме́на.',
              { extra: 'вчера́', also: ['У меня́ за́втра сме́на.', 'У меня́ сме́на за́втра.'] },
            ],
            [
              'Shanba kuni nima qilasiz?',
              'Что вы де́лаете в суббо́ту?',
              {
                extra: 'суббо́та',
                also: [
                  'В суббо́ту что вы де́лаете?',
                  'Вы что де́лаете в суббо́ту?',
                  'Что в суббо́ту вы де́лаете?',
                  'Что вы в суббо́ту де́лаете?',
                ],
              },
            ],
            [
              'Seshanba kuni bozor ishlamaydi.',
              'Во вто́рник ры́нок не рабо́тает.',
              {
                extra: 'в',
                also: ['Ры́нок не рабо́тает во вто́рник.', 'Ры́нок во вто́рник не рабо́тает.'],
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
              pick('"Seshanba"', ['понеде́льник', 'вто́рник', 'среда́'], 1, 'вто́рник — seshanba.'),
              typed('"Bugun" deb yozing.', 'сего́дня', 'сего́дня — «г» yoziladi, "v" o\'qiladi.'),
              typed('У меня́ сме́на в … . (пя́тница)', 'пя́тницу', '-а → -у.'),
              pick(
                'Nimani eshitdingiz?',
                ['В четве́рг.', 'Во вто́рник.', 'В сре́ду.'],
                0,
                'Payshanba kuni.',
                'В четве́рг.'
              ),
              pick('«вчера́» — bu…', ['ertaga', 'bugun', 'kecha'], 2, 'вчера́ — kecha.'),
              pick(
                'Haftaning oxirgi kuni:',
                ['суббо́та', 'воскресе́нье', 'пя́тница'],
                1,
                'воскресе́нье — yakshanba.'
              ),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 6,
          body: 'Diqqat: ruschada hafta kunlari gap ichida **kichik** harf bilan yoziladi.',
          data: {
            copy: [
              phrase('понеде́льник', 'dushanba'),
              phrase('вто́рник', 'seshanba'),
              phrase('среда́', 'chorshanba'),
              phrase('четве́рг', 'payshanba'),
              phrase('пя́тница', 'juma'),
              phrase('суббо́та', 'shanba'),
              phrase('воскресе́нье', 'yakshanba'),
            ],
            dictation: [
              phrase('Сего́дня среда́.', 'Bugun chorshanba.'),
              phrase('В пя́тницу у меня́ сме́на.', 'Juma kuni smenam bor.'),
              phrase('Что ты де́лаешь за́втра?', 'Ertaga nima qilasan?'),
            ],
            own: {
              task: 'Haftangiz haqida uchta gap yozing: qaysi kuni ishlaysiz, qaysi kuni dam olasiz, qaysi kuni oila bilansiz.',
              sample:
                'Я рабо́таю в понеде́льник и в сре́ду. В суббо́ту у меня́ выходно́й. В воскресе́нье мы до́ма.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: hafta kunlarini aytaman; qaysi kuni ishlashim va dam olishimni aytaman.

**Ertaga:** Jasur soat oltida uyg'ondi. Shunda ham kech qoldi. Qanday qilib?`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'soat-necha',
      title: '«Сколько времени?»',
      summary:
        "Soatni so'raysiz, aytasiz va eshitib yozasiz. Час, часа́ yoki часо́в: uchta shakl, bitta oson qoida.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick(
                '«среда́» — bu…',
                ['seshanba', 'chorshanba', 'payshanba'],
                1,
                'среда́ — chorshanba.'
              ),
              typed('Я рабо́таю в … . (суббо́та)', 'суббо́ту', '-а → -у.'),
              pick(
                'Вчера́ — вто́рник. Сего́дня — …',
                ['среда́', 'понеде́льник', 'четве́рг'],
                0,
                'Seshanbadan keyin chorshanba.'
              ),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['12', 'двена́дцать'],
                'двена́дцать — 12.',
                'двена́дцать'
              ),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['45', 'со́рок пять'],
                'со́рок пять — 45.',
                'со́рок пять'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['В пя́тницу.', 'В понеде́льник.', 'В воскресе́нье.'],
                1,
                'Dushanba kuni.',
                'В понеде́льник.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: soat",
          minutes: 5,
          core: true,
          data: {
            vocab: true,
            words: [
              word('час', 'soat (1 soat)', { hint: 'chas', example: 'оди́н час' }),
              word('мину́та', 'daqiqa', { hint: 'minuta', example: 'пять мину́т' }),
              word('полчаса́', 'yarim soat', { hint: 'polchisa', example: 'Переры́в — полчаса́.' }),
              word('неде́ля', 'hafta', { hint: 'nidyelya', example: 'ка́ждая неде́ля' }),
              word('ра́но', 'erta', { hint: 'rana', example: 'Ещё ра́но!' }),
              word('по́здно', 'kech', { hint: 'pozna', example: 'Уже́ по́здно. (уже́ — allaqachon)' }),
              word('нача́ло', 'boshlanish', {
                hint: 'nachala',
                example: 'Нача́ло — в де́вять часо́в.',
              }),
              word('коне́ц', 'oxir, tugash', { hint: 'kanyets', example: 'Коне́ц сме́ны — ве́чером.' }),
              word('откры́то', 'ochiq', {
                hint: 'atkrita',
                example: 'Магази́н откры́т. Здесь откры́то.',
              }),
              word('закры́то', 'yopiq', { hint: 'zakrita', example: 'В воскресе́нье закры́то.' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '37-epizod: «Ещё рано!»',
          minutes: 8,
          core: true,
          body: `Payshanba, tong. Jasur bugun kech qolmaslikka qasam ichgan.

**Yordamchi so'z** (yodlash shart emas): **сли́шком** — haddan tashqari.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Soat olti',
                lines: [
                  line(
                    'anna',
                    'Жасу́р, почему́ вы не спи́те? Ещё ра́но!',
                    'Jasur, nega uxlamayapsiz? Hali erta-ku!'
                  ),
                  line('jasur', 'Ско́лько вре́мени?', "Soat necha bo'ldi?"),
                  line('anna', 'Шесть часо́в!', 'Olti!'),
                  line(
                    'jasur',
                    'У меня́ сего́дня сме́на. Нача́ло в де́вять часо́в.',
                    "Bugun smenam bor. Boshlanishi soat to'qqizda."
                  ),
                  line(
                    'anna',
                    'Хо́стел ря́дом! У вас три часа́!',
                    'Xostel yonginada! Uch soat vaqtingiz bor!'
                  ),
                  line(
                    'jasur',
                    'Три часа́? Отли́чно! Ещё полчаса́!',
                    "Uch soatmi? Zo'r! Yana yarim soat (uxlayman)!"
                  ),
                ],
              },
              {
                title: '2-sahna. Yarim soat…',
                lines: [
                  line(
                    'anna',
                    'Жасу́р! Вы спи́те?! Ско́лько вре́мени?!',
                    'Jasur! Uxlayapsizmi?! Soat necha?!'
                  ),
                  line('jasur', 'Сейча́с… семь часо́в?', 'Hozir… yettimi?'),
                  line(
                    'anna',
                    'Нет! Де́вять часо́в два́дцать мину́т!',
                    "Yo'q! To'qqizdan yigirma daqiqa o'tdi!"
                  ),
                  line('jasur', 'Ой! По́здно! О́чень по́здно!', 'Voy! Kech! Juda kech!'),
                ],
              },
              {
                title: '3-sahna. Xostel eshigi',
                lines: [
                  line('olga', 'Почему́ здесь закры́то?', 'Nega bu yer yopiq?', 'Mehmon ayol'),
                  line(
                    'jasur',
                    'Извини́те! Сейча́с откры́то! До́брое у́тро!',
                    'Kechirasiz! Hozir ochiq! Xayrli tong!'
                  ),
                  line(
                    'olga',
                    'У́тро?.. Сейча́с де́вять три́дцать!',
                    "Tongmi?.. Hozir to'qqiz yarim-ku!",
                    'Mehmon ayol'
                  ),
                ],
              },
            ],
            choice: pick(
              "Ko'chada soatni so'ramoqchisiz:",
              ['Извини́те, ско́лько вре́мени?', 'Извини́те, ско́лько сто́ит?', 'Извини́те, где вре́мя?'],
              0,
              "«Ско́лько вре́мени?» — Soat necha? «Кото́рый час?» ham shu ma'noda."
            ),
            after:
              "Stol ustida xat yotibdi. Rustam akaning xati: «В пятницу в 10:00 — встреча. Жасур, вовремя!» Jasur telefoniga beshta budilnik qo'ydi.",
          },
        },
        {
          type: 'grammar',
          title: 'Час, часа́, часо́в',
          minutes: 5,
          body: `**Ско́лько вре́мени?** — Soat necha?

| Son | Soat | Daqiqa |
|---|---|---|
| **1**, 21 | час | мину́та |
| **2, 3, 4**, 22, 23 | час**а́** | мину́т**ы** |
| **5–20** | час**о́в** | мину́т |

Bu «ты́сяча, ты́сячи, ты́сяч» bilan bir xil naqsh!

**Soat nechada?** — yana **в**: **в** де́вять часо́в, **в** два часа́, **в** час.

**Eng oson usul:** faqat raqamlarni ayting. Hamma tushunadi: 9:30 → «де́вять три́дцать», 14:15 → «четы́рнадцать пятна́дцать».

**Kun qismi** kerak bo'lsa (tayyor iboralar): во́семь часо́в **утра́**, два часа́ **дня**, семь часо́в **ве́чера**, два часа́ **но́чи**.

> O'zbekchada "soat to'qqizda", ruschada son oldin: «в **де́вять** часо́в».`,
          data: {
            hide: 'ru',
            words: [
              word('Сейча́с час.', 'Hozir soat bir.'),
              word('Сейча́с три часа́.', 'Hozir soat uch.'),
              word('Сейча́с де́сять часо́в.', "Hozir soat o'n."),
              word('Я за́втракаю в во́семь часо́в.', 'Soat sakkizda nonushta qilaman.'),
              word('Обе́д в час.', 'Tushlik soat birda.'),
              word('семь часо́в ве́чера', 'kechki soat yetti'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Soat diktanti',
          minutes: 5,
          body: 'Eshiting va raqam bilan yozing. Masalan: 9:30.',
          data: {
            questions: [
              {
                ...typed(
                  'Rasmdagi soat necha?',
                  ['1:00', '01:00', '1', '1.00', '13:00', 'час', 'оди́н час'],
                  'час — 1:00.'
                ),
                image: picture('chas'),
              },
              typed(
                'Soat necha?',
                ['7:00', '07:00', '7', '7.00', 'семь часо́в'],
                'семь часо́в — 7:00.',
                'семь часо́в'
              ),
              typed(
                'Soat necha?',
                ['3:00', '03:00', '3', '3.00', '15:00', 'три часа́'],
                'три часа́ — 3:00.',
                'три часа́'
              ),
              typed(
                'Soat necha?',
                ['10:30', '10.30', '10 30', 'де́сять три́дцать'],
                'де́сять три́дцать — 10:30.',
                'де́сять три́дцать'
              ),
              typed(
                'Soat necha?',
                ['8:15', '08:15', '8.15', '8 15', 'во́семь пятна́дцать'],
                'во́семь пятна́дцать — 8:15.',
                'во́семь пятна́дцать'
              ),
              pick(
                'Qaysi vaqt?',
                ['12:20', '2:20', '20:12'],
                0,
                'двена́дцать два́дцать — 12:20.',
                'двена́дцать два́дцать'
              ),
              pick(
                'Qaysi vaqt?',
                ['6:50', '6:15', '16:50'],
                0,
                'шесть пятьдеся́т — 6:50.',
                'шесть пятьдеся́т'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: 'Talaffuz: ikki xil savol ohangi',
          minutes: 2,
          body: `**So'roq so'zi bor** (когда́, где, ско́лько): ohang shu so'zda baland, oxirida **pasayadi** ↘.

**So'roq so'zi yo'q**: ohang asosiy so'zda keskin **ko'tariladi** ↗. "-mi" qo'shimchasi o'rnini ohang bajaradi.

«А вы?» — ham ko'tariladi ↗. Tinglang va qo'lingiz bilan ohangni chizing.`,
          data: {
            words: [
              word('Когда́ нача́ло?', '↘ Boshlanishi qachon?'),
              word('Ско́лько вре́мени?', '↘ Soat necha?'),
              word('Сего́дня откры́то?', '↗ Bugun ochiqmi?'),
              word('Вы рабо́таете в суббо́ту?', '↗ Shanba kuni ishlaysizmi?'),
              word('Я рабо́таю. А вы?', '↗ Men ishlayman. Siz-chi?'),
            ],
          },
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: час, часа́, часо́в',
          minutes: 2,
          body: 'Urg\'u oxirida bo\'lgani uchun «часа́» va «часо́в» boshida "chi" eshitiladi: "chisa", "chisof". Eshitib, shaklni yoki sonni toping.',
          data: drill('час часа́ часо́в мину́та полчаса́ откры́то закры́то', [
            ['три часа́', 'час часа́ часо́в', 'часа́'],
            ['семь часо́в', 'час часа́ часо́в', 'часо́в'],
            ['оди́н час', 'час часа́ часо́в', 'час'],
            ['два часа́', '2 12', '2'],
            ['двена́дцать часо́в', '2 12', '12'],
            ['Здесь закры́то.', 'откры́то закры́то', 'закры́то'],
            ['Ещё ра́но.', 'ра́но по́здно', 'ра́но'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            [
              'Kechirasiz, soat necha?',
              'Извини́те, ско́лько вре́мени?',
              { extra: 'сто́ит', also: ['Ско́лько вре́мени, извини́те?'] },
            ],
            ['Hozir soat uch.', 'Сейча́с три часа́.', { extra: 'часо́в', also: ['Три часа́ сейча́с.'] }],
            [
              'Soat sakkizda nonushta qilaman.',
              'Я за́втракаю в во́семь часо́в.',
              {
                extra: 'часа́',
                also: ['В во́семь часо́в я за́втракаю.', 'Я в во́семь часо́в за́втракаю.'],
              },
            ],
            [
              'Yarim soat vaqtim bor.',
              'У меня́ есть полчаса́.',
              { extra: 'я', also: ['Полчаса́ у меня́ есть.', 'Есть у меня́ полчаса́.'] },
            ],
            [
              'Yakshanba kuni bu yer yopiq.',
              'В воскресе́нье здесь закры́то.',
              {
                extra: 'откры́то',
                also: [
                  'Здесь закры́то в воскресе́нье.',
                  'Здесь в воскресе́нье закры́то.',
                  'В воскресе́нье закры́то здесь.',
                ],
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
              pick('два …', ['час', 'часа́', 'часо́в'], 1, '2, 3, 4 → часа́.'),
              pick('пять …', ['час', 'часа́', 'часо́в'], 2, '5–20 → часо́в.'),
              typed(
                'Soat necha?',
                ['9:30', '09:30', '9.30', '9 30', 'де́вять три́дцать'],
                'де́вять три́дцать — 9:30.',
                'де́вять три́дцать'
              ),
              typed(
                '"Soat necha?" deb yozing.',
                ['Ско́лько вре́мени?', 'Кото́рый час?', 'Ско́лько сейча́с вре́мени?'],
                'Ско́лько вре́мени?'
              ),
              pick(
                '«полчаса́» — bu…',
                ['yarim soat', 'bir soat', 'ikki soat'],
                0,
                'пол- — yarim (полкило́ kabi).'
              ),
              {
                ...pick(
                  "Do'kon eshigida qulf turibdi:",
                  ['откры́то', 'закры́то', 'ра́но'],
                  1,
                  'закры́то — yopiq.'
                ),
                image: picture('zakryto'),
              },
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 4,
          data: {
            copy: [
              phrase('час', 'soat (1)'),
              phrase('три часа́', 'soat uch'),
              phrase('де́вять часо́в', "soat to'qqiz"),
              phrase('откры́то', 'ochiq'),
              phrase('закры́то', 'yopiq'),
            ],
            dictation: [
              phrase('Ско́лько вре́мени?', 'Soat necha?'),
              phrase('Уже́ де́сять часо́в.', "Soat o'n bo'ldi."),
              phrase('Обе́д в час.', 'Tushlik soat birda.'),
            ],
            own: {
              task: "Soat nechada nonushta, tushlik va kechki ovqat qilasiz? Uchta gap yozing, sonlarni so'z bilan.",
              sample: 'Я за́втракаю в семь часо́в. Я обе́даю в час. Я у́жинаю в во́семь часо́в.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: soatni so'rayman va aytaman; vaqtni eshitib yozaman; ikki xil savol ohangini farqlayman.

**Ertaga:** Rustam akaning yig'ilishi. Jasurga birinchi sinov beriladi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'jadval-va-smena',
      title: 'Ish jadvali va smena',
      summary:
        "Ish qachon boshlanadi va tugaydi, kim band, kim bo'sh. Jadval o'qiysiz va «kechikaman» deb xabar yozasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('четы́ре …', ['час', 'часа́', 'часо́в'], 1, '2, 3, 4 → часа́.'),
              typed(
                'Soat necha?',
                ['11:00', '11', '11.00', '23:00', 'оди́ннадцать часо́в'],
                '11:00.',
                'оди́ннадцать часо́в'
              ),
              typed('Встре́ча в … . (среда́)', 'сре́ду', '-а → -у. (встре́ча — uchrashuv)'),
              pick('«ра́но» — bu…', ['kech', 'erta', 'tez'], 1, 'ра́но — erta.'),
              pick(
                'Nimani eshitdingiz?',
                ['Сего́дня закры́то.', 'Сего́дня откры́то.', 'За́втра закры́то.'],
                0,
                'Bugun yopiq.',
                'Сего́дня закры́то.'
              ),
              pick('"Seshanba kuni"', ['в сре́ду', 'во вто́рник', 'в четве́рг'], 1, 'во вто́рник.'),
            ],
          },
        },
        {
          type: 'dialog',
          title: '38-epizod: «Первый экзамен»',
          minutes: 8,
          core: true,
          body: `Juma, 9:55. Hamma yig'ilgan. Jasur ham: beshta budilnik yordam berdi.

**Yordamchi so'zlar** (yodlash shart emas): **экза́мен** — imtihon; **пробле́ма** — muammo; **футбо́л** — futbol.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Vaqtida',
                lines: [
                  line('jasur', 'До́брое у́тро! Я не опа́здываю?', 'Xayrli tong! Kech qolmadimmi?'),
                  line('rustam', 'Нет. Сего́дня ты во́время.', "Yo'q. Bugun vaqtida kelding."),
                  line(
                    'jasur',
                    'Встре́ча в де́сять часо́в. Сейча́с де́вять пятьдеся́т пять!',
                    "Uchrashuv soat o'nda. Hozir to'qqizdan ellik besh daqiqa o'tdi!"
                  ),
                  line(
                    'rustam',
                    'Отли́чно. Но сме́на начина́ется в де́вять часо́в. Не в де́вять три́дцать!',
                    "A'lo. Lekin smena soat to'qqizda boshlanadi. To'qqiz yarimda emas!"
                  ),
                  line(
                    'jasur',
                    'Поня́тно, Руста́м-ака́. Извини́те.',
                    'Tushunarli, Rustam aka. Kechirasiz.'
                  ),
                ],
              },
              {
                title: "2-sahna. Kim bo'sh?",
                lines: [
                  line(
                    'rustam',
                    'У нас пробле́ма: расписа́ние. Ле́на, ты свобо́дна в сре́ду?',
                    "Bizda muammo: jadval. Lena, chorshanba kuni bo'shmisan?"
                  ),
                  line(
                    'lena',
                    'Нет, в сре́ду я занята́. Я учу́сь.',
                    "Yo'q, chorshanba kuni bandman. O'qiyman."
                  ),
                  line(
                    'dima',
                    'А я за́нят в суббо́ту. У меня́ футбо́л!',
                    'Men esa shanba kuni bandman. Futbolim bor!'
                  ),
                  line(
                    'rustam',
                    'А в воскресе́нье пра́здник… Жасу́р, ты свобо́ден?',
                    "Yakshanba esa bayram… Jasur, sen bo'shmisan?"
                  ),
                  line('jasur', 'Сейча́с? Да, свобо́ден.', "Hozirmi? Ha, bo'shman."),
                  line(
                    'rustam',
                    'Отли́чно! Но́вое расписа́ние де́лаешь ты. Э́то твой пе́рвый экза́мен!',
                    "Zo'r! Yangi jadvalni sen tuzasan. Bu sening birinchi imtihoning!"
                  ),
                  line('jasur', 'Экза́мен?!', 'Imtihon?!'),
                ],
              },
            ],
            choice: pick(
              'Boshliq: «Вы свобо́дны в суббо́ту?» Siz bandsiz:',
              ['Извини́те, я опа́здываю.', 'Извини́те, в суббо́ту у меня́ нет вре́мени.', 'Да, коне́чно!'],
              1,
              "«У меня́ нет вре́мени» — vaqtim yo'q. Yoki: «я за́нят» (erkak), «я занята́» (ayol)."
            ),
            after:
              "Lena chorshanba, Dima shanba kuni band. Yakshanba — bayram. Jasur qog'oz oldi va yetti katak chizdi… Ikki soatdan keyin jadval tayyor bo'ldi. Uni hozir o'qiysiz.",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: jadval",
          minutes: 5,
          core: true,
          data: {
            vocab: true,
            words: [
              word('расписа́ние', 'jadval', {
                hint: 'raspisaniye',
                example: 'Вот но́вое расписа́ние.',
              }),
              word('начина́ться', 'boshlanmoq', {
                hint: 'nachinatsa',
                example: 'Сме́на начина́ется в де́вять.',
              }),
              word('зака́нчиваться', 'tugamoq', {
                hint: 'zakanchivatsa',
                example: 'Сме́на зака́нчивается в шесть.',
              }),
              word('опа́здывать', 'kech qolmoq', {
                hint: 'apazdivat',
                example: 'Извини́те, я опа́здываю!',
              }),
              word('во́время', 'vaqtida', { hint: 'vovrimya', example: 'Я всегда́ во́время.' }),
              word('встре́ча', 'uchrashuv', { hint: 'fstryecha', example: 'Встре́ча в пя́тницу.' }),
              word('о́тпуск', "ta'til (ishdan)", { hint: 'otpusk', example: 'У меня́ о́тпуск.' }),
              word('пра́здник', 'bayram', { hint: 'praznik', example: 'Сего́дня пра́здник!' }),
              word('за́нят', 'band (ayol: занята́)', {
                hint: 'zanyat',
                example: 'Он за́нят. Она́ занята́.',
              }),
              word('свобо́ден', "bo'sh (ayol: свобо́дна)", {
                hint: 'svaboden',
                example: 'Вы свобо́дны?',
              }),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Начина́ется, зака́нчивается, «с … до …»',
          minutes: 5,
          body: `**-ся** — "-n/-l" ga o'xshaydi: boshla**n**moq.

| Nima? | Boshlanadi | Tugaydi |
|---|---|---|
| сме́на, уро́к (dars) | начина́ет**ся** | зака́нчивает**ся** |
| уро́ки (ko'plik) | начина́ют**ся** | зака́нчивают**ся** |

-ется va -ться "**tsa**" deb o'qiladi. Bu 5-haftadan tanish: учи́ться.

**"… dan … gacha" — с … до …** (tayyor iboralar, qoidasi 11-haftada):

- с девяти́ до шести́ — 9 dan 6 gacha
- с восьми́ до пяти́ — 8 dan 5 gacha
- с понеде́льника до пя́тницы — dushanbadan jumagacha

**Band va bo'sh** jinsga qarab o'zgaradi:

| Он | Она́ | Вы / они́ |
|---|---|---|
| за́нят | занят**а́** | за́нят**ы** |
| свобо́ден | свобо́дн**а** | свобо́дн**ы** |

> Bir kishiga «вы» desangiz ham ko'plik shakli: «Вы свобо́дн**ы**?»`,
          data: {
            hide: 'ru',
            words: [
              word('Когда́ начина́ется сме́на?', 'Smena qachon boshlanadi?'),
              word('Рабо́та зака́нчивается в шесть часо́в.', 'Ish soat oltida tugaydi.'),
              word('Я рабо́таю с девяти́ до шести́.', "To'qqizdan oltigacha ishlayman."),
              word('Вы свобо́дны за́втра?', "Ertaga bo'shmisiz?"),
              word('Извини́те, она́ занята́.', 'Kechirasiz, u band. (ayol)'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Jadval tili',
          minutes: 3,
          data: {
            questions: [
              pick(
                'Сме́на … в де́вять часо́в.',
                ['начина́ется', 'начина́ются', 'начина́ться'],
                0,
                'сме́на = она́ → -ется.'
              ),
              pick('Ле́на … .', ['за́нят', 'занята́', 'за́няты'], 1, 'она́ занята́.'),
              typed('Извини́те, я … ! (опа́здывать)', 'опа́здываю', 'я → -ю.'),
              pick(
                '«с восьми́ до пяти́» — bu…',
                ['8:05', '8 dan 5 gacha', '5 dan 8 gacha'],
                1,
                'с … до … — … dan … gacha.'
              ),
              pick('Вы … в пя́тницу?', ['свобо́ден', 'свобо́дна', 'свобо́дны'], 2, 'вы → -ы.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing: Jasurning jadvali",
          minutes: 2,
          body: `**РАСПИСАНИЕ. Хостел «Чинор»**

| День | С 9 до 18 | С 18 до 9 |
|---|---|---|
| Пн | Лена | Дима |
| Вт | Жасур | Лена |
| Ср | Дима | Жасур |
| Чт | Лена | Дима |
| Пт | Лена | Жасур |
| Сб | Лена | Жасур |
| Вс | **Праздник!** | Дима |

Встреча: в пятницу в 10:00. Не опаздывать!

**Qisqartmalar:** пн, вт, ср, чт, пт, сб, вс — kunlarning birinchi harflari.

Jasur imtihondan o'tdimi? Pastdagi savollarda tekshiring.`,
        },
        {
          type: 'quiz',
          title: 'Jadvalni tushundingizmi?',
          minutes: 2,
          body: "Jadvalga qaytib qarasangiz ham bo'ladi: ishda ham shunday o'qiymiz.",
          data: {
            questions: [
              pick(
                'Lena chorshanba kuni ishlaydimi?',
                ['Ha, kunduzi', 'Ha, kechasi', "Yo'q"],
                2,
                "U chorshanba kuni o'qiydi: jadval unga mos."
              ),
              pick(
                'Dima futbolga bora oladimi?',
                ["Ha, shanba kuni bo'sh", "Yo'q, shanba kuni ishlaydi"],
                0,
                'Сб: Лена, Жасур.'
              ),
              typed(
                'Jasurning nechta tungi smenasi bor? Raqam bilan yozing.',
                ['3', 'три'],
                'Uchta: ср, пт, сб.'
              ),
              pick(
                'Uchrashuv qachon?',
                ['в четве́рг', 'в пя́тницу', 'в воскресе́нье'],
                1,
                'Встреча: в пятницу в 10:00.'
              ),
            ],
          },
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: u yigitmi yoki qiz?',
          minutes: 2,
          body: 'Oxiriga quloq soling: **за́нят**, **свобо́ден** — erkak; **занята́**, **свобо́дна** — ayol. Yana: «-ется» va «-ться» bir xil, "tsa" eshitiladi.',
          data: drill('за́нят занята́ свобо́ден свобо́дна начина́ется зака́нчивается во́время', [
            ['Я занята́.', 'за́нят занята́', 'занята́'],
            ['Я за́нят.', 'за́нят занята́', 'за́нят'],
            ['Я свобо́ден.', 'свобо́ден свобо́дна', 'свобо́ден'],
            ['Я свобо́дна.', 'свобо́ден свобо́дна', 'свобо́дна'],
            ['Уро́к начина́ется.', 'начина́ется зака́нчивается', 'начина́ется'],
            ['Рабо́та зака́нчивается.', 'начина́ется зака́нчивается', 'зака́нчивается'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            [
              "Smena soat to'qqizda boshlanadi.",
              'Сме́на начина́ется в де́вять часо́в.',
              {
                extra: 'начина́ются',
                also: [
                  'В де́вять часо́в начина́ется сме́на.',
                  'Сме́на в де́вять часо́в начина́ется.',
                  'В де́вять часо́в сме́на начина́ется.',
                ],
              },
            ],
            [
              'Ish soat oltida tugaydi.',
              'Рабо́та зака́нчивается в шесть часо́в.',
              {
                extra: 'зака́нчиваются',
                also: [
                  'В шесть часо́в зака́нчивается рабо́та.',
                  'Рабо́та в шесть часо́в зака́нчивается.',
                  'В шесть часо́в рабо́та зака́нчивается.',
                ],
              },
            ],
            [
              "Siz ertaga bo'shmisiz?",
              'Вы свобо́дны за́втра?',
              {
                extra: 'свобо́ден',
                also: ['Вы за́втра свобо́дны?', 'За́втра вы свобо́дны?', 'Свобо́дны вы за́втра?'],
              },
            ],
            [
              'Men chorshanba kuni bandman. (ayol)',
              'В сре́ду я занята́.',
              { extra: 'за́нят', also: ['Я занята́ в сре́ду.', 'Я в сре́ду занята́.'] },
            ],
            [
              'Kechirasiz, kech qolyapman!',
              'Извини́те, я опа́здываю!',
              { extra: 'опа́здывает', also: ['Я опа́здываю, извини́те!'] },
            ],
          ]),
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 4,
          core: true,
          data: {
            questions: [
              pick(
                '«расписа́ние» — bu…',
                ['jadval', 'bayram', 'uchrashuv'],
                0,
                'расписа́ние — jadval.'
              ),
              {
                ...pick(
                  'Soatga qarang. Jasur nima deydi?',
                  ['Я опа́здываю!', 'Я отдыха́ю!', 'Я обе́даю!'],
                  0,
                  'опа́здывать — kech qolmoq.'
                ),
                image: picture('opazdyvat'),
              },
              pick(
                '"Tugaydi"',
                ['начина́ется', 'зака́нчивается', 'опа́здывает'],
                1,
                'зака́нчивается — tugaydi.'
              ),
              typed('"Vaqtida" deb yozing.', 'во́время', "во́время — bitta so'z."),
              pick('Ди́ма … в суббо́ту.', ['за́нят', 'занята́', 'за́няты'], 0, 'он за́нят.'),
              pick(
                'Nimani eshitdingiz?',
                ['Встре́ча в пя́тницу.', 'Встре́ча в понеде́льник.', 'Встре́ча во вто́рник.'],
                0,
                'Uchrashuv juma kuni.',
                'Встре́ча в пя́тницу.'
              ),
              pick('«о́тпуск» — bu…', ['smena', "ta'til", 'tanaffus'], 1, "о́тпуск — ishdan ta'til."),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv: «Я опа́здываю»',
          minutes: 5,
          body: "Kechikish xabari 4 qismdan iborat: salom, uzr, sabab, vaqt. Uchinchi topshiriqni telefoningizda ham yozib ko'ring.",
          data: {
            copy: [
              phrase('расписа́ние', 'jadval'),
              phrase('начина́ется', 'boshlanadi'),
              phrase('во́время', 'vaqtida'),
              phrase('встре́ча', 'uchrashuv'),
            ],
            dictation: [
              phrase('Извини́те, я опа́здываю.', 'Kechirasiz, kech qolyapman.'),
              phrase('Вы свобо́дны в пя́тницу?', "Juma kuni bo'shmisiz?"),
              phrase('Сме́на начина́ется в де́вять.', "Smena to'qqizda boshlanadi."),
            ],
            own: {
              task: "Ikkita xabar yozing. 1) Boshliqqa («вы»): kech qolyapsiz, qayerdasiz va soat nechada ishda bo'lasiz. 2) Do'stingizga («ты»): bugun bandsiz, ertaga bo'shsiz.",
              sample:
                'Здра́вствуйте, Руста́м-ака́! Извини́те, я опа́здываю. Я на остано́вке. Я на рабо́те в де́вять два́дцать. — Приве́т! Сего́дня я за́нят. За́втра я свобо́ден. В шесть часо́в?',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: jadvalni o'qiyman; band yoki bo'shligimni aytaman; kechikish haqida xabar yozaman.

**Ertaga:** imtihonning ikkinchi qismi. Yangi mehmon keladi va faqat ruscha gapiradi. 1-haftangiz sizga yordam beradi!`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'ikkinchi-tolqin-boshlanishi',
      title: "«Ikkinchi to'lqin»: endi siz gapirasiz",
      summary:
        "1-haftada tinglagan gaplaringizni endi o'zingiz aytasiz. Yangi so'z atigi 5 ta, qolgani sizniki.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('Рабо́та … в шесть.', ['зака́нчивается', 'зака́нчиваются'], 0, 'рабо́та = она́.'),
              typed('Она́ … . (band)', 'занята́', 'она́ занята́.'),
              typed(
                'Soat necha?',
                ['8:30', '08:30', '8.30', '8 30', 'во́семь три́дцать'],
                '8:30.',
                'во́семь три́дцать'
              ),
              pick('«пра́здник» — bu…', ['juma', 'bayram', "ta'til"], 1, 'пра́здник — bayram.'),
              typed('Встре́ча в … . (пя́тница)', 'пя́тницу', '-а → -у.'),
              pick(
                'Nimani eshitdingiz?',
                ['Я опа́здываю.', 'Я отдыха́ю.', 'Я обе́даю.'],
                0,
                'Kech qolyapman.',
                'Я опа́здываю.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: beshta foydali so'z",
          minutes: 4,
          core: true,
          data: {
            vocab: true,
            words: [
              word('уже́', 'allaqachon, endi', { hint: 'uje', example: 'Уже́ де́сять часо́в!' }),
              word('то́лько', 'faqat', { hint: 'tolka', example: 'Я говорю́ то́лько по-узбе́кски.' }),
              word('вме́сте', 'birga', { hint: 'vmyesti', example: 'Мы рабо́таем вме́сте.' }),
              word('пото́м', 'keyin', { hint: 'patom', example: 'Я рабо́таю, а пото́м отдыха́ю.' }),
              word('ещё раз', 'yana bir marta', {
                hint: 'yisho ras',
                example: 'Ещё раз, пожа́луйста!',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '39-epizod: «Только по-русски!»',
          minutes: 8,
          core: true,
          body: `Imtihonning ikkinchi qismi. Rustam aka burchakda jim o'tiribdi. Eshikdan notanish mehmon kirdi.

**Yordamchi so'zlar** (yodlash shart emas): **молоде́ц** — barakalla; **Каза́нь** — Qozon shahri.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Mehmon',
                lines: [
                  line(
                    'rustam',
                    'Жасу́р, э́то экза́мен. То́лько по-ру́сски!',
                    'Jasur, bu imtihon. Faqat ruscha!'
                  ),
                  line(
                    'sveta',
                    'Здра́вствуйте! У вас есть свобо́дная ко́мната?',
                    "Assalomu alaykum! Bo'sh xonangiz bormi?",
                    'Mehmon ayol'
                  ),
                  line(
                    'jasur',
                    'Здра́вствуйте! Да, есть. Как вас зову́т?',
                    'Assalomu alaykum! Ha, bor. Ismingiz nima?'
                  ),
                  line('sveta', 'И́ра. А вас?', 'Ira. Sizniki-chi?', 'Mehmon ayol'),
                  line(
                    'jasur',
                    'Меня́ зову́т Жасу́р. О́чень прия́тно! Отку́да вы?',
                    'Mening ismim Jasur. Tanishganimdan xursandman! Qayerdansiz?'
                  ),
                  line('sveta', 'Я из Каза́ни.', 'Qozondanman.', 'Mehmon ayol'),
                  line('jasur', 'Па́спорт, пожа́луйста.', 'Pasportingizni bering, iltimos.'),
                ],
              },
              {
                title: '2-sahna. Savollar',
                lines: [
                  line('sveta', 'Ско́лько сто́ит ко́мната?', 'Xona qancha turadi?', 'Mehmon ayol'),
                  line('jasur', 'Сто пятьдеся́т ты́сяч.', 'Bir yuz ellik ming.'),
                  line(
                    'sveta',
                    'Ещё раз, пожа́луйста. Ме́дленно.',
                    'Yana bir marta, iltimos. Sekinroq.',
                    'Mehmon ayol'
                  ),
                  line(
                    'jasur',
                    'Коне́чно! Сто… пятьдеся́т… ты́сяч.',
                    'Albatta! Bir yuz… ellik… ming.'
                  ),
                  line(
                    'sveta',
                    'Поня́тно. А когда́ за́втрак?',
                    'Tushunarli. Nonushta qachon?',
                    'Mehmon ayol'
                  ),
                  line(
                    'jasur',
                    'В во́семь часо́в. Мы за́втракаем вме́сте. А пото́м — чай!',
                    'Soat sakkizda. Birga nonushta qilamiz. Keyin — choy!'
                  ),
                  line(
                    'jasur',
                    'Вот ключ. Но́мер де́вять, на второ́м этаже́, спра́ва.',
                    "Mana kalit. To'qqizinchi xona, ikkinchi qavatda, o'ngda."
                  ),
                  line(
                    'rustam',
                    'Молоде́ц, Жасу́р! Ты уже́ хорошо́ говори́шь по-ру́сски!',
                    'Barakalla, Jasur! Sen allaqachon ruscha yaxshi gapiryapsan!'
                  ),
                ],
              },
            ],
            choice: pick(
              'Mehmon tez gapirdi, tushunmadingiz:',
              ['Ещё раз, пожа́луйста. Ме́дленно.', 'Вы пло́хо говори́те!', 'До свида́ния!'],
              0,
              '«Ещё раз, пожа́луйста» — har qanday suhbatni qutqaradi.'
            ),
            after:
              "Esingizdami, 1-haftada Jasur bitta «Здравствуйте» ni ham zo'rg'a aytardi? Siz ham shu yo'lni bosib o'tdingiz. Endi navbat sizniki.",
          },
        },
        {
          type: 'words',
          title: "Ikkinchi to'lqin: 1-hafta",
          minutes: 5,
          body: `**«Ikkinchi to'lqin» nima?** 7 hafta oldin tushungan gaplaringizni endi **o'zingiz** aytasiz. Endi har hafta shunday qilamiz.

${SELF_TEST}`,
          data: {
            hide: 'ru',
            words: [
              word('Здра́вствуйте! Как вас зову́т?', 'Assalomu alaykum! Ismingiz nima?'),
              word('Меня́ зову́т Жасу́р.', 'Mening ismim Jasur.'),
              word('Приве́т! Как дела́?', 'Salom! Ishlar qalay?'),
              word('Хорошо́, спаси́бо.', 'Yaxshi, rahmat.'),
              word('Что э́то? Э́то ключ.', 'Bu nima? Bu kalit.'),
              word('Кто там? Э́то я!', 'Kim u? Bu men!'),
              word('Чай и́ли ко́фе?', 'Choymi yoki qahva?'),
              word('Извини́те! До свида́ния!', 'Kechirasiz! Xayr!'),
            ],
          },
        },
        {
          type: 'words',
          title: "Ikkinchi to'lqin: 2-hafta",
          minutes: 6,
          body: 'Endi biroz qiyinroq. Har gapni ikki marta ayting: birinchi marta sekin, ikkinchi marta tabiiy tezlikda. Ikkinchisini yozib oling va namuna bilan solishtiring.',
          data: {
            hide: 'ru',
            record: true,
            words: [
              word('Отку́да вы?', 'Qayerdansiz?'),
              word('Я из Узбекиста́на.', "Men O'zbekistondanman."),
              word('Он не друг. Он гость.', "U do'stim emas. U mehmon."),
              word('Она́ студе́нтка.', 'U talaba. (qiz)'),
              word('Кто вы по профе́ссии?', 'Kasbingiz nima?'),
              word('Я по́вар. А вы?', 'Men oshpazman. Siz-chi?'),
              word('Вы то́же врач?', 'Siz ham shifokormisiz?'),
              word('О́чень прия́тно!', 'Tanishganimdan xursandman!'),
              word('Вот ключ. Но́мер семь.', 'Mana kalit. Yettinchi xona.'),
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
              "Bo'sh xonangiz bormi?",
              'У вас есть свобо́дная ко́мната?',
              {
                extra: 'свобо́дный',
                also: ['Есть у вас свобо́дная ко́мната?', 'Свобо́дная ко́мната у вас есть?'],
              },
            ],
            [
              'Biz birga ishlaymiz.',
              'Мы рабо́таем вме́сте.',
              { extra: 'рабо́тают', also: ['Мы вме́сте рабо́таем.', 'Вме́сте мы рабо́таем.'] },
            ],
            [
              'Men faqat ruscha gapiraman.',
              'Я говорю́ то́лько по-ру́сски.',
              {
                extra: 'говори́т',
                also: ['Я то́лько по-ру́сски говорю́.', 'То́лько по-ру́сски я говорю́.'],
              },
            ],
            [
              'Men ishlayman, keyin esa dam olaman.',
              'Я рабо́таю, а пото́м отдыха́ю.',
              { extra: 'отдыха́ет' },
            ],
            [
              "Soat allaqachon o'n.",
              'Уже́ де́сять часо́в.',
              { extra: 'часа́', also: ['Де́сять часо́в уже́.'] },
            ],
          ]),
        },
        {
          type: 'quiz',
          title: 'Aralash grammatika: 3–8-haftalar',
          minutes: 5,
          body: 'Oraliq nazorat oldidan mashq. Izohda qaysi haftani takrorlash yozilgan.',
          data: {
            questions: [
              pick('Э́то … маши́на.', ['мой', 'моя́', 'моё'], 1, 'маши́на — она́ (3-hafta).'),
              typed('Они́ … в хо́стеле. (рабо́тать)', 'рабо́тают', 'они́ → -ют (4-hafta).'),
              typed('Он живёт в … . (дом)', 'до́ме', 'qayerda? → -е (5-hafta).'),
              pick('… окно́ (katta)', ['большо́й', 'больша́я', 'большо́е'], 2, 'окно́ — оно́ (6-hafta).'),
              typed('Я люблю́ … . (ку́рица)', 'ку́рицу', 'nimani? → -у (7-hafta).'),
              pick(
                'Уро́к … в три часа́.',
                ['начина́ется', 'начина́ю', 'начина́ем'],
                0,
                'уро́к = он (8-hafta).'
              ),
              pick('Мы … по-ру́сски.', ['говоря́т', 'говори́м', 'говорю́'], 1, 'мы → -им (4-hafta).'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 4,
          core: true,
          data: {
            questions: [
              pick('«вме́сте» — bu…', ['birga', 'joyida', 'keyin'], 0, 'вме́сте — birga.'),
              typed('"Faqat" deb yozing.', 'то́лько', 'то́лько — faqat.'),
              pick('Я обе́даю, а … рабо́таю.', ['уже́', 'пото́м', 'вчера́'], 1, 'пото́м — keyin.'),
              typed(
                '"Yana bir marta, iltimos." deb yozing.',
                ['Ещё раз, пожа́луйста.', 'Пожа́луйста, ещё раз.'],
                'Ещё раз, пожа́луйста.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Уже́ по́здно.', 'Ещё ра́но.', 'Уже́ ра́но.'],
                0,
                "Kech bo'ldi.",
                'Уже́ по́здно.'
              ),
              typed('"Qayerdansiz?" deb yozing.', ['Отку́да вы?', 'Вы отку́да?'], 'Отку́да вы?'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 4,
          data: {
            copy: [
              phrase('уже́', 'allaqachon'),
              phrase('то́лько', 'faqat'),
              phrase('вме́сте', 'birga'),
              phrase('пото́м', 'keyin'),
              phrase('ещё раз', 'yana bir marta'),
            ],
            dictation: [
              phrase('Ещё раз, пожа́луйста.', 'Yana bir marta, iltimos.'),
              phrase('Отку́да вы?', 'Qayerdansiz?'),
              phrase('Мы за́втракаем вме́сте.', 'Birga nonushta qilamiz.'),
            ],
            own: {
              task: "Notanish mehmon bilan tanishyapsiz. To'rtta gap yozing: salom va ismingiz, uning ismini so'rang, qayerdanligini so'rang, xursandligingizni ayting.",
              sample: 'Здра́вствуйте! Меня́ зову́т Ази́з. Как вас зову́т? Отку́да вы? О́чень прия́тно!',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: 1–2-hafta gaplarini yordamsiz aytaman; «ещё раз, пожа́луйста» bilan suhbatni ushlab qolaman.

**Ertaga:** imtihonning oxirgi qismi: e'lonlar. Jasur «kirish» bilan «chiqish»ni almashtirib qo'yadi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'elon-va-yozuvlar',
      title: "E'lon va yozuvlar",
      summary:
        "Kirish, chiqish, taqiqlanadi, bepul: ko'chadagi yozuvlarni o'qiysiz. Va oraliq nazoratga tayyorlanasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('«то́лько» — bu…', ['faqat', 'allaqachon', 'birga'], 0, 'то́лько — faqat.'),
              pick('шесть …', ['час', 'часа́', 'часо́в'], 2, '5–20 → часо́в.'),
              typed('Мы … вме́сте. (отдыха́ть)', 'отдыха́ем', 'мы → -ем.'),
              typed('В … у нас пра́здник. (среда́)', 'сре́ду', '-а → -у.'),
              pick(
                'Nimani eshitdingiz?',
                ['Я свобо́ден.', 'Я за́нят.', 'Я опа́здываю.'],
                0,
                "Men bo'shman.",
                'Я свобо́ден.'
              ),
              pick(
                '"Bu yerda mumkin emas"',
                ['Здесь нельзя́.', 'Здесь мо́жно.', 'Здесь откры́то.'],
                0,
                'нельзя́ — mumkin emas.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: yozuvlar",
          minutes: 5,
          core: true,
          data: {
            vocab: true,
            words: [
              word('объявле́ние', "e'lon", {
                hint: 'abyavlyeniye',
                example: 'Вот но́вое объявле́ние.',
              }),
              word('внима́ние', 'diqqat', {
                hint: 'vnimaniye',
                example: 'Внима́ние! Сего́дня закры́то.',
              }),
              word('вход', 'kirish', { hint: 'fxot', example: 'Где вход?' }),
              word('вы́ход', 'chiqish', { hint: 'vixat', example: 'Вы́ход сле́ва.' }),
              word('осторо́жно', "ehtiyot bo'ling", {
                hint: 'astarojna',
                example: 'Осторо́жно, горячо́!',
              }),
              word('ремо́нт', "ta'mir", { hint: 'rimont', example: 'Лифт не рабо́тает: ремо́нт.' }),
              word('беспла́тно', 'bepul', { hint: 'bisplatna', example: 'Интерне́т — беспла́тно.' }),
              word('пла́тно', 'pullik', { hint: 'platna', example: 'Парко́вка — пла́тно.' }),
              word('запрещено́', 'taqiqlanadi', {
                hint: 'zaprishino',
                example: 'Здесь кури́ть запрещено́. (кури́ть — chekmoq)',
              }),
              word('круглосу́точно', 'kechayu kunduz', {
                hint: 'kruglasutachna',
                example: 'Апте́ка рабо́тает круглосу́точно.',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '40-epizod: «Где выход?»',
          minutes: 7,
          core: true,
          body: `Imtihonning oxirgi qismi: Jasur xostelga yozuvlar osishi kerak. U hammasini yarim soatda osib bo'ldi. Juda tez…

**Yordamchi so'zlar** (yodlash shart emas): **парко́вка** — avtoturargoh; **молоде́ц** — barakalla; **для всех** — hamma uchun.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Ikkita «kirish»',
                lines: [
                  line(
                    'sveta',
                    'Извини́те, где вы́ход? Здесь «Вход» и там «Вход»!',
                    'Kechirasiz, chiqish qayerda? Bu yerda ham «Kirish», u yerda ham «Kirish»!',
                    'Ira'
                  ),
                  line(
                    'jasur',
                    'Ой! Вы́ход там, спра́ва. Извини́те!',
                    "Voy! Chiqish u yerda, o'ngda. Kechirasiz!"
                  ),
                  line('dima', 'Жасу́р! Почему́ туале́т — пла́тно?!', 'Jasur! Nega hojatxona pullik?!'),
                  line(
                    'jasur',
                    'Нет-нет! Туале́т беспла́тно! Пла́тно — парко́вка!',
                    "Yo'q-yo'q! Hojatxona bepul! Pullik — avtoturargoh!"
                  ),
                  line(
                    'dima',
                    'А на ку́хне: «Осторо́жно! Кот!»',
                    "Oshxonada esa: «Ehtiyot bo'ling! Mushuk!»"
                  ),
                  line('jasur', 'А э́то пра́вда.', 'Bu esa rost.'),
                ],
              },
              {
                title: '2-sahna. Natija',
                lines: [
                  line(
                    'rustam',
                    'Так. Расписа́ние — отли́чно. Гость — отли́чно.',
                    "Xo'sh. Jadval — a'lo. Mehmon — a'lo."
                  ),
                  line('jasur', 'А объявле́ния?', "E'lonlar-chi?"),
                  line(
                    'rustam',
                    'Объявле́ния — так себе́. Но экза́мен… хорошо́!',
                    "E'lonlar — o'rtacha. Lekin imtihon… yaxshi!"
                  ),
                  line('jasur', 'Пра́вда?! Спаси́бо, Руста́м-ака́!', 'Rostdanmi?! Rahmat, Rustam aka!'),
                  line(
                    'dima',
                    'Молоде́ц! А плов сего́дня беспла́тно?',
                    'Barakalla! Bugun osh bepulmi?'
                  ),
                  line('rustam', 'Да! Сего́дня ве́чером. Для всех!', 'Ha! Bugun kechqurun. Hammaga!'),
                ],
              },
            ],
            choice: pick(
              'Eshikda «Вход запрещён». Nima qilasiz?',
              ['Kiraman', 'Kirmayman', "Pul to'layman"],
              1,
              'вход запрещён — kirish taqiqlanadi.'
            ),
            after:
              "Kechqurun hamma birga osh yedi, yarim qozon esa ertaga qoldirildi. Ertalab Jasur oshxonaga kirdi. Deraza ochiq. Qozon… bo'm-bo'sh! Kecha tunda bu yerda kim bo'lgan? Bu — 9-haftaning siri.",
          },
        },
        {
          type: 'grammar',
          title: 'Yozuvlar tili: qisqa va aniq',
          minutes: 4,
          body: `Yozuvlarda gap bo'lmaydi, bitta-ikkita so'z yetadi.

| Yozuv | Ma'nosi |
|---|---|
| ВХОД / ВЫХОД | Kirish / Chiqish |
| ВХОД ЗАПРЕЩЁН | Kirish taqiqlanadi |
| КУРИТЬ ЗАПРЕЩЕНО | Chekish taqiqlanadi |
| НЕ РАБОТАЕТ | Ishlamaydi |
| ОТКРЫТО КРУГЛОСУТОЧНО | Kechayu kunduz ochiq |
| ПЕРЕРЫВ С 13 ДО 14 | Tanaffus 13 dan 14 gacha |

**Eslab qolish:** **в**- ichkariga (**в**ход), **вы**- tashqariga (**вы́**ход). **Бес**- — "-siz": **бес**пла́тно = to'lovsiz.

**Mumkin / mumkin emas:**

- Здесь **мо́жно**… — mumkin.
- Здесь **нельзя́**… — mumkin emas (og'zaki).
- **Запрещено́** — taqiqlanadi (yozuvda, qat'iy).

> «Нельзя́» dan keyin fe'l o'zgarmaydi: «Здесь нельзя́ **спать**».`,
          data: {
            hide: 'ru',
            words: [
              word('Лифт не рабо́тает.', 'Lift ishlamaydi.'),
              word('Здесь беспла́тно?', 'Bu yer bepulmi?'),
              word('Здесь нельзя́ гуля́ть.', 'Bu yerda sayr qilish mumkin emas.'),
              word('Осторо́жно, ремо́нт!', "Ehtiyot bo'ling, ta'mir!"),
              word('Где вы́ход, пожа́луйста?', 'Chiqish qayerda, iltimos?'),
            ],
          },
        },
        {
          type: 'words',
          title: "Ko'chadagi yozuvlar",
          minutes: 2,
          body: "Avval o'zingiz o'qing, keyin yozuvni bosing: ma'nosi va ovozi ochiladi.",
          data: {
            look: 'signs',
            words: [
              { ...word('ВХОД', 'kirish', { audio: 'вход' }), sign: 'green' },
              { ...word('ВЫХОД', 'chiqish', { audio: 'вы́ход' }), sign: 'green' },
              {
                ...word('ВХОД ЗАПРЕЩЁН', 'kirish taqiqlanadi', { audio: 'вход запрещён' }),
                sign: 'red',
              },
              { ...word('ОСТОРОЖНО!', "ehtiyot bo'ling!", { audio: 'осторо́жно' }), sign: 'yellow' },
              { ...word('НЕ РАБОТАЕТ', 'ishlamaydi', { audio: 'не рабо́тает' }), sign: 'white' },
              { ...word('РЕМОНТ', "ta'mir", { audio: 'ремо́нт' }), sign: 'yellow' },
              { ...word('БЕСПЛАТНО', 'bepul', { audio: 'беспла́тно' }), sign: 'blue' },
              {
                ...word('КРУГЛОСУТОЧНО', 'kechayu kunduz', { audio: 'круглосу́точно' }),
                sign: 'dark',
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Bu yozuv nima deydi?',
          minutes: 3,
          data: {
            questions: [
              {
                ...pick(
                  'Dorixona eshigida shu yozuv turibdi:',
                  ['Kechasi ham ochiq', 'Faqat kunduzi ochiq', 'Yopiq'],
                  0,
                  'круглосу́точно — kechayu kunduz.'
                ),
                sign: { text: 'КРУГЛОСУТОЧНО', tone: 'green' },
              },
              {
                ...pick(
                  "Lift oldida shu yozuvni ko'rdingiz:",
                  ['Liftga chiqing', 'Lift ishlamaydi', 'Lift pullik'],
                  1,
                  "ремо́нт — ta'mir."
                ),
                sign: { text: 'РЕМОНТ', tone: 'yellow' },
              },
              {
                ...pick(
                  "Hojatxona eshigida shu yozuv bor. Pul to'laysizmi?",
                  ['Ha', "Yo'q"],
                  1,
                  'беспла́тно — bepul.'
                ),
                sign: { text: 'БЕСПЛАТНО', tone: 'blue' },
              },
              {
                ...pick(
                  'Kassaga soat 13:30 da keldingiz:',
                  ['Kassa yopiq', 'Kassa ochiq'],
                  0,
                  'переры́в — tanaffus: yopiq.'
                ),
                sign: { text: 'ПЕРЕРЫВ С 13 ДО 14', tone: 'white' },
              },
              {
                ...pick(
                  'Bu belgi qaysi yozuvga mos?',
                  ['КУРИТЬ ЗАПРЕЩЕНО', 'ВХОД БЕСПЛАТНЫЙ', 'ОСТОРОЖНО, КОТ'],
                  0,
                  'кури́ть запрещено́ — chekish taqiqlanadi.'
                ),
                image: picture('zapreshcheno'),
              },
              typed('"Chiqish" deb yozing.', 'вы́ход', 'вы- — tashqariga.'),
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
              'Kechirasiz, chiqish qayerda?',
              'Извини́те, где вы́ход?',
              { extra: 'кто', also: ['Где вы́ход, извини́те?', 'Извини́те, вы́ход где?'] },
            ],
            [
              'Lift ishlamaydi.',
              'Лифт не рабо́тает.',
              { extra: 'нет', also: ['Не рабо́тает лифт.'] },
            ],
            [
              'Bu yerda chekish taqiqlanadi.',
              'Здесь кури́ть запрещено́.',
              {
                extra: 'вход',
                also: [
                  'Кури́ть здесь запрещено́.',
                  'Здесь запрещено́ кури́ть.',
                  'Запрещено́ кури́ть здесь.',
                  'Кури́ть запрещено́ здесь.',
                  'Запрещено́ здесь кури́ть.',
                ],
              },
            ],
            [
              'Dorixona kechayu kunduz ishlaydi.',
              'Апте́ка рабо́тает круглосу́точно.',
              {
                extra: 'рабо́тают',
                also: ['Апте́ка круглосу́точно рабо́тает.', 'Круглосу́точно рабо́тает апте́ка.'],
              },
            ],
            [
              'Bu yerda sayr qilish mumkin emas.',
              'Здесь нельзя́ гуля́ть.',
              {
                extra: 'гуля́ю',
                also: [
                  'Нельзя́ здесь гуля́ть.',
                  'Нельзя́ гуля́ть здесь.',
                  'Здесь гуля́ть нельзя́.',
                  'Гуля́ть здесь нельзя́.',
                  'Гуля́ть нельзя́ здесь.',
                ],
              },
            ],
          ]),
        },
        {
          type: 'words',
          title: "Gapirish: e'lonni tushuntiring",
          minutes: 5,
          body: `> **ВНИМАНИЕ!**
>
> В пятницу, с 10 до 15, в доме нет воды. Ремонт.
>
> Магазин в доме не работает. Рынок открыт с 7 до 19.

Qo'shningiz ruscha o'qiy olmaydi, lekin sekin gapirsangiz tushunadi. O'zbekcha rejaga qarab, e'lonni **ruscha tushuntiring** va ovozingizni yozing. Keyin namunani ochib, solishtiring.`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word(
                'Здра́вствуйте! Вот но́вое объявле́ние.',
                "1. Salom bering va yangi e'lon borligini ayting"
              ),
              word('В пя́тницу у нас нет воды́.', "2. Qaysi kuni nima yo'q"),
              word('Почему́? Потому́ что ремо́нт.', '3. Nega'),
              word('Магази́н в до́ме не рабо́тает.', "4. Do'kon haqida ayting"),
              word('Но ры́нок откры́т. Хлеб мо́жно купи́ть там.', "5. Nonni qayerdan olsa bo'ladi"),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Oraliq nazoratga tayyorgarlik',
          minutes: 2,
          body: `Ertadan keyin — oraliq nazorat. U **5 qism**: lug'at va grammatika, o'qish, tinglash, yozish, gapirish.

**O'zingizni tekshiring.** Har biriga «ha» yoki «yo'q»:

- Ismim, shahrim, kasbimni aytaman (2-hafta)
- Oilam haqida 3 gap aytaman (3-hafta)
- Ish kunimni aytib beraman (4-hafta)
- Qayerda yashashim va ishlashimni aytaman (5-hafta)
- Xonamni tasvirlayman (6-hafta)
- Do'konda narsa so'rayman (7-hafta)
- Kun va soatni aytaman (8-hafta)

«Yo'q» chiqqan haftaning «Grammatika» sahifasidagi qoidasini bugun 5 daqiqa ko'rib chiqing. Hammasini takrorlash shart emas.`,
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 4,
          core: true,
          data: {
            questions: [
              pick('«вход» — bu…', ['kirish', 'chiqish', 'eshik'], 0, 'в- — ichkariga.'),
              pick('"Pullik"', ['беспла́тно', 'пла́тно', 'до́рого'], 1, 'пла́тно — pullik.'),
              pick(
                '«запрещено́» — bu…',
                ['ruxsat', 'taqiqlanadi', 'ochiq'],
                1,
                'запрещено́ — taqiqlanadi.'
              ),
              typed('"Diqqat!" deb yozing.', 'внима́ние', 'Внима́ние!'),
              pick(
                'Nimani eshitdingiz?',
                ['Вы́ход спра́ва.', 'Вход спра́ва.', 'Вы́ход сле́ва.'],
                0,
                "Chiqish o'ngda.",
                'Вы́ход спра́ва.'
              ),
              {
                ...pick(
                  "Yo'lda shu turibdi. Qaysi so'z mos?",
                  ['Осторо́жно!', 'Откры́то!', 'Беспла́тно!'],
                  0,
                  "осторо́жно — ehtiyot bo'ling."
                ),
                image: picture('ostorozhno'),
              },
            ],
          },
        },
        {
          type: 'notebook',
          title: "Bugungi yozuv: o'z e'loningiz",
          minutes: 4,
          data: {
            copy: [
              phrase('вход', 'kirish'),
              phrase('вы́ход', 'chiqish'),
              phrase('внима́ние', 'diqqat'),
              phrase('осторо́жно', "ehtiyot bo'ling"),
              phrase('беспла́тно', 'bepul'),
            ],
            dictation: [
              phrase('Где вы́ход?', 'Chiqish qayerda?'),
              phrase('Лифт не рабо́тает.', 'Lift ishlamaydi.'),
              phrase('Вход беспла́тный.', 'Kirish bepul.'),
            ],
            own: {
              task: "Uyingiz yoki ishxonangiz uchun e'lon yozing: diqqat, qaysi kuni, nima ishlamaydi, sababi.",
              sample: 'Внима́ние! В суббо́ту лифт не рабо́тает. Ремо́нт. Ле́стница спра́ва.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: ko'cha va ishdagi yozuvlarni o'qiyman; e'lonni o'z so'zim bilan tushuntiraman.

**Ertaga:** yarim yo'ldagi dam. Ikkita sekin video va qozon siri haqida birinchi guvohlik.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-8-yarim-yol',
      title: "Dam: yarim yo'l",
      summary: "Yangi so'z yo'q. «Mening kunim» haqida ikki sekin video va hafta hikoyasi.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: 1–8-haftalar',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick('"Payshanba"', ['среда́', 'четве́рг', 'пя́тница'], 1, 'четве́рг — payshanba.'),
              typed(
                'Soat necha?',
                ['2:00', '02:00', '2', '2.00', '14:00', 'два часа́'],
                'два часа́ — 2:00.',
                'два часа́'
              ),
              typed('Я рабо́таю в … . (магази́н)', 'магази́не', 'qayerda? → -е.'),
              typed('Я покупа́ю … . (ры́ба)', 'ры́бу', 'nimani? → -у.'),
              pick('Э́то … ко́мната.', ['наш', 'на́ша', 'на́ше'], 1, 'ко́мната — она́.'),
              pick('«беспла́тно» — bu…', ['bepul', 'pullik', 'arzon'], 0, 'беспла́тно — bepul.'),
              pick(
                'Nimani eshitdingiz?',
                ['Где вы живёте?', 'Где вы рабо́таете?', 'Как вы живёте?'],
                0,
                'Qayerda yashaysiz?',
                'Где вы живёте?'
              ),
              typed(
                'Narxni yozing.',
                ['70000', '70 000', 'се́мьдесят ты́сяч'],
                '70 000.',
                'се́мьдесят ты́сяч'
              ),
            ],
          },
        },
        {
          type: 'video',
          title: 'Ikki kishining oddiy kuni',
          minutes: 8,
          core: true,
          url: 'https://www.youtube.com/watch?v=TRD61BGgo90',
          sourceName: 'Learn Russian with Anya and Ivan',
          body: `Anya va Ivan bir kunini so'zlab berishadi. Deyarli barcha so'zlar sizga tanish: **у́тром, днём, ве́чером, за́втрак, рабо́та, кот спит**.

Yordamchi so'zlar: **встаю́** — turaman; **иду́** — boraman; **бутербро́д** — buterbrod; **обы́чный** — odatiy.

**Vazifa.** Ikki marta ko'ring. Kim choy, kim qahva ichadi? Mushuklari kechqurun nima qiladi? Pastda savollar bor.`,
        },
        {
          type: 'video',
          title: 'Odamlar qachon ovqatlanadi?',
          minutes: 6,
          url: 'https://www.youtube.com/watch?v=Mi87RYZLwN0',
          sourceName: 'Comprehensible Russian',
          body: `Rasm bilan, sekin. Vaqtlarni eshiting: **в во́семь часо́в утра́, в час дня, в во́семь ве́чера**.

**Vazifa.** O'qituvchi soat nechada nonushta, tushlik va kechki ovqat qiladi? Vaqtlarni yozib qo'ying: pastda savol bor.

Endi o'zingiz haqingizda ayting: «Я за́втракаю в… Я обе́даю в… Я у́жинаю в…»`,
        },
        {
          type: 'words',
          title: "Hafta hikoyasi: bo'sh qozon",
          minutes: 3,
          core: true,
          body: "O'qing, tinglang, tarjimani faqat tekshirish uchun oching. Sizningcha, kim aybdor?",
          data: {
            hide: 'uz',
            words: [
              word('Суббо́та, семь часо́в утра́.', 'Shanba, ertalab soat yetti.'),
              word('Жасу́р на ку́хне. Он хо́чет плов.', 'Jasur oshxonada. Osh yegisi bor.'),
              word('Но пло́ва нет! Окно́ откры́то.', "Lekin osh yo'q! Deraza ochiq."),
              word(
                'Ди́ма говори́т: «Э́то не я! Но́чью я сплю».',
                'Dima: «Bu men emas! Kechasi uxlayman», — deydi.'
              ),
              word(
                'Ле́на говори́т: «Я занята́. Я учу́ слова́».',
                "Lena: «Men bandman. So'z yodlayapman», — deydi."
              ),
              word(
                'А Ба́рсик? Он спит на дива́не. Он о́чень, о́чень большо́й.',
                'Barsik-chi? U divanda uxlayapti. U juda-juda katta.'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tushundingizmi?',
          minutes: 2,
          body: 'Birinchi uch savol — videolardan, qolgani hikoyadan. Matnga qaramang.',
          data: {
            questions: [
              pick(
                'Birinchi videoda kim qahva ichadi?',
                ['Anya', 'Ivan', 'Ikkalasi'],
                1,
                'Anya — choy, Ivan — qahva.'
              ),
              pick(
                'Ularning mushuklari kechqurun nima qiladi?',
                ["o'ynaydi", 'ovqat yeydi', 'uxlaydi'],
                2,
                'Ikkala mushuk ham uxlaydi.'
              ),
              typed(
                "Ikkinchi videoda o'qituvchi kechki ovqatni soat nechada yeydi? Raqam bilan yozing.",
                ['20:00', '20', '20.00', '8', '8:00'],
                'в во́семь ве́чера — 20:00.'
              ),
              pick(
                'Oshxonada nima ochiq edi?',
                ['deraza', 'eshik', 'muzlatkich'],
                0,
                'Окно́ откры́то.'
              ),
              pick(
                'Lena nima bilan band?',
                ['osh pishiryapti', "so'z yodlayapti", 'uxlayapti'],
                1,
                'Я учу́ слова́.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Rolda gapirish: Jasurning imtihoni',
          minutes: 2,
          body: "4-kunni ochib, 39-epizodda «Rolda gapirish» ni bosing va **Jasur** ni tanlang.\n\n1. Birinchi marta matnga qarab ayting.\n2. Ikkinchi marta faqat o'zbekchasiga qarang.\n3. Mehmonning o'rnida ham gapirib ko'ring: savollarning ohangi ko'tarilsin.",
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 2,
          data: {
            dictation: [
              phrase('Суббо́та, семь часо́в утра́.', 'Shanba, ertalab soat yetti.'),
              phrase('Окно́ откры́то.', 'Deraza ochiq.'),
              phrase('Но́чью я сплю.', 'Kechasi uxlayman.'),
            ],
            own: {
              task: 'Bugun dam olish kuni. Ikkita gap yozing: hozir soat necha va nima qilyapsiz.',
              sample: 'Сейча́с де́сять часо́в. Я отдыха́ю до́ма.',
            },
          },
        },
        {
          type: 'exercise',
          title: "Yarim yo'l sarhisobi",
          minutes: 2,
          body: `Siz 8 haftada **480 ga yaqin so'z va ibora** o'rgandingiz.

**Vaqt mashinasi.** 1-hafta 4-kunidagi dialogni oching va bir marta tinglang. O'shanda qiyin edi. Hozir-chi?

Ertaga oraliq nazoratda ovozingizni yozasiz. 4-haftadagi og'zaki nazorat ballingizni topib qo'ying: ikkalasini solishtirasiz.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-8-oraliq',
      title: 'Oraliq nazorat va missiya: jadval',
      summary:
        "Kursning yarmi! 5 qism: lug'at va grammatika, o'qish, tinglash, yozish, gapirish. Keyin qisqa missiya.",
      items: [
        {
          type: 'quiz',
          title: "1-qism. Lug'at va grammatika",
          minutes: 9,
          core: true,
          body: `Oraliq nazorat 5 qismdan iborat. Har qism natijasini yozib boring. O'tish chegarasi — **70 foiz**.

Bu qismda 14 savol, chegara — 10 ta. Izohda hafta raqami bor.`,
          data: {
            questions: [
              pick('… вас зову́т?', ['Как', 'Кто', 'Что'], 0, 'Как вас зову́т? (1-hafta).'),
              typed('Я … Узбекиста́на.', 'из', 'из + shahar yoki mamlakat (2-hafta).'),
              pick('Э́то … сестра́.', ['мой', 'моя́', 'моё'], 1, 'сестра́ — она́ (3-hafta).'),
              pick(
                '"Bolam bor."',
                ['Я ребёнок.', 'У меня́ есть ребёнок.', 'Мой ребёнок есть я.'],
                1,
                'У меня́ есть… (3-hafta).'
              ),
              typed('Она́ … по-ру́сски. (говори́ть)', 'говори́т', 'она́ → -ит (4-hafta).'),
              typed('Вы … меня́? (понима́ть)', 'понима́ете', 'вы → -ете (4-hafta).'),
              typed('Мой брат рабо́тает в … . (больни́ца)', 'больни́це', 'qayerda? → -е (5-hafta).'),
              pick('Я рабо́таю … заво́де.', ['в', 'на', 'из'], 1, 'на заво́де (5-hafta).'),
              typed('(но́вый) … кварти́ра', 'но́вая', 'она́ → -ая (6-hafta).'),
              pick('… сто́ит ко́мната?', ['Ско́лько', 'Как', 'Кака́я'], 0, 'Ско́лько сто́ит? (6-hafta).'),
              typed('Да́йте, пожа́луйста, … . (карто́шка)', 'карто́шку', 'nimani? → -у (7-hafta).'),
              pick('Я … ку́рицу и рис.', ['хочу́', 'хо́чет', 'хоти́те'], 0, 'я хочу́ (7-hafta).'),
              pick('Встре́ча … пя́тницу.', ['на', 'в', 'из'], 1, 'в пя́тницу (8-hafta).'),
              pick('три …', ['час', 'часа́', 'часо́в'], 1, '2, 3, 4 → часа́ (8-hafta).'),
            ],
          },
        },
        {
          type: 'quiz',
          title: "2-qism. O'qish",
          minutes: 5,
          core: true,
          body: `Matnni o'qing, keyin 5 savolga javob bering. Chegara — 4 ta. Matnga qaytib qarash mumkin.

> Меня зовут Карим. Я из Бухары, но сейчас живу и работаю в Ташкенте. Я повар. Наш ресторан большой, он находится в центре, рядом с метро.
>
> Я работаю с понедельника до пятницы, с 9 до 18. В субботу и в воскресенье я отдыхаю. В субботу утром я на рынке: покупаю мясо, овощи и фрукты. Вечером готовлю ужин.
>
> У меня есть жена и дочь. Жена — врач, она работает в больнице. Иногда ночью. Дочь ещё маленькая, она любит яблоки и молоко.`,
          data: {
            questions: [
              pick(
                'Кари́м hozir qayerda yashaydi?',
                ['Buxoroda', 'Toshkentda', 'Moskvada'],
                1,
                '«сейчас живу и работаю в Ташкенте».'
              ),
              pick('Uning kasbi nima?', ['Oshpaz', 'Shifokor', 'Ofitsiant'], 0, '«Я повар».'),
              pick(
                'U yakshanba kuni…',
                ['ishlaydi', 'dam oladi', 'bozorga boradi'],
                1,
                '«В субботу и в воскресенье я отдыхаю».'
              ),
              pick(
                'Bozordan nima oladi?',
                ['Non va sut', "Go'sht, sabzavot, meva", 'Faqat olma'],
                1,
                '«покупаю мясо, овощи и фрукты».'
              ),
              pick(
                'Xotini qachon ishlaydi?',
                ["Ba'zan kechasi", 'Faqat shanba', 'Ishlamaydi'],
                0,
                '«Иногда ночью».'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: '3-qism. Tinglash',
          minutes: 5,
          core: true,
          body: "7 savol, chegara — 5 ta. Har ovozni ko'pi bilan ikki marta tinglang.",
          data: {
            questions: [
              typed(
                'Soat nechada? Raqam bilan yozing.',
                ['10:00', '10', '10.00', 'в де́сять часо́в', 'де́сять часо́в'],
                'Встре́ча в де́сять часо́в.',
                'Встре́ча в де́сять часо́в.'
              ),
              pick(
                'Qaysi kuni?',
                ['Seshanba', 'Chorshanba', 'Payshanba'],
                2,
                'В четве́рг я рабо́таю.',
                'В четве́рг я рабо́таю.'
              ),
              typed(
                'Narxni yozing.',
                ['35000', '35 000', 'три́дцать пять ты́сяч'],
                '35 000.',
                'три́дцать пять ты́сяч'
              ),
              pick(
                'U qayerda ishlaydi?',
                ["Do'konda", 'Kasalxonada', 'Maktabda'],
                0,
                'Она́ рабо́тает в магази́не.',
                'Она́ рабо́тает в магази́не.'
              ),
              pick(
                'Nima buyurtma qilindi?',
                ["Sho'rva va choy", "Sho'rva va salat", 'Salat va choy'],
                1,
                'Да́йте, пожа́луйста, суп и сала́т.',
                'Да́йте, пожа́луйста, суп и сала́т.'
              ),
              pick(
                'Xona qanday?',
                ['Katta va toza', 'Kichik va toza', 'Katta va shovqinli'],
                1,
                'Ко́мната ма́ленькая, но чи́стая.',
                'Ко́мната ма́ленькая, но чи́стая.'
              ),
              pick(
                'Bu savolga qanday javob berasiz?',
                ['Я по́вар.', 'Я из Ташке́нта.', 'Я в о́фисе.'],
                0,
                'Кто вы по профе́ссии? — Я по́вар.',
                'Кто вы по профе́ссии?'
              ),
            ],
          },
        },
        {
          type: 'notebook',
          title: '4-qism. Yozish',
          minutes: 5,
          body: `Avval uchta gapni eshitib yozing. Keyin yangi hamkasbingizga xabar.

**Xabarni baholang** (5 ball): 6 gap bor · «в/на» dan keyin -е · fe'l oxirlari to'g'ri · kun yoki soat to'g'ri · savol bor.`,
          data: {
            dictation: [
              phrase('Я живу́ в Ташке́нте.', 'Toshkentda yashayman.'),
              phrase('Сме́на начина́ется в во́семь часо́в.', 'Smena soat sakkizda boshlanadi.'),
              phrase('В воскресе́нье у нас выходно́й.', 'Yakshanba kuni dam olamiz.'),
            ],
            own: {
              task: '6 gap yozing: ismingiz va qayerdanligingiz; kasbingiz; qayerda yashashingiz; oilangiz; ish kunlaringiz va soatingiz; unga bitta savol.',
              sample:
                'Здра́вствуйте! Меня́ зову́т Ази́з, я из Андижа́на. Я води́тель. Я живу́ в Ташке́нте. У меня́ есть жена́ и сын. Я рабо́таю в понеде́льник, в сре́ду и в пя́тницу, с 8 до 5. А вы где живёте?',
            },
          },
        },
        {
          type: 'words',
          title: '5-qism. Gapirish: mening oddiy kunim',
          minutes: 5,
          body: `O'zbekcha rejaga qarab, **o'zingiz haqingizda** ruscha gapiring va ovozingizni yozing. Avval bir marta mashq qiling. Keyin Madinaning namunasini ochib, solishtiring.

**Tinglab, baholang** (5 ball):

- Rejadagi 8 ta gapning hammasini aytdim.
- Kamida 2 ta vaqt aytdim.
- «В сре́ду, в суббо́ту»: kun oxiri to'g'ri.
- Urg'ular joyida.
- 5 soniyadan uzoq to'xtamadim.

4-haftadagi og'zaki nazorat ballingiz bilan solishtiring. Farqni sezyapsizmi?`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word('Здра́вствуйте! Меня́ зову́т Мади́на.', '1. Salom va ismingiz', { voice: 'madina' }),
              word(
                'Я из Ташке́нта. Я живу́ и рабо́таю здесь.',
                '2. Qayerdansiz va qayerda yashaysiz',
                { voice: 'madina' }
              ),
              word('У́тром я за́втракаю в семь часо́в.', '3. Soat nechada nonushta qilasiz', {
                voice: 'madina',
              }),
              word('Рабо́та начина́ется в де́вять часо́в.', '4. Ish yoki dars qachon boshlanadi', {
                voice: 'madina',
              }),
              word('Я обе́даю в час.', '5. Qachon tushlik qilasiz', { voice: 'madina' }),
              word('Ве́чером я гото́влю у́жин и учу́ ру́сский язы́к.', '6. Kechqurun nima qilasiz', {
                voice: 'madina',
              }),
              word('В суббо́ту и в воскресе́нье у меня́ выходно́й.', '7. Qaysi kunlari dam olasiz', {
                voice: 'madina',
              }),
              word('Я гуля́ю, а пото́м отдыха́ю до́ма.', '8. Dam olish kunida nima qilasiz', {
                voice: 'madina',
              }),
            ],
          },
        },
        // ---------------------------------------------- Kundalik hayot
        {
          type: 'words',
          title: "Missiya so'zlari: uchrashuv",
          minutes: 3,
          goal: 'life',
          body: "Bu 6 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('Во ско́лько?', 'Soat nechada?', { hint: 'va skolka' }),
              word('Дава́й встре́тимся!', 'Uchrashaylik!', { hint: 'davay fstryetimsa' }),
              word('Договори́лись!', 'Kelishdik!', { hint: 'dagavarilis' }),
              word('Дава́й в друго́й день.', "Boshqa kuni bo'lsin.", { hint: 'davay v drugoy dyen' }),
              word('парикма́херская', 'sartaroshxona', { hint: 'parikmaxerskaya' }),
              word('день рожде́ния', "tug'ilgan kun", { hint: 'dyen rajdyeniya' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: "Namuna: do'st bilan kelishamiz",
          minutes: 3,
          goal: 'life',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Telefonda',
                lines: [
                  line(
                    'madina',
                    'Приве́т! Дава́й встре́тимся в пя́тницу!',
                    'Salom! Juma kuni uchrashaylik!',
                    'Siz'
                  ),
                  line(
                    'dima',
                    'В пя́тницу я за́нят. У меня́ рабо́та.',
                    'Juma kuni bandman. Ishim bor.',
                    "Do'st"
                  ),
                  line('madina', 'А в суббо́ту ты свобо́ден?', "Shanba kuni bo'shmisan?", 'Siz'),
                  line('dima', 'Да! Во ско́лько?', 'Ha! Soat nechada?', "Do'st"),
                  line('madina', 'В шесть часо́в, в кафе́.', 'Soat oltida, kafeda.', 'Siz'),
                  line(
                    'dima',
                    'Договори́лись! То́лько не опа́здывай!',
                    'Kelishdik! Faqat kech qolma!',
                    "Do'st"
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: haftamni rejalayman',
          minutes: 7,
          goal: 'life',
          body: `**1-qadam. Jadval.** Kelasi haftangizni ruscha yozing: пн, вт, ср, чт, пт, сб, вс. Kamida 4 ta ish va vaqti bo'lsin: рабо́та, ры́нок, парикма́херская, семья́…

**2-qadam. Suhbat.** Do'stingiz uchrashmoqchi. Ikkala rol ham sizniki. Albatta bo'lsin:

- birinchi taklif — siz bandsiz, sababi bilan
- «А в … ты свобо́ден / свобо́дна?»
- «Во ско́лько?» va joy
- «Договори́лись!»

**3-qadam. Ovozga yozib oling.** Haqiqiy do'stga yuborsangiz, yanada yaxshi.

**Baholang** (4 ball): kun to'g'ri (в сре́ду) · soat to'g'ri · band/bo'sh jinsga mos · to'xtamay gapirdim.`,
        },
        // ---------------------------------------------- Ish
        {
          type: 'words',
          title: "Missiya so'zlari: smena",
          minutes: 3,
          goal: 'work',
          body: "Bu 6 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('Во ско́лько?', 'Soat nechada?', { hint: 'va skolka' }),
              word('Договори́лись!', 'Kelishdik!', { hint: 'dagavarilis' }),
              word('Мо́жно поменя́ться?', "Almashsak bo'ladimi?", { hint: 'mojna paminyatsa' }),
              word('ночна́я сме́на', 'tungi smena', { hint: 'nachnaya smyena' }),
              word('дневна́я сме́на', 'kunduzgi smena', { hint: 'dnivnaya smyena' }),
              word('больни́чный', 'kasallik varaqasi', {
                hint: 'balnichniy',
                example: 'Он на больни́чном. — U kasallik varaqasida.',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: 'Namuna: smenani almashtiramiz',
          minutes: 3,
          goal: 'work',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Boshliq xonasida',
                lines: [
                  line(
                    'madina',
                    'Здра́вствуйте! Мо́жно вопро́с?',
                    'Assalomu alaykum! Savol bersam maylimi?',
                    'Siz'
                  ),
                  line('viktor', 'Да, коне́чно.', 'Ha, albatta.', 'Boshliq'),
                  line(
                    'madina',
                    'В сре́ду у меня́ сме́на, но я занята́. Мо́жно поменя́ться?',
                    "Chorshanba kuni smenam bor, lekin bandman. Almashsak bo'ladimi?",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'А в четве́рг вы свобо́дны?',
                    "Payshanba kuni bo'shmisiz?",
                    'Boshliq'
                  ),
                  line(
                    'madina',
                    'Да, свобо́дна. Во ско́лько начина́ется сме́на?',
                    "Ha, bo'shman. Smena soat nechada boshlanadi?",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'В во́семь часо́в. Договори́лись!',
                    'Soat sakkizda. Kelishdik!',
                    'Boshliq'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: smena kelishuvi',
          minutes: 7,
          goal: 'work',
          body: `**1-qadam. Jadval.** Ish haftangizni ruscha yozing: пн, вт, ср, чт, пт, сб, вс. Har kunga soat yoki «выходной». Masalan: «Пн: с 9 до 18».

**2-qadam. Suhbat.** Boshliq bilan smena almashtirasiz. Ikkala rol ham sizniki. Albatta bo'lsin:

- salom va «Мо́жно вопро́с?»
- qaysi kuni bandsiz va nega (потому́ что…)
- «Мо́жно поменя́ться?»
- yangi kun va «Во ско́лько начина́ется сме́на?»
- «Договори́лись! Спаси́бо!»

**3-qadam. Ovozga yozib oling.**

**Baholang** (4 ball): kun to'g'ri (в сре́ду) · soat to'g'ri · «вы» bilan gapirdim · sababini aytdim.`,
        },
        {
          type: 'exercise',
          title: 'Natija va keyingi qadam',
          minutes: 3,
          body: `**Natijangizni hisoblang:**

| Qism | Jami | O'tdi |
|---|---|---|
| 1. Lug'at va grammatika | 14 | 10+ |
| 2. O'qish | 5 | 4+ |
| 3. Tinglash | 7 | 5+ |
| 4. Yozish | 5 | 4+ |
| 5. Gapirish | 5 | 4+ |

**Qaysi qism past chiqdi?**

- **Lug'at va grammatika:** izohdagi hafta raqamini oching, faqat o'sha qoidani qayta ishlang.
- **O'qish:** 3-, 5-, 6-haftalardagi «O'qing» matnlarini qayta o'qing.
- **Tinglash:** har kuni bitta eski dialogni matnsiz, faqat ovozda tinglang.
- **Yozish:** namunani ko'chiring, keyin yopib, yoddan yozing.
- **Gapirish:** dialoglarda «Rolda gapirish» ni bosing va gaplarni yana yozib oling.

Bitta qism past chiqsa ham, davom eting: takrorni keyingi haftaga kuniga 5 daqiqadan bo'lib oling. Bu rasmiy sertifikat emas.

**Keyingi hafta:** o'tgan zamon! «Где вы бы́ли но́чью?» Jasur tergovchiga aylanadi va bo'sh qozon sirini ochadi. Har kimning o'z hikoyasi bor…`,
        },
      ],
    },
  ],
};
