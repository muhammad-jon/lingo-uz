import type { CourseContent } from '../../src/server/content/format';

import { line, pick, word, typed } from './helpers';

// ----------------------------------------------------------------------

const SELF_TEST =
  "O'zbekchasini o'qing → **ovoz chiqarib** ruschasini ayting → keyin javobni ochib, tinglang.";

export const week10: CourseContent['modules'][number] = {
  slug: 'h10-transport-va-yol',
  title: "10-hafta. Qayerga? Transport va yo'l",
  description:
    "55 so'z va ibora: «иду́» va «е́ду», avtobus, metro, taksi, yo'l so'rash, chipta. Butun shahar Barsikni qidiradi.",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'qayerga-ketyapsiz',
      title: '«Куда вы идёте?»',
      summary:
        "Barsik yo'q, jamoa qidiruvga chiqadi. «Qayerda» bilan «qayerga» farqini o'rganasiz: в магази́не — в магази́н.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 9-hafta',
          minutes: 5,
          data: {
            questions: [
              typed('Вчера́ Ле́на … до́ма. (быть)', 'была́', 'она́ → была́.'),
              typed('Мы … час. (ждать, kecha)', 'жда́ли', 'мы → -ли.'),
              pick('Я уста́л, … отдыха́ю.', ['поэ́тому', 'потому́ что'], 0, 'Natija → поэ́тому.'),
              pick('«наконе́ц» — bu…', ['nihoyat', "to'satdan", 'yana'], 0, 'наконе́ц — nihoyat.'),
              typed('Я … в семь. (встава́ть, hozir)', 'встаю́', 'я встаю́.'),
              pick(
                'Nimani eshitdingiz?',
                ['Что случи́лось?', 'Где он был?', 'Кто э́то был?'],
                0,
                "Nima bo'ldi?",
                'Что случи́лось?'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '46-epizod: «Кто куда идёт?»',
          minutes: 8,
          core: true,
          body: `Dushanba. Barsik ikkinchi kun yo'q. Jasur shahar xaritasini stolga yoydi.

**Yordamchi so'zlar** (yodlash shart emas): **план** — reja; **парк** — bog'; **ры́бная маши́на** — baliq mashinasi; **мо́жет быть** — balki.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Reja',
                lines: [
                  line('anna', 'Мой Ба́рсик! Где он?', 'Barsikim! Qayerda u?'),
                  line(
                    'jasur',
                    'Мы и́щем, А́нна Серге́евна! Вот план. Ди́ма, куда́ ты идёшь?',
                    'Qidiryapmiz, Anna Sergeyevna! Mana reja. Dima, sen qayerga borasan?'
                  ),
                  line(
                    'dima',
                    'Я иду́ на ры́нок. Там ры́ба!',
                    'Men bozorga boraman. U yerda baliq bor!'
                  ),
                  line(
                    'lena',
                    'А я иду́ в парк. Там Ба́рсик иногда́ гуля́ет.',
                    "Men bog'ga boraman. Barsik ba'zan o'sha yerda sayr qiladi."
                  ),
                  line(
                    'jasur',
                    'Хорошо́. А я иду́ на мост и в апте́ку.',
                    "Yaxshi. Men ko'prikka va dorixonaga boraman."
                  ),
                  line(
                    'dima',
                    'В апте́ку? Кот не идёт в апте́ку!',
                    'Dorixonagami? Mushuk dorixonaga bormaydi-ku!'
                  ),
                ],
              },
              {
                title: '2-sahna. Bozor',
                lines: [
                  line(
                    'dima',
                    'Здра́вствуйте! Мы и́щем кота́. Большо́й, бе́лый…',
                    'Assalomu alaykum! Mushuk qidiryapmiz. Katta, oq…'
                  ),
                  line(
                    'viktor',
                    'Кот? Вчера́ здесь была́ ры́бная маши́на. И там был кот!',
                    'Mushukmi? Kecha bu yerda baliq mashinasi bor edi. Ichida mushuk bor edi!',
                    'Sotuvchi erkak'
                  ),
                  line('dima', 'Что?! А где она́ сейча́с?', 'Nima?! Hozir u qayerda?'),
                  line(
                    'viktor',
                    'Не зна́ю. На маши́не был но́мер телефо́на. Вот он.',
                    'Bilmayman. Mashinada telefon raqami bor edi. Mana.',
                    'Sotuvchi erkak'
                  ),
                  line('dima', 'Спаси́бо! Я иду́ домо́й! Бы́стро!', 'Rahmat! Uyga ketyapman! Tez!'),
                ],
              },
            ],
            choice: pick(
              "Tanishingiz ko'chada: «Куда́ вы идёте?» Siz do'konga ketyapsiz:",
              ['Я в магази́не.', 'Я иду́ в магази́н.', 'Я из магази́на.'],
              1,
              '«Куда́?» — qayerga? → в магази́н.'
            ),
            after:
              "Birinchi iz topildi: baliq mashinasi! Jasur raqamga qo'ng'iroq qildi. Javob: «Рыбный магазин, станция Чорсу». Ertaga metroga tushamiz.",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: piyoda yo'l",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('идти́', 'bormoq, ketmoq (piyoda)', { hint: 'itti', example: 'Я иду́ в банк.' }),
              word('иска́ть', 'qidirmoq', { hint: 'iskat', example: 'Я ищу́ ключ.' }),
              word('куда́', 'qayerga', { hint: 'kuda', example: 'Куда́ ты идёшь?' }),
              word('домо́й', 'uyga', { hint: 'damoy', example: 'Мы идём домо́й.' }),
              word('туда́', "u yerga, o'sha yoqqa", { hint: 'tuda', example: 'Я иду́ туда́.' }),
              word('пешко́м', 'piyoda', { hint: 'pishkom', example: 'Я иду́ пешко́м.' }),
              word('доро́га', "yo'l", {
                hint: 'daroga',
                example: 'Э́то дли́нная доро́га? (дли́нный — uzun)',
              }),
              word('мост', "ko'prik", { hint: 'most', example: 'Мост ря́дом.' }),
              word('перекрёсток', 'chorraha', {
                hint: 'pirikryostak',
                example: 'Там большо́й перекрёсток.',
              }),
              word('светофо́р', 'svetofor', {
                hint: 'svitafor',
                example: 'На светофо́ре кра́сный свет.',
              }),
              word('у́гол', 'burchak', { hint: 'ugal', example: 'Магази́н на углу́. (burchakda)' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Где? va Куда́?: qayerda — qayerga',
          minutes: 7,
          body: `**Идти́** — piyoda, bir tomonga, **hozir**:

| | | | |
|---|---|---|---|
| я | ид**у́** | мы | ид**ём** |
| ты | ид**ёшь** | вы | ид**ёте** |
| он | ид**ёт** | они́ | ид**у́т** |

**"-da" va "-ga".** Old qo'shimcha bir xil (в / на), oxiri boshqa:

| Где? (qayer**da**) | Куда́? (qayer**ga**) |
|---|---|
| я в магази́н**е** | я иду́ в магази́н |
| я на рабо́т**е** | я иду́ на рабо́т**у** |
| я в апте́к**е** | я иду́ в апте́к**у** |
| я в кафе́ | я иду́ в кафе́ |

«Куда́?» shakli sizga tanish: bu 7-haftadagi "-ni" (ры́б**у**, хлеб). Yangi qo'shimcha yodlash shart emas!

**Uch juft so'z:**

- до́ма (uyda) — **домо́й** (uyga)
- там (u yerda) — **туда́** (u yerga)
- здесь (bu yerda) — **сюда́** (bu yerga)

> O'zbekchada "-da / -ga" ni almashtirish qo'pol xato bo'lib eshitiladi. Ruschada ham shunday: «Я иду́ в магази́н**е**» — "do'konning ichida yuribman".`,
          data: {
            hide: 'ru',
            words: [
              word('Куда́ вы идёте?', 'Qayerga ketyapsiz?'),
              word('Я иду́ на рабо́ту.', 'Ishga ketyapman.'),
              word('Мы идём в больни́цу.', 'Kasalxonaga ketyapmiz.'),
              word('Она́ идёт домо́й.', 'U uyga ketyapti.'),
              word('Де́ти иду́т в шко́лу.', 'Bolalar maktabga ketyapti.'),
              word('Иди́те сюда́!', 'Bu yoqqa keling!'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Qayerdami yoki qayergami?',
          minutes: 5,
          data: {
            questions: [
              pick('Я иду́ в … .', ['апте́ке', 'апте́ку', 'апте́ка'], 1, 'куда́? → апте́ку.'),
              pick('Я сейча́с в … .', ['банк', 'ба́нке', 'ба́нку'], 1, 'где? → в ба́нке.'),
              typed('Он … на ры́нок. (идти́)', 'идёт', 'он идёт.'),
              typed('Мы идём на … . (рабо́та)', 'рабо́ту', 'куда́? → -у.'),
              pick('Я уста́л и иду́ … .', ['до́ма', 'домо́й', 'дом'], 1, 'uyga → домо́й.'),
              pick('… вы живёте?', ['Где', 'Куда́'], 0, "жить → где? Harakat yo'q."),
            ],
          },
        },
        {
          type: 'words',
          title: 'Talaffuz: л va ль',
          minutes: 4,
          body: `Bitta belgi — ikki xil so'z:

- **у́гол** — burchak: «л» qattiq, til orqasi pastda, "ow" ga yaqin.
- **у́голь** — ko'mir: «ль» yumshoq, til o'rtasi tanglayda.

**Идти́** — "itti": «д» eshitilmaydi, «т» cho'ziladi.`,
          data: {
            words: [
              word('у́гол', 'burchak: qattiq «л»'),
              word('у́голь', "ko'mir: yumshoq «ль»"),
              word('стол, был, шко́ла', 'qattiq «л»'),
              word('соль, учи́тель, то́лько', 'yumshoq «ль»'),
              word('идти́', '"itti" — bormoq'),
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
              word('Я иду́ пешко́м.', 'Piyoda ketyapman.'),
              word('Что вы и́щете?', 'Nima qidiryapsiz?'),
              word('Я ищу́ апте́ку.', 'Dorixona qidiryapman.'),
              word('Банк на углу́.', 'Bank burchakda.'),
              word('Ты идёшь домо́й?', 'Uyga ketyapsanmi?'),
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
              typed('Куда́ ты … ? (идти́)', 'идёшь', 'ты идёшь.'),
              pick('«иска́ть» — bu…', ['topmoq', 'qidirmoq', "yo'qotmoq"], 1, 'иска́ть — qidirmoq.'),
              typed('Ле́на идёт в … . (шко́ла)', 'шко́лу', 'куда́? → -у.'),
              pick(
                'Nimani eshitdingiz?',
                ['Мы идём домо́й.', 'Мы живём до́ма.', 'Они́ иду́т домо́й.'],
                0,
                'Uyga ketyapmiz.',
                'Мы идём домо́й.'
              ),
              pick(
                '«перекрёсток» — bu…',
                ['chorraha', "ko'prik", 'burchak'],
                0,
                'перекрёсток — chorraha.'
              ),
              pick('Я … в магази́не.', ['иду́', 'рабо́таю'], 1, "в магази́не — qayerda? Harakat yo'q."),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: qayerga ketayotganimni aytaman; «где» va «куда́» ni farqlayman.

**Ertaga:** «Осторожно, двери закрываются!» Jasur metroga tushadi. Lekin noto'g'ri tomonga.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'transportda',
      title: 'Avtobus, metro, taksi',
      summary:
        "Piyoda emas, transportda: «е́ду на авто́бусе». Metro va avtobus e'lonlarini eshitib tushunasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Я … на рабо́ту. (идти́)', 'иду́', 'я иду́.'),
              pick('«туда́» — bu…', ['u yerda', 'u yerga', 'bu yerda'], 1, 'туда́ — u yerga.'),
              typed('Мы идём в … . (больни́ца)', 'больни́цу', 'куда́? → -у.'),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['18', 'восемна́дцать'],
                'восемна́дцать — 18.',
                'восемна́дцать'
              ),
              pick(
                '«остано́вка» — bu…',
                ['bekat', 'vokzal', 'chorraha'],
                0,
                'остано́вка — bekat (5-hafta).'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Куда́ вы идёте?', 'Где вы живёте?', 'Что вы и́щете?'],
                0,
                'Qayerga ketyapsiz?',
                'Куда́ вы идёте?'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: transport",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('е́хать', 'bormoq, ketmoq (transportda)', {
                hint: 'yexat',
                example: 'Я е́ду в центр.',
              }),
              word('авто́бус', 'avtobus', { hint: 'aftobus', example: 'Я е́ду на авто́бусе.' }),
              word('маршру́тка', 'marshrutka', {
                hint: 'marshrutka',
                example: 'Маршру́тка но́мер пять.',
              }),
              word('по́езд', 'poyezd', { hint: 'poyist', example: 'По́езд в Самарка́нд.' }),
              word('самолёт', 'samolyot', { hint: 'samalyot', example: 'Самолёт в де́сять часо́в.' }),
              word('биле́т', 'chipta', { hint: 'bilyet', example: 'Где ваш биле́т?' }),
              word('переса́дка', "boshqa transportga o'tish", {
                hint: 'pirisatka',
                example: 'Здесь переса́дка.',
              }),
              word('пассажи́р', "yo'lovchi", { hint: 'passajir', example: 'Я пассажи́р.' }),
              word('прое́зд', "yo'l haqi, yurish", {
                hint: 'prayest',
                example: 'Ско́лько сто́ит прое́зд?',
              }),
              word('сле́дующий', 'keyingi', {
                hint: 'slyeduyushiy',
                example: 'сле́дующая остано́вка',
              }),
              word('выходи́ть', 'chiqmoq, tushmoq', { hint: 'vixadit', example: 'Вы выхо́дите?' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '47-epizod: «Вы выходите?»',
          minutes: 8,
          core: true,
          body: `Metro. Jasur «Чорсу» bekatiga ketyapti. Barsik u yerda bo'lishi mumkin!

**Yordamchi so'zlar** (yodlash shart emas): **две́ри** — eshiklar; **ли́ния** — liniya; **сторона́** — tomon; **закрыва́ются** — yopilmoqda.

E'lonlar o'quv namunasi: haqiqiy metroda matn va til boshqacha bo'lishi mumkin.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Vagon',
                lines: [
                  line(
                    'nilufar',
                    'Осторо́жно, две́ри закрыва́ются! Сле́дующая ста́нция — Чиланза́р.',
                    "Ehtiyot bo'ling, eshiklar yopilmoqda! Keyingi bekat — Chilonzor.",
                    "E'lon"
                  ),
                  line(
                    'olga',
                    'Молодо́й челове́к, вы выхо́дите?',
                    'Yigit, tushyapsizmi?',
                    "Yo'lovchi ayol"
                  ),
                  line(
                    'jasur',
                    'Нет, я е́ду на ста́нцию Чорсу́.',
                    "Yo'q, men Chorsu bekatiga ketyapman."
                  ),
                  line(
                    'olga',
                    'Чорсу́? Но по́езд е́дет не туда́!',
                    'Chorsugami? Lekin poyezd u yoqqa ketmayapti-ku!',
                    "Yo'lovchi ayol"
                  ),
                  line('jasur', 'Как не туда́?!', 'Qanaqasiga u yoqqa emas?!'),
                  line(
                    'olga',
                    'Чорсу́ — э́то друга́я ли́ния. Вам нужна́ переса́дка.',
                    'Chorsu — bu boshqa liniya. Sizga liniya almashtirish kerak.',
                    "Yo'lovchi ayol"
                  ),
                ],
              },
              {
                title: "2-sahna. Baliq do'koni",
                lines: [
                  line(
                    'nilufar',
                    'Ста́нция Чорсу́. Уважа́емые пассажи́ры, не забыва́йте ва́ши ве́щи!',
                    "Chorsu bekati. Hurmatli yo'lovchilar, narsalaringizni unutmang!",
                    "E'lon"
                  ),
                  line(
                    'jasur',
                    'Здра́вствуйте! Где ва́ша больша́я маши́на? Там мой кот!',
                    'Assalomu alaykum! Katta mashinangiz qayerda? Ichida mushugim bor!'
                  ),
                  line(
                    'viktor',
                    'Маши́на? Её нет. Она́ е́дет на склад.',
                    "Mashinami? U yo'q. Omborga ketyapti.",
                    'Baliq sotuvchi'
                  ),
                  line('jasur', 'Где склад? Я е́ду туда́!', 'Ombor qayerda? Men u yoqqa ketyapman!'),
                  line(
                    'viktor',
                    'На авто́бусе. Но́мер восемна́дцать.',
                    "Avtobusda. O'n sakkizinchi.",
                    'Baliq sotuvchi'
                  ),
                ],
              },
            ],
            choice: pick(
              "Avtobusda odam ko'p, sizga tushish kerak. Oldingizdagi odamga:",
              ['Вы выхо́дите?', 'Вы пассажи́р?', 'Где биле́т?'],
              0,
              "«Вы выхо́дите?» — «Tushasizmi?» Yo'l so'rashning eng odobli usuli."
            ),
            after:
              'Jasur 18-avtobusni 40 daqiqa kutdi. Omborda esa faqat qorovul va kuchli baliq hidi bor edi. «Машина? Она каждый день ездит…» — dedi qorovul. Qayerga? Ertaga bilamiz.',
          },
        },
        {
          type: 'grammar',
          title: 'Е́хать: «я е́ду на авто́бусе»',
          minutes: 6,
          body: `**Oyoq bilanmi yoki g'ildirak bilanmi?** O'zbekchada ikkalasi "ketyapman", ruschada **ikki xil fe'l**:

| Piyoda | Transportda |
|---|---|
| я **иду́** | я **е́ду** |
| ты идёшь | ты е́дешь |
| он идёт | он е́дет |
| мы идём | мы е́дем |
| вы идёте | вы е́дете |
| они́ иду́т | они́ е́дут |

**Nimada? — на + -е:** на авто́бус**е**, на маши́н**е**, на по́езд**е**, на маршру́тк**е**. O'zgarmaydi: **на метро́, на такси́**.

**Bitta gapda ikkalasi:** Я е́ду **на рабо́ту** (qayerga?) **на авто́бусе** (nimada?).

> Boshqa shaharga — doim **е́ду**: «Я е́ду в Самарка́нд». «Я иду́ в Самарка́нд» desangiz, piyoda ketayotgan bo'lasiz!

Avtobus va poyezdning o'zi haqida ikkalasi ham uchraydi: «Авто́бус **идёт** в центр».`,
          data: {
            hide: 'ru',
            words: [
              word('Я е́ду на метро́.', 'Metroda ketyapman.'),
              word('Куда́ вы е́дете?', 'Qayerga ketyapsiz? (transportda)'),
              word('Мы е́дем в аэропо́рт на такси́.', 'Aeroportga taksida ketyapmiz.'),
              word('Он е́дет на рабо́ту на маши́не.', 'U ishga mashinada ketyapti.'),
              word('Они́ е́дут в Бухару́ на по́езде.', 'Ular Buxoroga poyezdda ketishyapti.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: "Tinglang: e'lonlar",
          minutes: 6,
          body: "Metro, avtobus va vokzaldasiz. Har e'lonni ko'pi bilan ikki marta tinglang.",
          data: {
            questions: [
              pick(
                'Keyingi bekat qaysi?',
                ['Shifoxona', 'Universitet', 'Vokzal'],
                1,
                'Сле́дующая остано́вка — университе́т.',
                'Сле́дующая остано́вка — университе́т.'
              ),
              typed(
                'Avtobus raqami?',
                ['15', 'пятна́дцать'],
                'Авто́бус но́мер пятна́дцать.',
                'Авто́бус но́мер пятна́дцать.'
              ),
              pick(
                'Nima qilish kerak?',
                ["Eshikdan ehtiyot bo'lish", 'Chipta olish', 'Tushish'],
                0,
                'Осторо́жно, две́ри закрыва́ются!',
                'Осторо́жно, две́ри закрыва́ются!'
              ),
              typed(
                'Poyezd soat nechada?',
                ['8:40', '08:40', '8.40', '8 40', 'во́семь со́рок'],
                'По́езд в Самарка́нд — во́семь со́рок.',
                'По́езд в Самарка́нд — во́семь со́рок.'
              ),
              pick(
                'Bu bekatda nima bor?',
                ["Boshqa liniyaga o'tish", 'Kafe', "Ta'mir"],
                0,
                'Ста́нция Пахтако́р. Переса́дка.',
                'Ста́нция Пахтако́р. Переса́дка.'
              ),
              typed(
                "Yo'l haqi qancha?",
                ['3000', '3 000', 'три ты́сячи'],
                'Прое́зд — три ты́сячи.',
                'Прое́зд — три ты́сячи.'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Иду́ yoki е́ду?',
          minutes: 4,
          data: {
            questions: [
              pick('Я … на авто́бусе.', ['иду́', 'е́ду'], 1, 'Transport → е́ду.'),
              pick('Мы … пешко́м.', ['идём', 'е́дем'], 0, 'Piyoda → идём.'),
              typed('Вы … в Москву́? (е́хать)', 'е́дете', 'вы е́дете.'),
              typed('Он е́дет на … . (маши́на)', 'маши́не', 'nimada? → на + -е.'),
              pick('Я е́ду на … .', ['метре́', 'метро́', 'метру́'], 1, "метро́ o'zgarmaydi."),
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
              word('Извини́те, вы выхо́дите?', 'Kechirasiz, tushasizmi?'),
              word('Э́то авто́бус в центр?', 'Bu markazga boradigan avtobusmi?'),
              word('Кака́я сле́дующая остано́вка?', 'Keyingi bekat qaysi?'),
              word('Ско́лько сто́ит биле́т?', 'Chipta qancha turadi?'),
              word('Я е́ду домо́й на такси́.', 'Uyga taksida ketyapman.'),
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
              typed('Я … в Самарка́нд. (е́хать)', 'е́ду', 'я е́ду.'),
              pick(
                '«прое́зд» — bu…',
                ["yo'l haqi", 'poyezd', 'chorraha'],
                0,
                "прое́зд — yo'l haqi, по́езд — poyezd!"
              ),
              typed('Мы е́дем на … . (авто́бус)', 'авто́бусе', 'nimada? → -е.'),
              pick(
                'Nimani eshitdingiz?',
                [
                  'Сле́дующая остано́вка — ры́нок.',
                  'Сле́дующая ста́нция — вокза́л.',
                  'Остано́вка далеко́.',
                ],
                0,
                'Keyingi bekat — bozor.',
                'Сле́дующая остано́вка — ры́нок.'
              ),
              pick(
                '«самолёт» — bu…',
                ['samolyot', 'poyezd', 'marshrutka'],
                0,
                'самолёт — samolyot.'
              ),
              pick(
                '"Boshqa liniyaga o\'tish"',
                ['переса́дка', 'переры́в', 'пассажи́р'],
                0,
                'переса́дка.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: «иду́» va «е́ду» ni adashtirmayman; nimada ketayotganimni aytaman; e'londan bekat va vaqtni ushlab olaman.

**Ertaga:** baliq mashinasi har dushanba uzoq shaharga boradi. Bugun esa… dushanba!`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'borib-keldim',
      title: '«Я ходил в банк»: borib keldim',
      summary:
        "Иду́ — hozir ketyapman. Хожу́ — doim boraman. Ходи́л — borib keldim. Farqini o'zingiz topasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Они́ … на по́езде. (е́хать)', 'е́дут', 'они́ е́дут.'),
              pick('Я … пешко́м.', ['е́ду', 'иду́'], 1, 'Piyoda → иду́.'),
              pick(
                '«сле́дующий» — bu…',
                ['oldingi', 'keyingi', 'oxirgi'],
                1,
                'сле́дующий — keyingi.'
              ),
              typed('Она́ е́дет на … . (маршру́тка)', 'маршру́тке', 'nimada? → -е.'),
              typed('Вчера́ мы … в кафе́. (быть)', 'бы́ли', 'мы → бы́ли.'),
              pick(
                'Nimani eshitdingiz?',
                ['Вы выхо́дите?', 'Вы хоти́те?', 'Вы слы́шите?'],
                0,
                'Tushasizmi?',
                'Вы выхо́дите?'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: "O'zingiz toping: иду́ va хожу́",
          minutes: 5,
          body: `Ikkala qatorni solishtiring:

- **Сейча́с** я **иду́** в шко́лу. — **Ка́ждый день** я **хожу́** в шко́лу.
- **Сейча́с** я **е́ду** на рабо́ту. — **Всегда́** я **е́зжу** на рабо́ту на метро́.
- **Вчера́** я **ходи́л** в банк. **Сейча́с** я до́ма.`,
          data: {
            questions: [
              pick(
                '«Иду́» qachon ishlatiladi?',
                ['Hozir, bir tomonga', 'Har kuni', "O'tgan yili"],
                0,
                "Hozir yo'ldaman."
              ),
              pick(
                '«Хожу́»-chi?',
                ['Hozir', 'Odat, qayta-qayta', 'Ertaga'],
                1,
                'Ка́ждый день, всегда́, иногда́.'
              ),
              pick(
                '«Я ходи́л в банк». U hozir bankdami?',
                ['Ha', "Yo'q, borib kelgan"],
                1,
                'ходи́л = bordi va qaytdi.'
              ),
              pick('Я ча́сто … на ры́нок.', ['иду́', 'хожу́'], 1, 'Odat → хожу́.'),
              pick('Смотри́! Ди́ма … сюда́!', ['идёт', 'хо́дит'], 0, "Hozir, ko'z oldingizda → идёт."),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Ходи́ть va е́здить: odat va "borib keldim"',
          minutes: 7,
          core: true,
          body: `| | Hozir, bir tomonga → | Odat yoki borib kelish ⇄ |
|---|---|---|
| **Piyoda** | идти́: я **иду́** | ходи́ть: я **хожу́** |
| **Transportda** | е́хать: я **е́ду** | е́здить: я **е́зжу** |

| Kim | ходи́ть | е́здить |
|---|---|---|
| я | хо**жу́** | е́з**жу** |
| ты | хо́дишь | е́здишь |
| он | хо́дит | е́здит |
| мы | хо́дим | е́здим |
| вы | хо́дите | е́здите |
| они́ | хо́дят | е́здят |

Faqat «я» da **д → ж**.

**"Bordim" = borib keldim:** Вчера́ я **ходи́л** в банк. Ле́том она́ **е́здила** в Москву́. Bu «я **был** в ба́нке» bilan bir xil ma'no.

Ikkalasida ham **куда́?** savoli: ходи́л **в банк**, lekin был **в ба́нке**!

**Yordamchi so'zlar:** ка́ждый день, ча́сто, ре́дко, обы́чно, никогда́ → **хожу́, е́зжу**. Сейча́с → **иду́, е́ду**.

> «Никогда́» yonida yana **не** kerak: «Я **никогда́ не** е́зжу на такси́». O'zbekchada ham shunday: "hech qachon … **ma**yman".`,
          data: {
            hide: 'ru',
            words: [
              word('Я ка́ждый день хожу́ на рабо́ту пешко́м.', 'Har kuni ishga piyoda boraman.'),
              word('Вчера́ я ходи́л в банк.', 'Kecha bankka borib keldim. (erkak)'),
              word('Она́ е́здила в Самарка́нд.', 'U Samarqandga borib keldi.'),
              word('Я никогда́ не е́зжу на такси́.', 'Hech qachon taksida yurmayman.'),
              word('Вы ча́сто хо́дите в кино́?', 'Kinoga tez-tez borasizmi?'),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: qanchalik tez-tez?",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('ходи́ть', 'borib turmoq (piyoda)', { hint: 'xadit', example: 'Я хожу́ в парк.' }),
              word('е́здить', 'borib turmoq (transportda)', {
                hint: 'yezdit',
                example: 'Я е́зжу на метро́.',
              }),
              word('ча́сто', 'tez-tez', { hint: 'chasta', example: 'Я ча́сто хожу́ пешко́м.' }),
              word('ре́дко', 'kamdan-kam', { hint: 'ryetka', example: 'Он ре́дко отдыха́ет.' }),
              word('обы́чно', 'odatda', { hint: 'abichna', example: 'Обы́чно я встаю́ в шесть.' }),
              word('никогда́', 'hech qachon', {
                hint: 'nikagda',
                example: 'Я никогда́ не опа́здываю.',
              }),
              word('раз', 'marta', { hint: 'ras', example: 'Я был там оди́н раз.' }),
              word('обра́тно', 'orqaga, qaytishda', {
                hint: 'abratna',
                example: 'Биле́т туда́ и обра́тно.',
              }),
              word('прогу́лка', 'sayr', { hint: 'pragulka', example: 'Прогу́лка была́ прекра́сная.' }),
              word('в го́сти', 'mehmonga', { hint: 'v gosti', example: 'Мы идём в го́сти.' }),
              word('по доро́ге', "yo'l-yo'lakay", {
                hint: 'pa darogi',
                example: 'По доро́ге я купи́л хлеб.',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '48-epizod: «Каждый понедельник»',
          minutes: 7,
          body: `Kechqurun. Hamma charchab qaytdi. Kim qayerga borib keldi?

**Yordamchi so'zlar** (yodlash shart emas): **сто́рож** — qorovul; **сейча́с же** — hoziroq.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Hisobot',
                lines: [
                  line('anna', 'Ну что? Где вы бы́ли?', "Xo'sh? Qayerlarda bo'ldingiz?"),
                  line(
                    'lena',
                    'Я ходи́ла в парк два ра́за. Кота́ нет.',
                    "Bog'ga ikki marta borib keldim. Mushuk yo'q."
                  ),
                  line(
                    'dima',
                    'А я ходи́л на ры́нок, в банк и в кафе́.',
                    'Men esa bozorga, bankka va kafega bordim.'
                  ),
                  line(
                    'lena',
                    'В кафе́?! Кот не хо́дит в кафе́!',
                    'Kafega?! Mushuk kafega bormaydi-ku!'
                  ),
                  line('dima', 'По доро́ге! Я то́же хочу́ есть!', "Yo'l-yo'lakay! Men ham ochman-ku!"),
                ],
              },
              {
                title: '2-sahna. Jasurning xabari',
                lines: [
                  line(
                    'jasur',
                    'Я е́здил на склад. Там был сто́рож.',
                    'Men omborga borib keldim. U yerda qorovul bor edi.'
                  ),
                  line(
                    'jasur',
                    'Он говори́т: маши́на обы́чно е́здит в Самарка́нд. Ка́ждый понеде́льник!',
                    'U aytdi: mashina odatda Samarqandga boradi. Har dushanba!'
                  ),
                  line('anna', 'А како́й сего́дня день?', 'Bugun qaysi kun?'),
                  line('lena', 'Понеде́льник…', 'Dushanba…'),
                  line(
                    'anna',
                    'Мой Ба́рсик е́дет в Самарка́нд?!',
                    'Barsikim Samarqandga ketyaptimi?!'
                  ),
                  line('jasur', 'Я то́же е́ду! За́втра у́тром!', 'Men ham boraman! Ertaga ertalab!'),
                ],
              },
            ],
            choice: pick(
              'Hamkasbingiz: «Вы ча́сто е́здите в центр?» Siz kamdan-kam borasiz:',
              ['Нет, ре́дко.', 'Да, сейча́с е́ду.', 'Я был там вчера́.'],
              0,
              'ре́дко — kamdan-kam.'
            ),
            after:
              "Barsik — Samarqand yo'lida! Jasur ertalabki poyezdga chipta olmoqchi. Lekin avval vokzalga yetib borish kerak. U yangi yo'ldan yurdi… va adashdi.",
          },
        },
        {
          type: 'quiz',
          title: 'Hozirmi yoki doimmi?',
          minutes: 5,
          data: {
            questions: [
              typed('Я ча́сто … в кино́. (ходи́ть)', 'хожу́', 'я хожу́.'),
              typed('Ка́ждый день он … на метро́. (е́здить)', 'е́здит', 'он е́здит.'),
              pick('Алло́! Я сейча́с … домо́й.', ['хожу́', 'иду́'], 1, 'Hozir → иду́.'),
              typed('Вчера́ Ле́на … в парк. (ходи́ть)', 'ходи́ла', 'она́ → -ла.'),
              pick('Мы бы́ли в … .', ['теа́тр', 'теа́тре'], 1, 'были — где? → в теа́тре.'),
              pick('Мы ходи́ли в … .', ['теа́тр', 'теа́тре'], 0, 'ходи́ли — куда́? → в теа́тр.'),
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
              word('Обы́чно я е́зжу на авто́бусе.', 'Odatda avtobusda yuraman.'),
              word('Я хожу́ на ры́нок раз в неде́лю.', 'Haftada bir marta bozorga boraman.'),
              word('В воскресе́нье мы ходи́ли в го́сти.', 'Yakshanba kuni mehmonga bordik.'),
              word('Биле́т туда́ и обра́тно, пожа́луйста.', 'Borish-qaytish chiptasi, iltimos.'),
              word('Я никогда́ не́ был в Москве́.', "Moskvada hech qachon bo'lmaganman. (erkak)"),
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
              pick('«ре́дко» ning aksi:', ['ча́сто', 'обы́чно', 'никогда́'], 0, 'ча́сто — tez-tez.'),
              typed('Я обы́чно … на рабо́ту на маши́не. (е́здить)', 'е́зжу', 'я е́зжу: д → ж.'),
              pick(
                '«Он ходи́л в апте́ку» — bu…',
                ['Ketyapti', 'Borib kelgan', 'Boradi'],
                1,
                'ходи́л — borib keldi.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Я хожу́ пешко́м.', 'Я иду́ пешко́м.', 'Он хо́дит пешко́м.'],
                0,
                'Piyoda yuraman.',
                'Я хожу́ пешко́м.'
              ),
              pick('Я никогда́ … мя́со.', ['ем', 'не ем'], 1, 'никогда́ + не.'),
              pick('«обра́тно» — bu…', ['orqaga', "to'g'riga", 'yana'], 0, 'обра́тно — orqaga.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: hozir ketayotganim va doim borishimni ajrataman; qayerga borib kelganimni aytaman.

**Ertaga:** «Как пройти к вокзалу?» Jasur adashadi, siz esa xaritani o'qiysiz.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'yol-sorash',
      title: '«Как пройти к метро?»',
      summary:
        "Yo'l so'raysiz va ko'rsatmani tushunasiz: to'g'riga, chapga, o'ngga. Oxirida mehmonga yo'l yozib berasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Ка́ждый день я … в шко́лу. (ходи́ть)', 'хожу́', 'я хожу́.'),
              pick('Сейча́с он … в банк.', ['идёт', 'хо́дит'], 0, 'Hozir → идёт.'),
              pick(
                '«сле́ва» — bu…',
                ["o'ngda", 'chapda', "to'g'rida"],
                1,
                'сле́ва — chapda (5-hafta).'
              ),
              pick('«у́гол» — bu…', ['burchak', "ko'mir", "yo'l"], 0, 'у́гол — burchak.'),
              typed('Она́ … в Москву́. (е́здить, kecha)', 'е́здила', 'она́ → -ла.'),
              pick(
                'Nimani eshitdingiz?',
                ['Остано́вка ря́дом.', 'Остано́вка далеко́.', 'Остано́вка напро́тив.'],
                2,
                'Bekat qarshida.',
                'Остано́вка напро́тив.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: yo'l ko'rsatish",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('пря́мо', "to'g'riga", { hint: 'pryama', example: 'Иди́те пря́мо.' }),
              word('нале́во', 'chapga', {
                hint: 'nalyeva',
                example: 'сле́ва — chapda, нале́во — chapga',
              }),
              word('напра́во', "o'ngga", {
                hint: 'naprava',
                example: "спра́ва — o'ngda, напра́во — o'ngga",
              }),
              word('да́льше', 'keyin, nariroq', { hint: 'dalshe', example: 'А да́льше?' }),
              word('Поверни́те!', 'Buriling!', { hint: 'pavirniti', example: 'Поверни́те нале́во.' }),
              word('Перейди́те!', "Kesib o'ting!", {
                hint: 'piriyditi',
                example: 'Перейди́те доро́гу.',
              }),
              word('пройти́', "o'tib bormoq (piyoda)", {
                hint: 'prayti',
                example: 'Как пройти́ в центр?',
              }),
              word('дое́хать', 'yetib bormoq (transportda)', {
                hint: 'dayexat',
                example: 'Как дое́хать в аэропо́рт?',
              }),
              word('че́рез', "…dan keyin, …dan o'tib", {
                hint: 'cheris',
                example: 'че́рез мост; че́рез пять мину́т',
              }),
              word('о́коло', 'yonida, atrofida', { hint: 'okala', example: 'о́коло метро́' }),
              word('заблуди́лся', 'adashib qoldi (она́ заблуди́лась)', {
                hint: 'zabludilsa',
                example: 'Извини́те, я заблуди́лся!',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '49-epizod: «Я заблудился!»',
          minutes: 8,
          core: true,
          body: `Seshanba, 6:30. Poyezd 8:00 da. Jasur piyoda chiqdi: telefonining quvvati tugagan, xarita yo'q.

**Yordamchi so'zlar** (yodlash shart emas): **к вокза́лу** — vokzalga (tayyor shakl); **во-он там** — ana u yoqda; **успе́ю** — ulguraman.`,
          data: {
            scenes: [
              {
                title: "1-sahna. Notanish ko'cha",
                lines: [
                  line(
                    'jasur',
                    'Извини́те, я заблуди́лся! Как пройти́ к вокза́лу?',
                    'Kechirasiz, adashib qoldim! Vokzalga qanday boraman?'
                  ),
                  line(
                    'anna',
                    'К вокза́лу? Э́то далеко́. Пешко́м — со́рок мину́т.',
                    'Vokzalgami? Bu uzoq. Piyoda — qirq daqiqa.',
                    "O'tkinchi ayol"
                  ),
                  line('jasur', 'А как дое́хать?', 'Transportda qanday boriladi?'),
                  line(
                    'anna',
                    'Иди́те пря́мо. На светофо́ре поверни́те нале́во.',
                    "To'g'riga yuring. Svetoforda chapga buriling.",
                    "O'tkinchi ayol"
                  ),
                  line(
                    'jasur',
                    'Пря́мо, пото́м нале́во. А да́льше?',
                    "To'g'riga, keyin chapga. Undan keyin-chi?"
                  ),
                  line(
                    'anna',
                    'Перейди́те доро́гу. Там остано́вка. Авто́бус но́мер оди́ннадцать.',
                    "Yo'lni kesib o'ting. U yerda bekat. O'n birinchi avtobus.",
                    "O'tkinchi ayol"
                  ),
                ],
              },
              {
                title: '2-sahna. Bekat… qayerda?',
                lines: [
                  line(
                    'jasur',
                    'Пря́мо… светофо́р… напра́во… Ой! Где остано́вка?',
                    "To'g'riga… svetofor… o'ngga… Voy! Bekat qayerda?"
                  ),
                  line(
                    'viktor',
                    'Остано́вка? Она́ там, нале́во! О́коло апте́ки.',
                    'Bekatmi? U ana u yoqda, chapda! Dorixona yonida.',
                    "O'tkinchi erkak"
                  ),
                  line(
                    'jasur',
                    'Нале́во! Коне́чно, нале́во! Спаси́бо!',
                    'Chapga! Albatta, chapga! Rahmat!'
                  ),
                  line('viktor', 'А куда́ вы е́дете?', 'Qayerga ketyapsiz?', "O'tkinchi erkak"),
                  line('jasur', 'В Самарка́нд! Я ищу́ кота́!', 'Samarqandga! Mushuk qidiryapman!'),
                  line(
                    'viktor',
                    'Кота́?.. В Самарка́нде?..',
                    'Mushukmi?.. Samarqanddami?..',
                    "O'tkinchi erkak"
                  ),
                ],
              },
            ],
            choice: pick(
              "Sizdan so'rashdi: «Как пройти́ в апте́ку?» U to'g'rida, keyin o'ngda:",
              ['Иди́те пря́мо, пото́м напра́во.', 'Апте́ка напро́тив.', 'Иди́те нале́во.'],
              0,
              "пря́мо — to'g'riga, напра́во — o'ngga."
            ),
            after:
              "Jasur chap bilan o'ngni adashtirib, 20 daqiqa yo'qotdi. Avtobus ketib qoldi. Soat 7:25. Bitta yo'l qoldi: taksi!",
          },
        },
        {
          type: 'grammar',
          title: "Yo'l so'rash: uchta tayyor qolip",
          minutes: 6,
          body: `| Savol | Qachon |
|---|---|
| **Как пройти́** в центр? | piyoda |
| **Как дое́хать** в аэропо́рт? | transportda |
| **Где нахо́дится** банк? | faqat joyi kerak |

**«К» bilan ham so'raladi** (tayyor iboralar, qoidasi 12-haftada): Как пройти́ **к метро́**? **к вокза́лу**? **к ры́нку**? **к остано́вке**?

**Ko'rsatma har doim bir xil tuziladi:**

1. **Иди́те** пря́мо. — Yuring.
2. **Поверни́те** нале́во / напра́во. — Buriling.
3. **Перейди́те** доро́гу / че́рез мост. — O'ting.
4. Э́то **сле́ва / спра́ва / напро́тив / на углу́**.

**-da / -ga juftlari:**

| Qayer**da**? | Qayer**ga**? |
|---|---|
| сле́ва | **нале́во** |
| спра́ва | **напра́во** |

**Maslahat:** javobni qaytarib ayting: «Пря́мо, пото́м нале́во. **Пра́вильно?**» Shunda xato darhol bilinadi. (пра́вильно — to'g'ri)`,
          data: {
            hide: 'ru',
            words: [
              word('Извини́те, как пройти́ к метро́?', 'Kechirasiz, metroga qanday boraman?'),
              word('Как дое́хать в аэропо́рт?', 'Aeroportga qanday yetib boraman?'),
              word('Иди́те пря́мо и поверни́те напра́во.', "To'g'riga yuring va o'ngga buriling."),
              word('Перейди́те че́рез мост.', "Ko'prikdan o'ting."),
              word('Э́то далеко́ и́ли бли́зко?', 'Bu uzoqmi yoki yaqinmi?'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tinglang va yuring',
          minutes: 5,
          data: {
            questions: [
              pick(
                'Qayerga burilish kerak?',
                ['Chapga', "O'ngga", "To'g'riga"],
                0,
                'Поверни́те нале́во.',
                'На перекрёстке поверни́те нале́во.'
              ),
              pick(
                'Bank qayerda?',
                ['Burchakda', "Ko'prik yonida", 'Qarshida'],
                0,
                'Банк на углу́.',
                'Иди́те пря́мо. Банк на углу́.'
              ),
              typed(
                'Necha daqiqadan keyin?',
                ['10', 'де́сять', 'де́сять мину́т'],
                'че́рез де́сять мину́т.',
                'Авто́бус че́рез де́сять мину́т.'
              ),
              pick(
                "Nimani kesib o'tish kerak?",
                ["Yo'lni", "Ko'prikni", 'Bozorni'],
                1,
                'Перейди́те че́рез мост.',
                'Перейди́те че́рез мост.'
              ),
              pick(
                'Transportda boriladi. Qaysi savol?',
                ['Как дое́хать?', 'Как пройти́?'],
                0,
                'дое́хать — transportda.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing va yozing: yo'l xabari",
          minutes: 9,
          body: `**O'qing.** Lena do'stiga yozdi:

> Привет! Наш хостел — улица Навои, дом 12.
>
> От метро иди прямо, пять минут. На светофоре поверни направо. Дальше перейди дорогу. Слева будет рынок, а хостел рядом с рынком. Дверь зелёная.
>
> Если ты едешь на автобусе — номер 11, остановка «Рынок». Если заблудишься, звони!

**Do'stga «ты» bilan:** иди́, поверни́, перейди́. **Notanishga «вы» bilan:** иди́**те**, поверни́**те**, перейди́**те**.

*(от метро́ — metrodan; бу́дет — bo'ladi; е́сли — agar; заблу́дишься — adashib qolsang; ря́дом с ры́нком — bozor yonida; звони́ — qo'ng'iroq qil)*

**Savollar:** 1) Metrodan necha daqiqa? 2) Svetoforda qayoqqa? 3) Eshik qanaqa rangda?

**Javoblar:** 1) Besh. 2) O'ngga. 3) Yashil.

**Endi yozing (6 daqiqa).** Mehmonga («вы») bekatdan uyingizgacha yo'lni 5 gapda yozing. Kamida bitta mo'ljal bo'lsin: ры́нок, апте́ка, мост, светофо́р. Keyin xabarni o'qib, xayolan yurib ko'ring: yetib bordingizmi?`,
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick(
                '«напра́во» — bu…',
                ["o'ngga", "o'ngda", 'chapga'],
                0,
                "напра́во — o'ngga, спра́ва — o'ngda."
              ),
              typed('"To\'g\'riga" deb yozing.', 'пря́мо', "пря́мо — to'g'riga."),
              pick(
                'Piyoda bormoqchisiz:',
                ['Как пройти́ к метро́?', 'Как дое́хать к метро́?', 'Где моя́ маши́на?'],
                0,
                'пройти́ — piyoda.'
              ),
              pick('«Я заблуди́лась». Kim gapiryapti?', ['Erkak', 'Ayol'], 1, '-лась — ayol.'),
              pick(
                'Nimani eshitdingiz?',
                ['Перейди́те доро́гу.', 'Поверни́те нале́во.', 'Иди́те пря́мо.'],
                0,
                "Yo'lni kesib o'ting.",
                'Перейди́те доро́гу.'
              ),
              typed(
                'Авто́бус … пять мину́т. (keyin)',
                'че́рез',
                'че́рез пять мину́т — besh daqiqadan keyin.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: yo'l so'rayman va ko'rsatmani tushunaman; mehmonga yo'l yozib beraman.

**Ertaga:** taksi, kassa va oxirgi daqiqa. Jasur poyezdga ulguradimi?`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'taksi-va-chipta',
      title: 'Taksi va chipta kassasi',
      summary:
        "«Мне ну́жно на вокза́л», «Остановите здесь»: taksida va kassada gaplashasiz. Ikkita rolni ovoz chiqarib o'ynaysiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('«нале́во» — bu…', ['chapga', "o'ngga", "to'g'riga"], 0, 'нале́во — chapga.'),
              typed('Как … к метро́? (piyoda)', 'пройти́', 'пройти́ — piyoda.'),
              typed('Обы́чно я … на такси́. (е́здить)', 'е́зжу', 'odat → е́зжу.'),
              typed(
                'Narxni yozing.',
                ['60000', '60 000', 'шестьдеся́т ты́сяч'],
                '60 000.',
                'шестьдеся́т ты́сяч'
              ),
              typed(
                'Soat necha?',
                ['7:25', '07:25', '7.25', '7 25', 'семь два́дцать пять'],
                '7:25.',
                'семь два́дцать пять'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Я заблуди́лся.', 'Я опозда́л.', 'Я уста́л.'],
                0,
                'Adashib qoldim.',
                'Я заблуди́лся.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: yo'lga chiqamiz",
          minutes: 6,
          core: true,
          body: "Oxirgi to'rtta fe'l — tayyor shakllar: bitta natijali harakat. Qoidasi 14- va 15-haftalarda.",
          data: {
            vocab: true,
            words: [
              word('Мне ну́жно в центр.', 'Menga markazga (borish) kerak.', {
                hint: 'mnye nujna f tsentr',
              }),
              word('Останови́те здесь!', "Shu yerda to'xtating!", { hint: 'astanaviti zdyes' }),
              word('отправле́ние', "jo'nash", {
                hint: 'atpravlyeniye',
                example: 'Отправле́ние в во́семь часо́в.',
              }),
              word('прибы́тие', 'yetib kelish', {
                hint: 'pribitiye',
                example: 'Прибы́тие в де́сять часо́в.',
              }),
              word('ме́сто', "joy, o'rin", { hint: 'myesta', example: 'Ме́сто но́мер пять.' }),
              word('ваго́н', 'vagon', { hint: 'vagon', example: 'Тре́тий ваго́н.' }),
              word('бага́ж', 'yuk, bagaj', { hint: 'bagash', example: 'У вас есть бага́ж?' }),
              word('пойти́', "yo'l olmoq, bormoq (piyoda)", {
                hint: 'payti',
                example: 'Я хочу́ пойти́ в кино́.',
              }),
              word('пое́хать', "yo'l olmoq (transportda)", {
                hint: 'payexat',
                example: 'Я хочу́ пое́хать в Хиву́. Пое́хали! — Ketdik!',
              }),
              word('прие́хать', 'yetib kelmoq (transportda)', {
                hint: 'priyexat',
                example: 'Он прие́хал в Ташке́нт.',
              }),
              word('прийти́', 'yetib kelmoq (piyoda)', {
                hint: 'priyti',
                example: 'Он пришёл. Она́ пришла́.',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '50-epizod: «Быстрее, пожалуйста!»',
          minutes: 8,
          core: true,
          body: `7:28. Jasur taksi to'xtatdi. Poyezd 8:00 da.

**Yordamchi so'zlar** (yodlash shart emas): **быстре́е** — tezroq; **про́бка** — tirbandlik; **успе́ли** — ulgurdik; **окно́** — deraza (yonidagi joy).`,
          data: {
            scenes: [
              {
                title: '1-sahna. Taksida',
                lines: [
                  line(
                    'jasur',
                    'Здра́вствуйте! Мне ну́жно на вокза́л. Быстре́е, пожа́луйста!',
                    'Assalomu alaykum! Menga vokzalga kerak. Tezroq, iltimos!'
                  ),
                  line(
                    'rustam',
                    'На вокза́л? Там про́бка.',
                    'Vokzalgami? U yerda tirbandlik.',
                    'Haydovchi'
                  ),
                  line(
                    'jasur',
                    'По́езд в во́семь! Мой кот е́дет в Самарка́нд!',
                    'Poyezd sakkizda! Mushugim Samarqandga ketyapti!'
                  ),
                  line(
                    'rustam',
                    'Кот?.. Оди́н?.. Пое́хали!',
                    "Mushuk?.. Yolg'iz o'zi?.. Ketdik!",
                    'Haydovchi'
                  ),
                  line(
                    'jasur',
                    'Вот вокза́л! Останови́те здесь! Ско́лько?',
                    "Mana vokzal! Shu yerda to'xtating! Qancha?"
                  ),
                  line(
                    'rustam',
                    'Для кота́ — беспла́тно! Беги́те!',
                    'Mushuk uchun — bepul! Yuguring!',
                    'Haydovchi'
                  ),
                ],
              },
              {
                title: '2-sahna. Kassa',
                lines: [
                  line(
                    'jasur',
                    'Оди́н биле́т в Самарка́нд, пожа́луйста! Туда́ и обра́тно.',
                    'Samarqandga bitta chipta, iltimos! Borish-qaytish.'
                  ),
                  line(
                    'olga',
                    'Отправле́ние в во́семь часо́в. Есть одно́ ме́сто. Па́спорт!',
                    "Jo'nash soat sakkizda. Bitta joy bor. Pasport!",
                    'Kassir'
                  ),
                  line('jasur', 'Вот па́спорт. А ско́лько вре́мени?', 'Mana pasport. Soat necha?'),
                  line(
                    'olga',
                    'Семь пятьдеся́т пять. Ваго́н пять, ме́сто двена́дцать.',
                    "Yettidan ellik besh daqiqa o'tdi. Beshinchi vagon, o'n ikkinchi joy.",
                    'Kassir'
                  ),
                  line('olga', 'А кот — э́то обра́тно?', 'Mushuk — qaytishdami?', 'Kassir'),
                  line(
                    'jasur',
                    'Да! Обра́тно — оди́н пассажи́р и оди́н кот!',
                    "Ha! Qaytishda — bitta yo'lovchi va bitta mushuk!"
                  ),
                ],
              },
            ],
            choice: pick(
              'Taksi manzilingizga yetdi. Haydovchiga:',
              ['Останови́те здесь, пожа́луйста.', 'Поверни́те здесь.', 'Мне ну́жно в центр.'],
              0,
              "Останови́те здесь — shu yerda to'xtating."
            ),
            after:
              '7:59. Jasur beshinchi vagonga sakrab chiqdi. Eshik yopildi. Derazadan Toshkent orqaga suzib ketdi. Ikki soatdan keyin — Samarqand.',
          },
        },
        {
          type: 'grammar',
          title: '«Мне ну́жно…» va пойти́ / прийти́',
          minutes: 5,
          body: `**Мне ну́жно** — "menga kerak" (tayyor ibora, qoidasi 12-haftada):

- Мне ну́жно **в центр**. — Menga markazga kerak.
- Мне ну́жно **купи́ть** биле́т. — Chipta olishim kerak.
- Вам ну́жно **напра́во**. — Sizga o'ngga kerak.

**Boshlandi va yetib keldi** (tayyor shakllar):

| | Yo'lga chiqdi → | → Yetib keldi |
|---|---|---|
| **Piyoda** | **по**йти́: он **пошёл**, она́ **пошла́** | **при**йти́: он **пришёл**, она́ **пришла́** |
| **Transportda** | **по**е́хать: он **пое́хал** | **при**е́хать: он **прие́хал** |

**по-** — start, **при-** — finish.

Он **пошёл** в магази́н. — Do'konga ketdi (hali yo'q).
Он **ходи́л** в магази́н. — Borib keldi (shu yerda).

**Пойдём! Пое́хали!** — Ketdik! Piyoda va transportda.`,
          data: {
            hide: 'ru',
            words: [
              word('Мне ну́жно в аэропо́рт.', 'Menga aeroportga kerak.'),
              word('Я хочу́ пое́хать в Бухару́.', 'Buxoroga bormoqchiman.'),
              word('Где Ди́ма? Он пошёл в магази́н.', "Dima qayerda? Do'konga ketdi."),
              word('Го́сти прие́хали!', 'Mehmonlar yetib kelishdi!'),
              word('Пойдём домо́й!', 'Uyga ketdik!'),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing: chipta va tablo",
          minutes: 3,
          body: `> **БИЛЕТ**
>
> Ташкент — Самарканд
>
> Отправление: 08:00 · Прибытие: 10:20
>
> Вагон 5 · Место 12 · Багаж: 1 шт.
>
> Пассажир: ЖАСУР

**Savollar:** 1) Yo'l qancha vaqt? 2) Qaysi joy? 3) Yetib kelish soat nechada?

**Javoblar:** 1) 2 soat 20 daqiqa. 2) 5-vagon, 12-joy. 3) 10:20.

*(Vaqtlar hikoya uchun o'ylab topilgan.)*`,
        },
        {
          type: 'exercise',
          title: "Rolli o'yin: taksi va kassa",
          minutes: 7,
          body: `Ikkala rolni ham siz o'ynaysiz. Har sahnani **ikki marta**: birinchisi sekin, ikkinchisi ovozga yozib.

**1-sahna. Taksi.**

- salom + «Мне ну́жно в / на …»
- narxni so'rang; qimmat bo'lsa, ayting
- yo'lda: «Здесь напра́во», «Да́льше пря́мо»
- «Останови́те здесь» + to'lov

**2-sahna. Kassa.**

- «Оди́н биле́т в …, пожа́луйста»
- kassir: «На како́й день?» — «На …» (на суббо́ту — shanbaga)
- «Когда́ отправле́ние?»
- «Туда́ и обра́тно»
- vagon va joyni **qaytarib** ayting

**Tekshiring:** aniq manzil aytdingizmi? Narx va vaqtni qaytarib so'radingizmi?`,
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 5,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Мне ну́жно на вокза́л.', 'Menga vokzalga kerak.'),
              word('Ско́лько сто́ит биле́т в Самарка́нд?', 'Samarqandga chipta qancha turadi?'),
              word('Когда́ отправле́ние?', "Jo'nash qachon?"),
              word('Останови́те здесь, пожа́луйста.', "Shu yerda to'xtating, iltimos."),
              word('Э́то ме́сто свобо́дно?', "Bu joy bo'shmi?"),
              word('У меня́ нет багажа́.', "Yukim yo'q. (багажа́ — tayyor shakl)"),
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
                '«отправле́ние» — bu…',
                ["jo'nash", 'yetib kelish', 'yuk'],
                0,
                "отправле́ние — jo'nash, прибы́тие — yetib kelish."
              ),
              typed('… ну́жно в центр. (menga)', 'Мне', 'Мне ну́жно…'),
              pick(
                '«Он пошёл домо́й» — bu…',
                ['Uyga ketdi', 'Uydan keldi', 'Uyga borib keldi'],
                0,
                'по- — start.'
              ),
              pick(
                'По́езд … в Самарка́нд. (yetib keldi)',
                ['пое́хал', 'прие́хал'],
                1,
                'при- — finish.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Останови́те здесь.', 'Остано́вка здесь.', 'Поверни́те здесь.'],
                0,
                "Shu yerda to'xtating.",
                'Останови́те здесь.'
              ),
              pick('«ме́сто» — bu…', ["joy, o'rin", 'oy', 'vagon'], 0, 'ме́сто — joy, ме́сяц — oy.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: taksida manzilni aytaman va to'xtataman; kassadan chipta olaman; chiptani o'qiyman.

**Ertaga:** Samarqand! Barsik topiladimi? Va Vanya bilan Anya 18-trolleybusni kutadi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-10-yolda',
      title: "Dam: yo'lda",
      summary:
        "Yangi so'z yo'q. Bekatdagi kulgili hikoya, piyoda yurish haqida suhbat va Samarqanddagi yakun.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: 1–10-haftalar',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick('Сейча́с мы … на по́езде.', ['идём', 'е́дем'], 1, 'Transport → е́дем.'),
              typed('Вчера́ он … в банк. (ходи́ть)', 'ходи́л', 'он → -л.'),
              typed('Я иду́ в … . (апте́ка)', 'апте́ку', 'куда́? → -у.'),
              typed('Я рабо́таю в … . (апте́ка)', 'апте́ке', 'где? → -е.'),
              pick('«беспла́тно» — bu…', ['bepul', 'yopiq', 'qimmat'], 0, 'беспла́тно — bepul.'),
              pick('… два́дцать мину́т', ['че́рез', 'о́коло', 'пря́мо'], 0, 'че́рез — …dan keyin.'),
              pick(
                'Nimani eshitdingiz?',
                ['Мне ну́жно в центр.', 'Мне ну́жно на ры́нок.', 'Мне ну́жно домо́й.'],
                2,
                'Uyga borishim kerak.',
                'Мне ну́жно домо́й.'
              ),
            ],
          },
        },
        {
          type: 'video',
          title: 'Vanyaga 18-trolleybus kerakmi?',
          minutes: 7,
          core: true,
          url: 'https://www.youtube.com/watch?v=RZIo-TYtBkM',
          sourceName: 'Learn Russian with Anya and Ivan',
          body: `Anya va Vanya bekatda yangi kafega olib boradigan trolleybusni kutishmoqda. 11 dan 19 gacha sonlar takrorlanadi: **трина́дцать** va **четы́рнадцать**, **пятна́дцать** va **шестна́дцать** ni farqlang.

Yordamchi so'zlar: **тролле́йбус** — trolleybus; **маршру́т** — yo'nalish; **дина́мик** — ovoz kuchaytirgich; **жёлтый** — sariq.

**Vazifa.** Ular qaysi trolleybusni kutyapti? Oxirida kafe qayerdan chiqadi?

Javob: 18-ni. Kafe esa shundoq bekatning orqasida, 19-uyda ekan!`,
        },
        {
          type: 'video',
          title: 'Piyodami yoki mashinadami?',
          minutes: 7,
          url: 'https://www.youtube.com/watch?v=NwBIFQiuvG8',
          sourceName: 'Live Russian',
          body: `Muallif kundalik yo'llari haqida gapiradi: **хожу́ пешко́м, иду́ в шко́лу, е́зжу на велосипе́де**. 3-kunning butun grammatikasi bitta videoda.

Yordamchi so'zlar: **забра́ть сы́на** — o'g'ilni olib ketish; **велосипе́д** — velosiped; **самока́т** — skuter; **меня́ ука́чивает** — ko'nglim ayniydi.

**Vazifa.** Muallif avtobusni yaxshi ko'radimi? Nimada yurishni yoqtiradi?

Javob: avtobusni yoqtirmaydi. Piyoda yurish, poyezd, velosiped va skuterni yaxshi ko'radi.`,
        },
        {
          type: 'words',
          title: "Ikkinchi to'lqin: 3-hafta",
          minutes: 6,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Э́то моя́ семья́.', 'Bu — mening oilam.'),
              word('А кто она́? Его́ жена́?', 'U kim? Xotinimi?'),
              word('Чья э́то су́мка?', 'Bu kimning sumkasi?'),
              word('Ви́ктор, э́то ва́ша су́мка?', 'Viktor, bu sizning sumkangizmi?'),
              word('О́льга, у вас есть де́ти?', 'Olga, bolalaringiz bormi?'),
              word('У меня́ оди́н ребёнок.', 'Bitta bolam bor.'),
              word('Нет. У меня́ есть ко́фе и вре́мя!', "Yo'q. Menda qahva va vaqt bor!"),
            ],
          },
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi: Samarqand',
          minutes: 5,
          core: true,
          body: "O'qing, tinglang, keyin tarjimani oching. Barsik nega qaytishni xohlamadi?",
          data: {
            hide: 'uz',
            words: [
              word(
                'Жасу́р прие́хал в Самарка́нд в де́сять два́дцать.',
                'Jasur Samarqandga 10:20 da yetib keldi.'
              ),
              word(
                'Он пошёл на ры́нок. Там была́ больша́я ры́бная маши́на!',
                'U bozorga ketdi. U yerda katta baliq mashinasi turgan edi!'
              ),
              word(
                'Води́тель говори́т: «Э́то ваш кот? Он ест уже́ два дня!»',
                'Haydovchi: «Bu sizning mushugingizmi? Ikki kundan beri yeyapti!» — deydi.'
              ),
              word(
                'Ба́рсик спал в маши́не. Он не хоте́л домо́й.',
                "Barsik mashinada uxlayotgan edi. Uyga ketgisi yo'q edi."
              ),
              word(
                'Обра́тно они́ е́хали вме́сте: ме́сто двена́дцать и су́мка.',
                "Birga qaytishdi: o'n ikkinchi joy va sumka."
              ),
              word(
                'А́нна Серге́евна ждала́ на вокза́ле. «Ба́рсик, ты гуля́ешь то́лько до́ма!»',
                'Anna Sergeyevna vokzalda kutib turardi. «Barsik, sen faqat uyda yurasan!»'
              ),
            ],
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-10',
      title: "10-nazorat va missiya: yo'l",
      summary:
        "15 savolli test. Keyin missiya: shahar bo'ylab yo'l yoki mijozga yo'l tushuntirish.",
      items: [
        {
          type: 'quiz',
          title: '10-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Izoh oxirida qaysi kunni takrorlash kerakligi yozilgan.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              typed('Куда́ вы … ? (идти́)', 'идёте', 'вы идёте (1-kun).'),
              typed('Мы идём на … . (рабо́та)', 'рабо́ту', 'куда́? → -у (1-kun).'),
              pick('Она́ сейча́с в … .', ['шко́ле', 'шко́лу', 'шко́ла'], 0, 'где? → -е (1-kun).'),
              pick(
                '«иска́ть» — bu…',
                ['qidirmoq', 'kutmoq', 'topmoq'],
                0,
                'иска́ть — qidirmoq (1-kun).'
              ),
              typed('Я … в аэропо́рт на такси́. (е́хать)', 'е́ду', 'Transport → е́ду (2-kun).'),
              typed('Он е́дет на … . (по́езд)', 'по́езде', 'nimada? → -е (2-kun).'),
              typed(
                'Avtobus raqami?',
                ['14', 'четы́рнадцать'],
                'четы́рнадцать (2-kun).',
                'Авто́бус но́мер четы́рнадцать.'
              ),
              pick('Ка́ждый день я … в парк.', ['иду́', 'хожу́'], 1, 'Odat → хожу́ (3-kun).'),
              typed('Вчера́ она́ … в Хиву́. (е́здить)', 'е́здила', 'Borib keldi → е́здила (3-kun).'),
              pick('Я … не ем мя́со.', ['ча́сто', 'никогда́', 'раз'], 1, 'никогда́ + не (3-kun).'),
              pick(
                '"Chapga buriling."',
                ['Поверни́те нале́во.', 'Поверни́те напра́во.', 'Иди́те пря́мо.'],
                0,
                'нале́во — chapga (4-kun).'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Как пройти́ к метро́?', 'Как дое́хать в центр?', 'Где нахо́дится метро́?'],
                0,
                'Metroga qanday boraman? (4-kun).',
                'Как пройти́ к метро́?'
              ),
              pick(
                '«прибы́тие» — bu…',
                ["jo'nash", 'yetib kelish', 'joy'],
                1,
                'прибы́тие — yetib kelish (5-kun).'
              ),
              typed('Мне … в банк. (kerak)', 'ну́жно', 'Мне ну́жно… (5-kun).'),
              pick(
                '«Она́ пришла́» — bu…',
                ['Ketdi', 'Yetib keldi', 'Boryapti'],
                1,
                'при- — finish (5-kun).'
              ),
            ],
          },
        },
        // ---------------------------------------------- Kundalik hayot
        {
          type: 'words',
          title: "Missiya so'zlari: shaharda yo'l",
          minutes: 4,
          goal: 'life',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('про́бка', 'tirbandlik', { hint: 'propka' }),
              word('бага́жник', 'yukxona (mashinada)', { hint: 'bagajnik' }),
              word('быстре́е', 'tezroq', { hint: 'bistryeye' }),
              word('ме́дленнее', 'sekinroq', { hint: 'myedliniye' }),
              word('Сда́чи не на́до.', 'Qaytimi kerak emas.', { hint: 'zdachi ni nada' }),
              word('Подскажи́те, пожа́луйста…', 'Aytib yubormaysizmi…', { hint: 'patskajiti' }),
              word('вы́йти', 'tushmoq, chiqmoq (bir marta)', {
                hint: 'viyti',
                example: 'Где мне вы́йти?',
              }),
              word('ка́рта', 'xarita (karta ham)', {
                hint: 'karta',
                example: 'На ка́рте — вот здесь.',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: 'Namuna: notanish shaharda',
          minutes: 4,
          goal: 'life',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: "Ko'chada va taksida",
                lines: [
                  line(
                    'madina',
                    'Подскажи́те, пожа́луйста, как дое́хать в центр?',
                    'Aytib yubormaysizmi, markazga qanday boriladi?',
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'На авто́бусе — час, там про́бка. На метро́ — два́дцать мину́т.',
                    'Avtobusda — bir soat, tirbandlik. Metroda — yigirma daqiqa.',
                    "O'tkinchi"
                  ),
                  line('madina', 'А как пройти́ к метро́?', 'Metroga qanday boraman?', 'Siz'),
                  line(
                    'viktor',
                    'Иди́те пря́мо и на углу́ поверни́те напра́во.',
                    "To'g'riga yuring va burchakda o'ngga buriling.",
                    "O'tkinchi"
                  ),
                  line(
                    'madina',
                    'Пря́мо и напра́во. Спаси́бо! А где мне вы́йти?',
                    "To'g'riga va o'ngga. Rahmat! Qayerda tushaman?",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Тре́тья ста́нция. Там вы́ход в центр.',
                    'Uchinchi bekat. U yerda markazga chiqish bor.',
                    "O'tkinchi"
                  ),
                  line('madina', 'Поня́тно. Большо́е спаси́бо!', 'Tushunarli. Katta rahmat!', 'Siz'),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: "Yo'lda nima deysiz?",
          minutes: 3,
          goal: 'life',
          data: {
            questions: [
              pick(
                "Yo'lovchidan muloyim so'raysiz:",
                ['Подскажи́те, пожа́луйста…', 'Иди́те сюда́!', 'Останови́те здесь!'],
                0,
                'Подскажи́те, пожа́луйста — eng muloyim boshlanish.'
              ),
              pick(
                'Haydovchi juda tez ketyapti:',
                ['Ме́дленнее, пожа́луйста!', 'Быстре́е, пожа́луйста!', 'Пое́хали!'],
                0,
                'ме́дленнее — sekinroq.'
              ),
              pick(
                '«Там про́бка» — bu…',
                ['U yerda tirbandlik', 'U yerda bekat', "U yerda ta'mir"],
                0,
                'про́бка — tirbandlik.'
              ),
              typed(
                "Yo'l necha daqiqa?",
                ['30', 'три́дцать', 'три́дцать мину́т'],
                'На метро́ три́дцать мину́т.',
                'На метро́ три́дцать мину́т.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: shaharda bir kun',
          minutes: 10,
          goal: 'life',
          body: `**1-qadam. Xarita.** O'z shahringizdan uchta joy tanlang: uy, bozor va do'st uyi (yoki boshqa joylar).

**2-qadam. Suhbat.** Uchala rolni o'zingiz o'ynang:

- **o'tkinchi bilan:** «Подскажи́те, как дое́хать в…?», ko'rsatmani qaytarib ayting
- **taksida:** «Мне ну́жно…», narx, «Здесь напра́во», «Останови́те здесь»
- **telefonda do'st bilan:** «Я е́ду! Я уже́ на…», «Че́рез … мину́т»

**3-qadam. Ovozga yozib oling.**

**Haqiqiy hayotda sinang (ixtiyoriy).** Bugungi yo'lingizda ichingizda ruscha gapiring: «Сейча́с я иду́ пря́мо. Я е́ду на авто́бусе. Сле́дующая остано́вка…»

**O'zingizni baholang**, har biriga 1 ball: иду́ / е́ду to'g'ri · в магази́н / на рабо́ту to'g'ri · ko'rsatmani qaytardim · narx yoki vaqt aytildi · 5 soniyadan uzoq to'xtamadim.`,
        },
        // ---------------------------------------------- Ish
        {
          type: 'words',
          title: "Missiya so'zlari: ish yo'li",
          minutes: 4,
          goal: 'work',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('командиро́вка', 'ish safari', { hint: 'kamandirofka' }),
              word('груз', 'yuk (tashiladigan)', { hint: 'grus' }),
              word('навига́тор', 'navigator', { hint: 'navigatar' }),
              word('про́пуск', 'ruxsatnoma', { hint: 'propusk', example: 'Вам ну́жен про́пуск.' }),
              word('про́бка', 'tirbandlik', { hint: 'propka' }),
              word('Я на ме́сте.', 'Yetib keldim, joyidaman.', { hint: 'ya na myesti' }),
              word('Вы где?', 'Qayerdasiz?', { hint: 'vi gdye' }),
              word('Я бу́ду че́рез де́сять мину́т.', "O'n daqiqadan keyin bo'laman.", {
                hint: 'ya budu cheris…',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: "Namuna: mijozga yo'l tushuntiramiz",
          minutes: 4,
          goal: 'work',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Telefonda',
                lines: [
                  line(
                    'viktor',
                    'Здра́вствуйте! Я е́ду к вам в о́фис, но я заблуди́лся.',
                    'Assalomu alaykum! Ofisingizga ketyapman, lekin adashib qoldim.',
                    'Mijoz'
                  ),
                  line(
                    'madina',
                    'Здра́вствуйте! Вы где? Что вы ви́дите?',
                    "Assalomu alaykum! Qayerdasiz? Nimani ko'ryapsiz?",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Я ви́жу мост и апте́ку.',
                    "Ko'prik va dorixonani ko'ryapman.",
                    'Mijoz'
                  ),
                  line(
                    'madina',
                    'Отли́чно! Перейди́те че́рез мост и поверни́те нале́во.',
                    "Zo'r! Ko'prikdan o'ting va chapga buriling.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Мост, пото́м нале́во. А да́льше?',
                    "Ko'prik, keyin chapga. Undan keyin-chi?",
                    'Mijoz'
                  ),
                  line(
                    'madina',
                    'Да́льше пря́мо. Наш о́фис спра́ва, второ́й эта́ж.',
                    "Keyin to'g'riga. Ofisimiz o'ngda, ikkinchi qavat.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Спаси́бо! Я бу́ду че́рез де́сять мину́т.',
                    "Rahmat! O'n daqiqadan keyin bo'laman.",
                    'Mijoz'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: "Ish yo'lida nima deysiz?",
          minutes: 3,
          goal: 'work',
          data: {
            questions: [
              pick(
                'Manzilga yetib keldingiz, boshliqqa:',
                ['Я на ме́сте.', 'Я заблуди́лся.', 'Я е́ду домо́й.'],
                0,
                'Я на ме́сте — yetib keldim.'
              ),
              pick(
                'Tirbandlikda qoldingiz:',
                ['Извини́те, я опа́здываю: здесь про́бка.', 'Я на ме́сте.', 'Пое́хали!'],
                0,
                'про́бка — tirbandlik.'
              ),
              typed('Он ча́сто … в командиро́вку. (е́здить)', 'е́здит', 'odat → е́здит.'),
              typed(
                "Necha daqiqadan keyin bo'ladi?",
                ['15', 'пятна́дцать', 'пятна́дцать мину́т'],
                'че́рез пятна́дцать мину́т.',
                'Я бу́ду че́рез пятна́дцать мину́т.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: "Missiya: mijoz va yo'l",
          minutes: 10,
          goal: 'work',
          body: `**1-qadam. Yozma.** Ish joyingizga eng yaqin bekatdan yo'lni 5 gapda yozing («вы» bilan): иди́те, поверни́те, перейди́те, mo'ljal, qavat.

**2-qadam. Telefon suhbati.** Mijoz yoki kuryer adashib qoldi. Ikkala rol ham sizniki:

- «Вы где? Что вы ви́дите?»
- uch qadamli ko'rsatma
- mijoz qaytarib aytadi, siz tasdiqlaysiz: «Да, пра́вильно»
- «Че́рез ско́лько мину́т?»

**3-qadam. Boshliqqa ovozli xabar.** 3 gap: qayerdasiz, nega kechikyapsiz, qachon yetasiz.

**4-qadam. Ovozga yozib oling.**

**O'zingizni baholang**, har biriga 1 ball: ko'rsatma tartibli · «вы» shakllari to'g'ri (-те) · mo'ljal bor · vaqt aytildi · 5 soniyadan uzoq to'xtamadim.`,
        },
        {
          type: 'exercise',
          title: 'Hafta yakuni',
          minutes: 5,
          body: `**Bu hafta siz:**

- «иду́ / е́ду / хожу́ / е́зжу» ni farqlaysiz: rus tilining eng qiyin mavzularidan biri!
- yo'l so'raysiz va tushuntirasiz;
- taksi va kassada gaplashasiz;
- metro va vokzal e'lonlarini tushunasiz.

**Bitta jadvalda:**

| | Где? | Куда́? |
|---|---|---|
| рабо́та | на рабо́т**е** | на рабо́т**у** |
| дом | до́ма | домо́й |

**Yozing (2 daqiqa):** «Обы́чно я е́зжу…», «Вчера́ я ходи́л / ходи́ла…», «Сейча́с я иду́…» — uchta gap.

**Keyingi hafta:** «Нет па́спорта!» Xostel mehmonining pasporti yo'qoladi, ro'yxatga olish muddati esa ertaga tugaydi. Hujjatlar, sanalar va «нет» dan keyingi sirli qo'shimcha.`,
        },
      ],
    },
  ],
};
