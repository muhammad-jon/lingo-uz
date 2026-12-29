import type { CourseContent } from '../../src/server/content/format';

import { line, pick, word, typed } from './helpers';

// ----------------------------------------------------------------------

const SELF_TEST =
  "O'zbekchasini o'qing → **ovoz chiqarib** ruschasini ayting → keyin javobni ochib, tinglang.";

export const week2: CourseContent['modules'][number] = {
  slug: 'h02-tanishuv',
  title: '2-hafta. Tanishuv: siz kimsiz, qayerdansiz',
  description: "46 so'z va ibora: u kim, qayerdan, 0–10 sonlar, telefon raqami, kasblar.",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'tanishuv-kim-bu',
      title: '«Кто это?» U kim?',
      summary:
        "Kechasi taksida g'alati mehmon keldi: pasportini ko'rsatmaydi va mushukni so'raydi. «U», «ular» va «emas» deyishni o'rganasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 1-hafta',
          minutes: 5,
          body: "Bugundan ayrim javoblarni **o'zingiz yozasiz**. Rus klaviaturasini yoqing (5-kunda qo'shgan edingiz). Katta harf, urg'u va tinish belgisi muhim emas.",
          data: {
            questions: [
              pick(
                'Kechqurun mehmon keldi. Nima deysiz?',
                ['До́брое у́тро!', 'До́брый ве́чер!', 'Пока́!'],
                1,
                'До́брый ве́чер! — Xayrli kech! (1-hafta, 5-kun)'
              ),
              typed('"Rahmat" deb yozing.', 'спаси́бо', 'спаси́бо — rahmat. Oxirida «о» yoziladi.'),
              pick('Nimani eshitdingiz?', ['гость', 'ключ', 'кот'], 0, 'гость — mehmon.', 'гость'),
              pick(
                "Mushuk haqida qanday so'raysiz?",
                ['Что э́то?', 'Кто э́то?', 'Как дела́?'],
                1,
                'Odam va hayvon haqida — «Кто э́то?» (4-kun).'
              ),
              typed(
                '"Bu — kalit." deb yozing.',
                'Э́то ключ.',
                'Э́то ключ. "-dir" o\'rnida hech narsa yo\'q.'
              ),
              pick(
                '«Как вас зову́т?» savoliga javob:',
                ['Меня́ зову́т…', 'Хорошо́, спаси́бо.', 'До свида́ния.'],
                0,
                '«Как вас зову́т?» — Ismingiz nima?'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '6-epizod: «Кто он?»',
          minutes: 9,
          core: true,
          body: `Kech bo'ldi. Taksidan uzun paltoli odam tushadi. Qo'lida kichkina chamadon, yuzida sirli tabassum.

**Yordamchi so'zlar** (yodlash shart emas): **секре́т** — sir; **м-м-м** — hmm.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Kechasi',
                lines: [
                  line('jasur', 'До́брый ве́чер!', 'Xayrli kech!'),
                  line(
                    'viktor',
                    'До́брый ве́чер! Э́то хо́стел «Чино́р»?',
                    'Xayrli kech! Bu «Chinor» xostelimi?',
                    'Mehmon'
                  ),
                  line('jasur', 'Да. Па́спорт, пожа́луйста.', 'Ha. Pasportingizni bering, iltimos.'),
                  line(
                    'viktor',
                    'Па́спорт?.. Извини́те, э́то секре́т.',
                    'Pasport?.. Kechirasiz, bu sir.',
                    'Mehmon'
                  ),
                  line('jasur', 'Секре́т?! А как вас зову́т?', 'Sirmi?! Ismingiz nima?'),
                  line(
                    'viktor',
                    'М-м-м… А кот Ба́рсик тут?',
                    'Hmm… Barsik mushuk shu yerdami?',
                    'Mehmon'
                  ),
                  line('jasur', 'Ба́рсик?!', 'Barsik?!'),
                ],
              },
              {
                title: '2-sahna. Ertalab, oshxonada',
                lines: [
                  line('dima', 'Жасу́р, кто э́то? Друг?', "Jasur, bu kim? Do'stingmi?"),
                  line('jasur', 'Нет, он не друг. Он гость.', "Yo'q, u do'stim emas. U mehmon."),
                  line('dima', 'Он тури́ст?', 'U turistmi?'),
                  line('jasur', 'Нет, он не тури́ст.', "Yo'q, u turist emas."),
                  line('dima', 'А кто они́?', 'Ular-chi, ular kim? (ikki qiz kirib keladi)'),
                  line('jasur', 'Э́то Нилуфа́р. Она́ студе́нтка.', 'Bu Nilufar. U talaba.'),
                  line(
                    'nilufar',
                    'Приве́т! А э́то Мади́на, подру́га.',
                    'Salom! Bu esa Madina, dugonam.'
                  ),
                  line(
                    'dima',
                    'Приве́т! А я Ди́ма. Я студе́нт.',
                    'Salom! Men esa Dimaman. Men talabaman.'
                  ),
                ],
              },
              {
                title: '3-sahna. Lena keladi',
                lines: [
                  line('lena', 'До́брое у́тро! Жасу́р, кто он?', 'Xayrli tong! Jasur, u kim?'),
                  line('jasur', 'Он гость. Па́спорт — секре́т…', 'U mehmon. Pasporti — sir…'),
                  line(
                    'lena',
                    'Секре́т? Нет! Я администра́тор!',
                    "Sirmi? Yo'q! Men administratorman!"
                  ),
                ],
              },
            ],
            choice: pick(
              "Dima mehmonni ko'rsatib «Он друг?» deb so'radi. Mehmon Jasurning do'sti emas. Jasur nima deydi?",
              ['Да, он друг.', 'Нет, он не друг.', 'Нет, она́ не подру́га.'],
              1,
              'не — "emas". U erkak kishi, shuning uchun «он».'
            ),
            after:
              "Mehmon mushukning ismini qayerdan biladi? Jasur hali tushunmayapti. **Rol almashing:** 2-sahnani yana tinglang va Jasur o'rnida o'zingiz ayting.",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar",
          minutes: 7,
          core: true,
          data: {
            vocab: true,
            words: [
              word('он', 'u (erkak kishi)', { hint: 'on', example: 'Он гость. — U mehmon.' }),
              word('она́', 'u (ayol kishi)', { hint: 'ana', example: 'Она́ студе́нтка. — U talaba.' }),
              word('они́', 'ular', { hint: 'ani', example: 'Кто они́? — Ular kim?' }),
              word('не', 'emas', { hint: 'nye', example: 'Он не тури́ст. — U turist emas.' }),
              word('друг', "do'st", { hint: 'druk', example: 'Ди́ма — друг.' }),
              word('подру́га', "dugona, do'st (qiz bola)", {
                hint: 'padruga',
                example: 'Мади́на — подру́га.',
              }),
              word('студе́нт', 'talaba (yigit)', { hint: 'studyent', example: 'Ди́ма — студе́нт.' }),
              word('студе́нтка', 'talaba (qiz)', {
                hint: 'studyentka',
                example: 'Нилуфа́р — студе́нтка.',
              }),
              word('администра́тор', 'administrator', {
                hint: 'administratar',
                example: 'Ле́на — администра́тор.',
              }),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Он, она́, они́ va «не» (emas)',
          minutes: 6,
          body: `O'zbekchada "u" bitta. Ruschada uchta so'z bor. Dialogga qarab, o'zingiz toping: qaysi biri kim haqida?

| Kim haqida | Ruscha |
|---|---|
| Dima, mehmon | **он** |
| Nilufar, Lena | **она́** |
| ikki va undan ko'p kishi | **они́** |

"Emas" ruschada **oldinda** turadi: "turist **emas**" → «**не** тури́ст».

Endi gaplarni o'zingiz tuzing, keyin javobni oching.`,
          data: {
            hide: 'ru',
            words: [
              word('Он студе́нт.', 'U talaba. (Dima)'),
              word('Она́ студе́нтка.', 'U talaba. (Nilufar)'),
              word('Он не студе́нт.', 'U talaba emas. (mehmon)'),
              word('Я не тури́ст.', 'Men turist emasman. (yigit)'),
              word('Э́то не ключ.', 'Bu kalit emas.'),
              word('Она́ не администра́тор.', 'U administrator emas. (Madina)'),
              word('Кто они́?', 'Ular kim?'),
            ],
          },
        },
        {
          type: 'grammar',
          title: '«Нет» yoki «не»?',
          minutes: 3,
          body: `Ikkalasi o'xshaydi, lekin vazifasi boshqa:

| So'z | O'zbekcha | Misol |
|---|---|---|
| **нет** | yo'q (javobning o'zi) | — Он тури́ст? — **Нет**. |
| **не** | emas | Он **не** тури́ст. |

Ko'pincha ikkalasi birga keladi: «**Нет**, он **не** тури́ст» — "**Yo'q**, u turist **emas**".

Ovoz chiqarib to'ldiring: 1) — Э́то чай? — …, э́то … чай. Э́то ко́фе. 2) — Вы администра́тор? — …, я … администра́тор.

Javob: 1) Нет, не. 2) Нет, не.`,
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 5,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Кто э́то?', 'Bu kim?'),
              word('Он гость.', 'U mehmon. (erkak)'),
              word('Нет, он не друг.', "Yo'q, u do'stim emas."),
              word('Э́то подру́га.', 'Bu — dugonam.'),
              word('Я студе́нт.', 'Men talabaman. (yigit)'),
              word('Я студе́нтка.', 'Men talabaman. (qiz)'),
            ],
          },
        },
        {
          type: 'words',
          title: 'Talaffuz: «друг» — oxirida «k»',
          minutes: 4,
          body: 'So\'z oxiridagi jarangli undosh jarangsiz aytiladi: **друг** — "druk". Keyin unli kelsa, qaytib jarangli bo\'ladi: **подру́га**. Hozir faqat eshiting va takrorlang, qoida 5-haftada.',
          data: {
            words: [
              word('друг', '"druk"'),
              word('подру́га', '"padruga": bu yerda aniq «г»'),
              word('она́', '"ana": urg\'usiz «о» — "a"'),
              word('они́', '"ani"'),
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
                'Lena haqida gapiryapsiz: "U — administrator."',
                ['Он администра́тор.', 'Она́ администра́тор.', 'Они́ администра́тор.'],
                1,
                'Lena — ayol: она́.'
              ),
              typed(
                '"U turist emas." (erkak haqida) deb yozing.',
                'Он не тури́ст.',
                'не «тури́ст» dan oldin turadi.'
              ),
              pick('— Э́то кот? — …, э́то Ди́ма!', ['Не', 'Нет', 'Да'], 1, "Javobning o'zi — «нет»."),
              pick('Nimani eshitdingiz?', ['он', 'она́', 'они́'], 2, 'они́ — ular.', 'они́'),
              pick(
                'Nilufar — qiz bola. U…',
                ['студе́нт', 'студе́нтка', 'друг'],
                1,
                'Qiz bola haqida — студе́нтка.'
              ),
              typed(
                '"Do\'st" deb yozing (yigit).',
                'друг',
                'Aytilishi "druk", lekin «г» yoziladi.',
                'друг'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: «он», «она́», «они́» ni farqlayman; "emas" deyman: «Он не тури́ст».

**Ertaga:** sirli mehmon nonushtaga chiqadi. Dima undan qayerdanligini so'raydi — va javobdan hayron qoladi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'tanishuv-qayerdansiz',
      title: '«Откуда вы?»',
      summary:
        "Mehmonning ismi ma'lum bo'ladi. Qayerdanligingizni aytasiz va boshqalardan so'raysiz. Bugun quloq kuni: ko'proq tinglaymiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('"Ular kim?"', ['Кто он?', 'Кто они́?', 'Кто она́?'], 1, 'они́ — ular (kecha).'),
              typed('"Bu choy emas." deb yozing.', 'Э́то не чай.', 'не — emas.'),
              pick(
                '«подру́га» — bu…',
                ['yigit', 'qiz bola', 'mehmon'],
                1,
                "подру́га — dugona; друг — do'st."
              ),
              pick(
                'Nimani eshitdingiz?',
                ['До́брый день!', 'До́брое у́тро!', 'До свида́ния!'],
                1,
                'Xayrli tong! (1-hafta, 5-kun)',
                'До́брое у́тро!'
              ),
              typed(
                '"Yana" deb yozing.',
                'ещё',
                "ещё — yana. «еще» deb yozsangiz ham bo'ladi (1-hafta, 4-kun)."
              ),
              pick(
                '«здра́вствуйте» kimga aytiladi?',
                ["faqat do'stga", 'har kimga, hurmat bilan', 'faqat ertalab'],
                1,
                'Rasmiy va istalgan vaqtga mos salom.'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '7-epizod: «Откуда вы?»',
          minutes: 8,
          core: true,
          body: `Nonushta vaqti. Sirli mehmon oshxonaga kirib, bemalol choy quyadi. Dima chidab turolmaydi.

**Yordamchi so'zlar** (yodlash shart emas): **Каза́нь, Сама́ра, Москва́** — Rossiya shaharlari.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Dima va mehmon',
                lines: [
                  line(
                    'dima',
                    'До́брое у́тро! Я Ди́ма. А как вас зову́т?',
                    'Xayrli tong! Men Dimaman. Sizning ismingiz nima?'
                  ),
                  line(
                    'viktor',
                    'До́брое у́тро! Меня́ зову́т Ви́ктор.',
                    'Xayrli tong! Mening ismim Viktor.'
                  ),
                  line('dima', 'Отку́да вы, Ви́ктор?', 'Qayerdansiz, Viktor?'),
                  line('viktor', 'Я из Росси́и.', 'Men Rossiyadanman.'),
                  line(
                    'dima',
                    'Из Росси́и? Я то́же из Росси́и! Я из Каза́ни. А вы из Москвы́ и́ли из Каза́ни?',
                    'Rossiyadanmi? Men ham Rossiyadanman! Qozondanman. Siz Moskvadanmisiz yoki Qozondanmi?'
                  ),
                  line('viktor', 'Я из Сама́ры.', 'Men Samaradanman.'),
                ],
              },
              {
                title: '2-sahna. Viktor va Jasur',
                lines: [
                  line(
                    'viktor',
                    'А вы, Жасу́р? Вы из Ташке́нта?',
                    'Siz-chi, Jasur? Toshkentdanmisiz?'
                  ),
                  line(
                    'jasur',
                    'Нет, я не из Ташке́нта. Я из Кока́нда.',
                    "Yo'q, men Toshkentdan emasman. Qo'qondanman."
                  ),
                  line('viktor', 'Кока́нд — э́то го́род?', "Qo'qon — bu shaharmi?"),
                  line(
                    'jasur',
                    'Да, э́то го́род. Кока́нд и Ташке́нт — э́то Узбекиста́н.',
                    "Ha, bu shahar. Qo'qon va Toshkent — bu O'zbekiston."
                  ),
                  line('viktor', 'А Ба́рсик отку́да?', 'Barsik qayerdan?'),
                  line('jasur', 'Ба́рсик?.. Ви́ктор, он кот!', 'Barsikmi?.. Viktor, u mushuk-ku!'),
                ],
              },
            ],
            choice: pick(
              "Sizdan «Отку́да вы?» deb so'rashdi. Qaysi javob mos?",
              ['Я из Кока́нда.', 'Меня́ зову́т Жасу́р.', 'Хорошо́, спаси́бо.'],
              0,
              '«Отку́да вы?» — "Qayerdansiz?". Javob: «Я из…».'
            ),
            after:
              "Ismi — Viktor, Samaradan. Lekin yana Barsikni so'radi… Bu odamga mushuk nega kerak?",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('отку́да', 'qayerdan', { hint: 'atkuda', example: 'Отку́да вы? — Qayerdansiz?' }),
              word('из', '-dan (shahar, davlatdan)', { hint: 'iz', example: 'Я из Кока́нда.' }),
              word('Росси́я', 'Rossiya', { hint: 'rassiya', example: 'Я из Росси́и.' }),
              word('Узбекиста́н', "O'zbekiston", {
                hint: 'uzbikistan',
                example: 'Я из Узбекиста́на.',
              }),
              word('го́род', 'shahar', { hint: 'gorat', example: 'Ташке́нт — э́то го́род.' }),
              word('то́же', 'ham', {
                hint: 'toje',
                example: 'Я то́же студе́нт. — Men ham talabaman.',
              }),
              word('и', 'va', { hint: 'i', example: 'Чай и ко́фе.' }),
              word('и́ли', 'yoki', { hint: 'ili', example: 'Чай и́ли ко́фе? — Choymi yoki kofemi?' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: '«Я из…»: qayerdanligini aytish',
          minutes: 5,
          body: `O'zbekchada "-dan" so'z **oxiriga** qo'shiladi: Qo'qon**dan**. Ruschada **из** so'zdan **oldin** turadi: **из** Кока́нда.

So'zning oxiri ham ozgina o'zgaradi: Кока́нд → из Кока́нд**а**, Москва́ → из Москв**ы́**. Qoidasi 11-haftada. Hozir **o'z shahringizni tayyor ibora sifatida** yodlab oling.

Ro'yxatda shahringiz bo'lmasa, «Я из Узбекиста́на» deng.`,
          data: {
            words: [
              word('Я из Ташке́нта.', 'Toshkentdanman.'),
              word('Я из Самарка́нда.', 'Samarqanddanman.'),
              word('Я из Бухары́.', 'Buxorodanman.'),
              word('Я из Андижа́на.', 'Andijondanman.'),
              word('Я из Наманга́на.', 'Namangandanman.'),
              word('Я из Ферганы́.', "Farg'onadanman."),
              word('Я из Кока́нда.', "Qo'qondanman."),
              word('Я из Хивы́.', 'Xivadanman.'),
              word('Я из Нуку́са.', 'Nukusdanman.'),
              word('Я из Узбекиста́на.', "O'zbekistondanman."),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Quloq mashqi: kim qayerdan?',
          minutes: 6,
          body: "Har ovozni ikki martadan ortiq tinglasangiz ham bo'ladi. Baho qo'yilmaydi.",
          data: {
            questions: [
              pick(
                'U qayerdan?',
                ['Toshkentdan', "Qo'qondan", 'Samaradan'],
                1,
                'Я из Кока́нда.',
                'Я из Кока́нда.'
              ),
              pick(
                'U qayerdan?',
                ['Moskvadan', 'Samaradan', 'Samarqanddan'],
                2,
                'Самарка́нд — Samarqand; Сама́ра — Rossiyadagi shahar.',
                'Она́ из Самарка́нда.'
              ),
              pick(
                'Nima taklif qilishyapti?',
                ['faqat choy', 'choy yoki kofe', 'kofe va suv'],
                1,
                'и́ли — yoki.',
                'Чай и́ли ко́фе?'
              ),
              pick(
                'Bu savolmi yoki darak gapmi?',
                ['savol', 'darak'],
                0,
                "Ovoz ko'tarildi — savol.",
                'Вы из Росси́и?'
              ),
              pick(
                'Bu savolmi yoki darak gapmi?',
                ['savol', 'darak'],
                1,
                'Ovoz pasaydi — darak gap.',
                'Он из Росси́и.'
              ),
              pick(
                '«То́же» nimani bildirdi?',
                ['u ham talaba', 'u talaba emas', 'u talabami?'],
                0,
                'то́же — ham.',
                'Он то́же студе́нт.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Talaffuz: urg'usiz «о»",
          minutes: 4,
          body: 'Qoida endi to\'liq: **urg\'u tushgan «о» — "o", urg\'usiz «о» — "a"ga yaqin.** Avval o\'zingiz ayting, keyin tinglang.',
          data: {
            words: [
              word('отку́да', '"atkuda"'),
              word('го́род', '"gorat": birinchi «о» aniq, ikkinchisi kuchsiz'),
              word('хорошо́', '"xarasho"'),
              word('Росси́я', '"rassiya"'),
              word('то́же', '"toje": urg\'uli, aniq "o"'),
              word('Москва́', '"maskva"'),
            ],
          },
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 5,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Отку́да вы?', 'Qayerdansiz?'),
              word('Я из Узбекиста́на.', "Men O'zbekistondanman."),
              word('Я то́же из Узбекиста́на.', "Men ham O'zbekistondanman."),
              word('Вы из Москвы́ и́ли из Каза́ни?', 'Moskvadanmisiz yoki Qozondanmi?'),
              word('Она́ не из Росси́и.', 'U Rossiyadan emas. (ayol)'),
              word('Чай и вода́, пожа́луйста.', 'Choy va suv, iltimos.'),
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
              typed(
                '"Qayerdansiz?" deb yozing (hurmat bilan).',
                'Отку́да вы?',
                "отку́да — qayerdan. Urg'usiz «о» eshitilmasa ham yoziladi."
              ),
              pick(
                '"Men ham Rossiyadanman."',
                ['Я не из Росси́и.', 'Я то́же из Росси́и.', 'Я и Росси́я.'],
                1,
                'то́же — ham.'
              ),
              pick(
                'Чай … ко́фе? (bittasini tanlang)',
                ['и', 'и́ли', 'не'],
                1,
                "Tanlov bo'lsa — и́ли."
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Отку́да он?', 'Кто он?', 'Как дела́?'],
                0,
                'Отку́да он? — U qayerdan?',
                'Отку́да он?'
              ),
              pick('«го́род» — bu…', ['davlat', 'shahar', "ko'cha"], 1, 'го́род — shahar.'),
              typed(
                '"Men O\'zbekistondanman." deb yozing.',
                'Я из Узбекиста́на.',
                'из + Узбекиста́на.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: qayerdanligimni aytaman va so'rayman; «и», «и́ли», «то́же» bilan gap tuzaman.

**Ertaga:** Lena Viktordan telefon raqamini so'raydi. Jasur yozib olishi kerak — lekin u ruscha sonlarni bilmaydi!`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'sonlar-0-10',
      title: 'Sonlar 0–10 va telefon raqami',
      summary:
        "Bugun 11 ta son va bitta so'z. Oxirida o'z telefon raqamingizni ruscha aytasiz va birovnikini eshitib yozasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick(
                '«отку́да» — bu…',
                ['qayerdan', 'qachon', 'kim'],
                0,
                'отку́да — qayerdan (kecha).'
              ),
              typed('"Choy va kofe" deb yozing.', 'чай и ко́фе', 'и — va.'),
              pick(
                '"U talaba emas." (qiz)',
                ['Она́ не студе́нтка.', 'Он не студе́нт.', 'Она́ нет студе́нтка.'],
                0,
                '"emas" — не.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Росси́я', 'рабо́та', 'рестора́н'],
                0,
                'Росси́я — Rossiya.',
                'Росси́я'
              ),
              typed(
                '"Telefon" deb yozing.',
                'телефо́н',
                "Ikkala «е» ham «и»ga o'xshab eshitiladi, lekin «е» yoziladi."
              ),
              pick(
                '"Kechirasiz" ruscha:',
                ['Извини́те', 'Пожа́луйста', 'Норма́льно'],
                0,
                'Извини́те — 1-hafta, 5-kun.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: 0 dan 10 gacha",
          minutes: 8,
          core: true,
          body: "Uchtadan o'rganing: tinglang → takrorlang → yashirib ayting. Barmoq bilan sanash yordam beradi.",
          data: {
            vocab: true,
            words: [
              word('ноль', '0', { hint: 'nol' }),
              word('оди́н', '1', { hint: 'adin' }),
              word('два', '2', { hint: 'dva' }),
              word('три', '3', { hint: 'tri' }),
              word('четы́ре', '4', { hint: 'chitiri' }),
              word('пять', '5', { hint: 'pyat' }),
              word('шесть', '6', { hint: 'shest' }),
              word('семь', '7', { hint: 'syem' }),
              word('во́семь', '8', { hint: 'vosim' }),
              word('де́вять', '9', { hint: 'dyevit' }),
              word('де́сять', '10', { hint: 'dyesit' }),
              word('но́мер', 'raqam; mehmonxonadagi xona', {
                hint: 'nomir',
                example: 'Но́мер пять. — Beshinchi xona.',
              }),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'ylab ko'ring: sonlardagi naqsh",
          minutes: 3,
          body: `Sonlarga qarang va o'zingiz toping:

1. Qaysilari **ь** bilan tugaydi?
2. Qaysi ikkitasi bir-biriga juda o'xshaydi va adashtiradi?

**Javob.** 1) ноль va 5 dan 10 gacha hammasi: пять, шесть, семь, во́семь, де́вять, де́сять — oxiri yumshoq. 2) **семь – во́семь** (7–8) va **де́вять – де́сять** (9–10).

**Eslab qolish hiylasi:** во́семь uzunroq — 8 ham 7 dan katta. Де́**с**ять dagi «с» — "sanoq tugadi": 10.

Telefonda ruslar ham adashmaslik uchun qayta so'raydi: «Семь и́ли во́семь?»`,
        },
        {
          type: 'dialog',
          title: '8-epizod: «Два или девять?»',
          minutes: 7,
          core: true,
          body: `Lena mehmonni ro'yxatga oladi. Jasurga: "Yozib ol!" — deb ishora qiladi.

**Yordamchi so'zlar** (yodlash shart emas): **но́мер телефо́на** — telefon raqami.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Telefon raqami',
                lines: [
                  line(
                    'lena',
                    'Ви́ктор, но́мер телефо́на, пожа́луйста.',
                    'Viktor, telefon raqamingiz, iltimos.'
                  ),
                  line('viktor', 'Шесть, ноль, три…', 'Olti, nol, uch…'),
                  line('jasur', 'Шесть, ноль, три. Хорошо́.', 'Olti, nol, uch. Yaxshi.'),
                  line('viktor', 'Пять, де́вять, во́семь, оди́н.', "Besh, to'qqiz, sakkiz, bir."),
                  line('jasur', 'Извини́те, пять, два?..', 'Kechirasiz, besh, ikki?..'),
                  line('viktor', 'Нет, не два. Де́вять!', "Yo'q, ikki emas. To'qqiz!"),
                  line('jasur', 'Де́вять, семь, оди́н?', "To'qqiz, yetti, bir?"),
                  line('viktor', 'Не семь. Во́семь!', 'Yetti emas. Sakkiz!'),
                ],
              },
              {
                title: '2-sahna. Xona kaliti',
                lines: [
                  line('lena', 'Вот ключ. Но́мер семь.', 'Mana kalit. Yettinchi xona.'),
                  line('viktor', 'Но́мер во́семь?', 'Sakkizinchi xonami?'),
                  line('jasur', 'Нет, не во́семь. Семь!', "Yo'q, sakkiz emas. Yetti!"),
                  line('viktor', 'Су́пер, Жасу́р! Хорошо́!', "Zo'r, Jasur! Yaxshi!"),
                ],
              },
            ],
            choice: pick(
              "Jasur raqamni yaxshi eshitmadi. Qanday muloyim qayta so'raydi?",
              ['Извини́те, семь и́ли во́семь?', 'Пока́!', 'Нет, спаси́бо.'],
              0,
              "Извини́те + ikki variant + и́ли — eng oddiy qayta so'rash usuli."
            ),
            after:
              "Viktor atayin adashtirdimi? U kulib, Jasurni maqtadi. Xuddi… **o'qituvchidek**. Tasodifmi?",
          },
        },
        {
          type: 'quiz',
          title: 'Eshiting va raqam bilan yozing',
          minutes: 6,
          body: 'Javobni **raqam bilan** yozing, masalan: 507.',
          data: {
            questions: [
              typed('Qaysi son?', ['7', 'семь'], 'семь — 7.', 'семь'),
              typed('Qaysi son?', ['9', 'де́вять'], 'де́вять — 9.', 'де́вять'),
              typed('Uchta raqam:', ['358', '3 5 8'], 'три, пять, во́семь.', 'три, пять, во́семь'),
              typed('Uchta raqam:', ['104', '1 0 4'], 'оди́н, ноль, четы́ре.', 'оди́н, ноль, четы́ре'),
              typed(
                "To'rtta raqam:",
                ['6279', '6 2 7 9'],
                'шесть, два, семь, де́вять.',
                'шесть, два, семь, де́вять'
              ),
              typed('Qaysi xona?', ['10', 'де́сять'], 'Но́мер де́сять.', 'Но́мер де́сять.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Telefon raqamingizni ayting',
          minutes: 5,
          body: `1. Telefon raqamingizni yozing va har bir raqam tagiga ruschasini qo'ying.
2. Uch marta ovoz chiqarib ayting: sekin, o'rtacha, tez.
3. Ovozingizni yozib oling: «Мой но́мер: …». («мой» — mening)
4. O'zingiz tinglang va faqat eshitganingizni yozing. Raqam to'g'ri chiqdimi?

Bilib qo'ying: hozircha har raqamni **bittadan** aytasiz. Ruslar odatda juftlab aytadi (90, 12…), buni 6-haftadan keyin uddalaysiz. Bittadan aytish ham to'liq to'g'ri va tushunarli.`,
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 5,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('оди́н, два, три', '1, 2, 3'),
              word('четы́ре, пять, шесть', '4, 5, 6'),
              word('семь, во́семь', '7, 8'),
              word('де́вять, де́сять', '9, 10'),
              word('Вот ключ. Но́мер три.', 'Mana kalit. Uchinchi xona.'),
              word('Извини́те, два и́ли де́вять?', "Kechirasiz, ikkimi yoki to'qqiz?"),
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
              pick('два + три = ?', ['четы́ре', 'пять', 'шесть'], 1, '2 + 3 = 5 — пять.'),
              pick('«во́семь» — bu…', ['7', '8', '9'], 1, 'во́семь — 8; семь — 7.'),
              typed(
                "4 ni so'z bilan yozing.",
                'четы́ре',
                'че-ты́-ре: birinchi «е» kuchsiz eshitiladi.',
                'четы́ре'
              ),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['95', '9 5'],
                'де́вять, пять.',
                'де́вять, пять'
              ),
              pick(
                '"Yettinchi xona"',
                ['Но́мер семь', 'Но́мер шесть', 'Телефо́н семь'],
                0,
                'но́мер — xona ham, raqam ham.'
              ),
              pick('де́сять − оди́н = ?', ['во́семь', 'де́вять', 'ноль'], 1, '10 − 1 = 9.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: 0 dan 10 gacha sanayman; telefon raqamimni aytaman; raqamni eshitib yozaman.

**Ertaga:** Dima Madina bilan tanishadi va «вы» emas, boshqa so'z ishlatadi. Bu qo'pollikmi?`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'tanishuv-sen-siz',
      title: '«Ты» yoki «вы»?',
      summary:
        "Kimga «sen», kimga «siz» deyishni bilib olasiz, hol-ahvol so'rab, savolni qaytarasiz va birinchi ruscha anketani to'ldirasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed(
                'Eshiting va raqam bilan yozing.',
                ['806', '8 0 6'],
                'во́семь, ноль, шесть.',
                'во́семь, ноль, шесть'
              ),
              typed("5 ni so'z bilan yozing.", 'пять', 'пять — oxirida «ь» bor.'),
              pick('«То́же» — bu…', ['yoki', 'ham', 'va'], 1, 'то́же — ham.'),
              pick(
                'Kattalarga hurmat bilan murojaat:',
                ['ты', 'вы', 'он'],
                1,
                'вы — siz (1-hafta, 3-kun).'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Как дела́?', 'Как вас зову́т?', 'Кто э́то?'],
                0,
                'Как дела́? — Ishlar qalay?',
                'Как дела́?'
              ),
              typed('"Ular kim?" deb yozing.', 'Кто они́?', 'они́ — ular.'),
            ],
          },
        },
        {
          type: 'dialog',
          title: '9-epizod: «Очень приятно!»',
          minutes: 8,
          core: true,
          body: `Ikki tanishuv — ikki xil ohang. Farqini toping.

**Yordamchi so'zlar** (yodlash shart emas): **анке́та** — anketa; **Нет ко́фе** — kofe yo'q.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Dima va Madina (tengdoshlar)',
                lines: [
                  line(
                    'dima',
                    'Приве́т! Я Ди́ма. А как тебя́ зову́т?',
                    'Salom! Men Dimaman. Sening isming nima?'
                  ),
                  line('madina', 'Приве́т! Меня́ зову́т Мади́на.', 'Salom! Mening ismim Madina.'),
                  line(
                    'dima',
                    'О́чень прия́тно! Как дела́?',
                    'Tanishganimdan xursandman! Ishlar qalay?'
                  ),
                  line('madina', 'Отли́чно! А у тебя́?', "A'lo! Senda-chi?"),
                  line('dima', 'Так себе́. Нет ко́фе.', "O'rtacha. Kofe yo'q."),
                  line('madina', 'Нет ко́фе? Э́то пло́хо!', "Kofe yo'qmi? Bu yomon!"),
                ],
              },
              {
                title: '2-sahna. Jasur va Viktor (mehmon)',
                lines: [
                  line(
                    'jasur',
                    'До́брый день, Ви́ктор! Как дела́?',
                    'Xayrli kun, Viktor! Ishlar qalay?'
                  ),
                  line('viktor', 'Хорошо́, спаси́бо. А у вас?', 'Yaxshi, rahmat. Sizda-chi?'),
                  line(
                    'jasur',
                    'То́же хорошо́. Вот анке́та. И́мя — Ви́ктор. А фами́лия?',
                    'Menda ham yaxshi. Mana anketa. Ism — Viktor. Familiya-chi?'
                  ),
                  line('viktor', 'Орло́в.', 'Orlov.'),
                  line('jasur', 'Го́род?', 'Shahar?'),
                  line('viktor', 'Сама́ра.', 'Samara.'),
                  line(
                    'jasur',
                    'Спаси́бо! О́чень прия́тно, Ви́ктор!',
                    'Rahmat! Tanishganimdan xursandman, Viktor!'
                  ),
                  line('viktor', 'О́чень прия́тно, Жасу́р!', 'Men ham xursandman, Jasur!'),
                ],
              },
            ],
            choice: pick(
              'Mehmon «Хорошо́, спаси́бо. А у вас?» dedi. Jasur nima deydi?',
              ['Отли́чно, спаси́бо!', 'А у тебя́?', 'Меня́ зову́т Жасу́р.'],
              0,
              '«А у вас?» — "Sizda-chi?": ahvolingizni aytasiz.'
            ),
            after:
              "Anketada bitta qator bo'sh qoldi: **kasbi**. Viktor yana jilmaydi: «Э́то секре́т».",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('Как тебя́ зову́т?', "Isming nima? (do'stona)", {
                hint: 'kak tibya zavut',
                example: 'Приве́т! Как тебя́ зову́т?',
              }),
              word('А у вас?', 'Sizda-chi?', { hint: 'a u vas', example: 'Хорошо́. А у вас?' }),
              word('А у тебя́?', 'Senda-chi?', { hint: 'a u tibya', example: 'Отли́чно! А у тебя́?' }),
              word('отли́чно', "a'lo", { hint: 'atlichna', example: 'Как дела́? — Отли́чно!' }),
              word('пло́хо', 'yomon', { hint: 'ploxa', example: 'Э́то пло́хо.' }),
              word('так себе́', "o'rtacha, unchalik emas", {
                hint: 'tak sibye',
                example: 'Как дела́? — Так себе́.',
              }),
              word('О́чень прия́тно!', 'Tanishganimdan xursandman!', {
                hint: 'ochin priyatna',
                example: 'о́чень — juda; прия́тно — yoqimli',
              }),
              word('и́мя', 'ism', { hint: 'imya', example: 'И́мя: Ви́ктор' }),
              word('фами́лия', 'familiya', { hint: 'familiya', example: 'Фами́лия: Орло́в' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: '«Ты» yoki «вы»?',
          minutes: 5,
          body: `Tayyor ko'prik: **ты** = sen, **вы** = siz. Qoidasi ham deyarli bir xil:

| Kimga | Qaysi biri | Tanishuv | Hol-ahvol |
|---|---|---|---|
| do'st, tengdosh, bola | **ты** | Как **тебя́** зову́т? | А у **тебя́**? |
| notanish, mijoz, boshliq, yoshi katta | **вы** | Как **вас** зову́т? | А у **вас**? |

**Farqi bor joyi:** ko'p rus oilalarida bola ota-onasiga ham «ты» deydi — bu hurmatsizlik emas, yaqinlik.

**Ishonchingiz komil bo'lmasa — «вы» deng.** «Вы» deb hech kimni xafa qilmaysiz.

Tekshiring, kimga qaysi biri: 1) sotuvchi 2) 6 yoshli bola 3) yangi hamkasb, 45 yosh 4) kursdoshingiz

Javob: 1) вы 2) ты 3) вы 4) ты`,
        },
        {
          type: 'exercise',
          title: "Anketa: o'qing va to'ldiring",
          minutes: 6,
          body: `Jasur to'ldirgan anketa:

| АНКЕТА | |
|---|---|
| **ИМЯ** | Виктор |
| **ФАМИЛИЯ** | Орлов |
| **ГОРОД** | Самара |
| **ТЕЛЕФОН** | 603-59-81 |
| **ПРОФЕССИЯ** | ? |

O'zbekcha javob bering: mehmonning familiyasi nima? Qaysi qator bo'sh?

**Endi o'zingizniki.** Daftarga beshta qatorni ruscha ko'chiring va o'zingiz haqingizda **kirill harflari bilan** to'ldiring. ПРОФЕССИЯ (kasb) qatorini ertaga to'ldirasiz.

Eslatma: rasmiy hujjatda ism va familiyangiz pasportdagidek yoziladi.`,
        },
        {
          type: 'words',
          title: 'Hol-ahvol: 5 ta javob',
          minutes: 4,
          body: 'Eng yaxshisidan yomonigacha. Har birini tinglang, ohangiga taqlid qiling. Bugungi holatingiz qaysi biri?',
          data: {
            vocab: true,
            words: [
              word('Отли́чно!', "A'lo! 😄"),
              word('Хорошо́.', 'Yaxshi. 🙂'),
              word('Норма́льно.', 'Yomon emas. 😐'),
              word('Так себе́.', "O'rtacha. 😕"),
              word('Пло́хо.', 'Yomon. 😞'),
            ],
          },
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 5,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Как тебя́ зову́т?', 'Isming nima? (tengdoshga)'),
              word('Как вас зову́т?', 'Ismingiz nima? (mehmonga)'),
              word('О́чень прия́тно!', 'Tanishganimdan xursandman!'),
              word('Хорошо́, спаси́бо. А у вас?', 'Yaxshi, rahmat. Sizda-chi?'),
              word('Отли́чно! А у тебя́?', "A'lo! Senda-chi?"),
              word('Э́то пло́хо.', 'Bu yomon.'),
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
                "Boshlig'ingizning ismini so'rayapsiz:",
                ['Как тебя́ зову́т?', 'Как вас зову́т?'],
                1,
                'Boshliqqa — «вы»: Как вас зову́т?'
              ),
              pick(
                "Do'stingiz «Как дела́?» dedi. Javob berib, savolni qaytaring:",
                ['Хорошо́! А у тебя́?', 'Хорошо́! А у вас?', 'Хорошо́! А кто?'],
                0,
                "Do'stga — «А у тебя́?»."
              ),
              typed(
                '"A\'lo" deb yozing.',
                'отли́чно',
                'Boshidagi «о» urg\'usiz: "atlichna", lekin «о» yoziladi.',
                'отли́чно'
              ),
              pick(
                'ФАМИЛИЯ qatoriga nima yoziladi?',
                ['ism', 'familiya', 'shahar'],
                1,
                'фами́лия — familiya; и́мя — ism.'
              ),
              typed(
                'Tanishganingizdan xursand ekaningizni yozing.',
                'О́чень прия́тно!',
                "О́чень прия́тно! Birinchi so'z «ь» bilan tugaydi."
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Так себе́.', 'Отли́чно!', 'Пло́хо.'],
                0,
                "Так себе́ — o'rtacha.",
                'Так себе́.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: «ты» va «вы» ni to'g'ri tanlayman; savolni qaytaraman: «А у вас?»; anketadagi ИМЯ, ФАМИЛИЯ, ГОРОД ni tushunaman.

**Ertaga:** Viktorning siri ochiladi. Taxminingiz bormi — u kim bo'lib ishlaydi va Barsikni qayerdan biladi?`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'tanishuv-kasblar',
      title: 'Kasbingiz nima?',
      summary:
        "Viktorning siri ochiladi! 7 ta kasbni o'rganasiz va o'zingiz haqingizda birinchi marta 5 ta gap aytasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('«и́мя» — bu…', ['familiya', 'ism', 'shahar'], 1, 'и́мя — ism (kecha).'),
              typed(
                '"Isming nima?" deb yozing (do\'stga).',
                'Как тебя́ зову́т?',
                'тебя́ — «ты» uchun; вас — «вы» uchun.'
              ),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['472', '4 7 2'],
                'четы́ре, семь, два.',
                'четы́ре, семь, два'
              ),
              pick(
                '"Men Qo\'qondanman."',
                ['Я из Кока́нда.', 'Я Кока́нд.', 'Я не Кока́нд.'],
                0,
                'из — "-dan".'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['пло́хо', 'хорошо́', 'то́же'],
                0,
                'пло́хо — yomon.',
                'пло́хо'
              ),
              pick(
                'Oshxonada: "Choymi yoki suvmi?"',
                ['Чай и вода́?', 'Чай и́ли вода́?', 'Чай не вода́?'],
                1,
                'и́ли — yoki.'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '10-epizod: «Это секрет!»',
          minutes: 8,
          core: true,
          body: `Hamma oshxonada. Lena anketadagi bo'sh qatorni ko'rsatadi. Shu payt eshik ochiladi…

**Yordamchi so'zlar** (yodlash shart emas): **программи́ст** — dasturchi; **мой** — mening; **ой** — voy.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Kim kim?',
                lines: [
                  line('lena', 'Ви́ктор, кто вы по профе́ссии?', 'Viktor, kasbingiz nima?'),
                  line('viktor', 'Хорошо́… Я врач.', 'Mayli… Men shifokorman.'),
                  line(
                    'nilufar',
                    'Врач?! О́чень прия́тно!',
                    'Shifokormi?! Tanishganimdan xursandman!'
                  ),
                  line('viktor', 'А вы то́же врач?', 'Siz ham shifokormisiz?'),
                  line('nilufar', 'Нет, я студе́нтка.', "Yo'q, men talabaman."),
                  line('viktor', 'А вы, Ди́ма? Вы строи́тель?', 'Siz-chi, Dima? Quruvchimisiz?'),
                  line(
                    'dima',
                    'Нет, я не строи́тель. Я студе́нт и программи́ст.',
                    "Yo'q, quruvchi emasman. Men talabaman va dasturchiman."
                  ),
                ],
              },
              {
                title: '2-sahna. Eshik ochiladi',
                lines: [
                  line(
                    'anna',
                    'До́брый день! Ба́рсик, ты тут?',
                    'Xayrli kun! Barsik, shu yerdamisan?'
                  ),
                  line(
                    'viktor',
                    'А́нна Серге́евна! Здра́вствуйте!',
                    'Anna Sergeyevna! Assalomu alaykum!'
                  ),
                  line('anna', 'Ой! Ви́ктор?! Э́то ты?!', 'Voy! Viktor?! Bu senmisan?!'),
                  line('viktor', 'Да, э́то я!', 'Ha, bu menman!'),
                  line('jasur', 'Ви́ктор, кто она́?', 'Viktor, u kim?'),
                  line('viktor', 'Она́ — мой учи́тель!', "U — mening o'qituvchim!"),
                  line(
                    'anna',
                    'Да! А он врач! Отли́чно, Ви́ктор!',
                    "Ha! U esa shifokor! A'lo, Viktor!"
                  ),
                ],
              },
            ],
            choice: pick(
              "Viktor Jasurdan «А вы врач?» deb so'radi. Jasur shifokor emas. U nima deydi?",
              ['Нет, я не врач.', 'Да, я врач.', 'Нет, он не врач.'],
              0,
              'Нет + я не…'
            ),
            after:
              "Sir ochildi! Viktor bolaligida Anna Sergeyevnadan rus tili o'qigan. Barsikning suratini u har hafta Viktorga yuborib turar ekan. Viktor esa ustoziga **kutilmagan sovg'a** qilmoqchi edi — o'zi keldi. Pasportini ko'rsatmagani ham shundan: ismini aytib qo'yishlaridan qo'rqqan.",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: kasblar",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('врач', 'shifokor', { hint: 'vrach', example: 'Ви́ктор — врач.' }),
              word('учи́тель', "o'qituvchi", {
                hint: 'uchitil',
                example: 'А́нна Серге́евна — учи́тель.',
              }),
              word('води́тель', 'haydovchi', {
                hint: 'vaditil',
                example: 'Он води́тель. Вот такси́.',
              }),
              word('по́вар', 'oshpaz', { hint: 'povar', example: 'По́вар — э́то рестора́н, кафе́.' }),
              word('продаве́ц', 'sotuvchi', {
                hint: 'pradavyets',
                example: 'Продаве́ц — э́то магази́н.',
              }),
              word('строи́тель', 'quruvchi', { hint: 'straitil', example: 'Я строи́тель.' }),
              word('официа́нт', 'ofitsiant', {
                hint: 'afitsiant',
                example: 'Официа́нт! Чай, пожа́луйста.',
              }),
              word('Кто вы по профе́ссии?', 'Kasbingiz nima?', {
                hint: 'kto vi pa prafyessii',
                example: 'Кто вы по профе́ссии? — Я по́вар.',
              }),
            ],
          },
        },
        {
          type: 'grammar',
          title: '«Я врач»: kasbni aytish',
          minutes: 5,
          body: `Kasbni aytish uchun yangi qoida kerak emas. 1-haftada «Я тури́ст» degan edingiz — xuddi shunday: **Я + kasb**.

> "Men shifokor**man**" → «Я врач». Hech narsa qo'shilmaydi. «Я **есть** врач» deyish — ko'p uchraydigan xato.

Yana bir qulaylik: врач, учи́тель, води́тель, по́вар, продаве́ц erkak haqida ham, ayol haqida ham ishlatiladi: «Она́ врач».

Tanish kasblar ham bor: **инжене́р, дире́ктор, ме́неджер, программи́ст**.

Gaplarni tuzing:`,
          data: {
            hide: 'ru',
            words: [
              word('Я води́тель.', 'Men haydovchiman.'),
              word('Она́ врач.', 'U shifokor. (ayol)'),
              word('Он не по́вар. Он официа́нт.', 'U oshpaz emas. U ofitsiant.'),
              word('Вы продаве́ц?', 'Siz sotuvchimisiz?'),
              word('Я то́же строи́тель.', 'Men ham quruvchiman.'),
              word('Э́то инжене́р.', 'Bu — muhandis.'),
            ],
          },
        },
        {
          type: 'words',
          title: "O'zim haqimda 5 ta gap",
          minutes: 10,
          body: `Bugun — gapirish kuni. Namunani tinglang, keyin har gapni **o'zingizniki bilan** almashtiring:

1. Salom
2. Ismingiz
3. Qayerdansiz
4. Kasbingiz (yoki студе́нт / студе́нтка)
5. «О́чень прия́тно!»

Avval qog'ozga yozing, keyin qaramasdan ayting va ovozingizni yozib oling. Ikkinchi urinish birinchisidan albatta yaxshi chiqadi — ikkalasini solishtiring.

Tekshiring: «Я из…» da shahar shakli to'g'rimi? «Я» dan keyin ortiqcha so'z qo'shmadingizmi? To'xtab qolgan joyingiz qaysi?`,
          data: {
            words: [
              word('Здра́вствуйте!', 'Assalomu alaykum!', { voice: 'viktor' }),
              word('Меня́ зову́т Ви́ктор.', 'Mening ismim Viktor.', { voice: 'viktor' }),
              word('Я из Сама́ры.', 'Men Samaradanman.', { voice: 'viktor' }),
              word('Я врач.', 'Men shifokorman.', { voice: 'viktor' }),
              word('О́чень прия́тно!', 'Tanishganimdan xursandman!', { voice: 'viktor' }),
            ],
          },
        },
        {
          type: 'words',
          title: "Talaffuz: kasblarda urg'u",
          minutes: 4,
          body: "Urg'u har kasbda boshqa joyda. Stolni urib ayting. Uchtasi yumshoq «ль» bilan tugaydi: til uchi tanglayda qoladi.",
          data: {
            words: [
              word('учи́тель', 'u-CHI-til'),
              word('води́тель', 'va-DI-til'),
              word('строи́тель', 'stra-I-til'),
              word('по́вар', 'PO-var'),
              word('продаве́ц', 'pra-da-VYETS'),
              word('официа́нт', 'a-fi-tsi-ANT'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 6,
          core: true,
          data: {
            questions: [
              pick(
                'Restoranda ovqatni kim pishiradi?',
                ['официа́нт', 'по́вар', 'води́тель'],
                1,
                'по́вар — oshpaz; официа́нт — ofitsiant.'
              ),
              pick(
                '"Men shifokorman."',
                ['Я врач.', 'Я есть врач.', 'Врач я есть.'],
                0,
                "Ruschada «есть» qo'shilmaydi."
              ),
              typed(
                '"U haydovchi." deb yozing (erkak).',
                'Он води́тель.',
                'води́тель — haydovchi, oxirida «ь».'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['учи́тель', 'строи́тель', 'води́тель'],
                1,
                'строи́тель — quruvchi.',
                'строи́тель'
              ),
              pick(
                '«Кто вы по профе́ссии?» savoliga javob:',
                ['Я из Ташке́нта.', 'Я продаве́ц.', 'Меня́ зову́т А́нна.'],
                1,
                "Kasb so'ralyapti."
              ),
              typed('"Men o\'qituvchi emasman." deb yozing.', 'Я не учи́тель.', 'не + kasb.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: 7 ta kasbni bilaman; «Кто вы по профе́ссии?» deb so'rayman; o'zim haqimda 5 ta gap aytaman.

**Ertaga:** yengil kun — haqiqiy ruscha tanishuv videolari. Ularni tushunasiz!`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-2-birinchi-suhbat',
      title: 'Dam: birinchi suhbatlar',
      summary:
        "Yangi so'z yo'q. Sekin ruscha videolarni tarjimasiz tushunasiz va hafta dialoglarini ovozga ergashib aytasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»',
          minutes: 6,
          core: true,
          data: {
            questions: [
              pick(
                'Lena haqida: "U administrator."',
                ['Он администра́тор.', 'Она́ администра́тор.'],
                1,
                'Ayol — она́.'
              ),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['750', '7 5 0'],
                'семь, пять, ноль.',
                'семь, пять, ноль'
              ),
              pick('"Dorixona" yozuvi:', ['АПТЕКА', 'КАССА', 'ВОКЗАЛ'], 0, 'апте́ка — 1-hafta.'),
              typed('"Qayerdansiz?" deb yozing.', 'Отку́да вы?', 'отку́да — qayerdan.'),
              pick(
                "Bolaning ismini so'rayapsiz:",
                ['Как вас зову́т?', 'Как тебя́ зову́т?'],
                1,
                'Bolaga — ты.'
              ),
              pick(
                '«так себе́» — bu…',
                ["a'lo", "o'rtacha", 'juda yomon'],
                1,
                'так себе́ — unchalik emas.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['продаве́ц', 'по́вар', 'врач'],
                0,
                'продаве́ц — sotuvchi.',
                'продаве́ц'
              ),
              typed('"Tanishganimdan xursandman!" deb yozing.', 'О́чень прия́тно!', 'О́чень прия́тно!'),
            ],
          },
        },
        {
          type: 'video',
          title: 'Inna bilan tanishuv: «Как тебя зовут?»',
          minutes: 5,
          core: true,
          url: 'https://www.youtube.com/watch?v=eUKXcwVc1oE',
          sourceName: 'Comprehensible Russian',
          body: `Ikki marta ko'ring. O'qituvchi faqat ruscha, juda sekin gapiradi. Tanish iboralarni tuting: «Меня́ зову́т…», «А тебя́ как зову́т?».

Yangi savol ham bor: «Ско́лько тебе́ лет?» — "Yoshing nechada?". Hozircha faqat tushunsangiz yetarli, 11-haftada o'zingiz ayta olasiz.

Ikkinchi ko'rishda videoni to'xtatib, savoliga **ruscha javob bering**.`,
        },
        {
          type: 'video',
          title: '«Я из…»: Inna qayerdan?',
          minutes: 3,
          url: 'https://www.youtube.com/watch?v=ohoyv5mBtx8',
          sourceName: 'Comprehensible Russian',
          body: `Bir daqiqalik video. Vazifa: Inna qaysi davlatdan? «Я из…» dan keyingi so'zni tuting. («Я родила́сь» — "men tug'ilganman".)

Javob: Qozog'istondan — «Я из Казахста́на».`,
        },
        {
          type: 'video',
          title: 'Hikoya: Misha ayiqqa «вы» deyishadi (ixtiyoriy)',
          url: 'https://www.youtube.com/watch?v=sW8w97bQK48',
          sourceName: 'Learn Russian with Anya and Ivan',
          body: "«Ты» va «вы» haqida sekin aytilgan hikoya. Notanish so'zlar ko'p — hammasini tushunish shart emas. Vazifa: necha marta «здра́вствуйте» va «приве́т» eshitdingiz?",
        },
        {
          type: 'exercise',
          title: 'Soyadek ergashing',
          minutes: 6,
          core: true,
          body: `1. 2-kundagi «Откуда вы?» dialogini ochib, matnga qarab tinglang.
2. Yana qo'ying va ovoz bilan **bir vaqtda**, yarim qadam orqada ayting. Ohang va tezlikka taqlid qiling.
3. Xuddi shunday 5-kun dialogining 2-sahnasi: Viktor va Anna Sergeyevnaning uchrashuvi. Hayratni ham takrorlang!
4. Qiynalgan joyingizni 3 marta alohida ayting.`,
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi',
          minutes: 5,
          body: `Bu matnda yangi so'z yo'q. O'qing, tinglang — tarjimasini faqat tekshirish uchun oching.

Keyin o'zbekcha javob bering: Viktorning kasbi nima? U qayerdan? Anna Sergeyevna kim?`,
          data: {
            hide: 'uz',
            words: [
              word('Э́то Ви́ктор Орло́в. Он гость.', 'Bu Viktor Orlov. U mehmon.'),
              word('Он не тури́ст. Он врач.', 'U turist emas. U shifokor.'),
              word('Он из Росси́и, из Сама́ры.', 'U Rossiyadan, Samaradan.'),
              word('А э́то А́нна Серге́евна. Она́ учи́тель.', "Bu esa Anna Sergeyevna. U o'qituvchi."),
              word('Ди́ма то́же из Росси́и. Он студе́нт.', 'Dima ham Rossiyadan. U talaba.'),
              word('Жасу́р не из Ташке́нта. Он из Кока́нда.', "Jasur Toshkentdan emas. U Qo'qondan."),
              word('А Ба́рсик? Он кот!', 'Barsik-chi? U mushuk!'),
            ],
          },
        },
        {
          type: 'words',
          title: '1-haftadan salom: eslaysizmi?',
          minutes: 5,
          body: 'Bir hafta oldingi iboralar. Hammasi hali esingizdami? Ovoz chiqarib ayting, keyin oching.',
          data: {
            hide: 'ru',
            words: [
              word('Кто там?', 'Kim u yerda?'),
              word('Чай, пожа́луйста.', 'Choy, iltimos.'),
              word('Нет, спаси́бо.', "Yo'q, rahmat."),
              word('Па́спорт, пожа́луйста.', 'Pasportingizni bering, iltimos.'),
              word('Вот, пожа́луйста.', 'Mana, marhamat.'),
              word('До свида́ния!', 'Xayr! (rasmiy)'),
            ],
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-2',
      title: '2-nazorat va missiya: anketa',
      summary:
        "15 savolli test, o'zingiz haqingizda 5 gaplik ovozli tanishuv, to'liq anketa va telefon raqami missiyasi.",
      items: [
        {
          type: 'quiz',
          title: '2-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Izoh oxirida qaysi kunni takrorlash kerakligi yozilgan.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              pick(
                'Dima va Madina haqida: "Ular kim?"',
                ['Кто он?', 'Кто она́?', 'Кто они́?'],
                2,
                'они́ — ular (1-kun).'
              ),
              pick(
                '— Он врач? — …, он … врач. Он по́вар.',
                ['Нет, не', 'Не, нет', 'Да, не'],
                0,
                'Нет, он не врач (1-kun).'
              ),
              typed('"Bu do\'st emas." deb yozing.', 'Э́то не друг.', 'не + друг (1-kun).'),
              pick(
                'Qayerdanligini aytyapti. Qaysi shahar?',
                ['Toshkent', 'Buxoro', 'Xiva'],
                1,
                'Я из Бухары́ (2-kun).',
                'Я из Бухары́.'
              ),
              typed(
                '"Men O\'zbekistondanman." deb yozing.',
                'Я из Узбекиста́на.',
                'из + Узбекиста́на (2-kun).'
              ),
              pick('Ко́фе … чай? (tanlov)', ['и', 'и́ли', 'то́же'], 1, 'и́ли — yoki (2-kun).'),
              typed(
                'Telefon raqamini eshiting va yozing.',
                ['3806', '3 8 0 6'],
                'три, во́семь, ноль, шесть (3-kun).',
                'три, во́семь, ноль, шесть'
              ),
              typed("9 ni so'z bilan yozing.", 'де́вять', 'де́вять (3-kun).'),
              pick('семь + оди́н = ?', ['шесть', 'во́семь', 'де́вять'], 1, '7 + 1 = 8 (3-kun).'),
              pick(
                "Yangi mijozning ismini so'rang:",
                ['Как тебя́ зову́т?', 'Как вас зову́т?'],
                1,
                'Mijozga — вы (4-kun).'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Отли́чно! А у вас?', 'Отли́чно! А у тебя́?', 'Пло́хо. А у вас?'],
                1,
                'А у тебя́? — Senda-chi? (4-kun)',
                'Отли́чно! А у тебя́?'
              ),
              pick(
                'ИМЯ qatoriga nima yoziladi?',
                ['familiya', 'shahar', 'ism'],
                2,
                'и́мя — ism (4-kun).'
              ),
              pick(
                'Taksini kim haydaydi?',
                ['води́тель', 'учи́тель', 'строи́тель'],
                0,
                'води́тель — haydovchi (5-kun).'
              ),
              typed('"U shifokor." deb yozing (ayol).', 'Она́ врач.', 'Она́ врач (5-kun).'),
              pick(
                "Sizdan kasbingizni so'rashdi. Qaysi savol edi?",
                ['Отку́да вы?', 'Кто вы по профе́ссии?', 'Как дела́?'],
                1,
                'Кто вы по профе́ссии? (5-kun)'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: 5 gaplik tanishuv',
          minutes: 8,
          body: `Yangi ishga keldingiz, hamkasblaringiz bilan tanishyapsiz. O'zbekcha rejaga qarab **ruscha ayting** va ovozingizni yozib oling. Keyin namunani oching.

- Urg'usiz «о» ni "a" deb aytdim: atkuda, ochin priyatna.
- «Я» dan keyin «есть» qo'shmadim.
- To'xtagan joyimni 3 marta takrorladim.

1-haftadagi yozuvingizni ham tinglang. Farqni sezyapsizmi?`,
          data: {
            hide: 'ru',
            words: [
              word('До́брый день! Меня́ зову́т Мади́на.', '1. Salom va ismingiz', { voice: 'madina' }),
              word('Я из Ташке́нта.', '2. Qayerdansiz', { voice: 'madina' }),
              word('Я не студе́нтка. Я учи́тель.', '3. Kim emassiz va kasbingiz', {
                voice: 'madina',
              }),
              word('А вы? Кто вы по профе́ссии?', "4. Suhbatdoshdan so'rang", { voice: 'madina' }),
              word('О́чень прия́тно!', '5. Xursandligingizni ayting', { voice: 'madina' }),
            ],
          },
        },
        {
          type: 'exercise',
          title: "Yozish: to'liq anketa",
          minutes: 6,
          body: `Telefoningizda yoki daftarda ruscha to'ldiring:

| АНКЕТА | |
|---|---|
| **ИМЯ** | |
| **ФАМИЛИЯ** | |
| **ГОРОД** | |
| **ТЕЛЕФОН** | |
| **ПРОФЕССИЯ** | |

Tagiga ikki gap qo'shing: «Меня зовут …», «Я из …».

Namuna: Мадина · Каримова · Ташкент · 415-20-73 · учитель. Меня зовут Мадина. Я из Ташкента.`,
        },
        {
          type: 'exercise',
          title: 'Missiya: raqam almashing',
          minutes: 10,
          body: `Bu topshiriq ekrandan tashqarida bajariladi.

1. Bitta odam bilan ruscha **raqam almashing**: siz o'z telefon raqamingizni bittadan aytasiz, u yozadi. Keyin aksincha.
2. Adashsangiz, ruscha qayta so'rang: «Извини́те, семь и́ли во́семь?»
3. Atrofdan kamida **3 ta kasb egasini** toping va ichingizda ayting: «Он води́тель», «Она́ продаве́ц».
4. Sherik topilmasa — kontaktlaringizdan uchta raqamni ovoz chiqarib o'qing.`,
        },
        {
          type: 'exercise',
          title: 'Hafta yakuni',
          minutes: 4,
          body: `**Ikki haftada siz:**

- 90 dan ortiq so'z va iborani bilasiz;
- boshqa odam haqida gapirasiz: он, она́, они́;
- qayerdanligingizni va kasbingizni aytasiz;
- 0 dan 10 gacha sanaysiz, telefon raqamini eshitib yozasiz;
- «ты» va «вы» ni to'g'ri tanlaysiz;
- ruscha oddiy anketani to'ldirasiz.

**Keyingi haftada:** Viktor ustozi bilan choy ichgani ketdi. Qabulxonada esa kattakon **sumka** qolibdi. Ichida nimadir jiringlayapti… U kimniki? «Mening», «sening» va «menda bor» deyishni o'rganasiz — haqiqiy grammatika boshlanadi!`,
        },
      ],
    },
  ],
};
