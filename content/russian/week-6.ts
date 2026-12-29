import type { CourseContent } from '../../src/server/content/format';

import { line, pick, word, typed } from './helpers';

// ----------------------------------------------------------------------

const SELF_TEST =
  "O'zbekchasini o'qing → **ovoz chiqarib** ruschasini ayting → keyin javobni ochib, tinglang.";

export const week6: CourseContent['modules'][number] = {
  slug: 'h06-uy-va-xona',
  title: '6-hafta. Uy va xona',
  description:
    "55 so'z va ibora: xona va jihozlar, «не рабо́тает», 100 gacha sonlar va narx, uy egasi bilan suhbat, ranglar.",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'sifatlar-qanday',
      title: '«Какая комната?»: qanday?',
      summary:
        "Jasur ijaraga xona qidiradi. E'londa: «Kichkina, lekin yaxshi». Siz narsalarni tasvirlashni o'rganasiz: yangi, eski, katta, toza.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 5-hafta',
          minutes: 5,
          data: {
            questions: [
              typed('Я живу́ в … . (го́род)', 'го́роде', 'го́род + е (5-hafta, 2-kun).'),
              pick(
                '«сле́ва» — bu…',
                ['chapda', "o'ngda", "ro'parada"],
                0,
                "сле́ва — chapda, спра́ва — o'ngda."
              ),
              pick('… кварти́ра (mening)', ['мой', 'моя́', 'моё'], 1, 'кварти́ра — она́.'),
              typed(
                '"Hojatxona qayerda?" deb yozing.',
                ['Где туале́т?', 'Где нахо́дится туале́т?'],
                'Где + туале́т?'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['На второ́м этаже́.', 'На пе́рвом этаже́.', 'На тре́тьем этаже́.'],
                0,
                'Ikkinchi qavatda.',
                'На второ́м этаже́.'
              ),
              pick(
                '«окно́» — bu…',
                ['он', 'она́', 'оно́'],
                2,
                '-о bilan tugasa — оно́ (3-hafta, 2-kun).'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '26-epizod: «Маленькая, но хорошая»',
          minutes: 8,
          core: true,
          body: `Jasur birinchi e'lon bo'yicha keldi. Eshikni xursand uy egasi ochadi.

**Yordamchi so'zlar** (yodlash shart emas): **ну что?** — xo'sh, qalay?; **о́чень** — juda.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Xona qani?',
                lines: [
                  line(
                    'viktor',
                    'Здра́вствуйте! Вот ко́мната. Ма́ленькая, но хоро́шая!',
                    'Assalomu alaykum! Mana xona. Kichkina, lekin yaxshi!',
                    'Uy egasi'
                  ),
                  line('jasur', 'Здра́вствуйте! А где ко́мната?', 'Assalomu alaykum! Xona qani?'),
                  line('viktor', 'Вы в ко́мнате!', 'Siz xonadasiz!', 'Uy egasi'),
                  line('jasur', 'Ой! О́чень ма́ленькая…', 'Voy! Juda kichkina…'),
                  line('viktor', 'Но но́вая! И чи́стая!', 'Lekin yangi! Va toza!', 'Uy egasi'),
                  line('jasur', 'А окно́ есть?', 'Deraza bormi?'),
                  line(
                    'viktor',
                    'Коне́чно! Вот. Ма́ленькое, но краси́вое.',
                    'Albatta! Mana. Kichkina, lekin chiroyli.',
                    'Uy egasi'
                  ),
                ],
              },
              {
                title: "2-sahna. Dimaga qo'ng'iroq",
                lines: [
                  line('dima', 'Ну что? Кака́я ко́мната?', "Xo'sh, qalay? Xona qanaqa?"),
                  line('jasur', 'Но́вая и чи́стая.', 'Yangi va toza.'),
                  line('dima', 'Отли́чно!', "Zo'r!"),
                  line(
                    'jasur',
                    'Нет. Я в ко́мнате, а моя́ су́мка — на у́лице!',
                    "Yo'q. Men xonadaman, sumkam esa ko'chada!"
                  ),
                  line('dima', 'Почему́?!', 'Nega?!'),
                  line(
                    'jasur',
                    'Потому́ что су́мка больша́я, а ко́мната ма́ленькая!',
                    'Chunki sumka katta, xona esa kichkina!'
                  ),
                ],
              },
            ],
            choice: pick(
              "Do'stingiz so'radi: «Кака́я у тебя́ кварти́ра?» U nimani bilmoqchi?",
              ['Kvartira qayerdaligini', 'Kvartira qandayligini', 'Kvartira kimnikiligini'],
              1,
              'Кака́я? — qanday?'
            ),
            after:
              "Birinchi xona to'g'ri kelmadi. Jasur hozircha qabulxonadagi divanda uxlaydi, Barsik esa uning oyog'ida. Ertaga — ikkinchi e'lon: katta kvartira! Lekin u yerda muzlatkich g'alati joyda turibdi.",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: qanday?",
          minutes: 6,
          core: true,
          body: "Lug'atda sifat **он** shaklida turadi. Juft-juft yodlang: yangi — eski, katta — kichik.",
          data: {
            vocab: true,
            words: [
              word('како́й', 'qanday, qaysi', { hint: 'kakoy', example: 'Како́й э́то дом?' }),
              word('но́вый', 'yangi', { hint: 'noviy', example: 'но́вый телефо́н' }),
              word('ста́рый', 'eski, qari', { hint: 'stariy', example: 'ста́рый дом' }),
              word('большо́й', 'katta', { hint: 'balshoy', example: 'большо́й го́род' }),
              word('ма́ленький', 'kichkina', { hint: 'malinkiy', example: 'ма́ленький магази́н' }),
              word('хоро́ший', 'yaxshi (qanaqa?)', { hint: 'xaroshiy', example: 'хоро́ший врач' }),
              word('плохо́й', 'yomon (qanaqa?)', { hint: 'plaxoy', example: 'плохо́й день' }),
              word('краси́вый', 'chiroyli', { hint: 'krasiviy', example: 'краси́вый парк' }),
              word('чи́стый', 'toza', { hint: 'chistiy', example: 'чи́стый стол' }),
              word('гря́зный', 'iflos, kir', { hint: 'gryazniy', example: 'гря́зный стол' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Sifat: но́вый, но́вая, но́вое, но́вые',
          minutes: 6,
          body: `O'zbekchada sifat o'zgarmaydi: **yangi** uy, **yangi** xona. Ruschada u otga **ergashadi**, xuddi «мой / моя́ / моё» kabi.

| Kim | Qanday? | Misol |
|---|---|---|
| он | как**о́й**? | но́в**ый** дом |
| она́ | как**а́я**? | но́в**ая** ко́мната |
| оно́ | как**о́е**? | но́в**ое** окно́ |
| они́ | как**и́е**? | но́в**ые** ве́щи |

**Eslab qolish oson:** она́ — **а**: но́в**а**я. Оно́ — **о**: но́в**о**е.

Urg'u oxirida bo'lsa, «он» shakli **-о́й**: больш**о́й**, плох**о́й**. Qolganlari o'sha-o'sha: больша́я, больш**о́е**, больш**и́е**.

> Bitta kichik istisno: хоро́ш**ее** (оно́) — «о» emas, «е».

Sifat gap oxirida ham turadi: «Ко́мната **но́вая**» — Xona yangi. "-dir" yo'q.`,
          data: {
            hide: 'ru',
            words: [
              word('Э́то но́вый дом.', 'Bu — yangi uy.'),
              word('Кака́я э́то ко́мната?', 'Bu qanday xona?'),
              word('Ко́мната чи́стая.', 'Xona toza.'),
              word('У нас большо́е окно́.', 'Bizda katta deraza bor.'),
              word('У меня́ хоро́шие колле́ги.', 'Hamkasblarim yaxshi.'),
              word('Наш хо́стел ста́рый, но краси́вый.', 'Xostelimiz eski, lekin chiroyli.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: "Oxirini to'g'ri qo'ying",
          minutes: 5,
          data: {
            questions: [
              pick('… кварти́ра', ['большо́й', 'больша́я', 'большо́е'], 1, 'кварти́ра — она́ → -ая.'),
              pick('… телефо́н', ['ста́рый', 'ста́рая', 'ста́рое'], 0, 'телефо́н — он → -ый.'),
              typed('(краси́вый) … окно́', 'краси́вое', 'окно́ — оно́ → -ое.'),
              typed('(но́вый) … су́мка', 'но́вая', 'су́мка — она́ → -ая.'),
              pick('… э́то го́род?', ['Кака́я', 'Како́й', 'Каки́е'], 1, 'го́род — он → како́й.'),
              typed('(чи́стый) … ко́мнаты', 'чи́стые', "ко́мнаты — ko'plik → -ые."),
            ],
          },
        },
        {
          type: 'words',
          title: 'Talaffuz: qarama-qarshi juftlar',
          minutes: 4,
          body: 'Har juftni bir nafasda ayting. Sifat oxiri kuchsiz: «но́вая» — "novaya", «но́вое» — "novaye".',
          data: {
            words: [
              word('но́вый и ста́рый', 'yangi va eski'),
              word('большо́й и ма́ленький', 'katta va kichkina'),
              word('хоро́ший и плохо́й', 'yaxshi va yomon'),
              word('чи́стый и гря́зный', 'toza va iflos'),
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
              word('Кака́я у вас ко́мната?', 'Xonangiz qanday?'),
              word('Ма́ленькая, но чи́стая.', 'Kichkina, lekin toza.'),
              word('У меня́ но́вая рабо́та.', 'Yangi ishim bor.'),
              word('Э́то плохо́й телефо́н.', 'Bu yomon telefon.'),
              word('Ташке́нт — большо́й и краси́вый го́род.', 'Toshkent — katta va chiroyli shahar.'),
              word('Стол гря́зный. Извини́те!', 'Stol iflos. Kechirasiz!'),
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
              pick('«ста́рый» — bu…', ['yangi', 'eski', 'toza'], 1, 'ста́рый — eski.'),
              typed('"Yangi xona" deb yozing.', 'но́вая ко́мната', 'ко́мната — она́.'),
              pick(
                '«чи́стый» ning teskarisi:',
                ['гря́зный', 'плохо́й', 'ма́ленький'],
                0,
                'toza — iflos.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Но́вый дом.', 'Но́вая ко́мната.', 'Но́вое окно́.'],
                2,
                'Yangi deraza.',
                'Но́вое окно́.'
              ),
              pick('… у вас маши́на?', ['Кака́я', 'Како́й', 'Како́е'], 0, 'маши́на — она́.'),
              typed('(хоро́ший) … по́вар', 'хоро́ший', "по́вар — он, shakl o'zgarmaydi."),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: narsa qandayligini so'rayman va aytaman; sifat oxirini otning jinsiga moslayman.

**Ertaga:** ikkinchi kvartira. Hamma narsasi bor, faqat… noto'g'ri joyda.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'xona-jihozlari',
      title: 'Xonada nima bor?',
      summary:
        "Karavot, shkaf, muzlatkich: xonani tasvirlaysiz va eshitib tanib olasiz. Jasur esa juda g'alati kvartirada.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('(большо́й) … ко́мната', 'больша́я', 'она́ → -ая (kecha).'),
              pick('"Toza"', ['чи́стый', 'краси́вый', 'гря́зный'], 0, 'чи́стый — toza.'),
              typed('Стол в … . (ко́мната)', 'ко́мнате', '-а → -е (5-hafta).'),
              pick(
                '«У вас есть…?» — bu…',
                ['Sizda … bormi?', 'Siz … misiz?', 'Sizga … kerakmi?'],
                0,
                '3-hafta, 3-kun.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Кака́я кварти́ра?', 'Како́й кабине́т?', 'Каки́е ко́мнаты?'],
                0,
                'Qanday kvartira?',
                'Кака́я кварти́ра?'
              ),
              pick('По́вар … ку́хне.', ['в', 'на', '—'], 1, 'на ку́хне.'),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: jihozlar",
          minutes: 6,
          core: true,
          body: "Har so'zni o'rganganda uyingizdagi shu narsaga **qarang yoki qo'l tekkizing**.",
          data: {
            vocab: true,
            words: [
              word('крова́ть', 'karavot (она́)', { hint: 'kravat', example: 'больша́я крова́ть' }),
              word('стул', 'stul', { hint: 'stul', example: 'но́вый стул' }),
              word('шкаф', 'shkaf', { hint: 'shkaf', example: 'Ве́щи в шкафу́.' }),
              word('дива́н', 'divan', { hint: 'divan', example: 'Кот на дива́не.' }),
              word('холоди́льник', 'muzlatkich', {
                hint: 'xaladilnik',
                example: 'Сок в холоди́льнике.',
              }),
              word('плита́', 'plita', { hint: 'plita', example: 'Суп на плите́.' }),
              word('душ', 'dush', { hint: 'dush', example: 'Он в ду́ше.' }),
              word('ва́нная', 'vannaxona', {
                hint: 'vannaya',
                example: 'Мы́ло в ва́нной. (в ва́нной — tayyor)',
              }),
              word('дверь', 'eshik (она́)', { hint: 'dvyer', example: 'Дверь спра́ва.' }),
              word('свет', "chiroq, yorug'lik", { hint: 'svyet', example: 'Здесь есть свет?' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '27-epizod: «Холодильник в ванной»',
          minutes: 8,
          core: true,
          body: `Ikkinchi e'lon. Kvartira katta, uy egasi juda mehribon. Hammasi joyida… deyarli.

**Yordamchi so'zlar** (yodlash shart emas): **в ва́нной** — vannaxonada; **всё** — hammasi.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Xona',
                lines: [
                  line(
                    'olga',
                    'Вот на́ша кварти́ра. Она́ больша́я и краси́вая.',
                    'Mana kvartiramiz. U katta va chiroyli.',
                    'Uy egasi'
                  ),
                  line(
                    'jasur',
                    'Да, краси́вая! А что есть в ко́мнате?',
                    'Ha, chiroyli! Xonada nimalar bor?'
                  ),
                  line('olga', 'Стол, стул и шкаф.', 'Stol, stul va shkaf.', 'Uy egasi'),
                  line('jasur', 'А крова́ть есть?', 'Karavot bormi?'),
                  line(
                    'olga',
                    'Есть дива́н. Ста́рый, но хоро́ший.',
                    'Divan bor. Eski, lekin yaxshi.',
                    'Uy egasi'
                  ),
                  line('jasur', 'Хорошо́. А холоди́льник?', 'Yaxshi. Muzlatkich-chi?'),
                  line(
                    'olga',
                    'Коне́чно, есть! Он в ва́нной.',
                    'Albatta, bor! U vannaxonada.',
                    'Uy egasi'
                  ),
                  line('jasur', 'В ва́нной?! Почему́?', 'Vannaxonada?! Nega?'),
                ],
              },
              {
                title: '2-sahna. Oshxona',
                lines: [
                  line(
                    'olga',
                    'Потому́ что ку́хня ма́ленькая, а плита́ больша́я.',
                    'Chunki oshxona kichkina, plita esa katta.',
                    'Uy egasi'
                  ),
                  line('jasur', 'Поня́тно. А где душ?', 'Tushunarli. Dush qayerda?'),
                  line('olga', 'Душ на ку́хне.', 'Dush oshxonada.', 'Uy egasi'),
                  line(
                    'jasur',
                    'Душ на ку́хне, а холоди́льник в ва́нной?!',
                    'Dush oshxonada, muzlatkich vannaxonadami?!'
                  ),
                  line('olga', 'Да. Э́то норма́льно!', 'Ha. Bu normal!', 'Uy egasi'),
                  line(
                    'jasur',
                    'Спаси́бо… А где дверь? До свида́ния!',
                    'Rahmat… Eshik qayerda? Xayr!'
                  ),
                ],
              },
            ],
            choice: pick(
              "Xona ko'ryapsiz. Karavot borligini bilmoqchisiz. Nima deysiz?",
              ['Крова́ть есть?', 'Крова́ть где вы?', 'Кака́я крова́ть?'],
              0,
              "«… есть?» — eng qisqa va to'g'ri savol."
            ),
            after:
              "Jasur zinadan kulib tushdi. Dimaga yozdi: «Душ — на кухне». Dima javob berdi: «Удобно! Суп и душ». Kechqurun xostelga qaytdi, u yerda esa bitta mehmon telefonini baland ko'tarib yuribdi: internet qidiryapti…",
          },
        },
        {
          type: 'grammar',
          title: 'Xonani tasvirlash: «В ко́мнате есть…»',
          minutes: 5,
          body: `Tartib o'zbekchadagidek: avval **qayerda**, keyin **nima bor**.

> **В ко́мнате есть** стол и дива́н. — Xonada stol va divan **bor**.

**«Есть» qachon tushadi?** Borligi ma'lum, faqat **qayerdaligi** yoki **qandayligi** muhim bo'lsa:

| Savol | Javob |
|---|---|
| Стол **есть**? — bormi? | Да, **есть**. |
| **Где** стол? | Стол **в ко́мнате**. |
| **Како́й** стол? | Стол **но́вый**. |

**-ь bilan tugagan so'zlar** он ham, она́ ham bo'lishi mumkin, yodlash kerak: **крова́ть, дверь** — она́ (но́в**ая** дверь).

**Ikki tayyor ibora:** в **шкафу́** — shkafda, в **ва́нной** — vannaxonada.`,
          data: {
            hide: 'ru',
            words: [
              word('Что есть в ко́мнате?', 'Xonada nimalar bor?'),
              word('В ко́мнате есть крова́ть и шкаф.', 'Xonada karavot va shkaf bor.'),
              word('Ве́щи в шкафу́.', 'Narsalar shkafda.'),
              word('Холоди́льник на ку́хне.', 'Muzlatkich oshxonada.'),
              word('Дверь ста́рая.', 'Eshik eski.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tinglang: qaysi xona?',
          minutes: 6,
          body: `Uchta xona bor. Avval tasvirlarni o'qing, keyin tinglang va qaysi xona ekanini toping.

- **A xona:** katta karavot, yangi shkaf, kichkina deraza
- **B xona:** eski divan, stol, ikkita stul
- **C xona:** plita, muzlatkich, katta stol`,
          data: {
            questions: [
              pick(
                'Qaysi xona?',
                ['A', 'B', 'C'],
                1,
                'В ко́мнате ста́рый дива́н. — Eski divan: B.',
                'В ко́мнате ста́рый дива́н.'
              ),
              pick(
                'Qaysi xona?',
                ['A', 'B', 'C'],
                2,
                'Здесь есть плита́ и холоди́льник. — C.',
                'Здесь есть плита́ и холоди́льник.'
              ),
              pick(
                'Qaysi xona?',
                ['A', 'B', 'C'],
                0,
                'Здесь ма́ленькое окно́ и но́вый шкаф. — A.',
                'Здесь ма́ленькое окно́ и но́вый шкаф.'
              ),
              pick(
                'Qaysi xona?',
                ['A', 'B', 'C'],
                0,
                'Крова́ть больша́я. — Katta karavot: A.',
                'Крова́ть больша́я.'
              ),
              pick(
                'Bu qaysi joy?',
                ['oshxona', 'vannaxona', 'zal'],
                1,
                'Душ сле́ва, а мы́ло спра́ва. — Dush va sovun: vannaxona.',
                'Душ сле́ва, а мы́ло спра́ва.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: 'Talaffuz: «istol» emas, «стол»',
          minutes: 4,
          body: `O'zbekchada so'z boshida ikki undosh kam uchraydi, shuning uchun og'iz o'zi unli qo'shib yuboradi: "istol", "ishkaf", "divir". Ruslar buni darhol sezadi.

**Mashq:** «ссс…» deb cho'zing va to'xtamay «тол» deng: ссс-тол.`,
          data: {
            words: [
              word('стол', 'stol ("istol" emas)'),
              word('стул', 'stul'),
              word('шкаф', 'shkaf ("ishkaf" emas)'),
              word('дверь', 'eshik ("diver" emas)'),
              word('свет', 'chiroq ("sivet" emas)'),
              word('плита́', 'plita'),
              word('крова́ть', 'karavot'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Gapiring: mening xonam',
          minutes: 5,
          body: `O'rningizdan turmasdan atrofga qarang va **6 ta gap** ayting:

1. Xonada nima bor (3 ta narsa): «В ко́мнате есть…»
2. Bittasi qanday: «Стол но́вый.»
3. Bittasi qayerda: «Окно́ сле́ва.»
4. Muzlatkich qayerda?
5. Xona katta-kichikmi?
6. Xona tozami? (Rostini ayting!)

**Namuna:** «В ко́мнате есть стол, стул и дива́н. Дива́н ста́рый. Окно́ спра́ва. Холоди́льник на ку́хне. Ко́мната ма́ленькая, но чи́стая.»`,
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick(
                '«холоди́льник» — bu…',
                ['plita', 'muzlatkich', 'shkaf'],
                1,
                'холоди́льник — muzlatkich.'
              ),
              typed('(но́вый) … дверь', 'но́вая', 'дверь — она́.'),
              typed('Кот на … . (дива́н)', 'дива́не', 'дива́н + е.'),
              pick(
                'Nimani eshitdingiz?',
                ['Где душ?', 'Где стул?', 'Где дверь?'],
                1,
                'Stul qayerda?',
                'Где стул?'
              ),
              pick(
                '"Narsalar shkafda."',
                ['Ве́щи в шкафу́.', 'Ве́щи на шкаф.', 'Ве́щи шкаф.'],
                0,
                'в шкафу́ — tayyor ibora.'
              ),
              typed(
                '"Karavot bormi?" deb yozing.',
                ['Крова́ть есть?', 'Есть крова́ть?', 'У вас есть крова́ть?'],
                '… есть?'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: xonada nima borligini aytaman; narsa qayerda va qandayligini tasvirlayman; «стол» ni unli qo'shmasdan aytaman.

**Ertaga:** xostelda bir kechada hamma narsa buziladi. «Не рабо́тает!»`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'bu-shu-etot',
      title: '«Не работает!» va этот, эта, это',
      summary:
        "Internet, rozetka, issiq suv: nosozlikni aytishni o'rganasiz. Va «bu» so'zining to'rtta shakli.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('"Eshik"', ['дверь', 'душ', 'дива́н'], 0, 'дверь — eshik.'),
              typed('Суп на … . (плита́)', 'плите́', '-а → -е.'),
              typed('(ста́рый) … шкаф', 'ста́рый', 'шкаф — он.'),
              pick(
                'Nimani eshitdingiz?',
                ['Он не рабо́тает.', 'Он мно́го рабо́тает.', 'Она́ не рабо́тает.'],
                0,
                'U ishlamaydi.',
                'Он не рабо́тает.'
              ),
              pick('Что есть … ко́мнате?', ['в', 'на', '—'], 0, 'в ко́мнате.'),
              typed('"Kechirasiz" deb yozing.', 'Извини́те', 'Извини́те — kechirasiz (1-hafta).'),
            ],
          },
        },
        {
          type: 'quiz',
          title: "O'zingiz toping: «bu» ning shakllari",
          minutes: 5,
          body: `O'zbekchada "bu" bitta. Ruschada nechta? Qarang:

- **э́тот** дом, **э́тот** шкаф
- **э́та** ко́мната, **э́та** дверь
- **э́то** окно́, **э́то** мы́ло
- **э́ти** ве́щи, **э́ти** ключи́`,
          data: {
            questions: [
              pick(
                "«э́та» qaysi so'zlar bilan keldi?",
                ['он', 'она́', 'оно́'],
                1,
                'э́та — она́: ikkalasida ham «а».'
              ),
              typed('… телефо́н (bu)', 'э́тот', 'телефо́н — он → э́тот.'),
              typed('… су́мка (bu)', 'э́та', 'су́мка — она́ → э́та.'),
              pick('… докуме́нты', ['э́тот', 'э́то', 'э́ти'], 2, "ko'plik → э́ти."),
              pick(
                '… полоте́нце (sochiq)',
                ['э́та', 'э́то', 'э́тот'],
                1,
                '-е bilan tugasa — оно́ → э́то.'
              ),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Э́тот, э́та, э́то, э́ти va «нет све́та»',
          minutes: 7,
          core: true,
          body: `| Kim | Bu | Anavi |
|---|---|---|
| он | э́т**от** дом | т**от** дом |
| она́ | э́т**а** ко́мната | т**а** ко́мната |
| оно́ | э́т**о** окно́ | т**о** окно́ |
| они́ | э́т**и** ве́щи | т**е** ве́щи |

**Diqqat, ikkita har xil gap:**

- **Э́то** ко́мната. — Bu — xona. (nima ekanini aytyapman, «э́то» o'zgarmaydi)
- **Э́та** ко́мната но́вая. — **Bu xona** yangi. (qaysi xona ekanini aytyapman)

**Buzilgan narsa haqida:**

- «… **не рабо́тает**» — ishlamayapti: Интерне́т не рабо́тает.

**Biror narsa yo'q bo'lsa** — «нет» + so'z oxiri o'zgaradi. Qoidasi 11-haftada, hozir tayyor yodlang:

- **нет све́та** — chiroq yo'q
- **нет воды́** — suv yo'q
- **нет интерне́та** — internet yo'q`,
          data: {
            hide: 'ru',
            words: [
              word('Э́тот шкаф но́вый.', 'Bu shkaf yangi.'),
              word('Э́та розе́тка не рабо́тает.', 'Bu rozetka ishlamayapti.'),
              word('А та розе́тка рабо́тает.', 'Anavi rozetka esa ishlayapti.'),
              word('Э́ти ключи́ ва́ши?', 'Bu kalitlar siznikimi?'),
              word('Извини́те, нет воды́.', "Kechirasiz, suv yo'q."),
              word('Почему́ нет све́та?', "Nega chiroq yo'q?"),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: xonadagi muammolar",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('э́тот', 'bu, shu (bu uy)', { hint: 'etat', example: 'э́тот дом' }),
              word('тот', 'anavi', { hint: 'tot', example: 'тот дом' }),
              word('интерне́т', 'internet', { hint: 'internet', example: 'Интерне́т не рабо́тает.' }),
              word('паро́ль', 'parol', { hint: 'parol', example: 'Како́й паро́ль?' }),
              word('розе́тка', 'rozetka', { hint: 'razetka', example: 'Где розе́тка?' }),
              word('полоте́нце', 'sochiq', { hint: 'palatentse', example: 'чи́стое полоте́нце' }),
              word('мы́ло', 'sovun', { hint: 'mila', example: 'Мы́ло в ва́нной.' }),
              word('тёплый', 'iliq (qanaqa?)', { hint: 'tyopliy', example: 'тёплая вода́' }),
              word('холо́дный', 'sovuq (qanaqa?)', { hint: 'xalodniy', example: 'холо́дная вода́' }),
              word('горя́чий', 'issiq (qaynoq)', { hint: 'garyachiy', example: 'горя́чий чай' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '28-epizod: «Нет света!»',
          minutes: 7,
          body: `Kechki soat 22:00. Jasur divanda endi uxlamoqchi edi…

**Yordamchi so'zlar** (yodlash shart emas): **ка́бель** — sim, kabel; **смотри́те** — qarang.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Internet',
                lines: [
                  line(
                    'madina',
                    'Извини́те, интерне́т не рабо́тает.',
                    'Kechirasiz, internet ishlamayapti.',
                    'Mehmon'
                  ),
                  line('jasur', 'А како́й у вас паро́ль?', 'Parolingiz qanday?'),
                  line('madina', 'Вот э́тот.', 'Mana bu.', 'Mehmon'),
                  line('jasur', 'Э́то ста́рый паро́ль. А вот но́вый.', 'Bu eski parol. Mana yangisi.'),
                  line(
                    'madina',
                    'Спаси́бо! А э́та розе́тка то́же не рабо́тает.',
                    'Rahmat! Bu rozetka ham ishlamayapti.',
                    'Mehmon'
                  ),
                  line(
                    'jasur',
                    'Э́та не рабо́тает, а та рабо́тает.',
                    'Bunisi ishlamaydi, anavisi ishlaydi.'
                  ),
                ],
              },
              {
                title: "2-sahna. Qorong'ida",
                lines: [
                  line(
                    'viktor',
                    'Извини́те! Я в ду́ше! Вода́ холо́дная!',
                    'Kechirasiz! Men dushdaman! Suv sovuq!',
                    'Mehmon erkak'
                  ),
                  line('jasur', 'Холо́дная? А горя́чая есть?', "Sovuqmi? Issig'i bormi?"),
                  line(
                    'viktor',
                    'Нет! Ой… И све́та нет!',
                    "Yo'q! Voy… Chiroq ham yo'q!",
                    'Mehmon erkak'
                  ),
                  line('rustam', 'Жасу́р! Почему́ нет све́та?!', "Jasur! Nega chiroq yo'q?!"),
                  line(
                    'jasur',
                    'Я не зна́ю! Нет све́та, нет интерне́та…',
                    "Bilmayman! Chiroq yo'q, internet yo'q…"
                  ),
                  line(
                    'jasur',
                    'А, поня́тно! Смотри́те: э́то Ба́рсик и ка́бель!',
                    'A, tushunarli! Qarang: bu Barsik va kabel!'
                  ),
                ],
              },
            ],
            choice: pick(
              'Mehmonxonadasiz, issiq suv kelmayapti. Qabulxonaga nima deysiz?',
              ['Извини́те, вода́ холо́дная.', 'Извини́те, вода́ горя́чая.', 'Извини́те, я вода́.'],
              0,
              'холо́дная — sovuq.'
            ),
            after:
              "Barsik kabelni o'yinchoq deb o'ylabdi. Yarim soatda hammasi tuzaldi. Jasur tushundi: bu yerda uxlab bo'lmaydi! Ertaga Dima bilan e'lonlarni jiddiy o'qishadi. Savol bitta: ско́лько сто́ит?",
          },
        },
        {
          type: 'quiz',
          title: 'Muammoni ayting',
          minutes: 5,
          data: {
            questions: [
              pick(
                'Dushdan muzdek suv kelyapti:',
                ['Вода́ тёплая.', 'Вода́ холо́дная.', 'Вода́ чи́стая.'],
                1,
                'холо́дная — sovuq.'
              ),
              typed('Интерне́т не … .', 'рабо́тает', 'он → рабо́тает.'),
              pick(
                "Birdan qorong'i bo'ldi:",
                ['Нет воды́.', 'Нет све́та.', 'Нет интерне́та.'],
                1,
                'свет — chiroq.'
              ),
              pick('… чай (issiq)', ['горя́чий', 'холо́дный', 'гря́зный'], 0, 'горя́чий чай.'),
              typed(
                '"Parol qanday?" deb yozing.',
                ['Како́й паро́ль?', 'Како́й у вас паро́ль?'],
                'паро́ль — он → како́й.'
              ),
              pick(
                '«Э́та ко́мната ма́ленькая» — bu…',
                ['Bu — kichkina xona.', 'Bu xona kichkina.', 'Xona qani?'],
                1,
                'э́та ко́мната — bu xona.'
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
              word('Извини́те, душ не рабо́тает.', 'Kechirasiz, dush ishlamayapti.'),
              word('Нет горя́чей воды́.', "Issiq suv yo'q. (tayyor ibora)"),
              word('Э́то полоте́нце гря́зное.', 'Bu sochiq iflos.'),
              word('Где здесь розе́тка?', 'Bu yerda rozetka qayerda?'),
              word('Э́тот стул плохо́й, а тот хоро́ший.', 'Bu stul yomon, anavisi esa yaxshi.'),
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
              typed('… дверь (bu)', 'э́та', 'дверь — она́ → э́та.'),
              pick('«мы́ло» — bu…', ['sochiq', 'sovun', 'suv'], 1, 'мы́ло — sovun.'),
              pick(
                'Nimani eshitdingiz?',
                ['Нет воды́.', 'Нет све́та.', 'Вот вода́.'],
                0,
                "Suv yo'q.",
                'Нет воды́.'
              ),
              typed(
                '"Internet ishlamayapti." deb yozing.',
                'Интерне́т не рабо́тает.',
                'не рабо́тает.'
              ),
              pick(
                '«тот дом» — bu…',
                ['bu uy', 'anavi uy', 'qaysi uy'],
                1,
                'э́тот — bu, тот — anavi.'
              ),
              pick('… ве́щи мои́.', ['Э́то', 'Э́ти', 'Э́та'], 1, "ве́щи — ko'plik."),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: nima ishlamayotganini va nima yo'qligini aytaman; "bu xona" va "bu — xona" farqini bilaman.

**Ertaga:** 30 dan 100 gacha sonlar. Va narxi 30 dollarlik shubhali xona.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'sonlar-30-100',
      title: '«Сколько стоит?»: 30 dan 1000 gacha',
      summary:
        "O'nliklar, yuz va ming. Narx so'raysiz, e'lonlarni solishtirasiz va 30 dollarlik xonaning sirini ochasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed(
                'Eshiting va raqam bilan yozing.',
                ['15', 'пятна́дцать'],
                'пятна́дцать — 15.',
                'пятна́дцать'
              ),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['20', 'два́дцать'],
                'два́дцать — 20.',
                'два́дцать'
              ),
              pick(
                '"Bu xona yangi."',
                ['Э́то ко́мната но́вая.', 'Э́та ко́мната но́вая.', 'Э́тот ко́мната но́вая.'],
                1,
                'ко́мната — она́ → э́та.'
              ),
              pick('«горя́чий» — bu…', ['sovuq', 'iliq', 'issiq'], 2, 'горя́чий — issiq.'),
              typed(
                '"Chiroq yo\'q." deb yozing.',
                ['Нет све́та.', 'Све́та нет.'],
                'нет све́та — tayyor ibora.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Э́тот стул.', 'Э́та дверь.', 'Э́ти ключи́.'],
                1,
                'Bu eshik.',
                'Э́та дверь.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: katta sonlar",
          minutes: 6,
          core: true,
          body: `Naqshni toping: **пять** + деся́т, **шесть** + деся́т… Faqat 40 va 90 boshqacha.`,
          data: {
            vocab: true,
            words: [
              word('три́дцать', '30', { hint: 'tritsat' }),
              word('со́рок', '40 (alohida yodlang)', { hint: 'sorak' }),
              word('пятьдеся́т', '50', { hint: 'pitdisyat' }),
              word('шестьдеся́т', '60', { hint: 'shizdisyat' }),
              word('се́мьдесят', '70', { hint: 'syemdisyat' }),
              word('во́семьдесят', '80', { hint: 'vosimdisyat' }),
              word('девяно́сто', '90 (alohida yodlang)', { hint: 'divinosta' }),
              word('сто', '100', { hint: 'sto' }),
              word('ты́сяча', '1000', { hint: 'tisicha' }),
              word('Ско́лько сто́ит?', 'Qancha turadi?', {
                hint: 'skolka stoit',
                example: 'Ско́лько сто́ит ко́мната?',
              }),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Sonlarni qurish: сто пятьдеся́т шесть',
          minutes: 6,
          body: `Xuddi o'zbekchadagidek: kattadan kichikka, hech qanday bog'lovchisiz.

| Son | Ruscha | O'zbekcha |
|---|---|---|
| 21 | два́дцать оди́н | yigirma bir |
| 45 | со́рок пять | qirq besh |
| 99 | девяно́сто де́вять | to'qson to'qqiz |
| 150 | сто пятьдеся́т | yuz ellik |
| 187 | сто во́семьдесят семь | yuz sakson yetti |

**Urg'uga quloq soling:** пятьдес**я́т**, шестьдес**я́т** — oxirida; **се́**мьдесят, **во́**семьдесят — boshida.

**Adashtirmang:** пят**на́дцать** — 15, пят**ьдеся́т** — 50. «-надцать» — o'n bir… o'n to'qqiz, «-десят» — o'nliklar.

**Narx:** «**Ско́лько сто́ит** + narsa?» — «Ско́лько сто́ит су́мка?» Pul nomi hozircha tayyor: сто **до́лларов**, пятьдеся́т **ты́сяч**.`,
          data: {
            hide: 'ru',
            words: [
              word('три́дцать пять', '35'),
              word('со́рок де́вять', '49'),
              word('се́мьдесят два', '72'),
              word('сто два́дцать', '120'),
              word('Ско́лько сто́ит э́тот телефо́н?', 'Bu telefon qancha turadi?'),
              word('Девяно́сто до́лларов.', "To'qson dollar."),
              word('Пятьдеся́т ты́сяч.', 'Ellik ming.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Quloq mashqi: qaysi son?',
          minutes: 5,
          data: {
            questions: [
              typed(
                'Eshiting va raqam bilan yozing.',
                ['50', 'пятьдеся́т'],
                'пятьдеся́т — 50.',
                'пятьдеся́т'
              ),
              pick('Nimani eshitdingiz?', ['12', '20', '90'], 2, 'девяно́сто — 90.', 'девяно́сто'),
              typed('Eshiting va raqam bilan yozing.', ['40', 'со́рок'], 'со́рок — 40.', 'со́рок'),
              pick('Nimani eshitdingiz?', ['16', '60', '66'], 1, 'шестьдеся́т — 60.', 'шестьдеся́т'),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['85', 'во́семьдесят пять'],
                'во́семьдесят пять — 85.',
                'во́семьдесят пять'
              ),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['130', 'сто три́дцать'],
                'сто три́дцать — 130.',
                'сто три́дцать'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '29-epizod: «Тридцать долларов»',
          minutes: 8,
          core: true,
          body: `Oshxonada Dima va Jasur telefondan ijara e'lonlarini o'qishyapti.

**Yordamchi so'zlar** (yodlash shart emas): **до́рого** — qimmat; **до́лларов** — dollar; **свобо́дна** — bo'sh; **ещё** — yana.`,
          data: {
            scenes: [
              {
                title: "1-sahna. E'lonlar",
                lines: [
                  line(
                    'dima',
                    'Смотри́! Кварти́ра в це́нтре. Но́вая, больша́я, краси́вая!',
                    'Qara! Markazda kvartira. Yangi, katta, chiroyli!'
                  ),
                  line('jasur', 'Ско́лько сто́ит?', 'Qancha turadi?'),
                  line('dima', 'Ты́сяча до́лларов.', 'Ming dollar.'),
                  line('jasur', 'Ты́сяча?! О́чень до́рого!', 'Ming?! Juda qimmat!'),
                  line('dima', 'А э́та ко́мната — сто пятьдеся́т.', 'Bu xona esa — yuz ellik.'),
                  line('jasur', 'То́же до́рого.', 'Bu ham qimmat.'),
                  line(
                    'dima',
                    'О! Вот ко́мната — три́дцать до́лларов!',
                    "O! Mana xona — o'ttiz dollar!"
                  ),
                  line('jasur', 'Три́дцать?! А кака́я она́?', "O'ttiz?! U qanaqa?"),
                  line('dima', '«Ма́ленькая, но хоро́шая».', '«Kichkina, lekin yaxshi».'),
                  line('jasur', 'Нет! Э́то та ко́мната!', "Yo'q! Bu o'sha xona-ku!"),
                ],
              },
              {
                title: "2-sahna. Qo'ng'iroq",
                lines: [
                  line(
                    'jasur',
                    'Здра́вствуйте! Ко́мната свобо́дна? Ско́лько сто́ит?',
                    "Assalomu alaykum! Xona bo'shmi? Qancha turadi?"
                  ),
                  line(
                    'olga',
                    'Свобо́дна. Се́мьдесят до́лларов.',
                    "Bo'sh. Yetmish dollar.",
                    'Uy egasi'
                  ),
                  line('jasur', 'Шестьдеся́т?', 'Oltmishmi?'),
                  line(
                    'olga',
                    'Нет, не шестьдеся́т. Се́мьдесят! Семь, ноль.',
                    "Yo'q, oltmish emas. Yetmish! Yetti, nol.",
                    'Uy egasi'
                  ),
                  line('jasur', 'Поня́тно. А интерне́т есть?', 'Tushunarli. Internet bormi?'),
                  line(
                    'olga',
                    'Есть. Интерне́т — ещё два́дцать.',
                    'Bor. Internet — yana yigirma.',
                    'Uy egasi'
                  ),
                  line('jasur', 'Девяно́сто?! Спаси́бо… До свида́ния.', "To'qsonmi?! Rahmat… Xayr."),
                ],
              },
            ],
            choice: pick(
              'Narxni aniq eshitmadingiz: 60 yoki 70? Nima qilasiz?',
              ['«Повтори́те, пожа́луйста. Семь, ноль?»', '«Да, хорошо́.»', '«До́рого!»'],
              0,
              "Pul haqida gap ketsa, doim qayta so'rang va raqamlab ayting."
            ),
            after:
              "Birinchisi kichkina, ikkinchisida muzlatkich vannada, uchinchisi qimmat. Jasur ma'yus o'tiribdi. Shu payt eshikdan Anna Sergeyevna kirdi: Barsikni qidirib kelgan.",
          },
        },
        {
          type: 'exercise',
          title: "O'qing: uchta e'lon",
          minutes: 5,
          body: `Lug'atsiz o'qing va solishtiring.

> **№1. Комната.** Маленькая, чистая. Кровать, шкаф. Рядом метро. Кухня большая. **80 долларов.**
>
> **№2. Квартира.** Новая, красивая. Второй этаж. Холодильник, плита, интернет. Далеко метро. **190 долларов.**
>
> **№3. Комната в центре.** Старый дом. Диван, стол. Горячая вода — иногда. **45 долларов.**

**Savollar:** 1) Eng arzoni qaysi va unda nima muammo? 2) Internet qayerda bor? 3) Metroga eng yaqini qaysi?

**Javoblar:** 1) №3, issiq suv ba'zan bo'ladi. 2) №2 da. 3) №1.

Endi narxlarni **ovoz chiqarib** ayting: 80, 190, 45. Qaysi birini tanlardingiz va nega? «Потому́ что…»`,
        },
        {
          type: 'video',
          title: 'Misha ayiq va 100 ochko (ixtiyoriy)',
          url: 'https://www.youtube.com/watch?v=UxiweiXuBJE',
          sourceName: 'Learn Russian with a Story',
          body: `Vanya va buvisi halqa otish o'ynashyapti. Kim birinchi 100 ochko (**очко́в** — ochko) yig'adi? 7 daqiqa, 20 dan 100 gacha hamma o'nliklar bor.

Javob: buvisi! 60 + 40 = 100.`,
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 4,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Ско́лько сто́ит ко́мната?', 'Xona qancha turadi?'),
              word('Сто де́сять до́лларов.', "Yuz o'n dollar."),
              word('Со́рок ты́сяч.', 'Qirq ming.'),
              word('Э́то до́рого.', 'Bu qimmat.'),
              word('Повтори́те, пожа́луйста: се́мьдесят?', 'Takrorlang, iltimos: yetmishmi?'),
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
              pick('«со́рок» — bu…', ['14', '40', '44'], 1, 'со́рок — 40.'),
              typed('"Qancha turadi?" deb yozing.', 'Ско́лько сто́ит?', 'Ско́лько сто́ит?'),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['70', 'се́мьдесят'],
                'се́мьдесят — 70.',
                'се́мьдесят'
              ),
              pick(
                '95 — bu…',
                ['девятна́дцать', 'девяно́сто пять', 'де́вять пять'],
                1,
                'девяно́сто + пять.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['150', '115', '105'],
                0,
                'сто пятьдеся́т — 150.',
                'сто пятьдеся́т'
              ),
              pick('«ты́сяча» — bu…', ['yuz', 'ming', 'million'], 1, 'ты́сяча — ming.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: 1000 gacha asosiy sonlarni tushunaman; narx so'rayman; sonni aniqlashtirib, qayta so'rayman.

**Ertaga:** Anna Sergeyevnaning taklifi. Xona zo'r, faqat qo'shnisi… tanish.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'ijara-suhbati',
      title: 'Ijara: uy egasi bilan suhbat',
      summary:
        "Uy egasiga 5 ta savol berasiz: narx, qo'shni, tinchlik, internet. Jasur nihoyat uy topadi.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed(
                'Eshiting va raqam bilan yozing.',
                ['60', 'шестьдеся́т'],
                'шестьдеся́т — 60.',
                'шестьдеся́т'
              ),
              pick(
                '"Qancha turadi?"',
                ['Ско́лько сто́ит?', 'Где нахо́дится?', 'Како́й а́дрес?'],
                0,
                'Ско́лько сто́ит?'
              ),
              typed('… кварти́ра (bu)', 'э́та', 'кварти́ра — она́.'),
              typed('(хоро́ший) … ко́мната', 'хоро́шая', 'она́ → -ая.'),
              pick('«розе́тка» — bu…', ['sochiq', 'rozetka', 'parol'], 1, 'розе́тка — rozetka.'),
              pick(
                'Nimani eshitdingiz?',
                ['Сто два́дцать.', 'Сто двена́дцать.', 'Сто де́сять.'],
                0,
                '120.',
                'Сто два́дцать.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: ijara",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('хозя́ин', 'uy egasi (erkak)', { hint: 'xazyain', example: 'Кто здесь хозя́ин?' }),
              word('хозя́йка', 'uy egasi (ayol)', {
                hint: 'xazyayka',
                example: 'Э́то на́ша хозя́йка.',
              }),
              word('сосе́д', "qo'shni (erkak)", { hint: 'sasyet', example: 'Мой сосе́д — студе́нт.' }),
              word('сосе́дка', "qo'shni (ayol)", {
                hint: 'sasyetka',
                example: 'Моя́ сосе́дка — врач.',
              }),
              word('ме́сяц', 'oy (30 kun)', { hint: 'myesits', example: 'Сто до́лларов в ме́сяц.' }),
              word('опла́та', "to'lov", { hint: 'aplata', example: 'Когда́ опла́та?' }),
              word('ти́хо', 'tinch, jim', { hint: 'tixa', example: 'Здесь ти́хо.' }),
              word('шу́мно', 'shovqin', { hint: 'shumna', example: 'На у́лице шу́мно.' }),
              word('удо́бно', 'qulay', { hint: 'udobna', example: 'Э́то удо́бно.' }),
              word('свобо́дный', "bo'sh", { hint: 'svabodniy', example: 'свобо́дная ко́мната' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '30-epizod: «Кто сосед?»',
          minutes: 8,
          core: true,
          body: `Anna Sergeyevna qabulxonadagi divanda yostiq va adyol turganini ko'rib qoldi.

**Yordamchi so'zlar** (yodlash shart emas): **я хочу́ снять ко́мнату** — xona ijaraga olmoqchiman; **в ме́сяц** — oyiga.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Divan',
                lines: [
                  line(
                    'anna',
                    'Жасу́р, вы здесь спи́те? На дива́не?!',
                    'Jasur, shu yerda uxlaysizmi? Divandami?!'
                  ),
                  line(
                    'jasur',
                    'Да… Я хочу́ снять ко́мнату. Но э́та ма́ленькая, а та дорога́я.',
                    'Ha… Xona ijaraga olmoqchiman. Lekin bunisi kichkina, anavisi qimmat.'
                  ),
                  line(
                    'anna',
                    'Жасу́р! У меня́ есть свобо́дная ко́мната!',
                    "Jasur! Menda bo'sh xona bor!"
                  ),
                  line('jasur', 'У вас?! А где вы живёте?', 'Sizdami?! Qayerda yashaysiz?'),
                  line(
                    'anna',
                    'Ря́дом! У́лица Навои́, дом четы́рнадцать.',
                    "Shu yerda! Navoiy ko'chasi, 14-uy."
                  ),
                ],
              },
              {
                title: '2-sahna. Anna Sergeyevnaning uyi',
                lines: [
                  line(
                    'anna',
                    'Вот ко́мната. Крова́ть, шкаф, стол. Окно́ большо́е.',
                    'Mana xona. Karavot, shkaf, stol. Derazasi katta.'
                  ),
                  line('jasur', 'Кака́я чи́стая! И ти́хо!', 'Qanday toza! Va tinch!'),
                  line('anna', 'Да, здесь ти́хо и удо́бно.', 'Ha, bu yer tinch va qulay.'),
                  line('jasur', 'А холоди́льник… на ку́хне?', 'Muzlatkich… oshxonadami?'),
                  line('anna', 'Коне́чно, на ку́хне!', 'Albatta, oshxonada!'),
                  line('jasur', 'Отли́чно! Ско́лько сто́ит в ме́сяц?', "Zo'r! Oyiga qancha turadi?"),
                  line('anna', 'Пятьдеся́т до́лларов.', 'Ellik dollar.'),
                  line('jasur', 'Хорошо́! А кто сосе́д?', "Yaxshi! Qo'shni kim?"),
                  line(
                    'anna',
                    'Сосе́д? Вот он, на шкафу́. Но́чью он гуля́ет, иногда́ шу́мно.',
                    "Qo'shnimi? Mana u, shkaf ustida. Kechasi sayr qiladi, ba'zan shovqin bo'ladi."
                  ),
                  line('jasur', 'Ба́рсик?!', 'Barsik?!'),
                ],
              },
            ],
            choice: pick(
              'Xona sizga yoqdi. Keyingi eng muhim savol qaysi?',
              ['Ско́лько сто́ит в ме́сяц?', 'Кто вы?', 'Где моя́ су́мка?'],
              0,
              'в ме́сяц — oyiga.'
            ),
            after:
              "Jasur ko'chib o'tdi! Endi uning uy egasi — Anna Sergeyevna, qo'shnisi — Barsik. Birinchi oqshomda Anna Sergeyevna unga ro'yxat uzatdi: «Жасу́р, ры́нок бли́зко…» Bozorga borish kerak. Pul yetarmikan?",
          },
        },
        {
          type: 'grammar',
          title: '«Здесь ти́хо» va «ти́хая ко́мната»',
          minutes: 5,
          body: `Bitta ma'no, ikki shakl:

| Narsa qanday? | Umuman qanday? |
|---|---|
| ти́х**ая** ко́мната — tinch xona | Здесь ти́х**о**. — Bu yer tinch. |
| хоро́ш**ий** дом — yaxshi uy | Хорош**о́**! — Yaxshi! |
| удо́бн**ый** стул — qulay stul | Э́то удо́бн**о**. — Bu qulay. |

**Yonida ot bo'lsa** — sifat otga moslashadi. **Ot bo'lmasa**, holat haqida gapirsangiz — **-о**. Bu shakl hech qachon o'zgarmaydi.

Siz buni allaqachon bilasiz: хорошо́, пло́хо, бы́стро, ме́дленно, далеко́ — hammasi **-о**.

**Uy qidirish uchun ikkita tayyor ibora:**

- «**Я хочу́ снять ко́мнату**» — Xona ijaraga olmoqchiman;
- «**Ско́лько сто́ит в ме́сяц?**» — Oyiga qancha?`,
          data: {
            hide: 'ru',
            words: [
              word('Я хочу́ снять ко́мнату.', 'Xona ijaraga olmoqchiman.'),
              word('Здесь ти́хо?', 'Bu yer tinchmi?'),
              word('Но́чью здесь шу́мно.', 'Kechasi bu yer shovqin.'),
              word('Э́то о́чень удо́бно.', 'Bu juda qulay.'),
              word('Ко́мната свобо́дная?', "Xona bo'shmi?"),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tanlang: -о yoki sifat',
          minutes: 4,
          data: {
            questions: [
              pick('Здесь о́чень … .', ['ти́хий', 'ти́хо', 'ти́хая'], 1, "Ot yo'q → -о."),
              pick('… стул', ['Удо́бно', 'Удо́бный', 'Удо́бная'], 1, 'стул — он → -ый.'),
              typed('(свобо́дный) … ко́мната', 'свобо́дная', 'она́ → -ая.'),
              pick(
                'На ры́нке всегда́ … .',
                ['шу́мный', 'шу́мно', 'шу́мная'],
                1,
                'Holat → -о: bozorda doim shovqin.'
              ),
              pick('"Uy egasi (ayol)"', ['сосе́дка', 'хозя́йка', 'хозя́ин'], 1, 'хозя́йка.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: "Rolli o'yin: 5 ta savol",
          minutes: 7,
          body: `Uy egasiga qo'ng'iroq qilyapsiz. Salomdan keyin **5 ta savol** bering:

1. Xona bo'shmi?
2. Oyiga qancha turadi?
3. Internet va issiq suv bormi?
4. Bu yer tinchmi?
5. Manzil qanday?

**Javoblar:** 1) Ко́мната свобо́дная? 2) Ско́лько сто́ит в ме́сяц? 3) Интерне́т есть? А горя́чая вода́ есть? 4) Там ти́хо? 5) Како́й у вас а́дрес?

Endi **uy egasi bo'ling** va javob bering: narx, qavat, jihozlar. Bitta "yashirin muammo" qo'shing: kichkina, shovqin yoki muzlatkich vannada!

Suhbatni ovozga yozib oling.`,
        },
        {
          type: 'exercise',
          title: 'Yozing: uy egasiga xabar',
          minutes: 4,
          body: `E'longa javoban qisqa xabar yozing: salom, xona kerakligi, 2 ta savol, rahmat.

**Namuna:** Здравствуйте! Меня зовут Жасур. Я хочу снять комнату. Сколько стоит в месяц? Интернет есть? Спасибо!

**Tekshiring:** «Я хочу снять комнат**у**» (oxiri -у, tayyor ibora) · savol belgisi · salom va rahmat.`,
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick('«сосе́д» — bu…', ['uy egasi', "qo'shni", 'mehmon'], 1, "сосе́д — qo'shni."),
              typed('"Bu yer tinch." deb yozing.', ['Здесь ти́хо.', 'Тут ти́хо.'], 'Здесь + ти́хо.'),
              pick(
                '«Сто до́лларов в ме́сяц» — bu…',
                ['kuniga 100 dollar', 'oyiga 100 dollar', '100 oy'],
                1,
                'в ме́сяц — oyiga.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Э́то удо́бно.', 'Э́то шу́мно.', 'Здесь удо́бно.'],
                0,
                'Bu qulay.',
                'Э́то удо́бно.'
              ),
              typed('Я хочу́ снять … . (ко́мната)', 'ко́мнату', 'Tayyor ibora: снять ко́мнату.'),
              pick('«ти́хо» ning teskarisi:', ['удо́бно', 'шу́мно', 'бли́зко'], 1, 'tinch — shovqin.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: uy egasiga savol beraman; tinch yoki shovqin, qulay yoki noqulayligini aytaman; ijara haqida xabar yozaman.

**Ertaga:** yengil kun: ranglar va uch qavatli uyda kim yashashi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-6-uy-va-ranglar',
      title: 'Dam: ranglar va uy',
      summary: "Bor-yo'g'i 5 ta yangi so'z: ranglar. Sekin ruscha video va Jasurning yangi uyi.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: 1–6-haftalar',
          minutes: 5,
          core: true,
          data: {
            questions: [
              typed('(но́вый) … крова́ть', 'но́вая', 'крова́ть — она́.'),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['90', 'девяно́сто'],
                'девяно́сто — 90.',
                'девяно́сто'
              ),
              pick('Я … в Ташке́нте.', ['живу́', 'живёт', 'живёте'], 0, 'я живу́.'),
              pick('"Chunki"', ['почему́', 'потому́ что', 'когда́'], 1, 'потому́ что — chunki.'),
              pick(
                'Nimani eshitdingiz?',
                ['Душ не рабо́тает.', 'Свет не рабо́тает.', 'Душ рабо́тает.'],
                0,
                'Dush ishlamayapti.',
                'Душ не рабо́тает.'
              ),
              typed('… ве́щи (mening)', 'мои́', "ko'plik → мои́."),
              pick('По́вар …', ['гото́вит', 'звони́т', 'спит'], 0, 'гото́вить — ovqat qilmoq.'),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: ranglar",
          minutes: 4,
          core: true,
          body: "Rang ham sifat: **кра́сная** су́мка, **кра́сное** окно́. Ko'k uchun oxiri sal boshqacha: си́н**ий**, си́н**яя**, си́н**ее**.",
          data: {
            vocab: true,
            words: [
              word('кра́сный', 'qizil', { hint: 'krasniy', example: 'кра́сная маши́на' }),
              word('си́ний', "ko'k", { hint: 'siniy', example: 'си́няя су́мка' }),
              word('зелёный', 'yashil', { hint: 'zilyoniy', example: 'зелёный чай' }),
              word('бе́лый', 'oq', { hint: 'byeliy', example: 'бе́лый шкаф' }),
              word('чёрный', 'qora', { hint: 'chyorniy', example: 'чёрный чай, чёрный кот' }),
            ],
          },
        },
        {
          type: 'video',
          title: 'Uch qavatli uyda kim yashaydi?',
          minutes: 12,
          url: 'https://www.youtube.com/watch?v=VTCTURMJaD8',
          sourceName: 'Comprehensible Russian',
          body: `Rasm bilan, juda sekin. O'tgan haftadagi «на пе́рвом этаже́» va bu haftadagi **ку́хня, ва́нная, дверь, окно́** shu yerda.

Yangi so'zlar rasmdan tushunarli: **спа́льня** — yotoqxona; **гости́ная** — mehmonxona (uy ichida); **балко́н** — balkon; **лю́ди** — odamlar.

**Vazifa.** Kim qaysi qavatda?

Javob: birinchida — bir ayol; ikkinchida — buvi va bobo; uchinchida — qizcha va dadasi.

Uzoq tuyulsa, birinchi 6 daqiqasi yetarli.`,
        },
        {
          type: 'video',
          title: "Qo'shiq: «Радуга» (ixtiyoriy)",
          url: 'https://www.youtube.com/watch?v=SNgvt8xAtZ4',
          sourceName: 'КУКУТИКИ',
          body: `Bolalar qo'shig'i, 3 daqiqa. **Ра́дуга** — kamalak. **Кра́сный, си́ний, зелёный** ni eshitganda qo'l ko'taring.

Qo'shiqda yana ranglar bor, yodlash shart emas: **ора́нжевый** — to'q sariq; **жёлтый** — sariq; **голубо́й** — havorang; **фиоле́товый** — binafsha.`,
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi: yangi uy',
          minutes: 5,
          core: true,
          body: "O'qing, tinglang, keyin tarjimani oching. Jasur kimdan shikoyat qilyapti?",
          data: {
            hide: 'uz',
            words: [
              word(
                'Жасу́р живёт на у́лице Навои́, дом четы́рнадцать.',
                "Jasur Navoiy ko'chasi, 14-uyda yashaydi."
              ),
              word('Его́ ко́мната чи́стая и удо́бная.', 'Uning xonasi toza va qulay.'),
              word(
                'В ко́мнате есть бе́лый шкаф, стол и крова́ть.',
                'Xonada oq shkaf, stol va karavot bor.'
              ),
              word(
                'Хозя́йка — А́нна Серге́евна. Она́ о́чень хоро́шая!',
                'Uy egasi — Anna Sergeyevna. U juda yaxshi!'
              ),
              word(
                'Но есть сосе́д. Он не говори́т, не рабо́тает и не пла́тит.',
                "Lekin qo'shni bor. U gapirmaydi, ishlamaydi va pul to'lamaydi. (пла́тит — to'laydi)"
              ),
              word(
                'Днём он спит, а но́чью гуля́ет на шкафу́.',
                'Kunduzi uxlaydi, kechasi esa shkaf ustida sayr qiladi.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Rang ovi',
          minutes: 4,
          body: `Uyingizda har rangdan **bittadan narsa** toping va ayting: «Э́то кра́сная су́мка», «Э́тот стул чёрный».

Qizil, ko'k, yashil, oq, qora — beshta gap. Kimdir yoningizda bo'lsa, o'ynang: siz rangni ruscha aytasiz, u 10 soniyada topadi.

Bonus: narsani ruscha tasvirlang, u topsin: «Он на ку́хне. Он бе́лый и большо́й.» — «Холоди́льник!»`,
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-6',
      title: '6-nazorat va missiya: xona va nosozlik',
      summary:
        "15 savolli test. Keyin missiya: uy egasi bilan suhbat yoki mijozga xona ko'rsatish.",
      items: [
        {
          type: 'quiz',
          title: '6-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Izoh oxirida qaysi kunni takrorlash kerakligi yozilgan.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              typed('(краси́вый) … ко́мната', 'краси́вая', 'она́ → -ая (1-kun).'),
              pick('… у вас рабо́та?', ['Како́й', 'Кака́я', 'Како́е'], 1, 'рабо́та — она́ (1-kun).'),
              pick('«гря́зный» — bu…', ['toza', 'iflos', 'eski'], 1, 'гря́зный — iflos (1-kun).'),
              pick('"Muzlatkich"', ['холоди́льник', 'плита́', 'шкаф'], 0, 'холоди́льник (2-kun).'),
              typed('Мы́ло в … . (ва́нная)', 'ва́нной', 'Tayyor ibora: в ва́нной (2-kun).'),
              pick(
                'Nimani eshitdingiz?',
                ['В ко́мнате есть шкаф.', 'В ко́мнате есть стул.', 'В ко́мнате есть душ.'],
                1,
                'Xonada stul bor (2-kun).',
                'В ко́мнате есть стул.'
              ),
              typed('… окно́ (bu)', 'э́то', 'окно́ — оно́ → э́то (3-kun).'),
              pick(
                '"Suv yo\'q."',
                ['Не вода́.', 'Нет воды́.', 'Вода́ не есть.'],
                1,
                'Tayyor ibora: нет воды́ (3-kun).'
              ),
              typed(
                '"Rozetka ishlamayapti." deb yozing.',
                'Розе́тка не рабо́тает.',
                'не рабо́тает (3-kun).'
              ),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['55', 'пятьдеся́т пять'],
                'пятьдеся́т пять (4-kun).',
                'пятьдеся́т пять'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['140', '104', '114'],
                0,
                'сто со́рок — 140 (4-kun).',
                'сто со́рок'
              ),
              typed(
                '"Xona qancha turadi?" deb yozing.',
                'Ско́лько сто́ит ко́мната?',
                'Ско́лько сто́ит + narsa (4-kun).'
              ),
              pick('Но́чью здесь … .', ['ти́хо', 'ти́хий', 'ти́хая'], 0, "Ot yo'q → -о (5-kun)."),
              pick(
                '«хозя́ин» — bu…',
                ["qo'shni", 'uy egasi', 'boshliq'],
                1,
                'хозя́ин — uy egasi (5-kun).'
              ),
              pick(
                '… маши́на (qizil)',
                ['кра́сный', 'кра́сная', 'кра́сное'],
                1,
                'маши́на — она́ (6-kun).'
              ),
            ],
          },
        },
        // ---------------------------------------------- Kundalik hayot
        {
          type: 'words',
          title: "Missiya so'zlari: ijara e'loni",
          minutes: 4,
          goal: 'life',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('объявле́ние', "e'lon", { hint: 'abyavlyeniye' }),
              word('сдаётся', 'ijaraga beriladi', {
                hint: 'zdayotsa',
                example: 'Сдаётся ко́мната.',
              }),
              word('ме́бель', 'mebel (она́)', { hint: 'myebil', example: 'но́вая ме́бель' }),
              word('балко́н', 'balkon', { hint: 'balkon' }),
              word('ремо́нт', "ta'mir", { hint: 'rimont', example: 'хоро́ший ремо́нт' }),
              word('зало́г', 'garov puli', { hint: 'zalok' }),
              word('догово́р', 'shartnoma', { hint: 'dagavor' }),
              word('стира́льная маши́на', 'kir yuvish mashinasi', { hint: 'stiralnaya mashina' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: 'Namuna: uy egasiga savollar',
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
                    'Здра́вствуйте! Я хочу́ снять ко́мнату. Она́ свобо́дная?',
                    "Assalomu alaykum! Xona ijaraga olmoqchiman. U bo'shmi?",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Здра́вствуйте! Да, свобо́дная.',
                    "Assalomu alaykum! Ha, bo'sh.",
                    'Uy egasi'
                  ),
                  line('madina', 'Ско́лько сто́ит в ме́сяц?', 'Oyiga qancha turadi?', 'Siz'),
                  line(
                    'viktor',
                    'Во́семьдесят до́лларов. Зало́г — то́же во́семьдесят.',
                    'Sakson dollar. Garov ham — sakson.',
                    'Uy egasi'
                  ),
                  line('madina', 'Поня́тно. А ме́бель есть?', 'Tushunarli. Mebel bormi?', 'Siz'),
                  line(
                    'viktor',
                    'Есть крова́ть, шкаф и стира́льная маши́на.',
                    'Karavot, shkaf va kir yuvish mashinasi bor.',
                    'Uy egasi'
                  ),
                  line('madina', 'Там ти́хо?', 'U yer tinchmi?', 'Siz'),
                  line(
                    'viktor',
                    'Да, о́чень ти́хо. Ремо́нт но́вый.',
                    "Ha, juda tinch. Ta'miri yangi.",
                    'Uy egasi'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: "E'lonni tushunasizmi?",
          minutes: 3,
          goal: 'life',
          body: `> **Сдаётся квартира.** 3 этаж, балкон, новая мебель. Стиральная машина не работает. 95 долларов в месяц, залог 50.`,
          data: {
            questions: [
              pick(
                'Nima buzilgan?',
                ['balkon', 'kir yuvish mashinasi', 'mebel'],
                1,
                'стира́льная маши́на не рабо́тает.'
              ),
              typed('Oyiga necha dollar?', '95', 'девяно́сто пять.'),
              pick(
                'Kvartira qaysi qavatda?',
                ['birinchi', 'ikkinchi', 'uchinchi'],
                2,
                '3 эта́ж — тре́тий.'
              ),
              pick(
                '«зало́г 50» — bu…',
                ['50 dollar garov', '50 kun', '50-uy'],
                0,
                'зало́г — garov puli.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: "Missiya: e'lon va 3 ta savol",
          minutes: 10,
          goal: 'life',
          body: `**1-qadam. Haqiqiy e'lon toping.** Ijara e'lonlari saytida yoki Telegram kanalida bitta **ruscha** e'lonni oching. Tanish so'zlarni belgilang: qavat, narx, mebel. Hammasini tushunish shart emas.

E'lon topolmasangiz, yuqoridagi testdagisini oling.

**2-qadam. Uy egasiga 3 ta savol** tayyorlang. Kamida bittasi narx haqida, bittasi buzuq yoki yo'q narsa haqida bo'lsin.

**3-qadam. Suhbatni ovozga yozib oling:** salom, «Я хочу́ снять ко́мнату», 3 ta savol, rahmat.

> Haqiqiy uy egasiga yozish shart emas. Hech qachon uyni ko'rmasdan pul o'tkazmang.

**O'zingizni baholang**, har biriga 1 ball: salom va rahmat bor · 3 ta savol · sonlar aniq · sifat otga mos · 5 soniyadan uzoq to'xtamadim.`,
        },
        // ---------------------------------------------- Ish
        {
          type: 'words',
          title: "Missiya so'zlari: xona va xizmat",
          minutes: 4,
          goal: 'work',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('кондиционе́р', 'konditsioner', { hint: 'kanditsianer' }),
              word('ла́мпа', 'lampa', { hint: 'lampa' }),
              word('кран', "jo'mrak", { hint: 'kran' }),
              word('замо́к', 'qulf', { hint: 'zamok', example: "за́мок — qasr! Urg'uga e'tibor." }),
              word('ма́стер', 'usta', { hint: 'mastir' }),
              word('убо́рка', "tozalash, yig'ishtirish", { hint: 'uborka' }),
              word('поду́шка', 'yostiq', { hint: 'padushka' }),
              word('одея́ло', "ko'rpa, adyol", { hint: 'adiyala' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: 'Namuna: mijoz va usta',
          minutes: 4,
          goal: 'work',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: '1-sahna. Mijozga xona',
                lines: [
                  line(
                    'olga',
                    'Здра́вствуйте! Кака́я у вас ко́мната?',
                    'Assalomu alaykum! Xonangiz qanday?',
                    'Mijoz'
                  ),
                  line(
                    'madina',
                    'Больша́я и чи́стая. Есть крова́ть, шкаф и кондиционе́р.',
                    'Katta va toza. Karavot, shkaf va konditsioner bor.',
                    'Siz'
                  ),
                  line('olga', 'Ско́лько сто́ит?', 'Qancha turadi?', 'Mijoz'),
                  line('madina', 'Со́рок пять до́лларов.', 'Qirq besh dollar.', 'Siz'),
                ],
              },
              {
                title: "2-sahna. Ustaga qo'ng'iroq",
                lines: [
                  line(
                    'madina',
                    'Здра́вствуйте! В ко́мнате три не рабо́тает кран.',
                    "Assalomu alaykum! 3-xonada jo'mrak ishlamayapti.",
                    'Siz'
                  ),
                  line('viktor', 'Поня́тно. А вода́ есть?', 'Tushunarli. Suv bormi?', 'Usta'),
                  line(
                    'madina',
                    'Есть холо́дная. Нет горя́чей воды́.',
                    "Sovug'i bor. Issiq suv yo'q.",
                    'Siz'
                  ),
                  line('viktor', 'Хорошо́. Я ря́дом!', 'Yaxshi. Men yaqindaman!', 'Usta'),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Muammoni xabar qiling',
          minutes: 3,
          goal: 'work',
          data: {
            questions: [
              pick(
                'Eshik qulflanmayapti:',
                ['Замо́к не рабо́тает.', 'Ла́мпа не рабо́тает.', 'Кран не рабо́тает.'],
                0,
                'замо́к — qulf.'
              ),
              pick('Kimni chaqirasiz?', ['ма́стер', 'поду́шка', 'убо́рка'], 0, 'ма́стер — usta.'),
              typed('Кондиционе́р не … .', 'рабо́тает', 'он → рабо́тает.'),
              pick(
                'Nimani eshitdingiz?',
                ['Поду́шка чи́стая.', 'Одея́ло чи́стое.', 'Полоте́нце чи́стое.'],
                1,
                "Ko'rpa toza.",
                'Одея́ло чи́стое.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: "Missiya: xonani ko'rsating va nosozlikni ayting",
          minutes: 10,
          goal: 'work',
          body: `**1-qadam. Mijozga tasvirlang.** Mehmonxona xonasi, ofis, do'kon zali yoki o'zingiz ishlaydigan joy. **5 ta gap:**

- u qanday (2 ta sifat);
- ichida nima bor (3 ta narsa);
- qaysi qavatda;
- tinchmi, qulaymi;
- qancha turadi.

**2-qadam. Nosozlikni xabar qiling.** Boshliqqa yoki ustaga: qayerda, nima ishlamayapti, nima yo'q. «В за́ле не рабо́тает…», «Нет све́та».

**3-qadam.** Ikkalasini ovozga yozib oling. Keyin ikkinchisini **yozma xabar** qilib ham yozing.

**O'zingizni baholang**, har biriga 1 ball: 5 ta gap bor · sifat otga mos · joy aniq (в / на + -е) · nosozlik tushunarli · 5 soniyadan uzoq to'xtamadim.`,
        },
        {
          type: 'exercise',
          title: 'Hafta yakuni',
          minutes: 5,
          body: `**Bu hafta siz:**

- istalgan narsani tasvirlaysiz: yangi, katta, qizil;
- nima ishlamayotganini va nima yo'qligini aytasiz;
- narx so'raysiz va 100 dan katta sonlarni tushunasiz;
- ruscha ijara e'lonini o'qiysiz va uy egasiga savol berasiz.

**Yozing (2 daqiqa):** xonangiz haqida 3 ta gap. Kamida ikkita sifat ishlating.

**Keyingi hafta:** Anna Sergeyevnaning ro'yxati: non, sut, go'sht, piyoz. Jasur bozorda, narxlar ruscha, cho'ntakda esa pul… yetmay qoladi. «Да́йте, пожа́луйста!»`,
        },
      ],
    },
  ],
};
