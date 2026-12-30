import type { CourseContent } from '../../src/server/content/format';

import { drill } from './drill';
import { build } from './build';
import { picture } from './pictures';
import { line, pick, word, typed, phrase } from './helpers';

// ----------------------------------------------------------------------

const BUILD = "So'zlarni to'g'ri tartibda bosing. Diqqat: ortiqcha so'z ham bor.";

export const week4: CourseContent['modules'][number] = {
  slug: 'h04-ish-va-til',
  title: '4-hafta. Men nima qilaman: ish va til',
  description:
    "50 so'z va ibora: fe'llar, «Я не понима́ю», kun tartibi, «Почему́?», ishdagi birinchi kun.",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'fel-ishlayman',
      title: "«Я работаю»: fe'l",
      summary:
        "Rustam aka Jasurga kutilmagan xabar aytadi: bugun kechasi u yolg'iz! Siz birinchi fe'llarni o'rganasiz: ishlayman, bilaman, tushunaman.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 3-hafta',
          minutes: 5,
          data: {
            questions: [
              pick('… кни́га (mening)', ['мой', 'моя́', 'моё'], 1, 'кни́га — она́.'),
              typed(
                '"Savolim bor." deb yozing.',
                'У меня́ есть вопро́с.',
                'У меня́ есть… (3-hafta, 3-kun).'
              ),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['17', 'семна́дцать'],
                'семна́дцать — 17.',
                'семна́дцать'
              ),
              pick(
                '«здесь» — bu…',
                ['shu yerda', 'u yerda', 'uyda'],
                0,
                'здесь — shu yerda, там — u yerda, до́ма — uyda.'
              ),
              pick("«ключ» ning ko'pligi:", ['ключы́', 'ключи́', 'клю́ча'], 1, 'ч dan keyin — и.'),
              pick(
                'Nimani eshitdingiz?',
                ['Чья э́то ру́чка?', 'Где моя́ ру́чка?', 'Э́то её ру́чка.'],
                1,
                'Ruchkam qani?',
                'Где моя́ ру́чка?'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '16-epizod: «Я не понимаю!»',
          minutes: 8,
          core: true,
          body: `Ertalab Rustam aka Jasurni chaqiradi. Yuzi jiddiy.

**Yordamchi so'zlar** (yodlash shart emas): **сего́дня** — bugun; **но́чью** — kechasi; **оди́н** — bu yerda "yolg'iz"; **ой** — voy.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Xabar',
                lines: [
                  line(
                    'rustam',
                    'До́брое у́тро, Жасу́р! Ты мно́го рабо́таешь. Хорошо́!',
                    "Xayrli tong, Jasur! Ko'p ishlayapsan. Yaxshi!"
                  ),
                  line(
                    'jasur',
                    'Спаси́бо! Я рабо́таю ка́ждый день.',
                    'Rahmat! Men har kuni ishlayman.'
                  ),
                  line(
                    'rustam',
                    'Я зна́ю. Сего́дня но́чью ты рабо́таешь оди́н.',
                    "Bilaman. Bugun kechasi sen yolg'iz ishlaysan."
                  ),
                  line('jasur', 'Извини́те… Я не понима́ю.', 'Kechirasiz… Tushunmayapman.'),
                  line('rustam', 'Ты. Здесь. Но́чью. Оди́н!', "Sen. Shu yerda. Kechasi. Yolg'iz!"),
                  line('jasur', 'Оди́н?! А Ле́на?', "Yolg'iz?! Lena-chi?"),
                  line('rustam', 'Ле́на но́чью не рабо́тает.', 'Lena kechasi ishlamaydi.'),
                ],
              },
              {
                title: '2-sahna. Qabulxona',
                lines: [
                  line('lena', 'Жасу́р, что ты де́лаешь?', 'Jasur, nima qilyapsan?'),
                  line(
                    'jasur',
                    'Я?.. Я ду́маю. Ле́на, я ма́ло зна́ю!',
                    "Menmi?.. O'ylayapman. Lena, men kam bilaman!"
                  ),
                  line(
                    'lena',
                    'Нет! Ты зна́ешь мно́го. «Здра́вствуйте» зна́ешь? «Па́спорт, пожа́луйста» зна́ешь?',
                    "Yo'q! Sen ko'p narsa bilasan. «Assalomu alaykum»ni bilasanmi? «Pasport, iltimos»ni bilasanmi?"
                  ),
                  line('jasur', 'Да, зна́ю.', 'Ha, bilaman.'),
                  line('lena', 'А «Я не понима́ю» зна́ешь?', '«Men tushunmayapman»ni bilasanmi?'),
                  line('jasur', 'Да! Э́то я хорошо́ зна́ю!', 'Ha! Buni yaxshi bilaman!'),
                ],
              },
            ],
            choice: pick(
              'Mehmon sizga uzun gap aytdi, tushunmadingiz. Eng yaxshi javob qaysi?',
              ['Извини́те, я не понима́ю.', 'Да, да, хорошо́.', 'До свида́ния!'],
              0,
              "Tushunmaganda «да» deyish — eng ko'p uchraydigan xato. «Я не понима́ю» deyish uyat emas."
            ),
            after:
              "Jasur bir kechaga xostelning xo'jayini. Uning quroli — uchta gap: «Здра́вствуйте», «Па́спорт, пожа́луйста» va «Я не понима́ю». Yetarmikan?",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar",
          minutes: 6,
          core: true,
          body: "Lug'atda fe'l **-ть** bilan turadi: рабо́тать — ishla**moq**.",
          data: {
            vocab: true,
            words: [
              word('рабо́тать', 'ishlamoq', {
                hint: 'rabotat',
                example: 'Я рабо́таю. — Men ishlayman.',
              }),
              word('знать', "bilmoq (ma'lumotni)", { hint: 'znat', example: 'Я зна́ю. — Bilaman.' }),
              word('понима́ть', 'tushunmoq', { hint: 'panimat', example: 'Я не понима́ю.' }),
              word('де́лать', 'qilmoq', { hint: 'dyelat', example: 'Что вы де́лаете?' }),
              word('мы', 'biz', { hint: 'mi', example: 'Мы рабо́таем здесь.' }),
              word('сейча́с', 'hozir', { hint: 'siychas', example: 'Я сейча́с рабо́таю.' }),
              word('ка́ждый день', 'har kuni', {
                hint: 'kajdiy dyen',
                example: 'Я рабо́таю ка́ждый день.',
              }),
              word('мно́го', "ko'p", { hint: 'mnoga', example: 'Он мно́го рабо́тает.' }),
              word('ма́ло', 'kam', { hint: 'mala', example: 'Я ма́ло зна́ю.' }),
              word('немно́го', 'ozgina, bir oz', { hint: 'nimnoga', example: 'Я немно́го понима́ю.' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: "Fe'l: я рабо́таю, вы рабо́таете",
          minutes: 6,
          body: `Yaxshi xabar: rus fe'li o'zbekchadagidek ishlaydi — **oxiri kimligini aytadi**.

| Kim | Ruscha | O'zbekcha |
|---|---|---|
| я | рабо́та**ю** | ishlay**man** |
| ты | рабо́та**ешь** | ishlay**san** |
| он / она́ | рабо́та**ет** | ishlay**di** |
| вы | рабо́та**ете** | ishlay**siz** |

**-ть ni olib tashlang, oxirini qo'shing.** Знать → зна́**ю**, зна́**ешь**. Понима́ть → понима́**ю**, понима́**ешь**.

**"Emas" — yana «не»:** я **не** зна́ю — bil**may**man.

> "Ishlayman" va "ishlayapman" ruschada bitta: «я рабо́таю». Farqini «сейча́с» (hozir) yoki «ка́ждый день» (har kuni) bildiradi.

O'zbekchada "ishlayman" desa yetadi. Ruschada esa «**я**» odatda aytiladi.`,
          data: {
            hide: 'ru',
            words: [
              word('Я рабо́таю здесь.', 'Men shu yerda ishlayman.'),
              word('Вы рабо́таете ка́ждый день?', 'Har kuni ishlaysizmi?'),
              word('Я не зна́ю.', 'Bilmayman.'),
              word('Ты понима́ешь?', 'Tushunyapsanmi?'),
              word('Он мно́го рабо́тает.', "U ko'p ishlaydi."),
              word('Что вы де́лаете?', 'Nima qilyapsiz?'),
              word('Мы не понима́ем.', 'Biz tushunmayapmiz. (мы → -ем)'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Oxirini toping',
          minutes: 4,
          data: {
            questions: [
              pick('Я рабо́та…', ['-ю', '-ешь', '-ет'], 0, 'я → -ю.'),
              pick('Ди́ма не зна́…', ['-ю', '-ет', '-ете'], 1, 'Дима = он → -ет.'),
              pick('Вы понима́…?', ['-ешь', '-ет', '-ете'], 2, 'вы → -ете.'),
              typed('«Знать»: я …', 'зна́ю', 'я зна́ю.'),
              typed('«Рабо́тать»: ты …', 'рабо́таешь', 'ты рабо́таешь — oxirida «ь» bor.'),
              typed('«Де́лать»: Что она́ …?', 'де́лает', 'она́ де́лает.'),
            ],
          },
        },
        {
          type: 'drill',
          title: "Quloq mashqi: fe'lning oxiri",
          minutes: 2,
          body: 'Urg\'u bu fe\'llarda ko\'chmaydi: asosda qoladi. Oxiri esa kuchsiz aytiladi: «-ешь» — "yish", «-ет» — "yit". Shuning uchun quloqni oxiriga qarating.',
          data: drill('рабо́таю рабо́таешь рабо́тает рабо́таете зна́ю зна́ешь понима́ю понима́ете', [
            ['рабо́таю', 'рабо́таю рабо́таешь рабо́тает', 'рабо́таю'],
            ['рабо́таешь', 'рабо́таю рабо́таешь рабо́тает', 'рабо́таешь'],
            ['рабо́таете', 'рабо́тает рабо́таете', 'рабо́таете'],
            ['зна́ет', 'зна́ю зна́ешь зна́ет', 'зна́ет'],
            ['понима́ю', 'понима́ю понима́ет', 'понима́ю'],
            ['понима́ешь', 'понима́ешь понима́ете', 'понима́ешь'],
            ['Он не зна́ет.', 'я ты он', 'он'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: `${BUILD} Fe'lning oxiriga qarang.`,
          data: build([
            [
              'Men hozir ishlayapman.',
              'Я сейча́с рабо́таю.',
              { extra: 'рабо́тает', also: ['Сейча́с я рабо́таю.', 'Я рабо́таю сейча́с.'] },
            ],
            [
              'Ozgina tushunaman.',
              'Я немно́го понима́ю.',
              { extra: 'понима́ет', also: ['Я понима́ю немно́го.'] },
            ],
            ['Nima qilyapsiz?', 'Что вы де́лаете?', { extra: 'де́лаешь', also: ['Вы что де́лаете?'] }],
            ['Singlim ishlamaydi.', 'Моя́ сестра́ не рабо́тает.', { extra: 'нет' }],
            [
              "U ko'p ishlaydi. (erkak)",
              'Он мно́го рабо́тает.',
              { extra: 'рабо́таю', also: ['Он рабо́тает мно́го.'] },
            ],
          ]),
        },
        {
          type: 'video',
          title: "Fe'l: o'zbekcha tushuntirish (ixtiyoriy)",
          url: 'https://www.youtube.com/watch?v=hlzRjaXV4lU',
          sourceName: 'IBRAT FARZANDLARI',
          body: "Bugungi qoidani o'zbekcha tushuntirishadi. 13 daqiqa, darsda yo'q fe'llar ham bor. Qoida darhol tushunarli bo'lgan bo'lsa, o'tkazib yuboring.",
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              typed('"Tushunmayapman." deb yozing.', 'Я не понима́ю.', 'не + понима́ю.'),
              pick(
                '«мно́го» — bu…',
                ['kam', "ko'p", 'ozgina'],
                1,
                "мно́го — ko'p, ма́ло — kam, немно́го — ozgina."
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Он рабо́тает.', 'Вы рабо́таете?', 'Я рабо́таю.'],
                1,
                'Siz ishlaysizmi?',
                'Вы рабо́таете?'
              ),
              pick('"Har kuni"', ['сейча́с', 'ка́ждый день', 'До́брый день'], 1, 'ка́ждый — har bir.'),
              typed('"Biz" deb yozing.', 'мы', 'мы — biz.', 'мы'),
              pick(
                'Lena kechasi ishlamaydi:',
                ['Ле́на но́чью не рабо́тает.', 'Ле́на но́чью нет рабо́тает.', 'Ле́на но́чью не рабо́таю.'],
                0,
                "Fe'l oldida — «не»."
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
              phrase('я рабо́таю', 'men ishlayman'),
              phrase('ты рабо́таешь', 'sen ishlaysan'),
              phrase('он рабо́тает', 'u ishlaydi'),
              phrase('мы рабо́таем', 'biz ishlaymiz'),
              phrase('вы рабо́таете', 'siz ishlaysiz'),
            ],
            dictation: [
              phrase('Я не понима́ю.', 'Tushunmayapman.'),
              phrase('Что вы де́лаете?', 'Nima qilyapsiz?'),
              phrase('Он мно́го зна́ет.', "U ko'p narsa biladi."),
            ],
            own: {
              task: "O'zingiz haqingizda uchta gap yozing: ishlaysizmi, nimani bilasiz, nimani tushunmaysiz.",
              sample: 'Я рабо́таю ка́ждый день. Я ма́ло зна́ю. Я немно́го понима́ю.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: ishlashim haqida gapiraman; «Я не понима́ю» deyman; я, ты, он, вы uchun fe'l oxirini bilaman.

**Ertaga:** soat 23:00. Eshik taqilladi. Mehmon juda, juda tez gapiradi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'til-gapiraman',
      title: '«Вы говорите по-русски?»',
      summary:
        "Bu kun sizni ko'p marta qutqaradi: tez gapirishsa, qanday sekinlashtirish va qayta so'rashni o'rganasiz. Quloq kuni.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('«Рабо́тать»: я …', 'рабо́таю', 'я → -ю (kecha).'),
              pick('"Bilmayman."', ['Я не зна́ю.', 'Я нет зна́ю.', 'Я не зна́ет.'], 0, 'не + зна́ю.'),
              pick('«сейча́с» — bu…', ['har kuni', 'hozir', 'bugun'], 1, 'сейча́с — hozir.'),
              typed(
                '"Hujjatlaringiz, iltimos." deb yozing.',
                'Ва́ши докуме́нты, пожа́луйста.',
                "докуме́нты — ko'plik → ва́ши (3-hafta)."
              ),
              pick(
                'Nimani eshitdingiz?',
                ['У вас есть вре́мя?', 'Где вы сейча́с?', 'Что вы де́лаете?'],
                2,
                'Nima qilyapsiz?',
                'Что вы де́лаете?'
              ),
              pick(
                "«брат» ning ko'pligi:",
                ['бра́ты', 'бра́тья', 'бра́ти'],
                1,
                'Istisno: бра́тья (3-hafta, 4-kun).'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '17-epizod: «Медленно, пожалуйста!»',
          minutes: 8,
          core: true,
          body: `Soat 23:00. Jasur yolg'iz. Eshikdan katta chamadonli ayol kirib, bir nafasda gapira boshlaydi.

Birinchi gapi **juda tez**. Tushunmasangiz, xavotir olmang: Jasur ham tushunmadi.

**Yordamchi so'zlar** (yodlash shart emas): **ма́ма ми́а** — voy-voy (italyancha); **свобо́дна** — bo'sh; **мо́жно** — mumkin.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Pulemyot',
                lines: [
                  line(
                    'svetafast',
                    'Здра́вствуйте! Меня́ зову́т Светла́на, я из Москвы́, я врач, у вас есть ко́мната?',
                    'Assalomu alaykum! Ismim Svetlana, Moskvadanman, shifokorman, sizda xona bormi?',
                    'Mehmon'
                  ),
                  line(
                    'jasur',
                    'Ма́ма ми́а… Извини́те, я не понима́ю. Ме́дленно, пожа́луйста!',
                    'Voy-voy… Kechirasiz, tushunmadim. Sekin, iltimos!'
                  ),
                  line(
                    'sveta',
                    'Ой, извини́те! Вы говори́те по-ру́сски?',
                    'Voy, kechirasiz! Siz ruscha gapirasizmi?',
                    'Mehmon'
                  ),
                  line(
                    'jasur',
                    'Да, немно́го. Повтори́те, пожа́луйста.',
                    'Ha, ozgina. Takrorlang, iltimos.'
                  ),
                  line(
                    'sveta',
                    'Меня́ зову́т Светла́на. Я из Москвы́. У вас есть ко́мната?',
                    'Ismim Svetlana. Moskvadanman. Sizda xona bormi?'
                  ),
                  line(
                    'jasur',
                    'А, понима́ю! Да, есть! Па́спорт, пожа́луйста.',
                    'A, tushundim! Ha, bor! Pasportingizni bering, iltimos.'
                  ),
                ],
              },
              {
                title: "2-sahna. Yangi so'z",
                lines: [
                  line('sveta', 'А ко́мната пять свобо́дна?', "5-xona bo'shmi?"),
                  line(
                    'jasur',
                    'Извини́те, что зна́чит «свобо́дна»?',
                    'Kechirasiz, «свободна» nima degani?'
                  ),
                  line(
                    'sveta',
                    'Свобо́дна — зна́чит, ко́мната есть, мо́жно!',
                    "«Свободна» degani — xona bor, joylashsa bo'ladi!"
                  ),
                  line('jasur', 'А! Да, свобо́дна. Вот ключ.', "A! Ha, bo'sh. Mana kalit."),
                  line(
                    'sveta',
                    'Вы хорошо́ говори́те по-ру́сски! А как по-узбе́кски «спаси́бо»?',
                    "Ruscha yaxshi gapirasiz! O'zbekchada «спасибо» qanday bo'ladi?"
                  ),
                  line('jasur', 'По-узбе́кски — «рахма́т».', "O'zbekcha — «rahmat»."),
                  line('sveta', 'Рахма́т, Жасу́р!', 'Rahmat, Jasur!'),
                ],
              },
            ],
            choice: pick(
              'Mehmon juda tez gapirdi. Jasurning eng foydali ikki gapi qaysi?',
              [
                'Ме́дленно, пожа́луйста. Повтори́те!',
                'Бы́стро, пожа́луйста!',
                'Да, коне́чно. До свида́ния!',
              ],
              0,
              'Ме́дленно — sekin, повтори́те — takrorlang. Birga aytsangiz, deyarli har kim sekinlashadi.'
            ),
            after:
              "Jasur uddaladi! Endi 1-gapni **yana bir marta** tinglang. Hammasini tushunyapsiz: u ismini, shahrini, kasbini aytdi va xona so'radi. Tezlik qo'rqinchli edi, so'zlar emas.",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar",
          minutes: 5,
          core: true,
          data: {
            vocab: true,
            words: [
              word('говори́ть', 'gapirmoq', { hint: 'gavarit', example: 'Вы говори́те по-ру́сски?' }),
              word('по-ру́сски', 'ruscha', {
                hint: 'pa russki',
                example: 'Я немно́го говорю́ по-ру́сски.',
              }),
              word('по-узбе́кски', "o'zbekcha", {
                hint: 'pa uzbyekski',
                example: 'Мы говори́м по-узбе́кски.',
              }),
              word('по-англи́йски', 'inglizcha', {
                hint: 'pa angliyski',
                example: 'Она́ говори́т по-англи́йски.',
              }),
              word('ме́дленно', 'sekin', { hint: 'myedlinna', example: 'Ме́дленно, пожа́луйста!' }),
              word('бы́стро', 'tez', { hint: 'bistra', example: 'Вы говори́те о́чень бы́стро.' }),
              word('Повтори́те, пожа́луйста!', 'Takrorlang, iltimos!', {
                hint: 'pavtariti',
                example: 'Извини́те, повтори́те, пожа́луйста.',
              }),
              word('Как по-ру́сски…?', "… ruscha qanday bo'ladi?", {
                hint: 'kak pa russki',
                example: 'Как по-ру́сски «kalit»? — Ключ.',
              }),
              word('Что зна́чит…?', '… nima degani?', {
                hint: 'shto znachit',
                example: 'Что зна́чит «сме́на»?',
              }),
              word('язы́к', 'til', { hint: 'yizik', example: 'Ру́сский язы́к — rus tili' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: "«Говори́ть»: boshqacha fe'l",
          minutes: 4,
          body: `«Говори́ть» boshqa oilaga kiradi: **е** o'rnida **и**.

| Kim | рабо́тать | говори́ть |
|---|---|---|
| я | рабо́та**ю** | говор**ю́** |
| ты | рабо́та**ешь** | говор**и́шь** |
| он / она́ | рабо́та**ет** | говор**и́т** |
| мы | рабо́та**ем** | говор**и́м** |
| вы | рабо́та**ете** | говор**и́те** |
| они́ | рабо́та**ют** | говор**я́т** |

**Tilni aytish:** «говорю́ **по-ру́сски**» = rus**cha** gapiraman. Oldida **по-**, oxirida **-ски**.

Lekin "rus tili" (ot) — **ру́сский язы́к**. "Rus tilida gapiraman" demoqchi bo'lsangiz ham «говорю́ по-ру́сски» deng.`,
          data: {
            hide: 'ru',
            words: [
              word('Я говорю́ по-узбе́кски.', "Men o'zbekcha gapiraman."),
              word('Я немно́го говорю́ по-ру́сски.', 'Men ozgina ruscha gapiraman.'),
              word('Вы говори́те по-англи́йски?', 'Inglizcha gapirasizmi?'),
              word('Он говори́т бы́стро.', 'U tez gapiradi.'),
              word('Мы не говори́м по-англи́йски.', 'Biz inglizcha gapirmaymiz.'),
              word('До́ма они́ говоря́т по-узбе́кски.', "Uyda ular o'zbekcha gapirishadi."),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Quloq mashqi: tez nutq',
          minutes: 5,
          body: "Odatdagidan tezroq aytilgan gaplar. Bitta tanish so'zni tutsangiz ham yetadi. Istagancha qayta tinglang.",
          data: {
            questions: [
              {
                ...pick(
                  'Nima demoqchi?',
                  ['xona kerak', 'choy kerak', 'taksi kerak'],
                  0,
                  'У вас есть ко́мната?'
                ),
                audio: line('svetafast', 'Извини́те, у вас есть ко́мната?', '-').audio,
              },
              {
                ...pick(
                  'Nima haqida gapiryapti?',
                  ['pasporti', 'telefoni', 'sumkasi'],
                  1,
                  'Где мой телефо́н? — Telefonim qani?'
                ),
                audio: line('svetafast', 'Ой, а где мой телефо́н?', '-').audio,
              },
              {
                ...pick(
                  "Nima so'rayapti?",
                  ['qayerdanligingizni', 'ismingizni', 'inglizcha bilishingizni'],
                  2,
                  'Вы говори́те по-англи́йски?'
                ),
                audio: line('svetafast', 'А вы говори́те по-англи́йски?', '-').audio,
              },
              {
                ...pick(
                  'Savolmi yoki darak gapmi?',
                  ['savol', 'darak'],
                  1,
                  'Я здесь рабо́таю ка́ждый день.'
                ),
                audio: line('svetafast', 'Я здесь рабо́таю ка́ждый день.', '-').audio,
              },
              {
                ...typed(
                  'Qaysi xona? Raqam bilan yozing.',
                  ['12', 'двена́дцать'],
                  'Мой но́мер — двена́дцать.'
                ),
                audio: line('svetafast', 'Мой но́мер — двена́дцать.', '-').audio,
              },
            ],
          },
        },
        {
          type: 'words',
          title: 'Qutqaruvchi 5 ibora',
          minutes: 3,
          body: "Bularni o'ylamasdan aytadigan bo'ling. Har birini 5 martadan, ovoz chiqarib. Telefoningizga ham yozib qo'ying.",
          data: {
            vocab: true,
            hide: 'uz',
            words: [
              word('Извини́те, я не понима́ю.', 'Kechirasiz, tushunmadim.'),
              word('Ме́дленно, пожа́луйста.', 'Sekin, iltimos.'),
              word('Повтори́те, пожа́луйста.', 'Takrorlang, iltimos.'),
              word('Что э́то зна́чит?', 'Bu nima degani?'),
              word('Я немно́го говорю́ по-ру́сски.', 'Men ozgina ruscha gapiraman.'),
            ],
          },
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: ш va щ',
          minutes: 2,
          body: '**ш** — qattiq, o\'zbekcha "sh"dan yo\'g\'onroq. **щ** — yumshoq va **cho\'ziq**: "shsh", til tanglayga yaqin. «Ва́ши» da «и» yozilsa ham «ы» aytiladi.',
          data: drill('хорошо́ ещё ва́ши ве́щи борщ говори́шь', [
            ['ещё', 'ш щ'],
            ['ва́ши', 'ш щ'],
            ['ве́щи', 'ш щ'],
            ['борщ', 'ш щ'],
            ['хорошо́', 'ш щ'],
            ['говори́шь', 'ш щ'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            [
              'Men ozgina ruscha gapiraman.',
              'Я немно́го говорю́ по-ру́сски.',
              {
                extra: 'говори́т',
                also: [
                  'Я говорю́ немно́го по-ру́сски.',
                  'Я говорю́ по-ру́сски немно́го.',
                  'Я по-ру́сски немно́го говорю́.',
                  'Я по-ру́сски говорю́ немно́го.',
                ],
              },
            ],
            ['Bu nima degani?', 'Что э́то зна́чит?', { extra: 'кто', also: ['Э́то что зна́чит?'] }],
            [
              'Siz juda tez gapirasiz.',
              'Вы говори́те о́чень бы́стро.',
              { extra: 'говори́шь', also: ['Вы о́чень бы́стро говори́те.'] },
            ],
            [
              'Akam inglizcha gapiradi.',
              'Мой брат говори́т по-англи́йски.',
              {
                extra: 'говорю́',
                also: ['По-англи́йски говори́т мой брат.', 'Мой брат по-англи́йски говори́т.'],
              },
            ],
            [
              "Uyda biz o'zbekcha gapiramiz.",
              'До́ма мы говори́м по-узбе́кски.',
              {
                extra: 'говоря́т',
                also: [
                  'Мы до́ма говори́м по-узбе́кски.',
                  'Мы говори́м по-узбе́кски до́ма.',
                  'Мы говори́м до́ма по-узбе́кски.',
                  'До́ма мы по-узбе́кски говори́м.',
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
              typed(
                '"Takrorlang, iltimos." deb yozing.',
                'Повтори́те, пожа́луйста.',
                'повтори́те: "pavtariti" eshitiladi, «о» yoziladi.'
              ),
              pick(
                "Notanish so'zni eshitdingiz. Nima deysiz?",
                ['Что зна́чит…?', 'Кто э́то?', 'Где он?'],
                0,
                'Что зна́чит…? — … nima degani?'
              ),
              typed('«Говори́ть»: я …', 'говорю́', 'я говорю́.'),
              pick(
                'Nimani eshitdingiz?',
                ['бы́стро', 'ме́дленно', 'немно́го'],
                1,
                'ме́дленно — sekin.',
                'ме́дленно'
              ),
              pick(
                '"Siz ruscha gapirasizmi?"',
                ['Вы говори́те ру́сский?', 'Вы говори́те по-ру́сски?', 'Вы ру́сский язы́к?'],
                1,
                'говори́ть + по-ру́сски.'
              ),
              pick('Он говори́… по-узбе́кски.', ['-т', '-шь', '-те'], 0, 'он говори́т.'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 4,
          data: {
            copy: [
              phrase('по-ру́сски', 'ruscha'),
              phrase('по-узбе́кски', "o'zbekcha"),
              phrase('Ме́дленно, пожа́луйста!', 'Sekin, iltimos!'),
              phrase('Повтори́те, пожа́луйста!', 'Takrorlang, iltimos!'),
            ],
            dictation: [
              phrase('Вы говори́те по-ру́сски?', 'Ruscha gapirasizmi?'),
              phrase('Что э́то зна́чит?', 'Bu nima degani?'),
              phrase('Он говори́т бы́стро.', 'U tez gapiradi.'),
            ],
            own: {
              task: 'Siz va oilangizdan bir kishi qaysi tillarda gapirasiz? Uchta gap yozing.',
              sample:
                'Я говорю́ по-узбе́кски и немно́го по-ру́сски. Мой брат говори́т по-англи́йски. До́ма мы говори́м по-узбе́кски.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: qaysi tilda gapirishimni aytaman; sekinlatishni va takrorlashni so'rayman; notanish so'zning ma'nosini so'rayman.

**Ertaga:** ertalab Rustam aka qo'ng'iroq qiladi: «Кто что де́лает?» Go'shakda g'alati ovozlar eshitiladi…`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'kun-fellari',
      title: "Kun bo'yi nima qilamiz",
      summary:
        "O'qiymiz, tinglaymiz, dam olamiz, nonushta qilamiz: 10 ta kundalik fe'l. Qoida jadvalini esa o'zingiz to'ldirasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed(
                '"Sekin, iltimos." deb yozing.',
                'Ме́дленно, пожа́луйста.',
                'ме́дленно — sekin (kecha).'
              ),
              pick('Мы говор…', ['-им', '-ем', '-ят'], 0, 'мы говори́м.'),
              pick(
                'Nimani eshitdingiz?',
                ['Что зна́чит «сме́на»?', 'Как по-ру́сски «сме́на»?', 'Где сме́на?'],
                0,
                '… nima degani?',
                'Что зна́чит «сме́на»?'
              ),
              pick('«немно́го» — bu…', ["ko'p", 'ozgina', 'kam emas'], 1, 'немно́го — ozgina.'),
              typed("20 ni so'z bilan yozing.", 'два́дцать', 'два́дцать (3-hafta).'),
              pick(
                '«Её зову́т Мади́на» kim haqida?',
                ['erkak', 'ayol'],
                1,
                'её — ayol haqida (3-hafta).'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: kundalik fe'llar",
          minutes: 6,
          core: true,
          body: "Har so'zni harakat bilan ayting: читать — kitob ushlagandek, слушать — quloqqa qo'l. Harakat bilan aytilgan so'z yaxshiroq esda qoladi.",
          data: {
            vocab: true,
            words: [
              word('чита́ть', "o'qimoq (kitob)", {
                hint: 'chitat',
                example: 'Я чита́ю ка́ждый день.',
              }),
              word('слу́шать', 'tinglamoq', { hint: 'slushat', example: 'Он слу́шает ра́дио.' }),
              word('смотре́ть', "ko'rmoq, tomosha qilmoq", {
                hint: 'smatryet',
                example: 'Я смотрю́ телеви́зор.',
              }),
              word('отдыха́ть', 'dam olmoq', { hint: 'addixat', example: 'Сейча́с я отдыха́ю.' }),
              word('за́втракать', 'nonushta qilmoq', {
                hint: 'zaftrakat',
                example: 'Мы за́втракаем до́ма.',
              }),
              word('обе́дать', 'tushlik qilmoq', { hint: 'abyedat', example: 'Они́ обе́дают здесь.' }),
              word('у́жинать', 'kechki ovqat yemoq', {
                hint: 'ujinat',
                example: 'Семья́ у́жинает до́ма.',
              }),
              word('ду́мать', "o'ylamoq", { hint: 'dumat', example: 'Я ду́маю.' }),
              word('гуля́ть', 'sayr qilmoq', { hint: 'gulyat', example: 'Де́ти гуля́ют.' }),
              word('игра́ть', "o'ynamoq", { hint: 'igrat', example: 'Кот игра́ет.' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '18-epizod: «Кто что делает?»',
          minutes: 7,
          core: true,
          body: `Ertalab soat 9. Rustam aka uyidan qo'ng'iroq qiladi. Orqa fonda g'alati ovozlar.

**Yordamchi so'zlar** (yodlash shart emas): **алло́** — allo; **ра́дио** — radio; **футбо́л** — futbol; **всё** — hammasi.`,
          data: {
            scenes: [
              {
                title: "1-sahna. Qo'ng'iroq",
                lines: [
                  line(
                    'rustam',
                    'Алло́, Жасу́р! Как дела́? Что ты де́лаешь?',
                    'Allo, Jasur! Ishlar qalay? Nima qilyapsan?'
                  ),
                  line(
                    'jasur',
                    'До́брое у́тро! Я за́втракаю. Всё хорошо́!',
                    'Xayrli tong! Nonushta qilyapman. Hammasi joyida!'
                  ),
                  line(
                    'rustam',
                    'А го́сти? Что они́ де́лают?',
                    'Mehmonlar-chi? Ular nima qilishyapti?'
                  ),
                  line(
                    'jasur',
                    'Ви́ктор чита́ет. О́льга слу́шает ра́дио. Светла́на отдыха́ет.',
                    "Viktor kitob o'qiyapti. Olga radio tinglayapti. Svetlana dam olyapti."
                  ),
                  line('rustam', 'А кто там игра́ет? Де́ти?', "U yerda kim o'ynayapti? Bolalarmi?"),
                  line(
                    'jasur',
                    'Нет… Э́то Ди́ма и Ба́рсик. Они́ игра́ют в футбо́л.',
                    "Yo'q… Bu Dima bilan Barsik. Futbol o'ynashyapti."
                  ),
                  line('rustam', 'Что?! В футбо́л?!', 'Nima?! Futbolmi?!'),
                  line('jasur', 'Да! Ба́рсик хорошо́ игра́ет!', "Ha! Barsik yaxshi o'ynaydi!"),
                ],
              },
              {
                title: '2-sahna. Oshxona',
                lines: [
                  line('nilufar', 'Приве́т! Вы за́втракаете?', 'Salom! Nonushta qilyapsizlarmi?'),
                  line('dima', 'Я обе́даю!', 'Men tushlik qilyapman!'),
                  line('nilufar', 'Обе́даешь? Сейча́с у́тро!', 'Tushlik? Hozir ertalab-ku!'),
                  line(
                    'dima',
                    'Я за́втракаю, обе́даю и у́жинаю ка́ждый день… и сейча́с!',
                    'Men har kuni nonushta, tushlik va kechki ovqat qilaman… hozir ham!'
                  ),
                ],
              },
            ],
            choice: pick(
              "Rustam aka «Что ты де́лаешь?» deb so'radi. Jasur ishlayapti. Nima deydi?",
              ['Я рабо́таю.', 'Я рабо́тает.', 'Моя́ рабо́та.'],
              0,
              'я → -ю.'
            ),
            after:
              "Birinchi kecha muvaffaqiyatli o'tdi. Faqat Svetlana nega ertalab uxlab yotibdi? Chunki kechasi **tepada kimdir yurgan** ekan. Lekin ikkinchi qavat bo'sh-ku!",
          },
        },
        {
          type: 'grammar',
          title: "Fe'lning to'liq jadvali: 6 shakl",
          minutes: 6,
          body: `Avval o'zingiz to'ldiring. «Рабо́тать» ni bilasiz, «чита́ть» xuddi shunday. Qog'ozga yozing: я чита́…, ты чита́…, он чита́…, мы чита́…, вы чита́…, они́ чита́…

**Tekshiring:**

| Kim | 1-tur: чита́ть | 2-tur: смотре́ть |
|---|---|---|
| я | чита́**ю** | смотр**ю́** |
| ты | чита́**ешь** | смо́тр**ишь** |
| он / она́ | чита́**ет** | смо́тр**ит** |
| мы | чита́**ем** | смо́тр**им** |
| вы | чита́**ете** | смо́тр**ите** |
| они́ | чита́**ют** | смо́тр**ят** |

**Bugungi 10 fe'ldan 9 tasi 1-tur.** Faqat «смотре́ть» 2-tur, kechagi «говори́ть» kabi. Unda urg'u ham ko'chadi: смотр**ю́**, lekin см**о́**трит.

> **они́** uchun yodda tuting: 1-tur **-ют**, 2-tur **-ят**.`,
          data: {
            hide: 'ru',
            words: [
              word('Мы за́втракаем.', 'Biz nonushta qilyapmiz.'),
              word('Они́ гуля́ют.', 'Ular sayr qilishyapti.'),
              word('Я смотрю́ телеви́зор.', "Men televizor ko'ryapman."),
              word('Что вы чита́ете?', "Nima o'qiyapsiz?"),
              word('Ба́бушка слу́шает ра́дио.', 'Buvim radio tinglayapti.'),
              word('Де́ти игра́ют.', "Bolalar o'ynashyapti."),
              word('Ты не слу́шаешь!', 'Sen tinglamayapsan!'),
            ],
          },
        },
        {
          type: 'quiz',
          title: "Yozing: to'g'ri shakl",
          minutes: 5,
          body: "Qavsdagi fe'lni kerakli shaklda yozing. Oxirgi ikkitasida rasmga qarang.",
          data: {
            questions: [
              typed('Ма́ма (чита́ть) … .', 'чита́ет', 'ма́ма = она́ → -ет.'),
              typed('Мы (обе́дать) … до́ма.', 'обе́даем', 'мы → -ем.'),
              typed('Они́ (рабо́тать) … здесь.', 'рабо́тают', 'они́ → -ют.'),
              typed('Вы (слу́шать) … ра́дио?', 'слу́шаете', 'вы → -ете.'),
              typed('Я (смотре́ть) … телеви́зор.', 'смотрю́', '2-tur, я → -ю.'),
              typed('Что ты (ду́мать) …?', 'ду́маешь', 'ты → -ешь, oxirida «ь».'),
              {
                ...typed('Ви́ктор не рабо́тает. Он … .', 'чита́ет', 'чита́ть: он → -ет.'),
                image: picture('chitat'),
              },
              {
                ...typed('Что де́лает О́льга? Она́ … .', 'слу́шает', 'слу́шать: она́ → -ет.'),
                image: picture('slushat'),
              },
            ],
          },
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: `${BUILD} Kim haqida gapiryapmiz: bir kishimi yoki ko'pchilikmi?`,
          data: build([
            ["Bolalar o'ynashyapti.", 'Де́ти игра́ют.', { extra: 'игра́ет' }],
            [
              'Buvim radio tinglayapti.',
              'Моя́ ба́бушка слу́шает ра́дио.',
              { extra: 'слу́шают', also: ['Моя́ ба́бушка ра́дио слу́шает.'] },
            ],
            [
              "Men televizor ko'rmayapman.",
              'Я не смотрю́ телеви́зор.',
              { extra: 'смо́трит', also: ['Я телеви́зор не смотрю́.'] },
            ],
            [
              'Biz uyda tushlik qilamiz.',
              'Мы обе́даем до́ма.',
              { extra: 'обе́дают', also: ['Мы до́ма обе́даем.', 'До́ма мы обе́даем.'] },
            ],
            ['Oilam kechki ovqat yeyapti.', 'Моя́ семья́ у́жинает.', { extra: 'мой' }],
          ]),
        },
        {
          type: 'drill',
          title: "Quloq mashqi: bir kishimi yoki ko'pchilik?",
          minutes: 2,
          body: '«-ет» — bir kishi, «-ют» — ko\'pchilik.\n\nYana bir tovush: **ж** (у́жинать, ка́ждый) — "jurnal" so\'zidagi cho\'ziq "j". "Jo\'ja"dagi "j" emas: til tanglayga **tegmaydi**.',
          data: drill('чита́ет чита́ют игра́ет игра́ют у́жинать ка́ждый жена́', [
            ['чита́ют', 'чита́ет чита́ют', 'чита́ют'],
            ['игра́ет', 'игра́ет игра́ют', 'игра́ет'],
            ['гуля́ют', 'гуля́ет гуля́ют', 'гуля́ют'],
            ['ду́мает', 'ду́мает ду́мают', 'ду́мает'],
            ['смо́трит', 'смо́трит смо́трят', 'смо́трит'],
            ['отдыха́ют', 'отдыха́ет отдыха́ют', 'отдыха́ют'],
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
                  'Ertalab ovqatlanish:',
                  ['за́втракать', 'обе́дать', 'у́жинать'],
                  0,
                  'за́втракать — nonushta qilmoq.'
                ),
                image: picture('zavtrakat'),
              },
              typed('"Biz dam olyapmiz." deb yozing.', 'Мы отдыха́ем.', 'мы → -ем.'),
              pick(
                'Nimani eshitdingiz?',
                ['Они́ гуля́ют.', 'Они́ ду́мают.', 'Они́ игра́ют.'],
                2,
                "игра́ют — o'ynashyapti.",
                'Они́ игра́ют.'
              ),
              pick('Де́ти чита́…', ['-ет', '-ют', '-ят'], 1, 'де́ти = они́ → -ют.'),
              pick('Он … телеви́зор.', ['смо́трит', 'смотрю́', 'смо́трят'], 0, 'он смо́трит.'),
              typed('"O\'ylayapman." deb yozing.', 'Я ду́маю.', 'ду́мать → ду́маю.'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv: oilam hozir nima qilyapti?',
          minutes: 5,
          data: {
            copy: [
              phrase('я чита́ю', "men o'qiyman"),
              phrase('ты чита́ешь', "sen o'qiysan"),
              phrase('он чита́ет', "u o'qiydi"),
              phrase('мы чита́ем', "biz o'qiymiz"),
              phrase('вы чита́ете', "siz o'qiysiz"),
              phrase('они́ чита́ют', "ular o'qishadi"),
            ],
            dictation: [
              phrase('Де́ти гуля́ют.', 'Bolalar sayr qilishyapti.'),
              phrase('Я смотрю́ телеви́зор.', "Men televizor ko'ryapman."),
              phrase('Что она́ чита́ет?', "U nima o'qiyapti?"),
            ],
            own: {
              task: "Oilangizdan uch kishi hozir nima qilyapti? Yozing. Oxirida o'zingiz: «А я сейча́с…»",
              sample: 'Мой па́па сейча́с рабо́тает. Моя́ сестра́ чита́ет. Де́ти игра́ют. А я сейча́с ду́маю.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: kim nima qilayotganini aytaman; fe'lning 6 shaklini bilaman.

**Ertaga:** «Почему́?» — nega? Svetlana kechasi uxlay olmagan. Tepada kim yuribdi?`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'qachon-va-nega',
      title: '«Когда? Почему?»',
      summary:
        "Tungi qadamlar siri. «Qachon?», «Nega?» deb so'raysiz, «chunki» bilan javob berasiz va kuningiz haqida 5 ta gap yozasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Он (отдыха́ть) … .', 'отдыха́ет', 'он → -ет (kecha).'),
              pick(
                '«обе́дать» — bu…',
                ['nonushta qilmoq', 'tushlik qilmoq', 'dam olmoq'],
                1,
                'обе́дать — tushlik qilmoq.'
              ),
              pick('Они́ говор…', ['-ют', '-ят', '-ит'], 1, '2-tur, они́ → -ят.'),
              typed(
                '"Bu nima degani?" deb yozing.',
                'Что э́то зна́чит?',
                'зна́чит — degani, bildiradi.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['де́душка', 'ба́бушка', 'де́ньги'],
                0,
                'де́душка — bobo (3-hafta).',
                'де́душка'
              ),
              pick('… де́ти (bizning)', ['наш', 'на́ша', 'на́ши'], 2, "де́ти — ko'plik."),
            ],
          },
        },
        {
          type: 'dialog',
          title: '19-epizod: «Почему вы не отдыхаете?»',
          minutes: 7,
          core: true,
          body: `Svetlana qahva ichib o'tiribdi. Ko'zlari qizargan.

**Yordamchi so'zlar** (yodlash shart emas): **кто́-то** — kimdir; **но́вые** — yangi; **ти́хо** — jim.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Shikoyat',
                lines: [
                  line(
                    'jasur',
                    'До́брое у́тро, Светла́на! Как дела́?',
                    'Xayrli tong, Svetlana! Ishlar qalay?'
                  ),
                  line('sveta', 'Пло́хо! Я не отдыха́ю но́чью.', 'Yomon! Kechasi dam olmayapman.'),
                  line('jasur', 'Почему́?', 'Nega?'),
                  line(
                    'sveta',
                    'Потому́ что но́чью кто́-то гуля́ет! Там!',
                    'Chunki kechasi kimdir yuradi! Tepada!'
                  ),
                  line(
                    'jasur',
                    'Там? Но э́то на́ши но́вые ко́мнаты. Там сейча́с не рабо́тают!',
                    'U yerdami? Lekin u bizning yangi xonalar. U yerda hozir hech kim ishlamaydi!'
                  ),
                  line('sveta', 'А когда́ вы рабо́таете?', 'Siz qachon ishlaysiz?'),
                  line('jasur', 'Сего́дня — но́чью.', 'Bugun — kechasi.'),
                  line('sveta', 'Хорошо́! Слу́шайте!', 'Yaxshi! Quloq soling!'),
                ],
              },
              {
                title: '2-sahna. Yarim tunda',
                lines: [
                  line('jasur', 'Ди́ма, ти́хо! Ты слу́шаешь?', 'Dima, jim! Eshityapsanmi?'),
                  line('dima', 'Да… Топ, топ, топ. Кто э́то?', 'Ha… Dup, dup, dup. Bu kim?'),
                  line('jasur', 'Не зна́ю. Кто там?!', 'Bilmayman. Kim u yerda?!'),
                  line('dima', 'Э́то… Ба́рсик?!', 'Bu… Barsikmi?!'),
                  line(
                    'jasur',
                    'Ба́рсик! Почему́ ты гуля́ешь но́чью?',
                    'Barsik! Nega kechasi sayr qilyapsan?'
                  ),
                  line('dima', 'Потому́ что он кот!', 'Chunki u mushuk!'),
                ],
              },
            ],
            choice: pick(
              "Lena so'radi: «Почему́ ты не за́втракаешь?» Jasurning vaqti yo'q, chunki ishlayapti. Nima deydi?",
              ['Потому́ что я рабо́таю.', 'Почему́ я рабо́таю.', 'Когда́ я рабо́таю.'],
              0,
              'Почему́? — savol. Потому́ что… — javob.'
            ),
            after:
              "«Кто там?» — kursning birinchi kunidagi savol, yana o'sha mushuk! Lekin eshik qulf edi. Barsik yopiq xonalarga **qayerdan** kiryapti?",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar",
          minutes: 5,
          core: true,
          data: {
            vocab: true,
            words: [
              word('когда́', 'qachon', { hint: 'kagda', example: 'Когда́ вы рабо́таете?' }),
              word('почему́', 'nega', { hint: 'pachimu', example: 'Почему́ он не рабо́тает?' }),
              word('потому́ что', 'chunki', {
                hint: 'patamu shta',
                example: 'Потому́ что он отдыха́ет.',
              }),
              word('но', 'lekin', { hint: 'no', example: 'Я понима́ю, но не говорю́.' }),
              word('у́тром', 'ertalab', { hint: 'utram', example: 'У́тром я за́втракаю.' }),
              word('днём', 'kunduzi', { hint: 'dnyom', example: 'Днём я рабо́таю.' }),
              word('ве́чером', 'kechqurun', { hint: 'vyechiram', example: 'Ве́чером мы у́жинаем.' }),
              word('но́чью', 'kechasi, tunda', { hint: 'nochyu', example: 'Но́чью я не рабо́таю.' }),
              word('всегда́', 'doim', { hint: 'fsigda', example: 'Он всегда́ говори́т бы́стро.' }),
              word('иногда́', "ba'zan", { hint: 'inagda', example: 'Иногда́ я обе́даю здесь.' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: '«Почему́? — Потому́ что…» va и, а, но',
          minutes: 5,
          body: `**Nega? — Chunki…**

| Savol | Javob |
|---|---|
| **Почему́** ты не рабо́таешь? | **Потому́ что** я отдыха́ю. |

Farqi bitta harfda: по**ч**ему́ — savol, по**т**ому́ — javob (**t**ushuntirish).

**Uch bog'lovchi:**

| So'z | Vazifasi | Misol |
|---|---|---|
| **и** | va: qo'shadi | Я чита́ю **и** слу́шаю. |
| **а** | esa: solishtiradi | Я рабо́таю, **а** он отдыха́ет. |
| **но** | lekin: kutilganning aksi | Я понима́ю, **но** не говорю́. |

O'zbekcha tekshiruv: "**esa**" desangiz bo'lsa — **а**. "**lekin**" desangiz — **но**.

**Kun vaqti qo'shimchasiz:** у́тром — ertalab, ве́чером — kechqurun. Gapning boshiga qo'ying: «**У́тром** я за́втракаю».`,
          data: {
            hide: 'ru',
            words: [
              word('Почему́ вы не рабо́таете?', 'Nega ishlamayapsiz?'),
              word('Потому́ что сейча́с ночь.', 'Chunki hozir tun.'),
              word('Я понима́ю, но не говорю́.', 'Tushunaman, lekin gapirmayman.'),
              word('Я рабо́таю, а брат отдыха́ет.', 'Men ishlayapman, akam esa dam olyapti.'),
              word('Когда́ вы обе́даете?', 'Qachon tushlik qilasiz?'),
              word('Ве́чером я всегда́ до́ма.', 'Kechqurun men doim uydaman.'),
            ],
          },
        },
        {
          type: 'words',
          title: "O'qing: Dimaning kuni",
          minutes: 3,
          body: `Yangi so'z yo'q. Avval tarjimasiz o'qing.

Keyin pastdagi savollarga matnga qaramasdan javob bering.`,
          data: {
            hide: 'uz',
            words: [
              word(
                'У́тром я не за́втракаю. У меня́ есть ко́фе!',
                'Ertalab nonushta qilmayman. Menda kofe bor!',
                { voice: 'dima' }
              ),
              word(
                'Днём я рабо́таю. Я программи́ст и рабо́таю здесь, в хо́стеле.',
                'Kunduzi ishlayman. Men dasturchiman va shu yerda, xostelda ishlayman.',
                { voice: 'dima' }
              ),
              word(
                'Иногда́ я гуля́ю, но не ка́ждый день.',
                "Ba'zan sayr qilaman, lekin har kuni emas.",
                { voice: 'dima' }
              ),
              word(
                'Ве́чером мы всегда́ у́жинаем: я, Жасу́р и Нилуфа́р.',
                'Kechqurun doim birga ovqatlanamiz: men, Jasur va Nilufar.',
                { voice: 'dima' }
              ),
              word('Но́чью я иногда́ чита́ю и ду́маю.', "Kechasi ba'zan o'qiyman va o'ylayman.", {
                voice: 'dima',
              }),
              word(
                'Почему́ но́чью? Потому́ что днём Ба́рсик игра́ет!',
                "Nega kechasi? Chunki kunduzi Barsik o'ynaydi!",
                { voice: 'dima' }
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tushundingizmi?',
          minutes: 2,
          data: {
            questions: [
              pick(
                'Dima ertalab nima qiladi?',
                ['nonushta qiladi', 'kofe ichadi', 'sayr qiladi'],
                1,
                'У́тром я не за́втракаю. У меня́ есть ко́фе!'
              ),
              pick(
                'Kechqurun kim bilan ovqatlanadi?',
                ['Jasur va Nilufar bilan', 'Lena bilan', "yolg'iz"],
                0,
                'я, Жасу́р и Нилуфа́р.'
              ),
              pick(
                "Nega u kitobni kechasi o'qiydi?",
                ['kunduzi uxlaydi', "kunduzi Barsik o'ynaydi", 'kechasi ishlaydi'],
                1,
                'Потому́ что днём Ба́рсик игра́ет!'
              ),
              {
                ...pick('Rasmdagi vaqt:', ['днём', 'у́тром', 'но́чью'], 2, 'но́чью — kechasi.'),
                image: picture('noch'),
              },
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
              'Nega ishlamayapsiz?',
              'Почему́ вы не рабо́таете?',
              { extra: 'потому́', also: ['Вы почему́ не рабо́таете?'] },
            ],
            ['Chunki men dam olyapman.', 'Потому́ что я отдыха́ю.', { extra: 'почему́' }],
            ['Tushunaman, lekin gapirmayman.', 'Я понима́ю, но не говорю́.', { extra: 'и' }],
            [
              'Men ishlayapman, akam esa dam olyapti.',
              'Я рабо́таю, а брат отдыха́ет.',
              { extra: 'потому́', also: ['Брат отдыха́ет, а я рабо́таю.'] },
            ],
            [
              'Kechqurun men doim uydaman.',
              'Ве́чером я всегда́ до́ма.',
              {
                extra: 'у́тром',
                also: [
                  'Я всегда́ до́ма ве́чером.',
                  'Я ве́чером всегда́ до́ма.',
                  'Всегда́ ве́чером я до́ма.',
                ],
              },
            ],
          ]),
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: когда́, иногда́, всегда́',
          minutes: 2,
          body: 'Uch so\'zning oxiri bir xil, boshiga quloq soling. Yana ikki tovush: **ч** — o\'zbekcha "ch" kabi, doim yumshoq. **ц** — "ts", bitta tovush: "s" emas.',
          data: drill('когда́ иногда́ всегда́ почему́ потому́ но́чью ве́чером центр у́лица', [
            ['когда́', 'когда́ иногда́ всегда́'],
            ['всегда́', 'когда́ иногда́ всегда́'],
            ['иногда́', 'когда́ иногда́ всегда́'],
            ['почему́', 'почему́ потому́'],
            ['Потому́ что я рабо́таю.', 'почему́ потому́'],
            ['продаве́ц', 'ц ч'],
            ['ве́чером', 'ц ч'],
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
                '— … ты не слу́шаешь? — Потому́ что я ду́маю.',
                ['Когда́', 'Почему́', 'Где'],
                1,
                'Почему́? — Nega?'
              ),
              typed(
                '"Qachon?" deb yozing.',
                'когда́',
                'когда́: birinchi «о» "a" bo\'lib eshitiladi.',
                'когда́'
              ),
              pick('Я понима́ю, … говорю́ ма́ло.', ['и', 'но', 'и́ли'], 1, 'Kutilganning aksi — но.'),
              pick(
                'Nimani eshitdingiz?',
                ['иногда́', 'всегда́', 'когда́'],
                0,
                "иногда́ — ba'zan.",
                'иногда́'
              ),
              typed(
                '"Ertalab ishlayman." deb yozing.',
                ['У́тром я рабо́таю.', 'Я рабо́таю у́тром.'],
                'у́тром + я рабо́таю.'
              ),
              pick(
                'Ма́ма чита́ет, … па́па смо́трит телеви́зор.',
                ['а', 'потому́ что', 'когда́'],
                0,
                '"esa" — а.'
              ),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv: mening kunim',
          minutes: 7,
          body: "Uchinchi topshiriqni keyin telefoningizda, rus klaviaturasida ham yozib ko'ring. Tekshiring: har fe'l «я» bilan **-ю** ga tugadimi? «потому что» dan oldin vergul bormi?",
          data: {
            copy: [
              phrase('у́тром', 'ertalab'),
              phrase('днём', 'kunduzi'),
              phrase('ве́чером', 'kechqurun'),
              phrase('но́чью', 'kechasi'),
              phrase('потому́ что', 'chunki'),
            ],
            dictation: [
              phrase('Когда́ вы рабо́таете?', 'Qachon ishlaysiz?'),
              phrase('Почему́ он не рабо́тает?', 'Nega u ishlamayapti?'),
              phrase('У́тром я всегда́ до́ма.', 'Ertalab men doim uydaman.'),
            ],
            own: {
              task: "Kuningiz haqida 5 ta gap yozing: ertalab, kunduzi, kechqurun. Bittasida «но», bittasida «потому́ что» bo'lsin.",
              sample:
                'У́тром я за́втракаю и слу́шаю ра́дио. Днём я рабо́таю. Ве́чером я у́жинаю до́ма. Я понима́ю по-ру́сски, но говорю́ ма́ло. Но́чью я не рабо́таю, потому́ что отдыха́ю.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: qachon va nega deb so'rayman; «потому́ что» bilan tushuntiraman; kunim haqida 5 ta gap yozdim.

**Ertaga:** Rustam aka Jasurning birinchi smenasiga baho beradi. Va Jasur eng muhim savolni beradi: zarplata!`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'ishda-birinchi-kun',
      title: 'Ishda birinchi kun',
      summary:
        "Smena, tanaffus, dam olish kuni, maosh: ishda kerak 10 ta so'z. «Mumkinmi?» deb muloyim so'rashni o'rganasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick(
                '«потому́ что» — bu…',
                ['nega', 'chunki', 'lekin'],
                1,
                'потому́ что — chunki (kecha).'
              ),
              typed(
                '"Nega ishlamayapsiz?" deb yozing.',
                ['Почему́ вы не рабо́таете?', 'Вы почему́ не рабо́таете?'],
                'почему́ + вы не рабо́таете.'
              ),
              {
                ...pick(
                  'Quyosh tepada, soat 14:00:',
                  ['у́тром', 'днём', 'но́чью'],
                  1,
                  'днём — kunduzi.'
                ),
                image: picture('den'),
              },
              pick(
                'Nimani eshitdingiz?',
                ['Она́ отдыха́ет.', 'Она́ рабо́тает.', 'Они́ отдыха́ют.'],
                0,
                'U dam olyapti.',
                'Она́ отдыха́ет.'
              ),
              typed('"Biz ruscha gapiramiz." deb yozing.', 'Мы говори́м по-ру́сски.', 'мы говори́м.'),
              pick(
                "«окно́» ning ko'pligi:",
                ['о́кны', 'о́кна', 'о́кни'],
                1,
                '-о → -а (3-hafta, 4-kun).'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '20-epizod: «Можно вопрос?»',
          minutes: 8,
          core: true,
          body: `Rustam aka xonasida choy ichyapti. Jasur eshikni taqillatadi. Bugun u gapirishga tayyorlanib kelgan.

**Yordamchi so'zlar** (yodlash shart emas): **хоро́ший** — yaxshi; **футбо́л** — futbol; **извини́** — kechir (senga).`,
          data: {
            scenes: [
              {
                title: '1-sahna. Savollar',
                lines: [
                  line(
                    'jasur',
                    'Здра́вствуйте, Руста́м-ака́! Мо́жно?',
                    'Assalomu alaykum, Rustam aka! Mumkinmi?'
                  ),
                  line('rustam', 'Да, коне́чно!', 'Ha, albatta!'),
                  line(
                    'jasur',
                    'Мо́жно вопро́с? Когда́ моя́ сме́на?',
                    'Savol bersam maylimi? Smenam qachon?'
                  ),
                  line(
                    'rustam',
                    'Твоя́ сме́на — днём. А иногда́ — но́чью.',
                    "Smenang — kunduzi. Ba'zan esa — kechasi."
                  ),
                  line('jasur', 'Поня́тно. А когда́ переры́в?', 'Tushunarli. Tanaffus qachon?'),
                  line(
                    'rustam',
                    'Днём. Мо́жно обе́дать здесь.',
                    "Kunduzi. Shu yerda tushlik qilsa bo'ladi."
                  ),
                  line('jasur', 'А выходно́й?', 'Dam olish kuni-chi?'),
                  line(
                    'rustam',
                    'Выходно́й у тебя́ есть. Но телефо́н — всегда́!',
                    'Dam olish kuning bor. Lekin telefon — doim yoniq!'
                  ),
                ],
              },
              {
                title: '2-sahna. Eng muhim savol',
                lines: [
                  line('jasur', 'И ещё вопро́с… Зарпла́та?', 'Yana bir savol… Maosh?'),
                  line(
                    'rustam',
                    'А! Хоро́ший вопро́с! Зарпла́та есть.',
                    'A! Yaxshi savol! Maosh bor.'
                  ),
                  line('jasur', 'Я понима́ю. А когда́?', 'Tushunaman. Qachon?'),
                  line(
                    'rustam',
                    'Сейча́с! Вот, пожа́луйста. Ты хорошо́ рабо́таешь.',
                    'Hozir! Mana, marhamat. Yaxshi ishlayapsan.'
                  ),
                  line('jasur', 'Спаси́бо!!!', 'Rahmat!!!'),
                  line(
                    'lena',
                    'Жасу́р, здесь нельзя́ игра́ть в футбо́л!',
                    "Jasur, bu yerda futbol o'ynash mumkin emas!"
                  ),
                  line('jasur', 'Извини́, колле́га!', 'Kechir, hamkasb!'),
                ],
              },
            ],
            choice: pick(
              'Boshliqning xonasiga kirmoqchisiz. Eshikni taqillatib nima deysiz?',
              ['Мо́жно?', 'Нельзя́?', 'Почему́?'],
              0,
              "«Мо́жно?» — bitta so'z bilan ruxsat so'raladi: kirish, savol berish, olish."
            ),
            after:
              "Birinchi ruscha maosh suhbati! Jasur xursandlikdan sakraganini Lena ko'rib qoldi. Rustam aka esa ketayotib: «Keyingi hafta telefonga ham sen javob berasan», — dedi. Va shu payt…",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: ish",
          minutes: 5,
          core: true,
          data: {
            vocab: true,
            words: [
              word('колле́га', 'hamkasb (erkak ham, ayol ham)', {
                hint: 'kalyega',
                example: 'Э́то мой колле́га Ди́ма.',
              }),
              word('нача́льник', 'boshliq', {
                hint: 'nachalnik',
                example: 'Наш нача́льник — Руста́м.',
              }),
              word('сме́на', 'smena', { hint: 'smyena', example: 'Моя́ сме́на — но́чью.' }),
              word('переры́в', 'tanaffus', { hint: 'piririf', example: 'Сейча́с переры́в.' }),
              word('выходно́й', 'dam olish kuni', { hint: 'vixadnoy', example: 'У меня́ выходно́й.' }),
              word('зарпла́та', 'maosh', { hint: 'zarplata', example: 'Когда́ зарпла́та?' }),
              word('Поня́тно.', 'Tushunarli.', {
                hint: 'panyatna',
                example: 'Поня́тно? — Да, поня́тно.',
              }),
              word('коне́чно', 'albatta, ha-da', {
                hint: 'kanyeshna',
                example: 'Да, коне́чно! («ч» bu yerda "sh")',
              }),
              word('мо́жно', "mumkin, bo'ladi", { hint: 'mojna', example: 'Мо́жно вопро́с?' }),
              word('нельзя́', 'mumkin emas', { hint: 'nilzya', example: 'Здесь нельзя́ игра́ть.' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: "«Мо́жно» va «нельзя́» + fe'l",
          minutes: 4,
          body: `Bu ikki so'zdan keyin fe'l **o'zgarmaydi**: lug'atdagi **-ть** shaklida qoladi.

| Ruscha | O'zbekcha |
|---|---|
| Здесь **мо́жно** обе́дать. | Bu yerda tushlik qilish mumkin. |
| Здесь **нельзя́** гуля́ть. | Bu yerda sayr qilish mumkin emas. |

O'zbekchadagi "-ish mumkin" ham xuddi shunday: kim ekanligi fe'lda ko'rinmaydi.

**Savol — faqat ohang:** «Мо́жно чита́ть?» — O'qisam bo'ladimi?

**Fe'lsiz ham ishlaydi.** Eng ko'p kerak bo'ladiganlari:

- «**Мо́жно?**» — Kirsam / olsam maylimi?
- «**Мо́жно вопро́с?**» — Savol bersam maylimi?
- Javob: «Да, **коне́чно**.» / «Да, **мо́жно**.» / «Нет, **нельзя́**.»`,
          data: {
            hide: 'ru',
            words: [
              word('Мо́жно вопро́с?', 'Savol bersam maylimi?'),
              word('Здесь мо́жно рабо́тать?', "Bu yerda ishlasa bo'ladimi?"),
              word('Да, коне́чно, мо́жно.', "Ha, albatta, bo'ladi."),
              word('Здесь нельзя́ игра́ть.', "Bu yerda o'ynash mumkin emas."),
              word('Сейча́с нельзя́ отдыха́ть.', 'Hozir dam olish mumkin emas.'),
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: boshliqqa savollar',
          minutes: 5,
          body: `Ishga yangi kirdingiz va boshliq xonasiga kelyapsiz. O'zbekcha rejaga qarab **ruscha so'rang** va ovozingizni yozing. Keyin namunani ochib, solishtiring.

Ikkinchi urinishda boshliq bo'ling: har savolga qisqa javob bering. «У́тром», «Днём», «Да, коне́чно», «Нет, нельзя́»…`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word('Здра́вствуйте! Мо́жно?', "1. Salom bering va kirishga ruxsat so'rang"),
              word('Когда́ моя́ сме́на?', "2. Smenangiz qachon, so'rang"),
              word('А когда́ переры́в?', "3. Tanaffus qachon, so'rang"),
              word('Здесь мо́жно обе́дать?', "4. Shu yerda tushlik qilsa bo'ladimi"),
              word('И ещё вопро́с. Когда́ зарпла́та?', '5. Yana bir savol: maosh qachon'),
              word('Поня́тно. Спаси́бо!', '6. Tushunganingizni ayting, rahmat ayting'),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing: xodimlar uchun e'lon",
          minutes: 2,
          body: `Lena devorga e'lon osdi. Lug'atsiz o'qing.

> **КОЛЛЕГИ, ВНИМАНИЕ!**
>
> Жасур: смена — днём. Лена: смена — вечером.
>
> Перерыв — каждый день, днём.
>
> Здесь **нельзя** играть в футбол. **Барсик, это ты!**
>
> Есть вопрос? Можно утром, начальник здесь.`,
        },
        {
          type: 'quiz',
          title: "E'lonni tushundingizmi?",
          minutes: 2,
          body: "E'longa qaytib qarasangiz ham bo'ladi: ishda ham shunday o'qiymiz.",
          data: {
            questions: [
              pick(
                'Lena qachon ishlaydi?',
                ['ertalab', 'kunduzi', 'kechqurun'],
                2,
                'Ле́на: сме́на — ве́чером.'
              ),
              pick(
                'Bu yerda nima mumkin emas?',
                ['tushlik qilish', "futbol o'ynash", 'savol berish'],
                1,
                'Здесь нельзя́ игра́ть в футбо́л.'
              ),
              pick(
                "Boshliqqa savolni qachon bersa bo'ladi?",
                ['ertalab', 'kunduzi', 'kechasi'],
                0,
                'Мо́жно у́тром, нача́льник здесь.'
              ),
              {
                ...pick(
                  "Devorda shu belgi bor. Qaysi so'z mos?",
                  ['мо́жно', 'нельзя́', 'коне́чно'],
                  1,
                  'нельзя́ — mumkin emas.'
                ),
                image: picture('nelzya'),
              },
            ],
          },
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: `${BUILD} «Мо́жно» va «нельзя́» dan keyin fe'l **-ть** bilan.`,
          data: build([
            ['Smenam qachon?', 'Когда́ моя́ сме́на?', { extra: 'мой', also: ['Моя́ сме́на когда́?'] }],
            [
              "Shu yerda tushlik qilsa bo'ladimi?",
              'Здесь мо́жно обе́дать?',
              {
                extra: 'обе́даю',
                also: [
                  'Мо́жно здесь обе́дать?',
                  'Мо́жно обе́дать здесь?',
                  'Здесь обе́дать мо́жно?',
                  'Обе́дать здесь мо́жно?',
                  'Обе́дать мо́жно здесь?',
                ],
              },
            ],
            [
              "Bu yerda o'ynash mumkin emas.",
              'Здесь нельзя́ игра́ть.',
              {
                extra: 'игра́ет',
                also: [
                  'Нельзя́ здесь игра́ть.',
                  'Нельзя́ игра́ть здесь.',
                  'Здесь игра́ть нельзя́.',
                  'Игра́ть здесь нельзя́.',
                  'Игра́ть нельзя́ здесь.',
                ],
              },
            ],
            ['Bu — hamkasbim.', 'Э́то мой колле́га.', { extra: 'моё' }],
            [
              'Dam olish kunim bor.',
              'У меня́ есть выходно́й.',
              { extra: 'я', also: ['Есть у меня́ выходно́й.', 'Выходно́й у меня́ есть.'] },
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
                  'Ishlamaydigan kuningiz:',
                  ['переры́в', 'выходно́й', 'сме́на'],
                  1,
                  'выходно́й — dam olish kuni.'
                ),
                image: picture('vykhodnoy'),
              },
              typed('"Savol bersam maylimi?" deb yozing.', 'Мо́жно вопро́с?', "Fe'l kerak emas."),
              pick('Здесь нельзя́ … .', ['игра́ет', 'игра́ть', 'игра́ю'], 1, 'нельзя́ + -ть.'),
              pick(
                'Nimani eshitdingiz?',
                ['Коне́чно!', 'Поня́тно.', 'Прия́тно!'],
                0,
                'коне́чно — albatta, "kanyeshna".',
                'Коне́чно!'
              ),
              typed(
                '"Maosh qachon?" deb yozing.',
                ['Когда́ зарпла́та?', 'Зарпла́та когда́?'],
                'Когда́ + зарпла́та.'
              ),
              pick('«колле́га» — bu…', ['boshliq', 'hamkasb', 'mijoz'], 1, 'колле́га — hamkasb.'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 5,
          data: {
            copy: [
              phrase('сме́на', 'smena'),
              phrase('переры́в', 'tanaffus'),
              phrase('выходно́й', 'dam olish kuni'),
              phrase('зарпла́та', 'maosh'),
              phrase('мо́жно', 'mumkin'),
              phrase('нельзя́', 'mumkin emas'),
            ],
            dictation: [
              phrase('Когда́ моя́ сме́на?', 'Smenam qachon?'),
              phrase('Сейча́с переры́в.', 'Hozir tanaffus.'),
              phrase('Здесь нельзя́ гуля́ть.', 'Bu yerda sayr qilish mumkin emas.'),
            ],
            own: {
              task: "Ishxonangiz yoki uyingiz uchun e'lon yozing: nima mumkin va nima mumkin emas.",
              sample: 'Здесь мо́жно обе́дать. Здесь нельзя́ игра́ть. Переры́в — днём.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: smena, tanaffus va maosh haqida so'rayman; «Мо́жно?» bilan ruxsat olaman; «нельзя́» yozuvini tushunaman.

**Ertaga:** yengil kun. Petya ismli yigitning kuni: u qachon va qayerda ovqatlanadi?`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-4-ish-kuni',
      title: 'Dam: Petyaning kuni',
      summary:
        "Yangi so'z yo'q. Sekin ruscha video, Moskva ko'chalaridagi suhbatlar va bir oylik serialga nazar.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: birinchi oy',
          minutes: 6,
          core: true,
          data: {
            questions: [
              typed('«Знать»: они́ …', 'зна́ют', 'они́ → -ют.'),
              pick(
                "Ko'chada sizga tez gapirishdi:",
                ['Повтори́те, пожа́луйста.', 'Поня́тно.', 'Пока́!'],
                0,
                'повтори́те — takrorlang.'
              ),
              pick('… сме́на (mening)', ['мой', 'моя́', 'моё'], 1, 'сме́на — она́.'),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['19', 'девятна́дцать'],
                'девятна́дцать — 19.',
                'девятна́дцать'
              ),
              pick(
                '«Отку́да вы?» ga javob:',
                ['Я до́ма.', 'Я из Узбекиста́на.', 'Я рабо́таю.'],
                1,
                'отку́да — qayerdan (2-hafta).'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Почему́?', 'Поня́тно?', 'По-ру́сски?'],
                0,
                'почему́ — nega.',
                'Почему́?'
              ),
              typed('"Sizda xona bormi?" deb yozing.', 'У вас есть ко́мната?', 'У вас есть…?'),
              pick(
                'Yozuv: ВХОД',
                ['kirish', 'chiqish', 'yopiq'],
                0,
                'вход — kirish, вы́ход — chiqish (1-hafta).'
              ),
            ],
          },
        },
        {
          type: 'video',
          title: 'Petya qachon va qayerda ovqatlanadi?',
          minutes: 9,
          core: true,
          url: 'https://www.youtube.com/watch?v=oEH5IB4yxN4',
          sourceName: 'Comprehensible Russian',
          body: `Rasm bilan, juda sekin. Bu hafta o'rgangan so'zlaringiz: **у́тром, днём, ве́чером, за́втракает, обе́дает, у́жинает, рабо́тает**.

Yangi so'zlar rasmdan tushunarli: **столо́вая** — oshxona; **зака́зывает** — buyurtma beradi; **доста́вка** — yetkazib berish.

**Vazifa.** Ertalab, kunduzi va kechqurun Petya qayerda ovqatlanadi? Eslab qoling: pastda savollar bor.`,
        },
        {
          type: 'video',
          title: "Moskva ko'chalarida: «Как вас зовут?» (ixtiyoriy)",
          url: 'https://www.youtube.com/watch?v=3rcBCMlVxSc',
          sourceName: 'Easy Russian',
          body: `Haqiqiy odamlar, haqiqiy tezlik. Qiyin bo'lishi tabiiy. Faqat birinchi 3 daqiqasini ko'ring.

Vazifa: kamida 5 ta ismni ushlang. «Меня́ зову́т…» dan keyin quloq soling.`,
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi',
          minutes: 3,
          core: true,
          body: "O'qing, tinglang, tarjimani faqat tekshirish uchun oching. Keyin pastdagi savollarga matnga qaramasdan javob bering.",
          data: {
            hide: 'uz',
            words: [
              word('Жасу́р рабо́тает ка́ждый день.', 'Jasur har kuni ishlaydi.'),
              word(
                'Он немно́го говори́т по-ру́сски и мно́го понима́ет.',
                "U ruscha ozgina gapiradi va ko'p narsani tushunadi."
              ),
              word('Светла́на говори́т о́чень бы́стро.', 'Svetlana juda tez gapiradi.'),
              word('Но́чью она́ не отдыха́ет. Почему́?', 'Kechasi u dam olmaydi. Nega?'),
              word('Потому́ что Ба́рсик гуля́ет и игра́ет.', "Chunki Barsik sayr qilib, o'ynaydi."),
              word(
                'Днём он не игра́ет. Днём у него́ выходно́й!',
                "Kunduzi u o'ynamaydi. Kunduzi uning dam olish kuni!"
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tushundingizmi?',
          minutes: 2,
          body: 'Birinchi ikki savol — videodan, qolgani hikoyadan.',
          data: {
            questions: [
              pick(
                'Petya qayerda nonushta qiladi?',
                ['ishda', 'uyda', 'restoranda'],
                1,
                'Ertalab — uyda.'
              ),
              pick(
                'Kunduzi u qayerda tushlik qiladi?',
                ['uyda', 'parkda', 'ishda'],
                2,
                'Kunduzi — ishda.'
              ),
              pick(
                'Svetlana qanday gapiradi?',
                ['juda tez', 'juda sekin', 'kam'],
                0,
                'Светла́на говори́т о́чень бы́стро.'
              ),
              pick(
                'Nega u kechasi dam olmaydi?',
                ['u kechasi ishlaydi', 'mushuk uxlatmaydi', "bolalar o'ynaydi"],
                1,
                'Потому́ что Ба́рсик гуля́ет и игра́ет.'
              ),
              pick(
                'Barsik kunduzi nima qiladi?',
                ["o'ynaydi", 'ishlaydi', 'dam oladi'],
                2,
                'Kunduzi uning dam olish kuni.',
                'Днём у него́ выходно́й!'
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
              phrase('Он немно́го говори́т по-ру́сски.', 'U ozgina ruscha gapiradi.'),
              phrase('Но́чью она́ не отдыха́ет.', 'Kechasi u dam olmaydi.'),
              phrase('Днём он не игра́ет.', "Kunduzi u o'ynamaydi."),
            ],
            own: {
              task: 'Bugun dam olish kuningiz. Nima qilyapsiz? Uchta gap yozing.',
              sample: 'Сего́дня у меня́ выходно́й. Я отдыха́ю и смотрю́ телеви́зор. Ве́чером мы гуля́ем.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Rolda gapirish: tez va sekin',
          minutes: 3,
          body: "2-kunni ochib, 17-epizodda «Rolda gapirish» ni bosing.\n\n1. Avval Svetlananing **birinchi, tez gapini** tinglang. Endi hammasini tushunyapsizmi?\n2. **Jasur** ni tanlab, uning o'rnida javob bering. Ikkinchi marta faqat o'zbekchasiga qarang.\n3. Oxirida **Svetlana** bo'ling: tez gapini qancha tez ayta olasiz? Kuling, bu o'yin!",
        },
        {
          type: 'words',
          title: 'Ikkinchi hayot: eski dialogni ruschaga',
          minutes: 4,
          body: "2-haftadagi gaplar, endi teskari tomondan: o'zbekchasini ko'rib, **ruscha ayting**. Ikki hafta oldin bularni faqat tinglagan edingiz.",
          data: {
            hide: 'ru',
            words: [
              word('Отку́да вы?', 'Qayerdansiz?'),
              word('Я то́же из Росси́и.', 'Men ham Rossiyadanman.'),
              word('Он не тури́ст. Он врач.', 'U turist emas. U shifokor.'),
              word('Но́мер телефо́на, пожа́луйста.', 'Telefon raqamingiz, iltimos.'),
              word('Кто вы по профе́ссии?', 'Kasbingiz nima?'),
              word('О́чень прия́тно!', 'Tanishganimdan xursandman!'),
            ],
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-4',
      title: '4-nazorat: birinchi oy yakuni',
      summary:
        "15 savolli test va birinchi og'zaki nazorat: o'zingiz haqingizda 7 ta gap. Birinchi oy tugadi!",
      items: [
        {
          type: 'quiz',
          title: '4-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Xato qilsangiz, natija tagida qaysi kunni takrorlash kerakligi chiqadi.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              typed('Я не (понима́ть) … .', 'понима́ю', 'я → -ю (1-kun).'),
              pick(
                'Вы … ка́ждый день?',
                ['рабо́таешь', 'рабо́таете', 'рабо́тают'],
                1,
                'вы → -ете (1-kun).'
              ),
              pick('«ма́ло» — bu…', ['kam', "ko'p", 'sekin'], 0, 'ма́ло — kam (1-kun).'),
              typed(
                '"Ruscha gapirasizmi?" deb yozing (hurmat bilan).',
                'Вы говори́те по-ру́сски?',
                'говори́ть + по-ру́сски (2-kun).'
              ),
              pick(
                '"Kechirasiz, bu nima degani?"',
                ['Извини́те, что э́то зна́чит?', 'Извини́те, где э́то?', 'Извини́те, кто э́то?'],
                0,
                'зна́чит — degani (2-kun).'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Ме́дленно, пожа́луйста.', 'Повтори́те, пожа́луйста.', 'Ва́ши докуме́нты, пожа́луйста.'],
                1,
                'повтори́те — takrorlang (2-kun).',
                'Повтори́те, пожа́луйста.'
              ),
              typed('Де́ти (гуля́ть) … .', 'гуля́ют', 'де́ти = они́ → -ют (3-kun).'),
              pick(
                'Она́ … телеви́зор.',
                ['смо́трит', 'смотрю́', 'смо́трят'],
                0,
                '2-tur: она́ смо́трит (3-kun).'
              ),
              pick(
                '«у́жинать» — bu…',
                ['nonushta', 'tushlik', 'kechki ovqat'],
                2,
                'у́жинать — kechki ovqat yemoq (3-kun).'
              ),
              typed(
                '"Chunki men ishlayapman." deb yozing.',
                'Потому́ что я рабо́таю.',
                'потому́ что (4-kun).'
              ),
              pick(
                'Я рабо́таю, … он отдыха́ет.',
                ['а', 'и́ли', 'потому́ что'],
                0,
                '"esa" — а (4-kun).'
              ),
              pick("«Ba'zan»", ['всегда́', 'иногда́', 'когда́'], 1, "иногда́ — ba'zan (4-kun)."),
              pick(
                'Nimani eshitdingiz?',
                ['Когда́ сме́на?', 'Когда́ переры́в?', 'Когда́ зарпла́та?'],
                1,
                'переры́в — tanaffus (5-kun).',
                'Когда́ переры́в?'
              ),
              typed(
                'Здесь мо́жно (рабо́тать) … ?',
                'рабо́тать',
                "мо́жно dan keyin fe'l o'zgarmaydi (5-kun)."
              ),
              pick(
                'Yozuv: «Здесь нельзя́ обе́дать». Bu nimani bildiradi?',
                ['Tushlik qilish mumkin', 'Tushlik qilish mumkin emas', 'Tushlik vaqti'],
                1,
                'нельзя́ — mumkin emas (5-kun).'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: 'Namuna: 7 gapda men',
          minutes: 4,
          body: "Jasur o'zi haqida gapiryapti. Bir oy oldin u faqat «Кто там?» deya olardi. Tinglang va har gapni o'zingizniki bilan almashtirib ko'ring.",
          data: {
            hide: 'uz',
            words: [
              word('Здра́вствуйте! Меня́ зову́т Жасу́р.', 'Assalomu alaykum! Ismim Jasur.', {
                voice: 'jasur',
              }),
              word('Я из Кока́нда. Мой го́род — э́то су́пер!', "Qo'qondanman. Mening shahrim zo'r!", {
                voice: 'jasur',
              }),
              word('У меня́ есть брат и сестра́.', 'Akam va singlim bor.', { voice: 'jasur' }),
              word('Я рабо́таю ка́ждый день.', 'Men har kuni ishlayman.', { voice: 'jasur' }),
              word(
                'У́тром я за́втракаю, а ве́чером чита́ю.',
                "Ertalab nonushta qilaman, kechqurun esa o'qiyman.",
                { voice: 'jasur' }
              ),
              word(
                'Я говорю́ по-узбе́кски и немно́го по-ру́сски.',
                "O'zbekcha va ozgina ruscha gapiraman.",
                { voice: 'jasur' }
              ),
              word(
                'Я понима́ю не всё, но говорю́!',
                'Hammasini tushunmayman, lekin gapiraman! (не всё — hammasi emas)',
                { voice: 'jasur' }
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Og'zaki nazorat: 7 gap",
          minutes: 9,
          body: `**Birinchi oylik og'zaki nazorat.** O'zbekcha rejaga qarab, **o'zingiz haqingizda** 7 ta gap ayting va ovozingizni yozing. Yozishdan oldin uch marta mashq qiling. Keyin Madinaning namunasini ochib, solishtiring.

**O'zingizni baholang**, har biriga 1 ball:

- 7 ta gapning hammasini aytdim.
- Fe'llar «я» bilan **-ю** ga tugadi.
- «Я» dan keyin «есть» qo'shmadim: «Я врач».
- Urg'usiz «о» ni "a" deb aytdim.
- 5 soniyadan uzoq to'xtamadim.

4–5 ball — zo'r. 2–3 ball — yaxshi, ertaga yana bir marta yozing. 0–1 ball — 1- va 3-kunni takrorlang.

8-haftada yana shunday nazorat bo'ladi: natijangizni solishtirasiz.`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word('Здра́вствуйте! Меня́ зову́т Мади́на.', '1. Salom va ismingiz', { voice: 'madina' }),
              word('Я из Самарка́нда.', '2. Qayerdansiz', { voice: 'madina' }),
              word('У меня́ есть брат и сестра́.', '3. Oilangiz', { voice: 'madina' }),
              word('Я рабо́таю ка́ждый день.', '4. Kasbingiz yoki ishingiz', { voice: 'madina' }),
              word('У́тром я гуля́ю, а ве́чером отдыха́ю.', '5. Ertalab va kechqurun nima qilasiz', {
                voice: 'madina',
              }),
              word('Я говорю́ по-узбе́кски и по-ру́сски.', '6. Qaysi tillarda gapirasiz', {
                voice: 'madina',
              }),
              word(
                'Я немно́го понима́ю, но говорю́ ме́дленно.',
                '7. Bitta gap: но yoki потому́ что bilan',
                {
                  voice: 'madina',
                }
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: bitta haqiqiy savol',
          minutes: 5,
          body: `Bu topshiriq ekrandan tashqarida bajariladi.

1. Ruscha biladigan bitta odamga (tanish, qo'shni, hamkasb) shu 7 gapni ayting.
2. Undan so'rang: «А что вы де́лаете ве́чером?»
3. Tushunmasangiz, qutqaruvchi iboralarni ishlating: «Повтори́те, пожа́луйста. Ме́дленно!»
4. Sherik topilmasa, yozuvingizni do'stingizga yuboring.`,
        },
        {
          type: 'notebook',
          title: 'Yozish: hamkasbingizga xabar',
          minutes: 6,
          body: "Uchinchi topshiriqdagi xabarni telefoningizda ham yozib ko'ring. **Но́вая** — yangi (ayol haqida), **но́вый** — yangi (erkak haqida).",
          data: {
            dictation: [
              phrase('Я рабо́таю ка́ждый день.', 'Men har kuni ishlayman.'),
              phrase('Почему́ вы не отдыха́ете?', 'Nega dam olmayapsiz?'),
              phrase('Здесь мо́жно обе́дать.', "Shu yerda tushlik qilsa bo'ladi."),
            ],
            own: {
              task: "Yangi ishdasiz. Hamkasbingizga xabar yozing: salom, ismingiz, smena qachonligini so'rang, rahmat.",
              sample:
                'Здра́вствуйте! Меня́ зову́т Мади́на. Я ва́ша но́вая колле́га. Когда́ моя́ сме́на? Мо́жно вопро́с ве́чером? Спаси́бо!',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Birinchi oy yakuni',
          minutes: 4,
          body: `**Bir oyda siz:**

- 190 ga yaqin so'z va ibora o'rgandingiz;
- o'zingiz, oilangiz va ishingiz haqida gapirasiz;
- nima qilayotganingizni va nega ekanini aytasiz;
- tushunmasangiz, suhbatni to'xtatib, qayta so'ray olasiz;
- ishda smena, tanaffus va maosh haqida so'raysiz.

1-haftadagi birinchi ovoz yozuvingizni toping va bugungisi bilan solishtiring. Bu — sizning haqiqiy natijangiz.

**Keyingi oyda:** telefon jiringlaydi: «Алло́! Я не зна́ю, где я!» Mehmon shaharda **adashib qolgan**, Jasur uni telefonda yo'naltirishi kerak. «Qayerda?» — «в ба́нке, на у́лице»: birinchi kelishik boshlanadi.`,
        },
      ],
    },
  ],
};
