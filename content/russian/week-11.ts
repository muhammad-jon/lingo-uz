import type { CourseContent } from '../../src/server/content/format';

import { line, pick, word, typed } from './helpers';

// ----------------------------------------------------------------------

const SELF_TEST =
  "O'zbekchasini o'qing → **ovoz chiqarib** ruschasini ayting → keyin javobni ochib, tinglang.";

export const week11: CourseContent['modules'][number] = {
  slug: 'h11-hujjatlar-va-sanalar',
  title: '11-hafta. Hujjatlar, sanalar va sanoq',
  description:
    "55 so'z va ibora: «нет па́спорта», «па́спорт И́ры», yosh, oylar, sana va anketa. Mehmonning pasporti yo'qoladi, muddat esa tugayapti.",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'yoq-net',
      title: "«У меня нет паспорта»: yo'q",
      summary:
        "Ira pasportini topolmayapti. «Нет» dan keyin so'z oxiri nega o'zgarishini bilib olasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 10-hafta',
          minutes: 5,
          data: {
            questions: [
              typed('Сейча́с я … на авто́бусе. (е́хать)', 'е́ду', 'Transport → е́ду.'),
              typed('Ка́ждый день он … в парк. (ходи́ть)', 'хо́дит', 'Odat → хо́дит.'),
              pick('Мы идём в … .', ['апте́ке', 'апте́ку'], 1, 'куда́? → апте́ку.'),
              pick(
                '«прибы́тие» — bu…',
                ["jo'nash", 'yetib kelish', "o'rin"],
                1,
                'прибы́тие — yetib kelish.'
              ),
              pick('"Chapga"', ['сле́ва', 'нале́во', 'напра́во'], 1, 'нале́во — chapga.'),
              pick(
                'Nimani eshitdingiz?',
                ['У меня́ есть па́спорт.', 'У вас есть па́спорт?', 'Где мой па́спорт?'],
                0,
                'Pasportim bor.',
                'У меня́ есть па́спорт.'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '51-epizod: «Нет паспорта!»',
          minutes: 8,
          core: true,
          body: `18-may, dushanba. Barsik uyda, hamma xursand. Lekin resepshenda Ira yig'lab yuboray deydi.

**Yordamchi so'zlar** (yodlash shart emas): **регистра́ция** — ro'yxatga olish; **до среды́** — chorshanbagacha; **вспо́мнила** — esladim (ayol).

*Hikoyadagi muddat va tartib soddalashtirilgan. Haqiqiy qoidani rasmiy manbadan tekshiring.*`,
          data: {
            scenes: [
              {
                title: '1-sahna. Resepshen',
                lines: [
                  line(
                    'lena',
                    'И́ра, до́брое у́тро! Ваш па́спорт, пожа́луйста. Регистра́ция — срок до среды́.',
                    "Ira, xayrli tong! Pasportingiz, iltimos. Ro'yxatga olish muddati — chorshanbagacha."
                  ),
                  line('olga', 'Ой… У меня́ нет па́спорта!', "Voy… Pasportim yo'q!", 'Ira'),
                  line('lena', 'Как нет?!', "Qanaqasiga yo'q?!"),
                  line(
                    'olga',
                    'В су́мке нет. В ко́мнате нет. Я не зна́ю, где он!',
                    "Sumkada yo'q. Xonada yo'q. Qayerdaligini bilmayman!",
                    'Ira'
                  ),
                  line(
                    'jasur',
                    'Снача́ла — чай. Пото́м и́щем вме́сте.',
                    'Avval — choy. Keyin birga qidiramiz.'
                  ),
                  line(
                    'olga',
                    'Нет вре́мени, Жасу́р! Сего́дня уже́ понеде́льник!',
                    "Vaqt yo'q, Jasur! Bugun allaqachon dushanba!",
                    'Ira'
                  ),
                ],
              },
              {
                title: '2-sahna. Qidiruv',
                lines: [
                  line(
                    'dima',
                    'На ку́хне па́спорта нет. В холоди́льнике то́же нет.',
                    "Oshxonada pasport yo'q. Muzlatkichda ham yo'q."
                  ),
                  line('lena', 'Ди́ма! Почему́ в холоди́льнике?!', 'Dima! Nega muzlatkichda?!'),
                  line(
                    'dima',
                    'Там есть сыр. А па́спорта нет. Э́то то́же результа́т!',
                    "U yerda pishloq bor. Pasport esa yo'q. Bu ham natija!"
                  ),
                  line(
                    'jasur',
                    'В коридо́ре никого́ нет. На дива́не ничего́ нет.',
                    "Koridorda hech kim yo'q. Divanda hech narsa yo'q."
                  ),
                  line('olga', 'Пробле́ма… Больша́я пробле́ма!', 'Muammo… Katta muammo!', 'Ira'),
                  line(
                    'jasur',
                    'И́ра, а где вы бы́ли в суббо́ту?',
                    'Ira, shanba kuni qayerda edingiz?'
                  ),
                ],
              },
            ],
            choice: pick(
              "Sizdan ruchka so'rashdi, lekin sizda yo'q:",
              ['У меня́ нет ру́чка.', 'У меня́ нет ру́чки.', 'Я не ру́чка.'],
              1,
              "нет + ру́чка → нет ру́чки. Oxiri o'zgaradi."
            ),
            after:
              "Shanba… Ira o'ylanib qoldi. Shu payt Dima divan tagidan baqirdi: «Нашёл! Паспорт!» Lekin suratda Ira emas edi…",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: muammo va yechim",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('ничего́', 'hech narsa', { hint: 'nichivo', example: 'Здесь ничего́ нет.' }),
              word('никого́', 'hech kim', { hint: 'nikavo', example: 'До́ма никого́ нет.' }),
              word('пробле́ма', 'muammo', { hint: 'prablema', example: 'Э́то не пробле́ма.' }),
              word('оши́бка', 'xato', { hint: 'ashipka', example: 'Здесь оши́бка.' }),
              word('о́чередь', 'navbat', { hint: 'ochirit', example: 'В ба́нке больша́я о́чередь.' }),
              word('по́мощь', 'yordam', {
                hint: 'pomash',
                example: 'Спаси́бо за по́мощь! — Yordam uchun rahmat!',
              }),
              word('отве́т', 'javob', { hint: 'atvyet', example: 'Отве́та ещё нет.' }),
              word('причи́на', 'sabab', { hint: 'prichina', example: 'Кака́я причи́на?' }),
              word('реше́ние', 'yechim, qaror', { hint: 'risheniye', example: 'Есть реше́ние!' }),
              word('результа́т', 'natija', { hint: 'rizultat', example: 'Како́й результа́т?' }),
              word('срок', 'muddat', { hint: 'srok', example: 'Срок — неде́ля.' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: "Есть → нет: «yo'q» dan keyin",
          minutes: 7,
          body: `O'zbekchada "pasport bor — pasport yo'q": so'z o'zgarmaydi. Ruschada **«нет» so'zning oxirini o'zgartiradi**:

| Bor (есть) | Yo'q (нет) | Oxiri |
|---|---|---|
| па́спорт | нет па́спорт**а** | undosh → **+а** |
| окно́ | нет окн**а́** | о → **а** |
| гость, чай | нет го́ст**я**, ча́**я** | ь, й → **я** |
| вода́ | нет вод**ы́** | а → **ы** |
| ру́чка | нет ру́чк**и** | к, г, х, ш, ж, ч dan keyin → **и** |
| о́чередь | нет о́черед**и** | ь (она́) → **и** |

Bu shaklning nomi — **roditelniy kelishik**. Bu hafta u hamma joyda uchraydi.

**Kimda yo'q?** У меня́ нет…, у тебя́ нет…, у нас нет…, у вас нет…

**Tayyor iboralar:** нет вре́мени (vaqt yo'q), нет де́нег (pul yo'q), никого́ нет, ничего́ нет.

> «Не» va «нет» farqi: «Э́то **не** па́спорт» (bu pasport **emas**), «**Нет** па́спорта» (pasport **yo'q**).`,
          data: {
            hide: 'ru',
            words: [
              word('У меня́ нет биле́та.', "Chiptam yo'q."),
              word('В до́ме нет ли́фта.', "Uyda lift yo'q."),
              word('Сего́дня нет воды́.', "Bugun suv yo'q."),
              word('У нас нет маши́ны.', "Mashinamiz yo'q."),
              word('Здесь нет апте́ки.', "Bu yerda dorixona yo'q."),
              word('У меня́ нет вре́мени.', "Vaqtim yo'q."),
            ],
          },
        },
        {
          type: 'quiz',
          title: "Bor edi, endi yo'q",
          minutes: 5,
          data: {
            questions: [
              typed('Есть сок. → Нет … .', 'со́ка', 'undosh → +а.'),
              typed('Есть ры́ба. → Нет … .', 'ры́бы', 'а → ы.'),
              typed('Есть окно́. → Нет … .', 'окна́', 'о → а.'),
              pick('У меня́ нет … .', ['кни́гы', 'кни́ги', 'кни́га'], 1, 'г dan keyin → и.'),
              pick('Э́то … мой па́спорт.', ['не', 'нет'], 0, 'emas → не.'),
              pick('До́ма … хле́ба.', ['не', 'нет'], 1, "yo'q → нет."),
            ],
          },
        },
        {
          type: 'words',
          title: 'Talaffuz: «г» emas, «в»',
          minutes: 4,
          body: `So'z oxiridagi **-ого / -его** "-ova / -yevo" deb o'qiladi: **его́** — "yivo", **ничего́** — "nichivo". «Сего́дня» ichida ham shunday: "sivodnya".

Istisno: **мно́го** va **до́рого** da «г» o'z holicha qoladi.`,
          data: {
            words: [
              word('его́', '"yivo" — uning, uni'),
              word('сего́дня', '"sivodnya" — bugun'),
              word('ничего́', '"nichivo" — hech narsa'),
              word('никого́', '"nikavo" — hech kim'),
              word('но́вого го́да нет', '"novava" — yangi yil yo\'q'),
              word('мно́го, до́рого', 'bu yerda «г» — "g"'),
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
              word('У меня́ нет па́спорта.', "Pasportim yo'q."),
              word('В ко́мнате никого́ нет.', "Xonada hech kim yo'q."),
              word('Я ничего́ не понима́ю.', 'Hech narsani tushunmayapman.'),
              word('О́череди нет.', "Navbat yo'q."),
              word('Извини́те, э́то оши́бка.', 'Kechirasiz, bu xato.'),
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
              typed('У меня́ нет … . (телефо́н)', 'телефо́на', 'undosh → +а.'),
              typed('Там нет … . (шко́ла)', 'шко́лы', 'а → ы.'),
              pick('«срок» — bu…', ['navbat', 'muddat', 'javob'], 1, 'срок — muddat.'),
              pick(
                'Nimani eshitdingiz?',
                ['Здесь никого́ нет.', 'Здесь ничего́ нет.', 'Сего́дня ничего́ нет.'],
                0,
                "Bu yerda hech kim yo'q.",
                'Здесь никого́ нет.'
              ),
              pick('У нас нет … .', ['ча́я', 'чай', 'ча́ы'], 0, 'й → я.'),
              pick('«по́мощь» — bu…', ['yordam', 'sabab', 'xato'], 0, 'по́мощь — yordam.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: nima yo'qligini to'g'ri aytaman; «не» va «нет» ni farqlayman.

**Ertaga:** divan tagidagi pasport kimniki? Va bitta kvitansiya hammasini o'zgartiradi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'kimning-narsasi',
      title: '«Паспорт Димы»: kimning',
      summary:
        'O\'zbekchadagi "-ning" va "-dan" ruschada bitta shaklga tushadi. Kvitansiya izni pochtaga olib boradi.',
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Нет … . (биле́т)', 'биле́та', 'undosh → +а.'),
              typed('Нет … . (вода́)', 'воды́', 'а → ы.'),
              typed('Нет … . (су́мка)', 'су́мки', 'к dan keyin → и.'),
              pick(
                '«никого́» — bu…',
                ['hech narsa', 'hech kim', 'hech qachon'],
                1,
                'никого́ — hech kim.'
              ),
              pick('Чья э́то су́мка? — Э́то … су́мка.', ['мой', 'моя́'], 1, 'су́мка — она́ → моя́.'),
              pick(
                'Nimani eshitdingiz?',
                ['Отве́та нет.', 'О́череди нет.', 'Вре́мени нет.'],
                1,
                "Navbat yo'q.",
                'О́череди нет.'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: "O'zingiz toping: bitta shakl, uch vazifa",
          minutes: 5,
          body: `Har qatorda qalin so'zlarning oxiriga qarang:

- Нет **Ди́мы**. — Dima yo'q.
- Па́спорт **Ди́мы**. — Dima**ning** pasporti.
- Письмо́ от **Ди́мы**. — Dima**dan** xat.
- Я из **Ташке́нта**. — Men Toshkent**dan**man.`,
          data: {
            questions: [
              pick(
                'Uchta «Ди́мы» ning oxiri…',
                ['bir xil', 'har xil'],
                0,
                "«yo'q», «-ning» va «-dan» — bitta shakl!"
              ),
              pick(
                'Ruschada tartib qanday?',
                ['Dimaning + pasporti', 'pasport + Dimaning'],
                1,
                'Avval narsa, keyin egasi: па́спорт Ди́мы.'
              ),
              typed('Lenaning xonasi: ко́мната … .', 'Ле́ны', 'Ле́на → Ле́ны.'),
              typed('Jasurning telefoni: телефо́н … .', 'Жасу́ра', 'undosh → +а.'),
              pick(
                '«Маши́на бра́та» — bu…',
                ['akaning mashinasi', 'mashinaning akasi'],
                0,
                "Oxirgi so'z — egasi."
              ),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Kimning, kimdan, nimasiz',
          minutes: 7,
          core: true,
          body: `**1. "-ning": egasi keyin turadi.**

| O'zbekcha | Ruscha |
|---|---|
| Dima**ning** pasporti | па́спорт Ди́м**ы** |
| akam**ning** mashinasi | маши́на бра́т**а** |
| xona**ning** kaliti | ключ от ко́мнат**ы** |

Kalit doim **«от»** bilan: ключ **от** ко́мнаты.

**2. Besh qisqa so'z ham shu shaklni talab qiladi:**

| So'z | Ma'nosi | Misol |
|---|---|---|
| **от** | …dan (kimdan) | письмо́ от ма́м**ы** |
| **до** | …gacha | до вокза́л**а**, до среды́ |
| **без** | …siz | чай без са́хар**а** |
| **для** | … uchun | пода́рок для сестр**ы́** |
| **у** | …da (kimda), yonida | у врач**а́**, у окн**а́** |

Siz bularni bilardingiz: **из** Ташке́нта, **по́сле** рабо́ты, **о́коло** метро́. Hammasi — bitta kelishik.

> **из** — joydan (из Каза́ни), **от** — odamdan (от И́ры).

**Мой** bilan solishtiring: «мо**й** па́спорт», lekin ism bo'lsa — «па́спорт И́р**ы**».`,
          data: {
            hide: 'ru',
            words: [
              word('Э́то телефо́н Ле́ны.', 'Bu Lenaning telefoni.'),
              word('Ко́фе без молока́, пожа́луйста.', 'Sutsiz qahva, iltimos.'),
              word('Э́то пода́рок для ма́мы.', "Bu onam uchun sovg'a."),
              word('Я сейча́с у врача́.', 'Men hozir shifokordaman.'),
              word('До вокза́ла — два́дцать мину́т.', 'Vokzalgacha — yigirma daqiqa.'),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: pochta",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('от', '…dan (kimdan)', { hint: 'at', example: 'Письмо́ от бра́та.' }),
              word('до', '…gacha', { hint: 'do', example: 'Мы рабо́таем до ве́чера.' }),
              word('без', '…siz', { hint: 'byes', example: 'Чай без са́хара.' }),
              word('для', '… uchun', { hint: 'dlya', example: 'Э́то для вас.' }),
              word('у', '…da, yonida', { hint: 'u', example: 'Он у врача́.' }),
              word('пода́рок', "sovg'a", { hint: 'padarak', example: 'Краси́вый пода́рок!' }),
              word('посы́лка', "posilka, jo'natma", {
                hint: 'pasilka',
                example: 'Для вас посы́лка.',
              }),
              word('по́чта', 'pochta', { hint: 'pochta', example: 'Он на по́чте.' }),
              word('письмо́', 'xat', { hint: 'pismo', example: 'Э́то письмо́ от И́ры.' }),
              word('квита́нция', 'kvitansiya', {
                hint: 'kvitantsiya',
                example: 'Где ва́ша квита́нция?',
              }),
              word('получи́ть', "olmoq (jo'natma, hujjat)", {
                hint: 'paluchit',
                example: 'Я хочу́ получи́ть посы́лку.',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '52-epizod: «Чей это паспорт?»',
          minutes: 7,
          body: `Dima divan tagidan chiqdi. Qo'lida pasport!

**Yordamchi so'zlar** (yodlash shart emas): **фо́то** — surat; **коро́бка** — quti; **да́же** — hatto.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Divan tagi',
                lines: [
                  line('dima', 'Вот па́спорт! Смотри́те!', 'Mana pasport! Qarang!'),
                  line(
                    'jasur',
                    'Так… Э́то не па́спорт И́ры. Э́то па́спорт… Ди́мы!',
                    "Xo'sh… Bu Iraning pasporti emas. Bu… Dimaning pasporti!"
                  ),
                  line(
                    'dima',
                    'Мой?! А я да́же не иска́л!',
                    'Meniki?! Men hatto qidirmagan ham edim!'
                  ),
                  line(
                    'lena',
                    'Ди́ма, ты год жил без па́спорта?',
                    'Dima, bir yil pasportsiz yashadingmi?'
                  ),
                  line('dima', 'Не год! То́лько ме́сяц!', 'Bir yil emas! Faqat bir oy!'),
                ],
              },
              {
                title: '2-sahna. Kvitansiya',
                lines: [
                  line('jasur', 'И́ра, а э́то что? Квита́нция?', 'Ira, bu nima? Kvitansiyami?'),
                  line(
                    'olga',
                    'А! Э́то с по́чты. В суббо́ту я была́ на по́чте. Посы́лка для ма́мы.',
                    "A! Bu pochtadan. Shanba kuni pochtada edim. Onam uchun jo'natma.",
                    'Ira'
                  ),
                  line('lena', 'На по́чте па́спорт был?', 'Pochtada pasport bormidi?'),
                  line(
                    'olga',
                    'Да! Был! На столе́: пода́рок, письмо́, па́спорт, коро́бка…',
                    "Ha! Bor edi! Stolda: sovg'a, xat, pasport, quti…",
                    'Ira'
                  ),
                  line(
                    'jasur',
                    'И́ра… А по́сле по́чты па́спорт был?',
                    'Ira… Pochtadan keyin-chi, pasport bormidi?'
                  ),
                  line(
                    'olga',
                    'Ой! По́сле по́чты — нет. Он в посы́лке!!!',
                    "Voy! Pochtadan keyin — yo'q. U posilkada!!!",
                    'Ira'
                  ),
                ],
              },
            ],
            choice: pick(
              "Kafedasiz. Shakarsiz choy so'rang:",
              [
                'Чай для са́хара, пожа́луйста.',
                'Чай без са́хара, пожа́луйста.',
                'Чай от са́хара, пожа́луйста.',
              ],
              1,
              'без — …siz.'
            ),
            after:
              "Iraning pasporti onasiga — Qozonga ketyapti! Pochta soat oltigacha. Hozir esa 17:40. Ertaga ertalab eng birinchi bo'lib borish kerak.",
          },
        },
        {
          type: 'quiz',
          title: 'От, до, без, для, у',
          minutes: 5,
          data: {
            questions: [
              pick('Письмо́ … сестры́.', ['от', 'без', 'до'], 0, 'opamdan → от.'),
              pick('Мы рабо́таем … ве́чера.', ['для', 'до', 'у'], 1, 'kechgacha → до.'),
              typed('Пода́рок для … . (па́па)', 'па́пы', 'а → ы.'),
              typed('Суп без … . (мя́со)', 'мя́са', 'о → а.'),
              typed('Он сейча́с у … . (врач)', 'врача́', 'undosh → +а.'),
              pick('Ключ … ко́мнаты', ['у', 'от', 'для'], 1, 'kalit doim «от» bilan.'),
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
              word('Чей э́то па́спорт? — Э́то па́спорт Ди́мы.', 'Bu kimning pasporti? — Dimaniki.'),
              word('Где ключ от ко́мнаты?', 'Xonaning kaliti qayerda?'),
              word('Чай без са́хара, пожа́луйста.', 'Shakarsiz choy, iltimos.'),
              word('Э́то письмо́ от бра́та.', 'Bu akamdan xat.'),
              word('Я хочу́ получи́ть посы́лку.', "Jo'natmani olmoqchiman."),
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
              typed('Э́то маши́на … . (брат)', 'бра́та', 'egasi → +а.'),
              pick('«без молока́» — bu…', ['sutli', 'sutsiz', 'sut uchun'], 1, 'без — …siz.'),
              typed('Ко́мната … . (Ле́на)', 'Ле́ны', 'а → ы.'),
              pick(
                'Nimani eshitdingiz?',
                ['Э́то пода́рок для ма́мы.', 'Э́то пода́рок от ма́мы.', 'Э́то письмо́ для ма́мы.'],
                1,
                "Bu onamdan sovg'a.",
                'Э́то пода́рок от ма́мы.'
              ),
              pick('«посы́лка» — bu…', ['xat', "jo'natma", 'pochta'], 1, "посы́лка — jo'natma."),
              pick('Я … Самарка́нда.', ['от', 'из', 'у'], 1, 'joydan → из.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: narsa kimniki ekanini aytaman; «от, до, без, для, у» ni ishlataman.

**Ertaga:** pochta, uzun navbat va noqulay savol: «Сколько вам лет?»`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'yosh-va-sanoq',
      title: '«Мне двадцать лет»: yosh va sanoq',
      summary:
        'Nega «два го́да», lekin «пять лет»? Bitta qoida yosh, soat va narxni birdan hal qiladi.',
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Па́спорт … . (И́ра)', 'И́ры', 'И́ра → И́ры.'),
              typed('Ко́фе без … . (са́хар)', 'са́хара', 'undosh → +а.'),
              pick('Пода́рок … сы́на', ['для', 'до'], 0, 'uchun → для.'),
              typed('Нет … . (пробле́ма)', 'пробле́мы', 'а → ы.'),
              typed('Raqam bilan yozing.', ['47', 'со́рок семь'], 'со́рок семь — 47.', 'со́рок семь'),
              pick(
                'Nimani eshitdingiz?',
                ['Он на по́чте.', 'Он у врача́.', 'Он до ве́чера.'],
                0,
                'U pochtada.',
                'Он на по́чте.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: yosh va odamlar",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('во́зраст', 'yosh (necha yoshdaligi)', {
                hint: 'vozrast',
                example: 'И́мя и во́зраст, пожа́луйста.',
              }),
              word('взро́слый', 'katta yoshli', {
                hint: 'vzrosliy',
                example: 'Оди́н взро́слый биле́т.',
              }),
              word('молодо́й', 'yosh, navqiron', {
                hint: 'maladoy',
                example: 'молодо́й челове́к — yigit',
              }),
              word('пожило́й', 'keksa', { hint: 'pajiloy', example: 'Он пожило́й челове́к.' }),
              word('челове́к', 'odam', { hint: 'chilavyek', example: 'Он хоро́ший челове́к.' }),
              word('лю́ди', 'odamlar', { hint: 'lyudi', example: 'Здесь хоро́шие лю́ди.' }),
              word('не́сколько', 'bir nechta', { hint: 'nyeskalka', example: 'не́сколько мину́т' }),
              word('полови́на', 'yarmi', { hint: 'palavina', example: 'полови́на го́рода' }),
              word('приме́рно', 'taxminan', { hint: 'primyerna', example: 'Приме́рно час.' }),
              word('бо́льше', "ko'proq", { hint: 'bolshe', example: 'бо́льше ча́са' }),
              word('ме́ньше', 'kamroq', { hint: 'myenshe', example: 'ме́ньше ча́са' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '53-epizod: «Кто последний?»',
          minutes: 8,
          core: true,
          body: `19-may, seshanba. Pochta. Eshik endi ochildi, navbatda esa allaqachon yigirma kishi!

**Yordamchi so'zlar** (yodlash shart emas): **Кто после́дний?** — Oxirgi kim? (navbatda shunday so'rashadi); **я за ва́ми** — men sizdan keyinman; **коро́бка** — quti.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Navbat',
                lines: [
                  line('jasur', 'Здра́вствуйте! Кто после́дний?', 'Assalomu alaykum! Oxirgi kim?'),
                  line(
                    'viktor',
                    'Я. Но о́чередь больша́я. Приме́рно два часа́.',
                    'Men. Lekin navbat katta. Taxminan ikki soat.',
                    'Keksa kishi'
                  ),
                  line('olga', 'Два часа́?! У меня́ нет вре́мени!', "Ikki soat?! Vaqtim yo'q!", 'Ira'),
                  line(
                    'viktor',
                    'Де́вушка, ско́лько вам лет?',
                    'Qizim, necha yoshdasiz?',
                    'Keksa kishi'
                  ),
                  line(
                    'olga',
                    'Мне два́дцать семь лет. А что?',
                    'Yigirma yettidaman. Nima edi?',
                    'Ira'
                  ),
                  line(
                    'viktor',
                    'А мне во́семьдесят оди́н год. И я не опа́здываю! Иди́те, я жду.',
                    "Men esa sakson birdaman. Va shoshmayapman! O'tavering, men kutaman.",
                    'Keksa kishi'
                  ),
                ],
              },
              {
                title: '2-sahna. Oyna oldida',
                lines: [
                  line(
                    'jasur',
                    'Мы и́щем посы́лку. Там па́спорт!',
                    "Jo'natmani qidiryapmiz. Ichida pasport bor!"
                  ),
                  line(
                    'anna',
                    'Па́спорт в посы́лке?! Ско́лько килогра́ммов?',
                    'Posilkada pasport?! Necha kilogramm?',
                    'Pochta xodimi'
                  ),
                  line(
                    'olga',
                    'Три килогра́мма. Нет, бо́льше… Приме́рно четы́ре.',
                    "Uch kilogramm. Yo'q, ko'proq… Taxminan to'rt.",
                    'Ira'
                  ),
                  line(
                    'anna',
                    'У нас здесь пятьсо́т посы́лок!',
                    "Bizda bu yerda besh yuzta jo'natma bor!",
                    'Pochta xodimi'
                  ),
                  line('jasur', 'Пятьсо́т?! Есть реше́ние?', 'Besh yuzta?! Yechim bormi?'),
                  line(
                    'anna',
                    'Есть. Кака́я да́та на квита́нции?',
                    'Bor. Kvitansiyada qaysi sana?',
                    'Pochta xodimi'
                  ),
                ],
              },
            ],
            choice: pick(
              'Navbatga keldingiz. Nima deysiz?',
              ['Кто после́дний?', 'Ско́лько вам лет?', 'Где о́чередь?'],
              0,
              '«Кто после́дний?» — navbatdagi eng kerakli savol.'
            ),
            after:
              "Sana! Lekin Ira kvitansiyaga choy to'kib yuborgan edi: raqamlar chaplashib ketgan. «16 yoki 18?..» Ertaga eslab ko'ramiz.",
          },
        },
        {
          type: 'grammar',
          title: '1 год, 2 го́да, 5 лет',
          minutes: 6,
          body: `O'zbekchada sondan keyin so'z o'zgarmaydi: "bir yil, besh yil". Ruschada **uchta guruh** bor:

| Son | yil | soat | daqiqa | kg |
|---|---|---|---|---|
| **1** | год | час | мину́та | килогра́мм |
| **2, 3, 4** | го́да | часа́ | мину́ты | килогра́мма |
| **5–20** | лет | часо́в | мину́т | килогра́ммов |

**2, 3, 4** dan keyin — sizga tanish «нет» shakli: нет ча́са → два часа́ (urg'u ko'chadi).

**21, 32, 45…** — faqat **oxirgi raqamga** qarang:

- два́дцать **оди́н год**
- три́дцать **два го́да**
- со́рок **пять лет**

Lekin **11, 12, 13, 14** — doim uchinchi guruh: оди́ннадцать лет.

**Yosh aytish** (tayyor ibora):

- Ско́лько **вам** лет? — **Мне** два́дцать лет.
- Ско́лько **ему́**? — **Ему́** три го́да. **Ей** пять лет.

> So'zma-so'z: "Menga yigirma yil". «Я два́дцать лет» deyilmaydi! Qoidasi — keyingi haftada.`,
          data: {
            hide: 'ru',
            words: [
              word('Мне два́дцать оди́н год.', 'Yigirma bir yoshdaman.'),
              word('Ей три го́да.', 'U uch yoshda. (qizcha)'),
              word('Ему́ со́рок лет.', 'U qirq yoshda. (erkak)'),
              word('Я жду уже́ два часа́.', 'Ikki soatdan beri kutyapman.'),
              word('Пять килогра́ммов карто́шки, пожа́луйста.', 'Besh kilogramm kartoshka, iltimos.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tinglang va yozing: yosh, vaqt, narx',
          minutes: 6,
          body: "Har gapni ko'pi bilan ikki marta tinglang. Javobni raqam bilan yozing.",
          data: {
            questions: [
              typed(
                'Necha yoshda?',
                ['34', 'три́дцать четы́ре', 'три́дцать четы́ре го́да'],
                'Мне три́дцать четы́ре го́да.',
                'Мне три́дцать четы́ре го́да.'
              ),
              typed(
                'Bola necha yoshda?',
                ['6', 'шесть', 'шесть лет'],
                'Ему́ шесть лет.',
                'Ему́ шесть лет.'
              ),
              typed(
                'Necha soat kutish kerak?',
                ['3', 'три', 'три часа́'],
                'Приме́рно три часа́.',
                'Приме́рно три часа́.'
              ),
              typed(
                'Necha daqiqa?',
                ['22', 'два́дцать две', 'два́дцать две мину́ты'],
                'два́дцать две мину́ты. Daqiqa — «она́», shuning uchun «две».',
                'До вокза́ла два́дцать две мину́ты.'
              ),
              typed(
                'Qancha turadi?',
                ['4000', '4 000', 'четы́ре ты́сячи'],
                'четы́ре ты́сячи.',
                'Э́то сто́ит четы́ре ты́сячи.'
              ),
              typed(
                'Necha yoshda?',
                ['51', 'пятьдеся́т оди́н', 'пятьдеся́т оди́н год'],
                'Ей пятьдеся́т оди́н год.',
                'Ей пятьдеся́т оди́н год.'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Год, го́да yoki лет?',
          minutes: 4,
          data: {
            questions: [
              pick('два́дцать …', ['год', 'го́да', 'лет'], 2, '5–20 → лет.'),
              pick('три́дцать три …', ['год', 'го́да', 'лет'], 1, 'oxirgi raqam 3 → го́да.'),
              pick('со́рок оди́н …', ['год', 'го́да', 'лет'], 0, 'oxirgi raqam 1 → год.'),
              pick('двена́дцать …', ['го́да', 'лет'], 1, '11–14 → doim лет.'),
              typed('пять … (час)', 'часо́в', '5–20 → часо́в.'),
              typed('четы́ре … (час)', 'часа́', '2–4 → часа́.'),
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
              word('Ско́лько вам лет?', 'Necha yoshdasiz?'),
              word('Мне два́дцать лет.', 'Yigirma yoshdaman.'),
              word('Кто после́дний?', 'Oxirgi kim? (navbatda)'),
              word('Приме́рно де́сять мину́т.', "Taxminan o'n daqiqa."),
              word('Здесь не́сколько челове́к.', 'Bu yerda bir necha kishi bor.'),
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
              typed('Мне два́дцать пять … .', 'лет', 'oxirgi raqam 5 → лет.'),
              typed('Ей два … .', 'го́да', '2 → го́да.'),
              pick('«приме́рно» — bu…', ['aniq', 'taxminan', 'kamroq'], 1, 'приме́рно — taxminan.'),
              pick(
                'Nimani eshitdingiz?',
                ['Мне девятна́дцать лет.', 'Мне девяно́сто лет.', 'Ей девятна́дцать лет.'],
                0,
                "O'n to'qqiz yoshdaman.",
                'Мне девятна́дцать лет.'
              ),
              pick(
                '«лю́ди» — bu…',
                ['odam', 'odamlar', 'keksa'],
                1,
                'челове́к — odam, лю́ди — odamlar.'
              ),
              pick(
                '"Yigirma yoshdaman"',
                ['Я два́дцать лет.', 'Мне два́дцать лет.', 'У меня́ два́дцать лет.'],
                1,
                'Мне … лет.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: yoshimni aytaman; yil, soat va daqiqani to'g'ri sanayman; navbatda gaplasha olaman.

**Ertaga:** «Какое сегодня число?» Posilka topiladi. Ichida esa yana bitta sir bor.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'oylar-va-sanalar',
      title: "Oylar va sana: tug'ilgan kun",
      summary:
        "O'n ikki oy deyarli o'zbekchadek. Sanani aytish va tug'ilgan kunni so'rashni ovoz chiqarib mashq qilasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('два́дцать два …', ['год', 'го́да', 'лет'], 1, '2 → го́да.'),
              typed('шесть … (час)', 'часо́в', '5–20 → часо́в.'),
              pick(
                '«взро́слый» — bu…',
                ['katta yoshli', 'keksa', 'yigit'],
                0,
                'взро́слый — katta yoshli.'
              ),
              typed('Пода́рок для … . (сестра́)', 'сестры́', 'а → ы.'),
              pick(
                'Сего́дня среда́. За́втра …',
                ['четве́рг', 'вто́рник', 'пя́тница'],
                0,
                'chorshanbadan keyin — payshanba.'
              ),
              typed(
                'Yoshini yozing.',
                ['81', 'во́семьдесят оди́н', 'во́семьдесят оди́н год'],
                '81.',
                'Ему́ во́семьдесят оди́н год.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: 12 oy",
          minutes: 6,
          core: true,
          body: "Oy nomlari sizga tanish. Faqat talaffuz va urg'uga e'tibor bering. Ruschada oylar kichik harf bilan yoziladi.",
          data: {
            vocab: true,
            words: [
              word('янва́рь, февра́ль', 'yanvar, fevral', { hint: 'yanvar, fivral' }),
              word('март, апре́ль', 'mart, aprel', { hint: 'mart, apryel' }),
              word('май, ию́нь', 'may, iyun', { hint: 'may, iyun' }),
              word('ию́ль, а́вгуст', 'iyul, avgust', { hint: 'iyul, avgust' }),
              word('сентя́брь, октя́брь', 'sentabr, oktabr', { hint: 'sintyabr, aktyabr' }),
              word('ноя́брь, дека́брь', 'noyabr, dekabr', { hint: 'nayabr, dikabr' }),
              word('число́', 'sana (oyning kuni), son', {
                hint: 'chislo',
                example: 'Како́е сего́дня число́?',
              }),
              word('да́та', 'sana', { hint: 'data', example: 'Да́та и по́дпись. (по́дпись — imzo)' }),
              word('день рожде́ния', "tug'ilgan kun", {
                hint: 'dyen rajdyeniya',
                example: "С днём рожде́ния! — Tug'ilgan kuningiz bilan!",
              }),
              word('год рожде́ния', "tug'ilgan yil", {
                hint: 'got rajdyeniya',
                example: 'Ваш год рожде́ния?',
              }),
              word('календа́рь', 'kalendar', { hint: 'kalindar', example: 'Где календа́рь?' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '54-epizod: «Какое сегодня число?»',
          minutes: 8,
          core: true,
          body: `O'sha seshanba, pochta. Jasur kalendarga qaraydi.

**Yordamchi so'zlar** (yodlash shart emas): **с днём рожде́ния** — tug'ilgan kuning bilan; **роди́лась** — tug'ilgan (ayol); **игру́шка** — o'yinchoq.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Qaysi sana?',
                lines: [
                  line('anna', 'Когда́ вы бы́ли здесь?', 'Bu yerda qachon edingiz?', 'Pochta xodimi'),
                  line(
                    'olga',
                    'В суббо́ту. А како́е э́то бы́ло число́?',
                    'Shanba kuni. Bu qaysi sana edi?',
                    'Ira'
                  ),
                  line(
                    'jasur',
                    'Сего́дня девятна́дцатое ма́я, вто́рник. Зна́чит, суббо́та — шестна́дцатое.',
                    "Bugun o'n to'qqizinchi may, seshanba. Demak, shanba — o'n oltinchi."
                  ),
                  line(
                    'anna',
                    'Шестна́дцатого ма́я… Каза́нь… Четы́ре килогра́мма… Вот она́!',
                    "O'n oltinchi mayda… Qozon… To'rt kilogramm… Mana u!",
                    'Pochta xodimi'
                  ),
                  line('olga', 'Ура́!', 'Ura!', 'Ira'),
                ],
              },
              {
                title: '2-sahna. Quti ichida',
                lines: [
                  line(
                    'jasur',
                    'Так: пода́рок… письмо́… игру́шка Ба́рсика?!',
                    "Xo'sh: sovg'a… xat… Barsikning o'yinchog'i?!"
                  ),
                  line('olga', 'И па́спорт! Мой па́спорт!', 'Pasport ham! Mening pasportim!', 'Ira'),
                  line(
                    'anna',
                    'Мину́ту! Да́та рожде́ния, пожа́луйста.',
                    "Bir daqiqa! Tug'ilgan sana, iltimos.",
                    'Pochta xodimi'
                  ),
                  line('olga', 'Девятна́дцатое ма́я…', "O'n to'qqizinchi may…", 'Ira'),
                  line(
                    'jasur',
                    'Девятна́дцатое ма́я?! И́ра, э́то же сего́дня!',
                    "O'n to'qqizinchi may?! Ira, bu bugun-ku!"
                  ),
                  line(
                    'olga',
                    'Ой… Пра́вда! Мне уже́ два́дцать во́семь!',
                    'Voy… Rostdan! Men allaqachon yigirma sakkizdaman!',
                    'Ira'
                  ),
                ],
              },
            ],
            choice: pick(
              "Hamkasbingizning tug'ilgan kuni. Nima deysiz?",
              ['С днём рожде́ния!', 'Како́е сего́дня число́?', 'Прия́тного аппети́та!'],
              0,
              "С днём рожде́ния! — Tug'ilgan kuningiz bilan!"
            ),
            after:
              "Butun navbat Irani tabrikladi. Sakson bir yoshli kishi unga gul berdi. Pasport qo'lda! Lekin muddat ertaga tugaydi, anketa esa hali bo'sh.",
          },
        },
        {
          type: 'grammar',
          title: 'Sana: пя́тое ма́я, пя́того ма́я, в ма́е',
          minutes: 6,
          body: `**Uch savol — uch shakl:**

| Savol | Javob | Oxiri |
|---|---|---|
| **Како́е** сего́дня число́? | Сего́дня пя́т**ое** ма́я. | -ое |
| **Когда́?** (qaysi kuni) | Пя́т**ого** ма́я. | -ого ("ova") |
| **Когда́?** (qaysi oyda) | **В** ма́**е**. | в + -е |

**Oy doim "-ning" shaklida:** ма́**я**, январ**я́**, ма́рт**а**, а́вгуст**а** — "may**ning** beshinchisi".

Urg'u **oxirida**: январ**я́**, феврал**я́**, сентябр**я́**, октябр**я́**, ноябр**я́**, декабр**я́**.

**Kunlar:** пе́рвое, второ́е, тре́тье, четвёртое, пя́тое, шесто́е, седьмо́е, восьмо́е, девя́тое, деся́тое.

- 11–19: -надцать → **-надцатое**: шестна́дцатое
- 20, 30: **двадца́тое, тридца́тое**
- 21, 25: faqat oxirgisi o'zgaradi: два́дцать **пе́рвое**, два́дцать **пя́тое**

> Yozuvda: 05.09 — avval **kun**, keyin oy: пя́тое сентября́.`,
          data: {
            hide: 'ru',
            words: [
              word('Сего́дня пе́рвое ма́рта.', 'Bugun birinchi mart.'),
              word('Мой день рожде́ния — деся́того а́вгуста.', "Tug'ilgan kunim — o'ninchi avgustda."),
              word('О́тпуск в ию́ле.', "Ta'til iyulda."),
              word('Пе́рвого сентября́ — пра́здник.', 'Birinchi sentabrda — bayram.'),
              word(
                'Два́дцать пе́рвого ма́рта мы гото́вим плов.',
                'Yigirma birinchi martda osh damlaymiz.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Gapiring: mening muhim sanalarim',
          minutes: 9,
          body: `**1-qadam. Tayyorgarlik (2 daqiqa).** Daftarga beshta sana yozing: bugun, tug'ilgan kuningiz, onangiz yoki do'stingizning tug'ilgan kuni, sevimli bayram, ta'til oyi.

**2-qadam. Ovoz chiqarib ayting (3 daqiqa):**

- Сего́дня …**ое** …
- Мой день рожде́ния — …**ого** …
- День рожде́ния ма́мы — …**ого** …
- Мой люби́мый пра́здник — …**ого** … *(люби́мый — sevimli)*
- О́тпуск — в …**е**

**3-qadam. Savol-javob (2 daqiqa).** Ikkala rolni ham o'ynang:

> — Когда́ у вас день рожде́ния? — Тре́тьего октября́. А у вас?
>
> — В ма́е, двадца́того числа́.

**4-qadam. Ovozga yozing va tekshiring (2 daqiqa):**

- «пя́того» ni "pyatava" deb aytdingizmi?
- oy "-ning" shaklidami: ма́**я**, октябр**я́**?
- «в ма́е» va «пя́того ма́я» ni aralashtirmadingizmi?`,
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 5,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Како́е сего́дня число́?', 'Bugun qaysi sana?'),
              word('Сего́дня двадца́тое ма́я.', 'Bugun yigirmanchi may.'),
              word('Когда́ у вас день рожде́ния?', "Tug'ilgan kuningiz qachon?"),
              word('Восьмо́го ма́рта.', 'Sakkizinchi martda.'),
              word('С днём рожде́ния!', "Tug'ilgan kuningiz bilan!"),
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
              pick('Сего́дня … ма́я.', ['пя́тое', 'пя́того', 'пять'], 0, 'како́е число́? → -ое.'),
              pick('Мой день рожде́ния … ию́ня.', ['второ́е', 'второ́го'], 1, 'когда́? → -ого.'),
              typed('О́тпуск в … . (а́вгуст)', 'а́вгусте', 'в + -е.'),
              typed('пе́рвое … (янва́рь)', 'января́', 'yanvarning birinchisi → января́.'),
              pick(
                'Qaysi sanani eshitdingiz?',
                ['12.02', '12.12', '02.12'],
                1,
                'двена́дцатое декабря́.',
                'Сего́дня двена́дцатое декабря́.'
              ),
              pick(
                '«год рожде́ния» — bu…',
                ["tug'ilgan yil", "tug'ilgan joy", 'yangi yil'],
                0,
                "год рожде́ния — tug'ilgan yil."
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: bugungi sanani aytaman; tug'ilgan kunimni aytaman va so'rayman.

**Ertaga:** oxirgi kun! Anketada o'n ikki katak, Irada esa ruchka yo'q.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'anketa-va-hujjat',
      title: 'Anketa va hujjatlar',
      summary:
        "Anketadagi har bir katakni o'qiysiz va o'z anketangizni to'ldirasiz: «Запо́лните», «Распиши́тесь здесь».",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('Сего́дня … апре́ля.', ['тре́тье', 'тре́тьего'], 0, 'како́е число́? → тре́тье.'),
              typed('двадца́тое … (май)', 'ма́я', 'май → ма́я.'),
              typed('Мне два́дцать три … .', 'го́да', '3 → го́да.'),
              pick(
                '«фами́лия» — bu…',
                ['ism', 'familiya', 'manzil'],
                1,
                'фами́лия — familiya, и́мя — ism.'
              ),
              typed('Нет … . (докуме́нт)', 'докуме́нта', 'undosh → +а.'),
              pick(
                'Nimani eshitdingiz?',
                ['Како́е сего́дня число́?', 'Како́й сего́дня день?', 'Ско́лько вам лет?'],
                0,
                'Bugun qaysi sana?',
                'Како́е сего́дня число́?'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: hujjatlar",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('ви́за', 'viza', { hint: 'viza', example: 'У меня́ нет ви́зы.' }),
              word('регистра́ция', "ro'yxatga olish", {
                hint: 'rigistratsiya',
                example: 'Где регистра́ция?',
              }),
              word('догово́р', 'shartnoma', { hint: 'dagavor', example: 'Вот ваш догово́р.' }),
              word('заявле́ние', 'ariza', { hint: 'zayavlyeniye', example: 'Я пишу́ заявле́ние.' }),
              word('спра́вка', "ma'lumotnoma", {
                hint: 'sprafka',
                example: 'спра́вка с рабо́ты — ishdan',
              }),
              word('по́дпись', 'imzo', { hint: 'potpis', example: 'Здесь нет по́дписи.' }),
              word('ко́пия', 'nusxa', { hint: 'kopiya', example: 'ко́пия па́спорта' }),
              word('гражда́нство', 'fuqarolik', {
                hint: 'grajdanstva',
                example: 'гражда́нство Узбекиста́на',
              }),
              word('пол: мужско́й, же́нский', 'jinsi: erkak / ayol', {
                hint: 'pol: mujskoy / jenskiy',
              }),
              word('запо́лнить', "to'ldirmoq", {
                hint: 'zapolnit',
                example: 'Запо́лните анке́ту! (анке́та — anketa)',
              }),
              word('расписа́ться', "imzo qo'ymoq", {
                hint: 'raspisatsa',
                example: 'Распиши́тесь здесь!',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '55-epizod: «Распишитесь здесь»',
          minutes: 8,
          core: true,
          body: `20-may, chorshanba: oxirgi kun. Ro'yxatga olish bo'limi, soat 16:40. Bo'lim beshgacha ishlaydi!

**Yordamchi so'zlar** (yodlash shart emas): **анке́та** — anketa; **перево́дчик** — tarjimon; **гото́во** — tayyor.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Anketa',
                lines: [
                  line(
                    'nilufar',
                    'Запо́лните анке́ту, пожа́луйста. И ко́пия па́спорта.',
                    "Anketani to'ldiring, iltimos. Pasport nusxasi ham.",
                    'Xodima'
                  ),
                  line(
                    'olga',
                    'У меня́ нет ру́чки! И ко́пии нет!',
                    "Ruchkam yo'q! Nusxa ham yo'q!",
                    'Ira'
                  ),
                  line(
                    'jasur',
                    'Вот ру́чка. А вот ко́пия. Я всё собира́л у́тром.',
                    "Mana ruchka. Mana nusxa ham. Hammasini ertalab yig'ib qo'ygandim."
                  ),
                  line('olga', 'Жасу́р, вы — золото́й челове́к!', 'Jasur, siz oltin odamsiz!', 'Ira'),
                  line(
                    'nilufar',
                    'Да́та рожде́ния — здесь оши́бка. Два́дцать шесто́й год?',
                    "Tug'ilgan sana — bu yerda xato. Yigirma oltinchi yilmi?",
                    'Xodima'
                  ),
                  line(
                    'olga',
                    'Ой! Э́то сего́дня. Девяно́сто восьмо́й!',
                    "Voy! Bu bugungi yil. To'qson sakkizinchi!",
                    'Ira'
                  ),
                ],
              },
              {
                title: '2-sahna. 16:58',
                lines: [
                  line(
                    'nilufar',
                    'Гражда́нство — есть. А́дрес — есть. А по́дпись? По́дписи нет.',
                    "Fuqarolik — bor. Manzil — bor. Imzo-chi? Imzo yo'q.",
                    'Xodima'
                  ),
                  line(
                    'jasur',
                    'И́ра, распиши́тесь здесь. И здесь. И да́та.',
                    "Ira, mana bu yerga imzo qo'ying. Bu yerga ham. Sana ham."
                  ),
                  line('olga', 'Двадца́тое ма́я. Всё!', 'Yigirmanchi may. Tamom!', 'Ira'),
                  line(
                    'nilufar',
                    'Гото́во. Вы её перево́дчик?',
                    'Tayyor. Siz uning tarjimonimisiz?',
                    'Xodima'
                  ),
                  line(
                    'jasur',
                    'Я? Нет! Я рабо́таю в хо́стеле. Я то́лько учу́ ру́сский!',
                    "Menmi? Yo'q! Men xostelda ishlayman. Men rus tilini endi o'rganyapman!"
                  ),
                  line(
                    'nilufar',
                    'То́лько у́чите? Стра́нно. Вы о́чень хорошо́ говори́те.',
                    "Endi o'rganyapsizmi? G'alati. Juda yaxshi gapirasiz.",
                    'Xodima'
                  ),
                ],
              },
            ],
            choice: pick(
              "Hujjat topshiryapsiz, qayerga imzo qo'yishni bilmayapsiz:",
              ['Где расписа́ться?', 'Где регистра́ция?', 'Где моя́ ви́за?'],
              0,
              "Где расписа́ться? — Qayerga imzo qo'yay?"
            ),
            after:
              "17:00. Ulgurishdi! Jasur xostelga qanot chiqargandek qaytdi. Resepshenda hech kim yo'q. Va birdan… telefon jiringladi. Uni ko'taradigan odam — faqat Jasur.",
          },
        },
        {
          type: 'grammar',
          title: 'Anketa tili: qisqa va qattiq',
          minutes: 6,
          body: `Anketada to'liq gap bo'lmaydi: faqat **kalit so'zlar**.

| Anketada | Og'zaki savol |
|---|---|
| Фами́лия, и́мя | Как вас зову́т? |
| Да́та рожде́ния | Когда́ вы родили́сь? |
| Ме́сто рожде́ния | Отку́да вы? |
| Гражда́нство | — |
| А́дрес | Где вы живёте? |
| Ме́сто рабо́ты | Где вы рабо́таете? |
| Срок ви́зы | До како́го числа́? |

Hammasi **"-ning" shaklida**: да́та рожде́н**ия** — tug'ilish**ning** sanasi, ме́сто рабо́т**ы** — ish**ning** joyi.

**-ие → -ия:** рожде́ние → рожде́н**ия**, заявле́ние → заявле́н**ия**.
**-ия → -ии:** ко́пия → нет ко́п**ии**, регистра́ция → нет регистра́ц**ии**.

**Xodimning buyruqlari** (tayyor shakllar):

- **Запо́лните** анке́ту. — To'ldiring.
- **Напиши́те** да́ту. — Yozing.
- **Распиши́тесь** здесь. — Imzo qo'ying.

> **о́тчество** — ota ismi: А́нна **Серге́евна**. O'zbekistonda: «Али́ева Мади́на **Кари́мовна**» yoki «Кари́м кизи́». Pasportda qanday bo'lsa, shunday yozing.`,
          data: {
            hide: 'ru',
            words: [
              word('Запо́лните анке́ту, пожа́луйста.', "Anketani to'ldiring, iltimos."),
              word('Напиши́те да́ту рожде́ния.', "Tug'ilgan sanani yozing."),
              word('Где расписа́ться?', "Qayerga imzo qo'yay?"),
              word('У меня́ нет ко́пии па́спорта.', "Pasport nusxam yo'q."),
              word('Срок ви́зы — до пе́рвого ию́ня.', 'Viza muddati — birinchi iyungacha.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tinglang: xodim nima dedi?',
          minutes: 5,
          data: {
            questions: [
              pick(
                'Nima kerak?',
                ['Pasport nusxasi', 'Viza', 'Imzo'],
                0,
                'Мне нужна́ ко́пия па́спорта.',
                'Мне нужна́ ко́пия па́спорта.'
              ),
              pick(
                'Nima qilish kerak?',
                ["Imzo qo'yish", "Anketa to'ldirish", 'Kutish'],
                0,
                'Распиши́тесь здесь и здесь.',
                'Распиши́тесь здесь и здесь.'
              ),
              pick(
                'Nima yetishmayapti?',
                ['Sana', 'Manzil', 'Ism'],
                1,
                'Здесь нет а́дреса.',
                'Здесь нет а́дреса.'
              ),
              pick(
                'Muddat qachongacha?',
                ['10-iyungacha', '12-iyungacha', '10-iyulgacha'],
                0,
                'до деся́того ию́ня.',
                'Срок — до деся́того ию́ня.'
              ),
              typed(
                "Tug'ilgan yili (4 raqam)?",
                ['1995'],
                'ты́сяча девятьсо́т девяно́сто пя́тый — 1995. Yil doim shunday aytiladi.',
                'Год рожде́ния — ты́сяча девятьсо́т девяно́сто пя́тый.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing va to'ldiring: anketa",
          minutes: 9,
          body: `**O'qing.** Namuna (odam o'ylab topilgan):

> **АНКЕТА ГОСТЯ**
>
> 1. Фамилия: СОКОЛОВА
> 2. Имя: ИРИНА
> 3. Дата рождения: 19.05.1998
> 4. Пол: ☐ мужской ☑ женский
> 5. Гражданство: РОССИЯ
> 6. Место рождения: г. КАЗАНЬ
> 7. Адрес: ул. НАВОИ, д. 12, комн. 9
> 8. Дата приезда: 01.05.2026
> 9. Место работы: ЗАВОД
> 10. Подпись: ________ Дата: 20.05.2026

*(г. = го́род, ул. = у́лица, д. = дом, комн. = ко́мната; прие́зд — kelish)*

**Savollar:** 1) Ira qayerda tug'ilgan? 2) Qachon kelgan? 3) Qaysi xonada yashaydi? 4) 20-mayda necha yoshda?

**Javoblar:** 1) Qozonda. 2) Birinchi mayda. 3) To'qqizinchi xonada. 4) 28 yoshda.

**Endi o'zingiz (5 daqiqa).** Shu 10 katakni daftarga ruscha to'ldiring. **Haqiqiy pasport raqamini yozmang**: mashq uchun kerak emas.

**Tekshiring:** familiya va ism o'rni almashmadimi? Sana kun.oy.yil tartibidami? Bosma harflar o'qiladimi?`,
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick('«по́дпись» — bu…', ['imzo', 'nusxa', 'ariza'], 0, 'по́дпись — imzo.'),
              typed('Да́та … . (рожде́ние)', 'рожде́ния', '-ие → -ия.'),
              pick(
                '«Гражда́нство» katagiga nima yoziladi?',
                ['Узбекиста́н', 'Ташке́нт, у́лица Навои́', 'мужско́й'],
                0,
                'гражда́нство — fuqarolik.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Запо́лните анке́ту.', 'Распиши́тесь здесь.', 'Напиши́те да́ту.'],
                0,
                "Anketani to'ldiring.",
                'Запо́лните анке́ту.'
              ),
              typed('У меня́ нет … . (ви́за)', 'ви́зы', 'а → ы.'),
              pick(
                '«догово́р» — bu…',
                ['shartnoma', "ma'lumotnoma", 'kvitansiya'],
                0,
                'догово́р — shartnoma.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: anketani o'qiyman va to'ldiraman; «Запо́лните», «Распиши́тесь» ni tushunaman.

**Ertaga:** har doim sanani adashtiradigan Ivan va ikki pasportli oila.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-11-hujjatlar',
      title: 'Dam: yosh, sana, hikoya',
      summary:
        "Yangi so'z yo'q. Parishonxotir Ivan, fuqarolik haqida sekin video va haftaning hikoyasi.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: 1–11-haftalar',
          minutes: 5,
          core: true,
          data: {
            questions: [
              typed('Нет … . (интерне́т)', 'интерне́та', 'undosh → +а.'),
              typed('Су́мка … . (ма́ма)', 'ма́мы', 'а → ы.'),
              pick('оди́ннадцать …', ['год', 'го́да', 'лет'], 2, '11–14 → лет.'),
              pick('Вчера́ я … в банк.', ['хожу́', 'ходи́л', 'иду́'], 1, 'borib keldim → ходи́л.'),
              typed('Я е́ду на … . (маши́на)', 'маши́не', 'nimada? → -е.'),
              pick('Сего́дня … ию́ля.', ['седьмо́е', 'седьмо́го'], 0, 'како́е число́? → -ое.'),
              pick(
                'Nimani eshitdingiz?',
                ['Чай без са́хара.', 'Чай и са́хар.', 'Ча́я и са́хара нет.'],
                0,
                'Shakarsiz choy.',
                'Чай без са́хара.'
              ),
            ],
          },
        },
        {
          type: 'video',
          title: 'Parishonxotir Ivan: bugun qaysi sana?',
          minutes: 8,
          core: true,
          url: 'https://www.youtube.com/watch?v=48VAB3m80QY',
          sourceName: 'Jurussia Учим русский',
          body: `Ivan sanalarni doim adashtiradi: 23-fevralda xotiniga gul oladi, onasiga tortni 17 kun erta olib boradi. **Восьмо́е ма́рта** va **восьмо́го ма́рта**, **трина́дцатое** va **тридца́тое** ni farqlang.

Yordamchi so'zlar: **рассе́янный** — parishonxotir; **духи́** — atir; **носки́** — paypoq; **торт** — tort; **перепу́тал** — adashtirdi.

Tili A2 darajaga yaqin: hammasini tushunish shart emas, sanalarni ushlang.

**Vazifa.** Onasining tug'ilgan kuni qachon? Oxirida onasi Ivanga nima sovg'a qiladi?

Javob: тридца́того ма́рта. Kalendar!`,
        },
        {
          type: 'video',
          title: 'Kimning pasporti qanaqa?',
          minutes: 6,
          url: 'https://www.youtube.com/watch?v=s5-zXyiC8VA',
          sourceName: 'Comprehensible Russian',
          body: `Muallif oilasining pasportlari haqida juda sekin gapiradi. «У **моего́ му́жа** есть…» — bu haftaning "-ning / -da" shakli.

Yordamchi so'zlar: **росси́йский** — Rossiyaniki; **граждани́н / гражда́нка** — fuqaro (erkak / ayol); **францу́з** — fransuz; **наполови́ну** — yarmi.

**Vazifa.** Qizining nechta pasporti bor? Qaysi davlatlarniki?

Javob: ikkita, Rossiya va Fransiya.

O'zingiz ham ayting: «Я граждани́н / гражда́нка Узбекиста́на».`,
        },
        {
          type: 'words',
          title: "Ikkinchi to'lqin: 4-hafta",
          minutes: 6,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Я сейча́с рабо́таю.', 'Men hozir ishlayapman.'),
              word('Вы рабо́таете ка́ждый день?', 'Har kuni ishlaysizmi?'),
              word('Вы зна́ете, где ка́сса?', 'Kassa qayerdaligini bilasizmi?'),
              word('Мы не понима́ем.', 'Biz tushunmayapmiz.'),
              word('Я немно́го говорю́ по-ру́сски.', 'Men ozgina ruscha gapiraman.'),
              word('Повтори́те, пожа́луйста.', 'Takrorlang, iltimos.'),
              word('Что э́то зна́чит?', 'Bu nima degani?'),
            ],
          },
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi: Iraning xati',
          minutes: 5,
          core: true,
          body: "Ira onasiga yangi posilka va yangi xat yubordi. O'qing, tinglang, keyin tarjimani oching. Barsikning o'yinchog'i qutiga qanday tushgan?",
          data: {
            hide: 'uz',
            words: [
              word(
                'Ма́ма, приве́т! Э́то письмо́ от И́ры, но уже́ без па́спорта.',
                'Oyi, salom! Bu Iradan xat, lekin endi pasportsiz.'
              ),
              word(
                'Я потеря́ла па́спорт. Он был в посы́лке для тебя́!',
                "Pasportimni yo'qotdim. U senga atalgan jo'natmada ekan!"
              ),
              word(
                'Мы жда́ли на по́чте. Там бы́ло два́дцать челове́к!',
                'Pochtada kutdik. U yerda yigirma kishi bor edi!'
              ),
              word(
                'Девятна́дцатого ма́я у меня́ был день рожде́ния. Я забы́ла!',
                "O'n to'qqizinchi mayda tug'ilgan kunim edi. Men unutibman!"
              ),
              word(
                'Ве́чером был торт. Ба́рсик спал в коро́бке от пода́рка.',
                "Kechqurun tort bo'ldi. Barsik sovg'aning qutisida uxladi."
              ),
              word(
                'Тепе́рь я зна́ю, отку́да в посы́лке игру́шка!',
                "Endi jo'natmadagi o'yinchoq qayerdanligini bilaman!"
              ),
            ],
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-11',
      title: '11-nazorat va missiya: anketa',
      summary: '15 savolli test. Keyin missiya: pochta va anketa yoki ishga hujjat topshirish.',
      items: [
        {
          type: 'quiz',
          title: '11-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Izoh oxirida qaysi kunni takrorlash kerakligi yozilgan.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              typed('У меня́ нет … . (па́спорт)', 'па́спорта', 'undosh → +а (1-kun).'),
              typed('Сего́дня нет … . (ры́ба)', 'ры́бы', 'а → ы (1-kun).'),
              pick(
                'До́ма … нет.',
                ['никого́', 'никогда́', 'кто'],
                0,
                "никого́ нет — hech kim yo'q (1-kun)."
              ),
              pick('«о́чередь» — bu…', ['navbat', 'xato', 'muddat'], 0, 'о́чередь — navbat (1-kun).'),
              typed('Э́то ко́мната … . (Ди́ма)', 'Ди́мы', 'egasi → -ы (2-kun).'),
              typed('Ко́фе без … . (молоко́)', 'молока́', 'о → а (2-kun).'),
              pick('Э́то письмо́ … бра́та.', ['от', 'из'], 0, 'odamdan → от (2-kun).'),
              pick('Мне три́дцать два … .', ['год', 'го́да', 'лет'], 1, '2 → го́да (3-kun).'),
              typed(
                'Necha yoshda?',
                ['19', 'девятна́дцать', 'девятна́дцать лет'],
                'девятна́дцать лет (3-kun).',
                'Ей девятна́дцать лет.'
              ),
              typed('семь … (час)', 'часо́в', '5–20 → часо́в (3-kun).'),
              pick('Мой день рожде́ния … ма́рта.', ['пя́тое', 'пя́того'], 1, 'когда́? → -ого (4-kun).'),
              typed('Пра́здник в … . (сентя́брь)', 'сентябре́', 'в + -е (4-kun).'),
              pick(
                'Qaysi sana?',
                ['11.06', '12.06', '11.07'],
                0,
                'оди́ннадцатое ию́ня (4-kun).',
                'Сего́дня оди́ннадцатое ию́ня.'
              ),
              pick(
                '«Распиши́тесь здесь» — bu…',
                ["Shu yerga imzo qo'ying", 'Shu yerga manzil yozing', 'Shu yerda kuting'],
                0,
                "расписа́ться — imzo qo'ymoq (5-kun)."
              ),
              pick(
                '«заявле́ние» — bu…',
                ['ariza', 'nusxa', 'viza'],
                0,
                'заявле́ние — ariza (5-kun).'
              ),
            ],
          },
        },
        // ---------------------------------------------- Kundalik hayot
        {
          type: 'words',
          title: "Missiya so'zlari: pochta va anketa",
          minutes: 4,
          goal: 'life',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('отправи́тель', "jo'natuvchi", { hint: 'atpravityel' }),
              word('получа́тель', 'oluvchi', { hint: 'paluchatyel' }),
              word('и́ндекс', 'pochta indeksi', { hint: 'indeks' }),
              word('бланк', 'blank', { hint: 'blank' }),
              word('Кто после́дний?', 'Navbatda oxirgi kim?', { hint: 'kto paslyedniy' }),
              word('Я за ва́ми.', 'Men sizdan keyinman.', { hint: 'ya za vami' }),
              word('Как э́то запо́лнить?', "Buni qanday to'ldiraman?", { hint: 'kak eta zapolnit' }),
              word('Когда́ бу́дет гото́во?', "Qachon tayyor bo'ladi?", { hint: 'kagda budit gatova' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: "Namuna: posilka jo'natamiz",
          minutes: 4,
          goal: 'life',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Pochtada',
                lines: [
                  line(
                    'madina',
                    'Здра́вствуйте! У меня́ посы́лка для бра́та.',
                    "Assalomu alaykum! Akam uchun jo'natma bor.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Запо́лните бланк. А́дрес, и́ндекс и ва́ша по́дпись.',
                    "Blankni to'ldiring. Manzil, indeks va imzoingiz.",
                    'Xodim'
                  ),
                  line(
                    'madina',
                    'Извини́те, я не зна́ю и́ндекса.',
                    'Kechirasiz, indeksni bilmayman.',
                    'Siz'
                  ),
                  line('viktor', 'Како́й го́род?', 'Qaysi shahar?', 'Xodim'),
                  line('madina', 'Каза́нь. Ско́лько э́то сто́ит?', 'Qozon. Bu qancha turadi?', 'Siz'),
                  line(
                    'viktor',
                    'Два килогра́мма… Девяно́сто ты́сяч. Распиши́тесь здесь.',
                    "Ikki kilogramm… To'qson ming. Shu yerga imzo qo'ying.",
                    'Xodim'
                  ),
                  line('madina', 'Вот. А квита́нция?', 'Mana. Kvitansiya-chi?', 'Siz'),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Pochtada nima deysiz?',
          minutes: 3,
          goal: 'life',
          data: {
            questions: [
              pick(
                'Navbatga keldingiz:',
                ['Кто после́дний?', 'Когда́ бу́дет гото́во?', 'Где мой па́спорт?'],
                0,
                'Кто после́дний? — Oxirgi kim?'
              ),
              pick(
                'Blank tushunarsiz:',
                ['Как э́то запо́лнить?', 'Я за ва́ми.', 'О́череди нет.'],
                0,
                "Buni qanday to'ldiraman?"
              ),
              pick(
                'Siz posilka yuboryapsiz. Siz —',
                ['отправи́тель', 'получа́тель'],
                0,
                "отправи́тель — jo'natuvchi."
              ),
              typed(
                "Jo'natma necha kilogramm?",
                ['3', 'три', 'три килогра́мма'],
                'три килогра́мма.',
                'Посы́лка — три килогра́мма.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: bitta kun, uchta oyna',
          minutes: 10,
          goal: 'life',
          body: `**1-oyna. Navbat.** «Кто после́дний?» — «Я за ва́ми». Yoningizdagi odam bilan 2 gap gaplashing: qancha kutyapti, navbat kattami.

**2-oyna. Pochta.** Jo'natma yuboring. Ikkala rolni o'ynang:

- kim uchun (для + …), qaysi shahar
- necha kilogramm, qancha turadi
- sana va imzo, kvitansiya

**3-oyna. Anketa.** Xodim so'raydi, siz **og'zaki** javob berasiz:

- «Фами́лия, и́мя?»
- «Да́та рожде́ния?» (o'ylab topilgan sana ham bo'ladi)
- «Гражда́нство?»
- «А́дрес?»
- «У вас есть ко́пия?» — yo'q ekan: «У меня́ нет…»

**Ovozga yozib oling.**

**O'zingizni baholang**, har biriga 1 ball: «нет» dan keyin shakl to'g'ri · sana -ое / -ого to'g'ri · son + so'z to'g'ri · kamida bitta savol berdim · 5 soniyadan uzoq to'xtamadim.`,
        },
        // ---------------------------------------------- Ish
        {
          type: 'words',
          title: "Missiya so'zlari: kadrlar bo'limi",
          minutes: 4,
          goal: 'work',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('отде́л ка́дров', "kadrlar bo'limi", { hint: 'addyel kadraf' }),
              word('оригина́л', 'asl nusxa', { hint: 'ariginal' }),
              word('дипло́м', 'diplom', { hint: 'diplom' }),
              word('медкни́жка', 'tibbiy daftarcha', { hint: 'mitknishka' }),
              word('ба́нковская ка́рта', 'bank kartasi', { hint: 'bankafskaya karta' }),
              word('до́лжность', 'lavozim', { hint: 'dolznast' }),
              word('о́пыт рабо́ты', 'ish tajribasi', { hint: 'opit raboti' }),
              word('Когда́ бу́дет гото́во?', "Qachon tayyor bo'ladi?", { hint: 'kagda budit gatova' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: 'Namuna: ishga hujjat topshiramiz',
          minutes: 4,
          goal: 'work',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: "Kadrlar bo'limi",
                lines: [
                  line(
                    'viktor',
                    'Здра́вствуйте! Ва́ши докуме́нты, пожа́луйста.',
                    'Assalomu alaykum! Hujjatlaringiz, iltimos.',
                    'Xodim'
                  ),
                  line(
                    'madina',
                    'Вот па́спорт, ко́пия па́спорта и дипло́м.',
                    'Mana pasport, pasport nusxasi va diplom.',
                    'Siz'
                  ),
                  line('viktor', 'А медкни́жка?', 'Tibbiy daftarcha-chi?', 'Xodim'),
                  line(
                    'madina',
                    'Медкни́жки ещё нет. До како́го числа́ срок?',
                    "Tibbiy daftarcha hali yo'q. Muddat qaysi sanagacha?",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'До пе́рвого ию́ня. Како́й у вас о́пыт рабо́ты?',
                    'Birinchi iyungacha. Ish tajribangiz qancha?',
                    'Xodim'
                  ),
                  line(
                    'madina',
                    'Три го́да. Я рабо́тала в магази́не.',
                    "Uch yil. Do'konda ishlaganman.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Отли́чно. Вот догово́р. Распиши́тесь здесь.',
                    "Zo'r. Mana shartnoma. Shu yerga imzo qo'ying.",
                    'Xodim'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: "Kadrlar bo'limida nima deysiz?",
          minutes: 3,
          goal: 'work',
          data: {
            questions: [
              pick(
                "Hujjat hali yo'q, muddatni bilmoqchisiz:",
                ['До како́го числа́ срок?', 'Ско́лько вам лет?', 'Кто после́дний?'],
                0,
                'До како́го числа́? — Qaysi sanagacha?'
              ),
              typed('О́пыт рабо́ты — пять … .', 'лет', '5 → лет.'),
              pick(
                "Shartnomani imzolashdan oldin eng to'g'ri gap:",
                ['Мо́жно прочита́ть догово́р?', 'Где расписа́ться? Бы́стро!', 'Я не чита́ю.'],
                0,
                "Avval o'qing: «Мо́жно прочита́ть догово́р?» — Shartnomani o'qisam bo'ladimi?"
              ),
              typed(
                'Muddat: iyunning nechanchisigacha?',
                ['15', 'пятна́дцатого', 'пятна́дцатого ию́ня'],
                'до пятна́дцатого ию́ня.',
                'Срок — до пятна́дцатого ию́ня.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: yangi ishga hujjatlar',
          minutes: 10,
          goal: 'work',
          body: `**1-qadam. Yozma anketa.** Daftarga to'ldiring:

- Фами́лия, и́мя
- Да́та рожде́ния
- Гражда́нство
- До́лжность
- О́пыт рабо́ты: … год / го́да / лет
- Да́та, по́дпись

**2-qadam. Suhbat.** Ikkala rolni ham o'ynang:

- xodim hujjatlarni birma-bir so'raydi
- bittasi yo'q: «… ещё нет. До како́го числа́ срок?»
- shartnomani o'qish uchun vaqt so'rang: «Мо́жно прочита́ть догово́р?»
- «Когда́ бу́дет гото́во?»

**3-qadam. Boshliqqa xabar yozing**, 3 gap: qaysi hujjat bor, qaysisi yo'q, qaysi sanada tayyor.

**4-qadam. Ovozga yozib oling.**

> Tushunmagan shartnomangizga hech qachon imzo qo'ymang. O'qishga vaqt so'rash — odobsizlik emas.

**O'zingizni baholang**, har biriga 1 ball: «нет» dan keyin shakl to'g'ri · sana to'g'ri · год / го́да / лет to'g'ri · muddatni so'radim · 5 soniyadan uzoq to'xtamadim.`,
        },
        {
          type: 'exercise',
          title: 'Hafta yakuni',
          minutes: 5,
          body: `**Bu hafta siz:**

- nima yo'qligini va narsa kimniki ekanini aytasiz;
- yosh, soat va kilogrammni to'g'ri sanaysiz;
- sana va tug'ilgan kunni aytasiz;
- anketa to'ldirasiz.

**Bitta shakl — to'rt vazifa:**

| Vazifa | Misol |
|---|---|
| yo'q | нет па́спорт**а** |
| -ning | па́спорт И́р**ы** |
| -dan, -siz, uchun | от ма́м**ы**, без са́хар**а** |
| 2, 3, 4 | два го́д**а** |

**Yozing (2 daqiqa):** «У меня́ нет…», «Мне … лет», «Мой день рожде́ния — …» — uchta gap.

**Keyingi hafta:** telefon jiringlayapti, resepshenda esa faqat Jasur. «Алло́! Слу́шаю вас!» Birinchi haqiqiy telefon suhbati va "kimga" kelishigi.`,
        },
      ],
    },
  ],
};
