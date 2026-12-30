import type { CourseContent } from '../../src/server/content/format';

import { drill } from './drill';
import { build } from './build';
import { picture } from './pictures';
import { line, pick, word, typed, phrase } from './helpers';

// ----------------------------------------------------------------------

const BUILD = "So'zlarni to'g'ri tartibda bosing. Diqqat: ortiqcha so'z ham bor.";

export const week7: CourseContent['modules'][number] = {
  slug: 'h07-dokon-va-bozor',
  title: "7-hafta. Do'kon, bozor, oshxona",
  description:
    '50 so\'z va ibora: mahsulotlar, «Да́йте, пожа́луйста», narx va chegirma, kafeda buyurtma. Ruschada "-ni": «хочу́ ры́бу».',
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'oziq-ovqat',
      title: "Non, sut, go'sht: mahsulotlar",
      summary:
        "Jasur ro'yxat bilan bozorda. Siz 10 ta mahsulotni va «Bormi? Qancha?» savollarini o'rganasiz. Shakar bilan tuzni adashtirmang!",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 6-hafta',
          minutes: 5,
          data: {
            questions: [
              typed(
                'Eshiting va raqam bilan yozing.',
                ['50', 'пятьдеся́т'],
                'пятьдеся́т — 50.',
                'пятьдеся́т'
              ),
              typed('(чи́стый) … ко́мната', 'чи́стая', 'она́ → -ая.'),
              pick(
                '"Qancha turadi?"',
                ['Ско́лько сто́ит?', 'Кака́я она́?', 'Где нахо́дится?'],
                0,
                'Ско́лько сто́ит?'
              ),
              pick(
                '«Здесь шу́мно» — bu…',
                ['Bu yer tinch', 'Bu yer shovqin', 'Bu yer toza'],
                1,
                'шу́мно — shovqin.'
              ),
              typed('… стул (bu)', 'э́тот', 'стул — он → э́тот.'),
              pick(
                'Nimani eshitdingiz?',
                ['Кра́сная су́мка.', 'Чёрная су́мка.', 'Бе́лая су́мка.'],
                1,
                'Qora sumka.',
                'Чёрная су́мка.'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '31-epizod: «Список»',
          minutes: 8,
          core: true,
          body: `Anna Sergeyevnaning ro'yxati: хлеб, молоко, рис, сахар. Oson-ku! Jasur bozorda.

**Yordamchi so'zlar** (yodlash shart emas): **спи́сок** — ro'yxat; **ты́сяч** — ming (so'm); **вон там** — ana u yerda.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Birinchi rasta',
                lines: [
                  line('jasur', 'Здра́вствуйте! У вас есть хлеб?', 'Assalomu alaykum! Non bormi?'),
                  line(
                    'olga',
                    'Нет. Здесь фру́кты, о́вощи и я́йца. А хлеб вон там.',
                    "Yo'q. Bu yerda meva, sabzavot va tuxum. Non ana u yerda.",
                    'Sotuvchi ayol'
                  ),
                  line('jasur', 'Поня́тно. А молоко́?', 'Tushunarli. Sut-chi?'),
                  line(
                    'olga',
                    'Молоко́ спра́ва, а мя́со сле́ва.',
                    "Sut o'ngda, go'sht esa chapda.",
                    'Sotuvchi ayol'
                  ),
                  line('jasur', 'Спаси́бо! Ско́лько сто́ят я́йца?', 'Rahmat! Tuxum qancha turadi?'),
                  line('olga', 'Два́дцать ты́сяч.', 'Yigirma ming.', 'Sotuvchi ayol'),
                ],
              },
              {
                title: '2-sahna. Oq xaltacha',
                lines: [
                  line(
                    'jasur',
                    'Здра́вствуйте! Ско́лько сто́ит э́тот рис?',
                    'Assalomu alaykum! Bu guruch qancha turadi?'
                  ),
                  line(
                    'viktor',
                    'Со́рок ты́сяч. О́чень хоро́ший рис!',
                    'Qirq ming. Juda yaxshi guruch!',
                    'Sotuvchi erkak'
                  ),
                  line('jasur', 'Хорошо́. А э́то са́хар?', 'Yaxshi. Bu shakarmi?'),
                  line(
                    'viktor',
                    'Где? Там са́хар и соль.',
                    'Qayerda? U yerda shakar ham, tuz ham bor.',
                    'Sotuvchi erkak'
                  ),
                  line(
                    'jasur',
                    'Вот э́то, бе́лое. Поня́тно, спаси́бо!',
                    'Mana bu, oq. Tushunarli, rahmat!'
                  ),
                  line('viktor', 'Но там… До свида́ния!', 'Lekin u yerda… Xayr!', 'Sotuvchi erkak'),
                ],
              },
            ],
            choice: pick(
              "Do'kondasiz. Sut borligini so'ramoqchisiz:",
              ['У вас есть молоко́?', 'Вы молоко́?', 'Како́е молоко́ вы?'],
              0,
              "«У вас есть…?» — do'konda eng kerakli savol."
            ),
            after:
              "Jasur uyga mamnun qaytdi: hammasi bor! Faqat oq xaltachada nima yozilganini o'qimadi. Ertalab Anna Sergeyevna choy damlaydi…",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: mahsulotlar",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('хлеб', 'non', { hint: 'xlep', example: 'чёрный хлеб — qora non' }),
              word('молоко́', 'sut', { hint: 'malako', example: 'холо́дное молоко́' }),
              word('мя́со', "go'sht", { hint: 'myasa', example: 'Ско́лько сто́ит мя́со?' }),
              word('рис', 'guruch', { hint: 'ris', example: 'бе́лый рис' }),
              word('са́хар', 'shakar', { hint: 'saxar', example: 'чай и са́хар' }),
              word('соль', 'tuz (она́)', { hint: 'sol', example: 'Где соль?' }),
              word('ма́сло', "yog', saryog'", { hint: 'masla', example: 'хлеб и ма́сло' }),
              word('я́йца', 'tuxum(lar)', { hint: 'yaytsa', example: 'Я́йца в холоди́льнике.' }),
              word('фру́кты', 'mevalar', { hint: 'frukti', example: 'Я люблю́ фру́кты.' }),
              word('о́вощи', 'sabzavotlar', { hint: 'ovashi', example: 'О́вощи сле́ва.' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: '«Ско́лько сто́ит?» va «Ско́лько сто́ят?»',
          minutes: 6,
          body: `Bitta narsa — **сто́ит**. Ko'plik — **сто́ят**.

| Bitta | Ko'plik |
|---|---|
| Ско́лько **сто́ит** хлеб? | Ско́лько **сто́ят** я́йца? |
| Ско́лько **сто́ит** мя́со? | Ско́лько **сто́ят** фру́кты? |

Bu sizga tanish: он говор**и́т**, они́ говор**я́т**.

**Do'kondagi uch qadam:**

1. «**У вас есть** рис?» — Guruch bormi?
2. «**Ско́лько сто́ит**?» — Qancha?
3. «**Хорошо́, спаси́бо**» yoki «**До́рого**».

**Mahsulotning jinsi** sifat uchun kerak: хлеб — он (чёрн**ый**), соль — она́ (бе́л**ая**), молоко́, мя́со, ма́сло — оно́ (холо́дн**ое**).

> O'zbekcha "tuxum qancha?" — birlik. Ruschada odatda ko'plik: «я́йца».`,
          data: {
            hide: 'ru',
            words: [
              word('У вас есть хлеб?', 'Non bormi?'),
              word('Ско́лько сто́ит молоко́?', 'Sut qancha turadi?'),
              word('Ско́лько сто́ят о́вощи?', 'Sabzavotlar qancha turadi?'),
              word('Э́то хоро́шее мя́со?', "Bu yaxshi go'shtmi?"),
              word('Где у вас соль и са́хар?', 'Tuz va shakaringiz qayerda?'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Сто́ит yoki сто́ят?',
          minutes: 4,
          data: {
            questions: [
              pick('Ско́лько … са́хар?', ['сто́ит', 'сто́ят'], 0, 'са́хар — bitta.'),
              pick('Ско́лько … фру́кты?', ['сто́ит', 'сто́ят'], 1, "фру́кты — ko'plik."),
              typed('Ско́лько … мя́со?', 'сто́ит', 'мя́со — оно́ → сто́ит.'),
              pick('Choyga nima solinadi?', ['соль', 'са́хар', 'рис'], 1, 'са́хар — shakar.'),
              typed('(холо́дный) … молоко́', 'холо́дное', 'молоко́ — оно́ → -ое.'),
              pick(
                'Nimani eshitdingiz?',
                ['Где соль?', 'Где сок?', 'Где стол?'],
                0,
                'Tuz qayerda?',
                'Где соль?'
              ),
            ],
          },
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: мя́со, ма́сло yoki мы́ло?',
          minutes: 2,
          body: `Bozorda eng ko'p adashtiriladigan uchlik: go'sht, yog' va sovun. Yana uch so'zga diqqat:

- **хлеб** — oxirida б → "p": "xlep".
- **соль** — oxirida yumshoq «ль»: til uchi tishga tegadi.
- **о́вощи** — "ovashi": щ yumshoq va uzun.`,
          data: drill('хлеб соль молоко́ мя́со ма́сло я́йца о́вощи', [
            ['мя́со', 'мя́со ма́сло мы́ло'],
            ['ма́сло', 'мя́со ма́сло мы́ло'],
            ['мы́ло', 'мя́со ма́сло мы́ло'],
            ['соль', 'соль сок стол'],
            ['Где ма́сло?', 'мя́со ма́сло'],
            ['Ско́лько сто́ят о́вощи?', 'сто́ит сто́ят'],
            ['Ско́лько сто́ит мя́со?', 'сто́ит сто́ят'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            [
              'Sut bormi?',
              'У вас есть молоко́?',
              {
                extra: 'вы',
                also: ['Молоко́ у вас есть?', 'Есть у вас молоко́?', 'У вас молоко́ есть?'],
              },
            ],
            [
              'Tuxum qancha turadi?',
              'Ско́лько сто́ят я́йца?',
              { extra: 'сто́ит', also: ['Я́йца ско́лько сто́ят?'] },
            ],
            [
              'Bu shakarmi yoki tuz?',
              'Э́то са́хар и́ли соль?',
              { extra: 'э́та', also: ['Э́то соль и́ли са́хар?'] },
            ],
            [
              "Go'sht muzlatkichda.",
              'Мя́со в холоди́льнике.',
              { extra: 'холоди́льник', also: ['В холоди́льнике мя́со.'] },
            ],
            [
              "Meva va sabzavotni yaxshi ko'raman.",
              'Я люблю́ фру́кты и о́вощи.',
              {
                extra: 'лю́бит',
                also: [
                  'Я люблю́ о́вощи и фру́кты.',
                  'Фру́кты и о́вощи я люблю́.',
                  'О́вощи и фру́кты я люблю́.',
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
              pick('«ма́сло» — bu…', ["yog'", "go'sht", 'sut'], 0, "ма́сло — yog', saryog'."),
              typed(
                '"Non bormi?" deb yozing.',
                ['У вас есть хлеб?', 'Хлеб есть?', 'Есть хлеб?'],
                'У вас есть…?'
              ),
              pick('Ско́лько … я́йца?', ['сто́ит', 'сто́ят'], 1, "я́йца — ko'plik."),
              {
                ...pick(
                  'Rasmda nima?',
                  ['мя́со', 'ма́сло', 'мы́ло'],
                  0,
                  "мя́со — go'sht; ма́сло — yog'; мы́ло — sovun!"
                ),
                image: picture('myaso'),
              },
              pick(
                'Nimani eshitdingiz?',
                ['Молоко́ спра́ва.', 'Мя́со спра́ва.', 'Молоко́ сле́ва.'],
                0,
                "Sut o'ngda.",
                'Молоко́ спра́ва.'
              ),
              typed('"Tuz" deb yozing.', 'соль', 'соль — oxirida «ь».'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 5,

          data: {
            copy: [
              phrase('хлеб', 'non'),
              phrase('молоко́', 'sut'),
              phrase('мя́со', "go'sht"),
              phrase('са́хар', 'shakar'),
              phrase('соль', 'tuz'),
              phrase('о́вощи', 'sabzavotlar'),
            ],
            dictation: [
              phrase('У вас есть рис?', 'Guruch bormi?'),
              phrase('Ско́лько сто́ит ма́сло?', "Yog' qancha turadi?"),
              phrase('Молоко́ в холоди́льнике.', 'Sut muzlatkichda.'),
            ],
            own: {
              task: "Muzlatkichingizda nima bor? Uchta gap yozing, keyin bitta mahsulotning narxini so'rang.",
              sample:
                'У меня́ есть молоко́ и я́йца. Мя́со в холоди́льнике. Я люблю́ фру́кты. Ско́лько сто́ит рис?',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: 10 ta mahsulotni aytaman; bor-yo'qligini va narxini so'rayman.

**Ertaga:** Anna Sergeyevna choyga ikki qoshiq «shakar» soladi. Va «Дайте, пожалуйста!»`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'xohlayman-nimani',
      title: '«Я хочу воду»: "-ni" ruschada',
      summary:
        "Xohlayman va bering: ikki so'z bilan do'konda hamma narsani olasiz. \"-ni\" qo'shimchasini o'zingiz topasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 4,
          data: {
            questions: [
              pick('"Shakar"', ['соль', 'са́хар', 'рис'], 1, 'са́хар — shakar.'),
              typed('Ско́лько … я́йца?', 'сто́ят', "ko'plik → сто́ят."),
              typed('"Sut" deb yozing.', 'молоко́', 'молоко́ — sut.'),
              pick(
                'Nimani eshitdingiz?',
                ['Э́то о́вощи.', 'Э́то фру́кты.', 'Э́то хлеб.'],
                1,
                'Bu — mevalar.',
                'Э́то фру́кты.'
              ),
              pick('хлеб — bu…', ['он', 'она́', 'оно́'], 0, 'undosh bilan tugaydi → он.'),
              pick('вода́ — bu…', ['он', 'она́', 'оно́'], 1, '-а → она́. Bugun bu juda kerak!'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'O\'zingiz toping: "-ni" qayerda?',
          minutes: 4,
          body: `Chapda — so'zning o'zi. O'ngda — "men **shuni** xohlayman":

- ры́ба → Я хочу́ ры́б**у**
- вода́ → Я хочу́ во́д**у**
- хлеб → Я хочу́ хлеб
- молоко́ → Я хочу́ молоко́`,
          data: {
            questions: [
              pick(
                "Qaysi so'zlar o'zgardi?",
                ['-а bilan tugaganlari', 'hammasi', 'hech biri'],
                0,
                "-а bilan tugagan (она́) so'zlar."
              ),
              pick("-а o'rniga nima keldi?", ['-е', '-у', '-и'], 1, '-а → -у: ры́ба → ры́бу.'),
              typed('ку́рица (tovuq) → Я хочу́ …', 'ку́рицу', '-а → -у.'),
              typed('рис → Я хочу́ …', 'рис', "он (narsa) o'zgarmaydi."),
              pick('мя́со → Я хочу́ …', ['мя́су', 'мя́со', 'мя́се'], 1, "оно́ o'zgarmaydi."),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Хоте́ть va "-ni": ры́бу, во́ду',
          minutes: 6,
          core: true,
          body: `**Хоте́ть** — "xohlamoq". Aralash fe'l: birlikda **ч**, ko'plikda **т**.

| Kim | Ruscha | O'zbekcha |
|---|---|---|
| я | хо**чу́** | xohlayman |
| ты | хо́**чешь** | xohlaysan |
| он / она́ | хо́**чет** | xohlaydi |
| мы | хот**и́м** | xohlaymiz |
| вы | хот**и́те** | xohlaysiz |
| они́ | хот**я́т** | xohlashadi |

**"-ni" qoidasi — faqat она́ o'zgaradi:**

| Nima? | Nimani? |
|---|---|
| ры́б**а**, карто́шк**а** | ры́б**у**, карто́шк**у** |
| вод**а́** | во́д**у** (urg'u ko'chadi!) |
| хлеб, рис, молоко́, соль | o'zgarmaydi |

**«Да́йте, пожа́луйста, …»** — "… ni bering, iltimos". Undan keyin ham xuddi shu: «Да́йте, пожа́луйста, **ры́бу**».

> Esingizdami? «Я хочу́ снять ко́мнат**у**» — bu ham shu qoida edi!`,
          data: {
            hide: 'ru',
            words: [
              word('Я хочу́ во́ду.', 'Suv xohlayman.'),
              word('Что вы хоти́те?', 'Nima xohlaysiz?'),
              word('Да́йте, пожа́луйста, хлеб.', 'Non bering, iltimos.'),
              word('Да́йте, пожа́луйста, карто́шку.', 'Kartoshka bering, iltimos.'),
              word('Он хо́чет ры́бу.', 'U baliq xohlaydi.'),
              word('Мы хоти́м чай.', 'Biz choy xohlaymiz.'),
              word('Я не хочу́ мя́со.', "Go'sht xohlamayman."),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: bozor",
          minutes: 5,
          core: true,
          data: {
            vocab: true,
            words: [
              word('хоте́ть', 'xohlamoq', { hint: 'xatyet', example: 'Я хочу́ чай.' }),
              word('да́йте', 'bering', { hint: 'dayti', example: 'Да́йте, пожа́луйста, рис.' }),
              word('ры́ба', 'baliq', { hint: 'riba', example: 'Да́йте ры́бу.' }),
              word('ку́рица', 'tovuq', { hint: 'kuritsa', example: 'Я люблю́ ку́рицу.' }),
              word('карто́шка', 'kartoshka', { hint: 'kartoshka', example: 'Да́йте карто́шку.' }),
              word('лук', 'piyoz', { hint: 'luk', example: 'Да́йте лук.' }),
              word('морко́вь', 'sabzi (она́)', {
                hint: 'markof',
                example: "Да́йте морко́вь. (o'zgarmaydi)",
              }),
              word('я́блоко', 'olma', { hint: 'yablaka', example: 'кра́сное я́блоко' }),
              word('помидо́р', 'pomidor', { hint: 'pamidor', example: 'кра́сный помидо́р' }),
              word('огуре́ц', 'bodring', { hint: 'aguryets', example: 'зелёный огуре́ц' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '32-epizod: «Это не сахар!»',
          minutes: 7,
          body: `Ertalab. Anna Sergeyevna choy damladi va ikki qoshiq oq kukun soldi.

**Yordamchi so'zlar** (yodlash shart emas): **ой** — voy; **бо́льше не** — boshqa …-mayman; **то́лько** — faqat.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Nonushta',
                lines: [
                  line('anna', 'Жасу́р, вы хоти́те чай?', 'Jasur, choy ichasizmi?'),
                  line('jasur', 'Да, хочу́! Спаси́бо!', 'Ha, ichaman! Rahmat!'),
                  line('anna', 'Вот, пожа́луйста. Чай и са́хар.', 'Mana, marhamat. Choy va shakar.'),
                  line('jasur', 'Ой!!! Что э́то?!', 'Voy!!! Bu nima?!'),
                  line('anna', 'Жасу́р… Э́то не са́хар! Э́то соль!', 'Jasur… Bu shakar emas! Bu tuz!'),
                  line('jasur', 'Извини́те! Она́ то́же бе́лая!', 'Kechirasiz! U ham oq-da!'),
                ],
              },
              {
                title: '2-sahna. Yana bozor',
                lines: [
                  line(
                    'jasur',
                    'Здра́вствуйте! Да́йте, пожа́луйста, са́хар.',
                    'Assalomu alaykum! Shakar bering, iltimos.'
                  ),
                  line('viktor', 'Са́хар? Не соль?', 'Shakarmi? Tuz emasmi?', 'Sotuvchi erkak'),
                  line(
                    'jasur',
                    'Нет! Са́хар! И ещё карто́шку, лук и морко́вь.',
                    "Yo'q! Shakar! Yana kartoshka, piyoz va sabzi."
                  ),
                  line('viktor', 'Хорошо́. А что ещё?', 'Yaxshi. Yana nima?', 'Sotuvchi erkak'),
                  line('jasur', 'Ры́бу, пожа́луйста.', 'Baliq, iltimos.'),
                  line('viktor', 'Вы лю́бите ры́бу?', "Baliqni yaxshi ko'rasizmi?", 'Sotuvchi erkak'),
                  line(
                    'jasur',
                    'Нет. Мой сосе́д лю́бит ры́бу. Ба́рсик!',
                    "Yo'q. Qo'shnim baliqni yaxshi ko'radi. Barsik!"
                  ),
                ],
              },
            ],
            choice: pick(
              'Sotuvchi: «Что вы хоти́те?» Sizga suv kerak:',
              ['Да́йте, пожа́луйста, во́ду.', 'Да́йте, пожа́луйста, вода́.', 'Я вода́, пожа́луйста.'],
              0,
              'вода́ → во́ду.'
            ),
            after:
              "Shakar bu safar haqiqiy: Jasur tatib ko'rdi. Lekin sotuvchi hisoblay boshladi: kartoshka, piyoz, sabzi, baliq, shakar… Jasur cho'ntagidagi pulni sanadi va rangi oqardi.",
          },
        },
        {
          type: 'quiz',
          title: 'Да́йте, пожа́луйста…',
          minutes: 4,
          data: {
            questions: [
              typed('Да́йте, пожа́луйста, … . (карто́шка)', 'карто́шку', '-а → -у.'),
              typed('Да́йте, пожа́луйста, … . (хлеб)', 'хлеб', "o'zgarmaydi."),
              pick('Я … чай.', ['хочу́', 'хо́чет', 'хоти́м'], 0, 'я хочу́.'),
              typed('Что вы … ? (хоте́ть)', 'хоти́те', 'вы хоти́те.'),
              {
                ...pick('Он лю́бит … .', ['ры́ба', 'ры́бу', 'ры́бе'], 1, 'лю́бит + nimani → ры́бу.'),
                image: picture('ryba'),
              },
              {
                ...typed('Rasmga qarang: Да́йте, пожа́луйста, … .', 'ку́рицу', 'ку́рица → ку́рицу.'),
                image: picture('kuritsa'),
              },
              pick('Де́ти … я́блоко.', ['хо́чет', 'хотя́т', 'хочу́'], 1, 'де́ти = они́ → хотя́т.'),
            ],
          },
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: oxiri «а» yoki «у»?',
          minutes: 2,
          body: '«-а» — narsaning nomi, «-у» — "…ni". Oxirgi tovushga quloq soling. **Вода́** da urg\'u ham ko\'chadi: **во́ду**.',
          data: drill('ры́ба ры́бу вода́ во́ду хочу́ хо́чешь хо́чет хоти́м хоти́те хотя́т', [
            ['ры́бу', 'ры́ба ры́бу'],
            ['вода́', 'вода́ во́ду'],
            ['во́ду', 'вода́ во́ду'],
            ['карто́шка', 'карто́шка карто́шку'],
            ['ку́рицу', 'ку́рица ку́рицу'],
            ['хоти́те', 'хоти́м хоти́те хотя́т'],
            ['хотя́т', 'хоти́м хоти́те хотя́т'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: `${BUILD} «-ni» ni unutmang.`,
          data: build([
            [
              'Suv bering, iltimos.',
              'Да́йте, пожа́луйста, во́ду.',
              {
                extra: 'вода́',
                also: [
                  'Да́йте во́ду, пожа́луйста.',
                  'Пожа́луйста, да́йте во́ду.',
                  'Во́ду, пожа́луйста, да́йте.',
                  'Во́ду да́йте, пожа́луйста.',
                ],
              },
            ],
            ['Nima xohlaysiz?', 'Что вы хоти́те?', { extra: 'хо́чешь', also: ['Вы что хоти́те?'] }],
            [
              'U baliq xohlaydi. (erkak)',
              'Он хо́чет ры́бу.',
              { extra: 'ры́ба', also: ['Он ры́бу хо́чет.', 'Ры́бу он хо́чет.'] },
            ],
            [
              'Tovuq va guruch xohlayman.',
              'Я хочу́ ку́рицу и рис.',
              { extra: 'ку́рица', also: ['Я хочу́ рис и ку́рицу.'] },
            ],
            [
              "Go'sht xohlamayman.",
              'Я не хочу́ мя́со.',
              { extra: 'нет', also: ['Я мя́со не хочу́.', 'Мя́со я не хочу́.'] },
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
              typed('Я хочу́ … . (вода́)', 'во́ду', 'вода́ → во́ду.'),
              pick('«да́йте» — bu…', ['oling', 'bering', 'keling'], 1, 'да́йте — bering.'),
              typed('Она́ … чай. (хоте́ть)', 'хо́чет', 'она́ хо́чет.'),
              pick('Да́йте … .', ['молоку́', 'молоко́', 'молоке́'], 1, "оно́ o'zgarmaydi."),
              pick(
                'Nimani eshitdingiz?',
                ['Да́йте лук.', 'Да́йте рис.', 'Да́йте сок.'],
                1,
                'Guruch bering.',
                'Да́йте рис.'
              ),
              pick('«огуре́ц» — bu…', ['bodring', 'sabzi', 'piyoz'], 0, 'огуре́ц — bodring.'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 4,

          data: {
            copy: [
              phrase('я хочу́', 'men xohlayman'),
              phrase('вы хоти́те', 'siz xohlaysiz'),
              phrase('ры́ба — ры́бу', 'baliq — baliqni'),
              phrase('вода́ — во́ду', 'suv — suvni'),
              phrase('карто́шка', 'kartoshka'),
            ],
            dictation: [
              phrase('Да́йте, пожа́луйста, ры́бу.', 'Baliq bering, iltimos.'),
              phrase('Что вы хоти́те?', 'Nima xohlaysiz?'),
              phrase('Мы хоти́м чай.', 'Biz choy xohlaymiz.'),
            ],
            own: {
              task: "Bozordasiz. Sotuvchidan uchta narsa so'rang. Kamida ikkitasi «-а» bilan tugaydigan so'z bo'lsin.",
              sample:
                'Здра́вствуйте! Да́йте, пожа́луйста, карто́шку и лук. Я хочу́ ры́бу. Да́йте во́ду, пожа́луйста.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: nima xohlashimni aytaman; do'konda «Да́йте, пожа́луйста» bilan so'rayman; "-ni" ni to'g'ri qo'yaman.

**Ertaga:** hisob — 95 ming. Cho'ntakda — 80 ming. Nima qilamiz?`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'narx-va-pul',
      title: 'Narx, pul, qaytim',
      summary:
        "Yuzliklar va minglar, qimmat va arzon, chegirma so'rash. Quloq kuni: narxni bir eshitishda ushlaysiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 4,
          data: {
            questions: [
              typed('Да́йте, пожа́луйста, … . (ры́ба)', 'ры́бу', '-а → -у.'),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['80', 'во́семьдесят'],
                'во́семьдесят — 80.',
                'во́семьдесят'
              ),
              pick('Мы … хлеб.', ['хоти́м', 'хочу́', 'хотя́т'], 0, 'мы хоти́м.'),
              pick('«лук» — bu…', ['sabzi', 'piyoz', 'kartoshka'], 1, 'лук — piyoz.'),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['140', 'сто со́рок'],
                'сто со́рок — 140.',
                'сто со́рок'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Что вы хоти́те?', 'Где вы живёте?', 'Что вы де́лаете?'],
                0,
                'Nima xohlaysiz?',
                'Что вы хоти́те?'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '33-epizod: «Можно скидку?»',
          minutes: 8,
          core: true,
          body: `Sotuvchi kalkulyatorda hisoblayapti. Jasur nafasini ichiga yutib turibdi.

**Yordamchi so'zlar** (yodlash shart emas): **то́лько** — faqat; **ка́ртой** — karta bilan; **для вас** — siz uchun.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Hisob',
                lines: [
                  line(
                    'viktor',
                    'Карто́шка, лук, морко́вь, ры́ба и са́хар… Девяно́сто пять ты́сяч.',
                    "Kartoshka, piyoz, sabzi, baliq va shakar… To'qson besh ming.",
                    'Sotuvchi erkak'
                  ),
                  line('jasur', 'Ско́лько?!', 'Qancha?!'),
                  line('viktor', 'Девяно́сто пять.', "To'qson besh.", 'Sotuvchi erkak'),
                  line('jasur', 'Ой, до́рого! Мо́жно ка́ртой?', "Voy, qimmat! Karta bilan bo'ladimi?"),
                  line('viktor', 'Нет, то́лько нали́чные.', "Yo'q, faqat naqd.", 'Sotuvchi erkak'),
                  line('jasur', 'У меня́ то́лько во́семьдесят ты́сяч…', 'Menda faqat sakson ming bor…'),
                ],
              },
              {
                title: '2-sahna. Chegirma',
                lines: [
                  line('jasur', 'Извини́те, а ски́дка есть?', 'Kechirasiz, chegirma bormi?'),
                  line(
                    'viktor',
                    'Ски́дка? А отку́да вы?',
                    "Chegirmami? O'zingiz qayerdansiz?",
                    'Sotuvchi erkak'
                  ),
                  line(
                    'jasur',
                    'Я из Кока́нда. Я учу́ ру́сский язы́к.',
                    "Qo'qondanman. Rus tilini o'rganyapman."
                  ),
                  line(
                    'viktor',
                    'Вы хорошо́ говори́те! Для вас — во́семьдесят.',
                    'Yaxshi gapirasiz! Siz uchun — sakson.',
                    'Sotuvchi erkak'
                  ),
                  line('jasur', 'Пра́вда?! Спаси́бо! Вот де́ньги.', 'Rostdanmi?! Rahmat! Mana pul.'),
                  line(
                    'viktor',
                    'И вот ва́ша сда́ча: ноль!',
                    'Mana qaytimingiz: nol!',
                    'Sotuvchi erkak'
                  ),
                ],
              },
            ],
            choice: pick(
              "Narx sizga qimmat. Muloyim so'rang:",
              ['Извини́те, а ски́дка есть?', 'Э́то пло́хо!', 'Да́йте де́ньги!'],
              0,
              "«Ски́дка есть?» — bozorda uyalmasdan so'rash mumkin."
            ),
            after:
              "Rus tilini bilish pul tejaydi: 15 ming! Jasur uyga xursand qaytdi, Barsik esa baliqni eshik ortidan sezdi. Kechqurun Dima yozdi: «Кафе? Я, ты и Лена». Cho'ntakda esa hech vaqo qolmagan…",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: pul",
          minutes: 5,
          core: true,
          data: {
            vocab: true,
            words: [
              word('две́сти', '200', { hint: 'dvyesti' }),
              word('три́ста', '300', { hint: 'trista' }),
              word('четы́реста', '400', { hint: 'chitirista' }),
              word('пятьсо́т', '500', {
                hint: 'pitsot',
                example: 'шестьсо́т, семьсо́т, восемьсо́т, девятьсо́т',
              }),
              word('миллио́н', 'million', { hint: 'million' }),
              word('до́рого', 'qimmat', { hint: 'doraga', example: 'Э́то о́чень до́рого!' }),
              word('дёшево', 'arzon', { hint: 'dyoshiva', example: 'На ры́нке дёшево.' }),
              word('ски́дка', 'chegirma', { hint: 'skitka', example: 'Ски́дка есть?' }),
              word('сда́ча', 'qaytim', { hint: 'zdacha', example: 'Вот ва́ша сда́ча.' }),
              word('нали́чные', 'naqd pul', { hint: 'nalichniye', example: 'У меня́ нали́чные.' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Yuzliklar va minglar',
          minutes: 5,
          body: `| 100–400 | 500–900 |
|---|---|
| сто — 100 | пять**со́т** — 500 |
| две́сти — 200 | шесть**со́т** — 600 |
| три́ста — 300 | семь**со́т** — 700 |
| четы́реста — 400 | восемь**со́т**, девять**со́т** |

**Ming** so'zi songa qarab o'zgaradi. Hozir tayyor yodlang, qoidasi 11-haftada:

- **1** — ты́сяч**а**
- **2, 3, 4** — две, три, четы́ре ты́сяч**и**
- **5 va undan ko'p** — пять, два́дцать, сто ты́ся**ч**

**Diqqat:** 2 ming — «**две** ты́сячи» («два» emas, chunki ты́сяча — она́).

O'zbekistonda narx deyarli doim minglarda, shuning uchun sotuvchi ko'pincha «ты́сяч» ni ham tushirib qoldiradi: «Со́рок пять» = 45 ming.

**To'lov:** «**Мо́жно ка́ртой?**» — Karta bilan bo'ladimi? (tayyor ibora)`,
          data: {
            hide: 'ru',
            words: [
              word('две ты́сячи', '2 000'),
              word('пять ты́сяч', '5 000'),
              word('три́ста пятьдеся́т', '350'),
              word('две́сти ты́сяч', '200 000'),
              word('Мо́жно ка́ртой?', "Karta bilan bo'ladimi?"),
              word('Э́то до́рого. Ски́дка есть?', 'Bu qimmat. Chegirma bormi?'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Narx diktanti',
          minutes: 5,
          body: "Sotuvchi bir marta aytadi. Raqam bilan yozing. Minglarni to'liq yozing: 5000.",
          data: {
            questions: [
              typed('Narxni yozing.', ['300', 'три́ста'], 'три́ста — 300.', 'три́ста'),
              typed(
                'Narxni yozing.',
                ['5000', '5 000', 'пять ты́сяч'],
                'пять ты́сяч — 5 000.',
                'пять ты́сяч'
              ),
              typed(
                'Narxni yozing.',
                ['250', 'две́сти пятьдеся́т'],
                'две́сти пятьдеся́т — 250.',
                'две́сти пятьдеся́т'
              ),
              typed(
                'Narxni yozing.',
                ['12000', '12 000', 'двена́дцать ты́сяч'],
                'двена́дцать ты́сяч — 12 000.',
                'двена́дцать ты́сяч'
              ),
              pick(
                'Qaysi narx?',
                ['60 000', '16 000', '6 000'],
                0,
                'шестьдеся́т ты́сяч — 60 000.',
                'шестьдеся́т ты́сяч'
              ),
              pick('Qaysi narx?', ['400', '40', '14'], 0, 'четы́реста — 400.', 'четы́реста'),
            ],
          },
        },
        {
          type: 'exercise',
          title: "Savdolashamiz: rolli o'yin",
          minutes: 3,
          body: `Siz ham xaridor, ham sotuvchisiz. Ovoz chiqarib o'ynang:

- Здра́вствуйте! Ско́лько сто́ит ры́ба?
- Со́рок ты́сяч.
- До́рого! Ски́дка есть?
- Для вас — три́дцать пять.
- Хорошо́. Да́йте, пожа́луйста. Мо́жно ка́ртой?
- Нет, то́лько нали́чные.

Endi mahsulot va narxni o'zgartirib, yana ikki marta: **ку́рица**, **я́йца** (сто́ят!).`,
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: 50 yoki 500?',
          minutes: 2,
          body: "**-со́т** — yuzlik, **-деся́т** — o'nlik, **-на́дцать** — o'n nechta. Narxda bu farq juda qimmatga tushadi!",
          data: drill('сто две́сти три́ста четы́реста пятьсо́т шестьсо́т семьсо́т восемьсо́т девятьсо́т', [
            ['пятьсо́т', '15 50 500', '500'],
            ['пятьдеся́т', '15 50 500', '50'],
            ['три́ста', '13 30 300', '300'],
            ['шестьсо́т', '16 60 600', '600'],
            ['шестьдеся́т', '16 60 600', '60'],
            ['две́сти', '200 300 900', '200'],
            ['восемьсо́т', '700 800 900', '800'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            ['Bu juda qimmat.', 'Э́то о́чень до́рого.', { extra: 'э́та' }],
            [
              'Baliq qancha turadi?',
              'Ско́лько сто́ит ры́ба?',
              { extra: 'ры́бу', also: ['Ры́ба ско́лько сто́ит?'] },
            ],
            ['Bozorda arzon.', 'На ры́нке дёшево.', { extra: 'ры́нок', also: ['Дёшево на ры́нке.'] }],
            ['Mana qaytimingiz.', 'Вот ва́ша сда́ча.', { extra: 'ваш' }],
            [
              'Menda faqat naqd pul bor.',
              'У меня́ то́лько нали́чные.',
              { extra: 'я', also: ['То́лько нали́чные у меня́.'] },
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
                '«сда́ча» — bu…',
                ['chegirma', 'qaytim', 'naqd pul'],
                1,
                'сда́ча — qaytim, ски́дка — chegirma.'
              ),
              typed('"Qimmat" deb yozing.', 'до́рого', 'до́рого — qimmat.'),
              typed('Narxni yozing.', ['500', 'пятьсо́т'], 'пятьсо́т — 500.', 'пятьсо́т'),
              pick('2 000 — bu…', ['два ты́сяча', 'две ты́сячи', 'два ты́сяч'], 1, 'две ты́сячи.'),
              pick(
                "Karta bilan to'lamoqchisiz:",
                ['Мо́жно ка́ртой?', 'Где ка́рта?', 'Вот сда́ча.'],
                0,
                'Мо́жно ка́ртой?'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Здесь дёшево.', 'Здесь до́рого.', 'Здесь удо́бно.'],
                0,
                'Bu yer arzon.',
                'Здесь дёшево.'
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
              phrase('сто', '100'),
              phrase('две́сти', '200'),
              phrase('пятьсо́т', '500'),
              phrase('до́рого', 'qimmat'),
              phrase('дёшево', 'arzon'),
              phrase('ски́дка', 'chegirma'),
            ],
            dictation: [
              phrase('Э́то до́рого.', 'Bu qimmat.'),
              phrase('Ски́дка есть?', 'Chegirma bormi?'),
              phrase('Де́сять ты́сяч.', "O'n ming."),
            ],
            own: {
              task: "Uchta mahsulot va narxini so'z bilan yozing. Har biriga baho bering: до́рого yoki дёшево.",
              sample:
                'Хлеб — четы́ре ты́сячи. Э́то дёшево. Ры́ба — со́рок ты́сяч. Э́то до́рого. Рис — два́дцать ты́сяч.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: narxni eshitib yozaman; qimmat yoki arzonligini aytaman; chegirma va karta haqida so'rayman.

**Ertaga:** kafe! Uch do'st, bitta hisob va bo'sh cho'ntaklar.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'kafe-buyurtma',
      title: 'Kafeda buyurtma',
      summary:
        "Menyudan tanlaysiz, buyurtma berasiz va hisobni so'raysiz. Uch do'stda bitta muammo: kim to'laydi?",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 4,
          data: {
            questions: [
              typed('Narxni yozing.', ['200', 'две́сти'], 'две́сти — 200.', 'две́сти'),
              pick('«нали́чные» — bu…', ['naqd pul', 'karta', 'qaytim'], 0, 'нали́чные — naqd pul.'),
              typed('Я хочу́ … . (ку́рица)', 'ку́рицу', '-а → -у.'),
              pick('"Arzon"', ['до́рого', 'дёшево', 'далеко́'], 1, 'дёшево — arzon.'),
              typed('Они́ … чай. (хоте́ть)', 'хотя́т', 'они́ хотя́т.'),
              pick(
                'Nimani eshitdingiz?',
                ['пятьсо́т', 'пятьдеся́т', 'пятна́дцать'],
                0,
                '500.',
                'пятьсо́т'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: kafe",
          minutes: 5,
          core: true,
          body: '**Плов** va **шашлы́к** ham menyuda: ularni tarjima qilish shart emas!',
          data: {
            vocab: true,
            words: [
              word('есть', 'yemoq', { hint: 'yest', example: "Я ем суп. — Sho'rva yeyapman." }),
              word('пить', 'ichmoq', { hint: 'pit', example: 'Я пью чай. — Choy ichyapman.' }),
              word('суп', "sho'rva", { hint: 'sup', example: 'горя́чий суп' }),
              word('сала́т', 'salat', { hint: 'salat', example: 'Да́йте сала́т.' }),
              word('лепёшка', 'yopgan non, lepyoshka', {
                hint: 'lipyoshka',
                example: 'Да́йте лепёшку.',
              }),
              word('счёт', 'hisob (kafeda)', { hint: 'shyot', example: 'Счёт, пожа́луйста!' }),
              word('вку́сно', 'mazali', { hint: 'fkusna', example: 'О́чень вку́сно!' }),
              word('за́втрак', 'nonushta', { hint: 'zaftrak', example: 'На за́втрак — я́йца.' }),
              word('обе́д', 'tushlik', { hint: 'abyet', example: 'Обе́д — днём.' }),
              word('у́жин', 'kechki ovqat', { hint: 'ujin', example: 'Ве́чером — у́жин.' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '34-epizod: «Счёт, пожалуйста!»',
          minutes: 8,
          core: true,
          body: `Jasur, Dima va Lena kafeda. Hamma juda och.

**Yordamchi so'zlar** (yodlash shart emas): **шашлы́к** — shashlik; **ка́рта** — karta; **то́лько** — faqat; **за́втра** — ertaga.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Buyurtma',
                lines: [
                  line(
                    'viktor',
                    'До́брый ве́чер! Что вы хоти́те?',
                    'Xayrli kech! Nima buyurasiz?',
                    'Ofitsiant'
                  ),
                  line(
                    'lena',
                    'Да́йте, пожа́луйста, суп и сала́т.',
                    "Sho'rva va salat bering, iltimos."
                  ),
                  line(
                    'dima',
                    'А я хочу́ шашлы́к, плов и лепёшку.',
                    'Men esa shashlik, osh va lepyoshka xohlayman.'
                  ),
                  line('lena', 'Ди́ма, ты мно́го ешь!', "Dima, ko'p yeysan!"),
                  line('dima', 'Я не ем мно́го. Я ем бы́стро!', "Ko'p yemayman. Tez yeyman!"),
                  line('viktor', 'А вы? Что вы пьёте?', 'Siz-chi? Nima ichasiz?', 'Ofitsiant'),
                  line(
                    'jasur',
                    'Я?.. Во́ду, пожа́луйста. То́лько во́ду.',
                    'Menmi?.. Suv, iltimos. Faqat suv.'
                  ),
                ],
              },
              {
                title: '2-sahna. Hisob',
                lines: [
                  line(
                    'dima',
                    'О́чень вку́сно! Счёт, пожа́луйста!',
                    'Juda mazali! Hisobni bering, iltimos!'
                  ),
                  line(
                    'viktor',
                    'Вот счёт. Сто пятьдеся́т ты́сяч.',
                    'Mana hisob. Yuz ellik ming.',
                    'Ofitsiant'
                  ),
                  line(
                    'dima',
                    'У меня́ три́дцать. Жасу́р, а у тебя́?',
                    "Menda o'ttiz. Jasur, senda-chi?"
                  ),
                  line('jasur', 'У меня́… ры́ба до́ма.', 'Menda… uyda baliq bor.'),
                  line('lena', 'Поня́тно! Мо́жно ка́ртой?', "Tushunarli! Karta bilan bo'ladimi?"),
                  line('viktor', 'Коне́чно, мо́жно!', "Albatta, bo'ladi!", 'Ofitsiant'),
                  line(
                    'jasur',
                    'Спаси́бо, Ле́на! За́втра у нас у́жин. Плов!',
                    'Rahmat, Lena! Ertaga bizda kechki ovqat. Osh!'
                  ),
                ],
              },
            ],
            choice: pick(
              'Ovqat tugadi, ketmoqchisiz. Ofitsiantga nima deysiz?',
              ['Счёт, пожа́луйста!', 'Что вы хоти́те?', 'Я счёт!'],
              0,
              '«Счёт, пожа́луйста!» — dunyodagi eng foydali kafe iborasi.'
            ),
            after:
              "Jasur osh va'da qildi. Ertaga Rustam aka uni xostel uchun ham bozorga jo'natadi. Ro'yxatda: «рис 1,0 кг». Jasur vergulni… ko'rmaydi.",
          },
        },
        {
          type: 'grammar',
          title: 'Есть va пить: я ем, я пью',
          minutes: 4,
          body: `Ikkita qisqa va qaysar fe'l. Eng ko'p kerak bo'ladiganlari — birinchi va oxirgi qatorlar.

| Kim | есть (yemoq) | пить (ichmoq) |
|---|---|---|
| я | **ем** | **пью** |
| ты | ешь | пьёшь |
| он / она́ | ест | пьёт |
| мы | ед**и́м** | пьём |
| вы | ед**и́те** | пьёте |
| они́ | ед**я́т** | пьют |

Ulardan keyin ham "-ni" qoidasi: Я ем **ры́бу**. Я пью **во́ду**.

**Bir xil yoziladi, ikki xil ma'no:**

- У меня́ **есть** хлеб. — Menda non **bor**.
- Я хочу́ **есть**. — Ovqat **yegim** kelyapti, ochman!

Xuddi shunday: «Я хочу́ **пить**» — chanqadim.`,
          data: {
            hide: 'ru',
            words: [
              word('Я хочу́ есть.', 'Ochman. (ovqat yegim kelyapti)'),
              word('Я хочу́ пить.', 'Chanqadim.'),
              word('Я не ем мя́со.', "Men go'sht yemayman."),
              word('Вы пьёте ко́фе?', 'Qahva ichasizmi?'),
              word('Мы еди́м плов.', 'Biz osh yeyapmiz.'),
              word('Де́ти пьют молоко́.', 'Bolalar sut ichyapti.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Kim nima yeydi va ichadi?',
          minutes: 3,
          data: {
            questions: [
              typed('Я … чай. (пить)', 'пью', 'я пью.'),
              {
                ...typed('Что де́лает Ди́ма? Он … во́ду.', 'пьёт', 'пить: он пьёт.'),
                image: picture('pit'),
              },
              typed('Я … суп. (есть)', 'ем', 'я ем.'),
              pick('Вы … ры́бу?', ['еди́м', 'еди́те', 'едя́т'], 1, 'вы еди́те.'),
              pick(
                '«Я хочу́ пить» — bu…',
                ['Ochman', 'Chanqadim', 'Uxlagim kelyapti'],
                1,
                'пить — ichmoq.'
              ),
              pick('Кот … молоко́.', ['пьёт', 'пьют', 'пью'], 0, 'кот = он → пьёт.'),
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: kafeda buyurtma',
          minutes: 4,
          body: `**Menyu:** суп — 25 000 · плов — 40 000 · салат — 18 000 · лепёшка — 5 000 · чай — 5 000 · кофе — 15 000

60 000 so'mga ovqatlaning. O'zbekcha rejaga qarab **ruscha ayting** va ovozingizni yozing. Keyin namunani ochib, solishtiring.

Ikkinchi urinishda taomlarni o'zgartiring. Uchinchisida ofitsiant bo'ling: «Что вы хоти́те?», «А что вы пьёте?», «Вот счёт».`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word(
                'Здра́вствуйте! Да́йте, пожа́луйста, суп и сала́т.',
                '1. Salom bering va ikkita taom buyuring'
              ),
              word('И лепёшку, пожа́луйста.', "2. Non ham so'rang"),
              word('Я пью чай.', '3. Nima ichishingizni ayting'),
              word('О́чень вку́сно!', '4. Ovqatni maqtang'),
              word('Счёт, пожа́луйста!', "5. Hisobni so'rang"),
              word('Мо́жно ка́ртой?', "6. Karta bilan bo'ladimi, so'rang"),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing: kafe menyusi",
          minutes: 2,
          body: `> **КАФЕ «САМСА И ЧАЙ»**
>
> **Завтрак** (утром): яйца, хлеб, масло, чай — **30 000**
>
> **Обед** (днём): суп, салат, лепёшка — **45 000**. Скидка каждый день!
>
> **Ужин** (вечером): рыба или курица, рис, овощи — **70 000**
>
> Здесь нельзя: кот, собака. Барсик, извини!

(**соба́ка** — it)`,
        },
        {
          type: 'quiz',
          title: 'Menyuni tushundingizmi?',
          minutes: 2,
          body: "Menyuga qaytib qarasangiz ham bo'ladi: kafeda ham shunday qilamiz.",
          data: {
            questions: [
              pick(
                'Chegirma qaysi ovqatda bor?',
                ['nonushtada', 'tushlikda', 'kechki ovqatda'],
                1,
                'Обе́д: ски́дка ка́ждый день!'
              ),
              pick(
                'Baliq qachon bor?',
                ['ertalab', 'kunduzi', 'kechqurun'],
                2,
                'У́жин (ве́чером): ры́ба и́ли ку́рица.'
              ),
              typed(
                'Nonushta necha pul? Raqam bilan yozing.',
                ['30000', '30 000', 'три́дцать ты́сяч', '30'],
                'За́втрак — 30 000.'
              ),
              pick(
                "Kafega kim bilan kirib bo'lmaydi?",
                ['mushuk bilan', 'bola bilan', "do'st bilan"],
                0,
                'Здесь нельзя́: кот, соба́ка.'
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
              'Ochman. (ovqat yegim kelyapti)',
              'Я хочу́ есть.',
              { extra: 'ем', also: ['Я есть хочу́.', 'Есть я хочу́.'] },
            ],
            [
              "Men go'sht yemayman.",
              'Я не ем мя́со.',
              { extra: 'ест', also: ['Я мя́со не ем.', 'Мя́со я не ем.'] },
            ],
            [
              'Bolalar sut ichyapti.',
              'Де́ти пьют молоко́.',
              {
                extra: 'пьёт',
                also: ['Де́ти молоко́ пьют.', 'Молоко́ пьют де́ти.', 'Молоко́ де́ти пьют.'],
              },
            ],
            [
              "Sho'rva va salat bering, iltimos.",
              'Да́йте, пожа́луйста, суп и сала́т.',
              {
                extra: 'вы',
                also: [
                  'Да́йте, пожа́луйста, сала́т и суп.',
                  'Да́йте суп и сала́т, пожа́луйста.',
                  'Да́йте сала́т и суп, пожа́луйста.',
                  'Пожа́луйста, да́йте суп и сала́т.',
                  'Пожа́луйста, да́йте сала́т и суп.',
                  'Суп и сала́т, пожа́луйста, да́йте.',
                  'Суп и сала́т да́йте, пожа́луйста.',
                ],
              },
            ],
            [
              'Qahva ichasizmi?',
              'Вы пьёте ко́фе?',
              {
                extra: 'пьёт',
                also: ['Вы ко́фе пьёте?', 'Ко́фе вы пьёте?', 'Пьёте вы ко́фе?', 'Ко́фе пьёте вы?'],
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
                '"Hisobni bering, iltimos!" deb yozing.',
                ['Счёт, пожа́луйста!', 'Да́йте, пожа́луйста, счёт.', 'Да́йте счёт, пожа́луйста.'],
                'Счёт, пожа́луйста!'
              ),
              pick('«вку́сно» — bu…', ['mazali', 'qimmat', 'issiq'], 0, 'вку́сно — mazali.'),
              typed('Она́ … во́ду. (пить)', 'пьёт', 'она́ пьёт.'),
              pick('Да́йте … .', ['лепёшка', 'лепёшку', 'лепёшке'], 1, '-а → -у.'),
              pick(
                'Nimani eshitdingiz?',
                ['Я хочу́ есть.', 'Я хочу́ пить.', 'Я хочу́ спать.'],
                0,
                'Ochman.',
                'Я хочу́ есть.'
              ),
              pick('Kunduzgi ovqat:', ['за́втрак', 'обе́д', 'у́жин'], 1, 'обе́д — tushlik.'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 4,

          data: {
            copy: [
              phrase('я ем', 'men yeyman'),
              phrase('я пью', 'men ichaman'),
              phrase('за́втрак', 'nonushta'),
              phrase('обе́д', 'tushlik'),
              phrase('у́жин', 'kechki ovqat'),
              phrase('счёт', 'hisob'),
            ],
            dictation: [
              phrase('Счёт, пожа́луйста!', 'Hisobni bering, iltimos!'),
              phrase('Я хочу́ есть.', 'Ochman.'),
              phrase('Мы пьём чай.', 'Biz choy ichyapmiz.'),
            ],
            own: {
              task: 'Bugun nima yeysiz va ichasiz? Nonushta, tushlik va kechki ovqat haqida bittadan gap yozing.',
              sample: 'У́тром я ем я́йца и пью чай. Днём я ем суп и лепёшку. Ве́чером мы еди́м плов.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: kafeda buyurtma beraman; och yoki chanqaganimni aytaman; hisobni so'rayman.

**Ertaga:** bir kilo yoki o'n kilo? Bitta vergul — katta farq.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'olchov-va-royxat',
      title: 'Bir kilo, yarim kilo: miqdor',
      summary:
        "Kilogramm, litr, dona: qancha kerakligini aytasiz. Chek va narx yorliqlarini o'qiysiz, ro'yxat yozasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Мы … суп. (есть)', 'еди́м', 'мы еди́м.'),
              pick(
                '"Hisob, iltimos!"',
                ['Счёт, пожа́луйста!', 'Сда́ча, пожа́луйста!', 'Ски́дка, пожа́луйста!'],
                0,
                'счёт — hisob.'
              ),
              typed(
                'Narxni yozing.',
                ['15000', '15 000', 'пятна́дцать ты́сяч'],
                'пятна́дцать ты́сяч — 15 000.',
                'пятна́дцать ты́сяч'
              ),
              pick('«у́жин» — qachon?', ['у́тром', 'днём', 'ве́чером'], 2, 'у́жин — kechki ovqat.'),
              typed('Да́йте, пожа́луйста, … . (вода́)', 'во́ду', 'вода́ → во́ду.'),
              pick(
                'Nimani eshitdingiz?',
                ['О́чень вку́сно!', 'О́чень до́рого!', 'О́чень шу́мно!'],
                0,
                'Juda mazali!',
                'О́чень вку́сно!'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: miqdor va xarid",
          minutes: 5,
          core: true,
          data: {
            vocab: true,
            words: [
              word('килогра́мм', 'kilogramm (qisqasi: кило́)', {
                hint: 'kilagram',
                example: 'оди́н килогра́мм',
              }),
              word('полкило́', 'yarim kilo', { hint: 'polkilo', example: 'Да́йте полкило́.' }),
              word('литр', 'litr', { hint: 'litr', example: 'оди́н литр' }),
              word('буты́лка', 'shisha, butilka', { hint: 'butilka', example: 'буты́лка воды́' }),
              word('паке́т', 'paket', { hint: 'pakyet', example: 'Паке́т есть?' }),
              word('шту́ка', 'dona', { hint: 'shtuka', example: 'одна́ шту́ка' }),
              word('купи́ть', 'sotib olmoq (bir marta)', {
                hint: 'kupit',
                example: 'Я хочу́ купи́ть хлеб.',
              }),
              word('покупа́ть', 'sotib olmoq (doim)', {
                hint: 'pakupat',
                example: 'Я покупа́ю хлеб ка́ждый день.',
              }),
              word('све́жий', 'yangi, barra (oziq-ovqat)', {
                hint: 'svyejiy',
                example: 'све́жий хлеб',
              }),
              word('всё', "hammasi, bo'ldi", { hint: 'fsyo', example: 'Э́то всё. — Shu, xolos.' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '35-epizod: «Один или десять?»',
          minutes: 8,
          core: true,
          body: `Rustam aka xostel oshxonasi uchun ro'yxat berdi. Birinchi qatorda: «Рис — 1,0 кг».

**Yordamchi so'zlar** (yodlash shart emas): **ри́са, молока́, воды́** — "guruch, sut, suv" (miqdordan keyingi tayyor shakl); **смотри́** — qara; **за́втра** — ertaga.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Bozor',
                lines: [
                  line(
                    'jasur',
                    'Здра́вствуйте! Я хочу́ купи́ть рис.',
                    'Assalomu alaykum! Guruch sotib olmoqchiman.'
                  ),
                  line(
                    'viktor',
                    'А, Жасу́р! Не соль? Ско́лько?',
                    'A, Jasur! Tuz emasmi? Qancha?',
                    'Sotuvchi erkak'
                  ),
                  line('jasur', 'Де́сять кило́, пожа́луйста.', "O'n kilo, iltimos."),
                  line(
                    'viktor',
                    'Де́сять?! Хорошо́! А ещё?',
                    "O'n?! Yaxshi! Yana-chi?",
                    'Sotuvchi erkak'
                  ),
                  line('jasur', 'Литр молока́ и буты́лку воды́.', 'Bir litr sut va bir shisha suv.'),
                  line(
                    'viktor',
                    'Молоко́ све́жее! Э́то всё?',
                    'Sut yangi! Shu xolosmi?',
                    'Sotuvchi erkak'
                  ),
                  line('jasur', 'Да, всё. Паке́т есть?', 'Ha, shu. Paket bormi?'),
                  line(
                    'viktor',
                    'Оди́н паке́т? Нет! Три!',
                    "Bitta paketmi? Yo'q! Uchta!",
                    'Sotuvchi erkak'
                  ),
                ],
              },
              {
                title: '2-sahna. Xostel',
                lines: [
                  line('rustam', 'Жасу́р, что э́то?!', 'Jasur, bu nima?!'),
                  line('jasur', 'Рис. Де́сять кило́.', "Guruch. O'n kilo."),
                  line('rustam', 'Смотри́: оди́н. Оди́н, ноль!', 'Qara: bir. Bir butun nol!'),
                  line('jasur', 'Оди́н, ноль… Де́сять!', "Bir, nol… O'n!"),
                  line('lena', 'Отли́чно! За́втра плов! Мно́го пло́ва!', "Zo'r! Ertaga osh! Ko'p osh!"),
                  line(
                    'rustam',
                    'Хорошо́. Но гото́вишь ты, Жасу́р!',
                    'Mayli. Lekin sen pishirasan, Jasur!'
                  ),
                ],
              },
            ],
            choice: pick(
              'Sotuvchi: «Э́то всё?» Boshqa narsa kerak emas:',
              ['Да, всё. Спаси́бо!', 'Нет, всё есть!', 'Всё до́рого!'],
              0,
              '«Да, всё» — ha, shu xolos.'
            ),
            after:
              "O'n kilo guruch — bu 80 kishilik osh. Lena allaqachon barcha mehmonlarga xabar yozdi. Dam olish kuni hovlida katta qozon qaynaydi, Barsik esa go'sht atrofida aylanib yuradi.",
          },
        },
        {
          type: 'grammar',
          title: 'Miqdor va «купи́ть / покупа́ть»',
          minutes: 5,
          body: `**Miqdordan keyin mahsulotning oxiri o'zgaradi.** Qoidasi 11-haftada. Hozir eng kerakli **oltita tayyor ibora**:

| Ruscha | O'zbekcha |
|---|---|
| кило́ **мя́са** | bir kilo go'sht |
| полкило́ **ри́са** | yarim kilo guruch |
| кило́ **я́блок** | bir kilo olma |
| литр **молока́** | bir litr sut |
| буты́лка **воды́** | bir shisha suv |
| де́сять **яи́ц** | o'nta tuxum |

**Eslay olmasangiz**, avval mahsulotni, keyin miqdorni ayting. Hamma tushunadi: «Да́йте **мя́со**, пожа́луйста. **Полкило́**».

**Ikkita "sotib olmoq":**

- **купи́ть** — bir marta, natija: Я хочу́ **купи́ть** ры́бу.
- **покупа́ть** — doim yoki hozir: Я **покупа́ю** хлеб ка́ждый день.

«Хочу́» dan keyin odatda **купи́ть**. Batafsil 14-haftada.`,
          data: {
            hide: 'ru',
            words: [
              word('Да́йте, пожа́луйста, кило́ мя́са.', "Bir kilo go'sht bering, iltimos."),
              word('Полкило́ ри́са, пожа́луйста.', 'Yarim kilo guruch, iltimos.'),
              word('Я хочу́ купи́ть фру́кты.', 'Meva sotib olmoqchiman.'),
              word('Мы покупа́ем о́вощи на ры́нке.', 'Biz sabzavotni bozordan olamiz.'),
              word('Э́та ры́ба све́жая?', 'Bu baliq yangimi?'),
              word('Э́то всё, спаси́бо.', 'Shu xolos, rahmat.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Miqdorni tanlang',
          minutes: 4,
          data: {
            questions: [
              pick('литр …', ['молоко́', 'молока́', 'молоку́'], 1, 'литр молока́ — tayyor ibora.'),
              pick('«полкило́» — bu…', ['500 g', '1 kg', '250 g'], 0, 'полкило́ — yarim kilo.'),
              pick('Я хочу́ … хлеб.', ['покупа́ю', 'купи́ть', 'покупа́ет'], 1, 'хочу́ + купи́ть.'),
              typed('Я … хлеб ка́ждый день. (покупа́ть)', 'покупа́ю', 'я → -ю.'),
              typed('(све́жий) … ры́ба', 'све́жая', 'ры́ба — она́ → -ая.'),
              pick(
                'Nimani eshitdingiz?',
                ['буты́лка воды́', 'литр воды́', 'мно́го воды́'],
                0,
                'Bir shisha suv.',
                'буты́лка воды́'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing: chek",
          minutes: 2,
          body: `Xostel uchun xarid cheki. Jasur Rustam akaga hisob beradi.

> **МАГАЗИН «СВЕЖИЙ»**
>
> Хлеб — 2 шт. — 8 000
>
> Молоко — 1 л — 14 000
>
> Яйца — 10 шт. — 18 000
>
> Рыба — 0,5 кг — 40 000
>
> Скидка — 5 000
>
> **ИТОГО: 75 000.** Наличные: 80 000. **Сдача: 5 000**

**Qisqartmalar:** шт. = шту́ка, л = литр, кг = килогра́мм, **ито́го** — jami.`,
        },
        {
          type: 'quiz',
          title: 'Chekni tushundingizmi?',
          minutes: 2,
          body: "Chekka qaytib qarasangiz ham bo'ladi.",
          data: {
            questions: [
              typed('Nechta non olingan? Raqam bilan yozing.', ['2', 'два', 'две'], 'Хлеб — 2 шт.'),
              pick('Baliq qancha?', ['полкило́', 'кило́', 'пять кило́'], 0, '0,5 кг — полкило́.'),
              typed(
                'Qaytim qancha? Raqam bilan yozing.',
                ['5000', '5 000', 'пять ты́сяч'],
                'Сда́ча: 5 000.'
              ),
              pick(
                'Eng qimmati nima?',
                ['молоко́', 'я́йца', 'ры́ба'],
                2,
                'Ры́ба — 40 000. Yana Barsik uchun!'
              ),
              pick('«Итого» — bu…', ['chegirma', 'jami', 'dona'], 1, 'ито́го — jami.'),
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
              "Bir kilo go'sht bering, iltimos.",
              'Да́йте, пожа́луйста, кило́ мя́са.',
              {
                extra: 'мя́со',
                also: [
                  'Да́йте кило́ мя́са, пожа́луйста.',
                  'Пожа́луйста, да́йте кило́ мя́са.',
                  'Кило́ мя́са, пожа́луйста, да́йте.',
                  'Кило́ мя́са да́йте, пожа́луйста.',
                ],
              },
            ],
            [
              'Non sotib olmoqchiman.',
              'Я хочу́ купи́ть хлеб.',
              {
                extra: 'покупа́ю',
                also: ['Я хочу́ хлеб купи́ть.', 'Я хлеб хочу́ купи́ть.', 'Хлеб я хочу́ купи́ть.'],
              },
            ],
            [
              'Biz sabzavotni bozordan olamiz.',
              'Мы покупа́ем о́вощи на ры́нке.',
              {
                extra: 'ры́нок',
                also: [
                  'Мы на ры́нке покупа́ем о́вощи.',
                  'На ры́нке мы покупа́ем о́вощи.',
                  'О́вощи мы покупа́ем на ры́нке.',
                  'Мы о́вощи покупа́ем на ры́нке.',
                ],
              },
            ],
            [
              'Bu baliq yangimi?',
              'Э́та ры́ба све́жая?',
              { extra: 'э́то', also: ['Ры́ба э́та све́жая?', 'Све́жая э́та ры́ба?'] },
            ],
            [
              'Shu xolos, rahmat.',
              'Э́то всё, спаси́бо.',
              { extra: 'э́тот', also: ['Спаси́бо, э́то всё.'] },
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
              pick('«шту́ка» — bu…', ['dona', 'litr', 'paket'], 0, 'шту́ка — dona.'),
              typed('"Shu xolos." deb yozing.', ['Э́то всё.', 'Всё.', 'Да, всё.'], 'всё — hammasi.'),
              pick('кило́ …', ['мя́со', 'мя́са', 'мя́су'], 1, 'кило́ мя́са — tayyor ibora.'),
              typed('Я хочу́ купи́ть … . (карто́шка)', 'карто́шку', '-а → -у.'),
              pick(
                'Nimani eshitdingiz?',
                ['Паке́т есть?', 'Па́спорт есть?', 'Плита́ есть?'],
                0,
                'Paket bormi?',
                'Паке́т есть?'
              ),
              pick(
                '«све́жий хлеб» — bu…',
                ['yangi yopilgan non', 'eski non', 'qora non'],
                0,
                'све́жий — yangi, barra.'
              ),
            ],
          },
        },
        {
          type: 'notebook',
          title: "Bugungi yozuv: mening ro'yxatim",
          minutes: 5,

          data: {
            copy: [
              phrase('кило́ мя́са', "bir kilo go'sht"),
              phrase('литр молока́', 'bir litr sut'),
              phrase('буты́лка воды́', 'bir shisha suv'),
              phrase('купи́ть', 'sotib olmoq'),
              phrase('све́жий', 'yangi, barra'),
            ],
            dictation: [
              phrase('Я хочу́ купи́ть рис.', 'Guruch sotib olmoqchiman.'),
              phrase('Полкило́, пожа́луйста.', 'Yarim kilo, iltimos.'),
              phrase('Э́то всё, спаси́бо.', 'Shu xolos, rahmat.'),
            ],
            own: {
              task: "Shu hafta sotib oladigan 8 ta narsani miqdori bilan yozing. Tagiga bitta gap: «Я хочу́ купи́ть…, потому́ что…» Bozorga shu ro'yxat bilan boring!",
              sample:
                'Хлеб — 2 шт. Молоко́ — 1 л. Мя́со — 1 кг. Лук — 2 кг. Я́йца — 10 шт. Рис — 1 кг. Чай. Са́хар. Я хочу́ купи́ть мя́со, потому́ что ве́чером у нас плов.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: qancha kerakligini aytaman; chek va yorliqni o'qiyman; ruscha xarid ro'yxati yozaman.

**Ertaga:** yengil kun: Vanya va Anyaning 100 rubli bor. Hammasiga yetadimi?`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-7-oshxona',
      title: 'Dam: oshxona',
      summary: "Yangi so'z yo'q. Do'kondagi hikoya, sekin video va hovlidagi katta osh.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: 1–7-haftalar',
          minutes: 5,
          core: true,
          data: {
            questions: [
              typed('Я … ко́фе. (пить)', 'пью', 'я пью.'),
              typed('Он живёт в … . (кварти́ра)', 'кварти́ре', '"-da": -а → -е.'),
              typed('Он хо́чет … . (кварти́ра)', 'кварти́ру', '"-ni": -а → -у.'),
              pick('… я́блоко (qizil)', ['кра́сный', 'кра́сная', 'кра́сное'], 2, 'я́блоко — оно́.'),
              typed('Narxni yozing.', ['90', 'девяно́сто'], 'девяно́сто — 90.', 'девяно́сто'),
              pick('По́вар на …', ['ку́хне', 'ку́хню', 'ку́хня'], 0, 'qayerda? → на ку́хне.'),
              pick(
                'Nimani eshitdingiz?',
                ['Ско́лько сто́ит?', 'Ско́лько сто́ят?', 'Что зна́чит?'],
                0,
                'Qancha turadi?',
                'Ско́лько сто́ит?'
              ),
              pick(
                '"Birinchi qavatda"',
                ['на пе́рвом этаже́', 'пе́рвый эта́ж', 'в пе́рвый эта́ж'],
                0,
                'на пе́рвом этаже́ (5-hafta).'
              ),
            ],
          },
        },
        {
          type: 'video',
          title: '100 rubl: nima olish mumkin?',
          minutes: 8,
          core: true,
          url: 'https://www.youtube.com/watch?v=w3djSbLfvD0',
          sourceName: 'Learn Russian with a Story',
          body: `Anya va Vanya buvisining ro'yxati bilan do'konda. **Ско́лько сто́ит…?** savoli yigirma martacha takrorlanadi.

Yordamchi so'zlar: **рубль** — rubl; **цена́, це́нник** — narx, narx yorlig'i; **ча́шка** — piyola; **стака́н** — stakan.

**Vazifa.** Nimalar sotib olishdi va hammasi qancha? Narxlarni yozib boring: pastda savollar bor.`,
        },
        {
          type: 'video',
          title: 'Ruslar nonushtaga nima yeydi?',
          minutes: 7,
          url: 'https://www.youtube.com/watch?v=s_8MhL8_x-M',
          sourceName: 'Comprehensible Russian',
          body: `Rasm bilan, sekin. Tanish so'zlar: **хлеб, фру́кты, молоко́, я́йца, чай, ко́фе, сок**.

Yangi so'zlar rasmdan tushunarli: **ка́ша** — bo'tqa; **сыр** — pishloq; **варе́нье** — murabbo.

**Vazifa.** O'zingizning nonushtangizda ham bor 4 ta narsani toping va ayting: «На за́втрак я ем… и пью…»`,
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi: hovlidagi osh',
          minutes: 3,
          core: true,
          body: "O'qing, tinglang, tarjimani faqat tekshirish uchun oching. Keyin pastdagi savollarga matnga qaramasdan javob bering.",
          data: {
            hide: 'uz',
            words: [
              word(
                'Сего́дня в хо́стеле большо́й обе́д.',
                'Bugun xostelda katta tushlik. (сего́дня — bugun)'
              ),
              word(
                'Жасу́р гото́вит плов: рис, мя́со, лук и морко́вь.',
                "Jasur osh pishiryapti: guruch, go'sht, piyoz va sabzi."
              ),
              word(
                'Го́сти едя́т плов и пьют зелёный чай.',
                "Mehmonlar osh yeb, ko'k choy ichishyapti."
              ),
              word('Руста́м-ака́ говори́т: «О́чень вку́сно!»', 'Rustam aka: «Juda mazali!» — deydi.'),
              word(
                'А́нна Серге́евна хо́чет чай. Но без са́хара!',
                'Anna Sergeyevna choy ichmoqchi. Lekin shakarsiz! (без са́хара — shakarsiz)'
              ),
              word(
                'А Ба́рсик? Он ест мя́со. Всё мя́со!',
                "Barsik-chi? U go'sht yeyapti. Hamma go'shtni!"
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tushundingizmi?',
          minutes: 2,
          body: 'Birinchi ikki savol — 100 rubl haqidagi videodan, qolgani hikoyadan.',
          data: {
            questions: [
              pick(
                'Eng qimmat narsa qaysi edi?',
                ['stakan', 'piyola', 'olma'],
                1,
                'Piyola — 40 rubl.'
              ),
              typed(
                'Hammasi necha rubl? Raqam bilan yozing.',
                ['100', 'сто'],
                '20 + 30 + 40 + 10 = 100.'
              ),
              pick(
                "Oshda nima yo'q?",
                ['лук', 'карто́шка', 'морко́вь'],
                1,
                'Плов: рис, мя́со, лук и морко́вь.'
              ),
              pick(
                "Anna Sergeyevna nimadan qo'rqadi?",
                ['shakardan', 'baliqdan', 'mushukdan'],
                0,
                'Чай без са́хара: tuzli choy esidan chiqmagan!'
              ),
              pick(
                'Kim haqida gapiryapti?',
                ['Jasur', 'Rustam aka', 'Barsik'],
                2,
                "Barsik hamma go'shtni yeyapti.",
                'Он ест мя́со. Всё мя́со!'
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
              phrase('Го́сти едя́т плов.', 'Mehmonlar osh yeyishyapti.'),
              phrase('Она́ хо́чет чай.', 'U choy xohlaydi.'),
              phrase('Да́йте, пожа́луйста, во́ду.', 'Suv bering, iltimos.'),
            ],
            own: {
              task: 'Muzlatkichni oching va uchta gap yozing: «У нас есть…», «Я люблю́…», «Я хочу́ купи́ть…»',
              sample: 'У нас есть молоко́, я́йца и мя́со. Я люблю́ о́вощи. Я хочу́ купи́ть ры́бу.',
            },
          },
        },
        {
          type: 'exercise',
          title: "Rolda gapirish: kafeda uch do'st",
          minutes: 2,
          body: "4-kunni ochib, 34-epizodda «Rolda gapirish» ni bosing.\n\n1. Avval **Dima** bo'ling: och va xursand.\n2. Keyin **Jasur** bo'ling: cho'ntagi bo'sh. Bu safar faqat o'zbekchasiga qarang.\n3. Oxirgi gapni o'zingiznikiga almashtiring: ertaga nima pishirasiz?",
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-7',
      title: '7-nazorat va missiya: xarid',
      summary: '15 savolli test. Keyin missiya: bozorda xarid yoki mijozga xizmat.',
      items: [
        {
          type: 'quiz',
          title: '7-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Xato qilsangiz, natija tagida qaysi kunni takrorlash kerakligi chiqadi.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              pick('«соль» — bu…', ['shakar', 'tuz', "yog'"], 1, 'соль — tuz (1-kun).'),
              pick('Ско́лько … о́вощи?', ['сто́ит', 'сто́ят'], 1, "о́вощи — ko'plik (1-kun)."),
              typed(
                '"Sut bormi?" deb yozing.',
                ['У вас есть молоко́?', 'Молоко́ есть?', 'Есть молоко́?'],
                'У вас есть…? (1-kun).'
              ),
              typed('Я … чай. (хоте́ть)', 'хочу́', 'я хочу́ (2-kun).'),
              typed('Да́йте, пожа́луйста, … . (ры́ба)', 'ры́бу', '-а → -у (2-kun).'),
              pick('Да́йте … .', ['хлеб', 'хле́бу', 'хле́бе'], 0, "он (narsa) o'zgarmaydi (2-kun)."),
              typed(
                'Narxni yozing.',
                ['400', 'четы́реста'],
                'четы́реста — 400 (3-kun).',
                'четы́реста'
              ),
              typed(
                'Narxni yozing.',
                ['25000', '25 000', 'два́дцать пять ты́сяч'],
                '25 000 (3-kun).',
                'два́дцать пять ты́сяч'
              ),
              pick(
                '«ски́дка» — bu…',
                ['qaytim', 'chegirma', 'hisob'],
                1,
                'ски́дка — chegirma (3-kun).'
              ),
              pick('Он … мя́со.', ['ем', 'ест', 'едя́т'], 1, 'он ест (4-kun).'),
              pick(
                '"Chanqadim."',
                ['Я хочу́ есть.', 'Я хочу́ пить.', 'Я хочу́ спать.'],
                1,
                'пить — ichmoq (4-kun).'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Счёт, пожа́луйста.', 'Чай, пожа́луйста.', 'Ещё, пожа́луйста.'],
                0,
                'Hisob, iltimos (4-kun).',
                'Счёт, пожа́луйста.'
              ),
              pick(
                'буты́лка …',
                ['вода́', 'во́ду', 'воды́'],
                2,
                'буты́лка воды́ — tayyor ibora (5-kun).'
              ),
              typed('Мы … фру́кты на ры́нке. (покупа́ть)', 'покупа́ем', 'мы → -ем (5-kun).'),
              pick(
                '«0,5 кг» — bu…',
                ['полкило́', 'пять кило́', 'кило́'],
                0,
                'полкило́ — yarim kilo (5-kun).'
              ),
            ],
          },
        },
        // ---------------------------------------------- Kundalik hayot
        {
          type: 'words',
          title: "Missiya so'zlari: bozor",
          minutes: 4,
          goal: 'life',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('виногра́д', 'uzum', { hint: 'vinagrat' }),
              word('арбу́з', 'tarvuz', { hint: 'arbus' }),
              word('ды́ня', 'qovun', { hint: 'dinya', example: 'Да́йте ды́ню. (-я → -ю)' }),
              word('зе́лень', "ko'katlar (она́)", { hint: 'zyelin' }),
              word('сыр', 'pishloq', { hint: 'sir' }),
              word('сла́дкий', 'shirin', { hint: 'slatkiy', example: 'Арбу́з сла́дкий?' }),
              word('Мо́жно попро́бовать?', "Tatib ko'rsam maylimi?", { hint: 'mojna paprobavat' }),
              word('чуть-чу́ть', 'juda ozgina', { hint: 'chut-chut' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: 'Namuna: qovun olamiz',
          minutes: 4,
          goal: 'life',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Bozorda',
                lines: [
                  line(
                    'madina',
                    'Здра́вствуйте! Ско́лько сто́ит ды́ня?',
                    'Assalomu alaykum! Qovun qancha turadi?',
                    'Siz'
                  ),
                  line('viktor', 'Два́дцать пять ты́сяч.', 'Yigirma besh ming.', 'Sotuvchi'),
                  line(
                    'madina',
                    'Она́ сла́дкая? Мо́жно попро́бовать?',
                    "Shirinmi? Tatib ko'rsam maylimi?",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Коне́чно! Вот, пожа́луйста.',
                    'Albatta! Mana, marhamat.',
                    'Sotuvchi'
                  ),
                  line(
                    'madina',
                    'О́чень вку́сно! Но до́рого. Ски́дка есть?',
                    'Juda mazali! Lekin qimmat. Chegirma bormi?',
                    'Siz'
                  ),
                  line('viktor', 'Для вас — два́дцать.', 'Siz uchun — yigirma.', 'Sotuvchi'),
                  line(
                    'madina',
                    'Хорошо́. Да́йте, пожа́луйста, ды́ню и виногра́д.',
                    'Yaxshi. Qovun va uzum bering, iltimos.',
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Виногра́д — ско́лько? Кило́?',
                    'Uzum — qancha? Bir kilomi?',
                    'Sotuvchi'
                  ),
                  line(
                    'madina',
                    'Полкило́. Э́то всё, спаси́бо!',
                    'Yarim kilo. Shu xolos, rahmat!',
                    'Siz'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Bozorda nima deysiz?',
          minutes: 3,
          goal: 'life',
          data: {
            questions: [
              pick(
                "Tatib ko'rmoqchisiz:",
                ['Мо́жно попро́бовать?', 'Мо́жно ка́ртой?', 'Мо́жно вопро́с?'],
                0,
                "попро́бовать — tatib ko'rmoq."
              ),
              typed('Да́йте, пожа́луйста, … . (ды́ня)', 'ды́ню', '-я → -ю.'),
              pick(
                '«Арбу́з сла́дкий?» — bu…',
                ['Tarvuz shirinmi?', 'Tarvuz qimmatmi?', 'Tarvuz bormi?'],
                0,
                'сла́дкий — shirin.'
              ),
              typed(
                'Narxni yozing.',
                ['18000', '18 000', 'восемна́дцать ты́сяч'],
                '18 000.',
                'восемна́дцать ты́сяч'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: bozorda',
          minutes: 6,
          goal: 'life',
          body: `Bozorga keldingiz. O'zbekcha rejaga qarab **ruscha ayting** va ovozingizni yozing. Mahsulotlar o'zingizniki bo'lsin. Keyin namunani ochib, solishtiring.

**O'zingizni baholang**, har biriga 1 ball:

- Narxni to'g'ri aytdim.
- "-ni" to'g'ri: ры́бу, ды́ню.
- Chegirma so'radim.
- To'lovni aytdim.
- 5 soniyadan uzoq to'xtamadim.`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word('Здра́вствуйте! У вас есть ды́ня?', "1. Salom bering, mahsulot bormi, so'rang", {
                voice: 'madina',
              }),
              word(
                'Ско́лько сто́ит? Мо́жно попро́бовать?',
                "2. Narxini so'rang, tatib ko'rishga ruxsat oling",
                { voice: 'madina' }
              ),
              word('До́рого. А ски́дка есть?', "3. Qimmat deng, chegirma so'rang", {
                voice: 'madina',
              }),
              word(
                'Хорошо́. Да́йте, пожа́луйста, ды́ню и полкило́ ри́са.',
                '4. Ikki narsa oling, birining miqdorini ayting',
                { voice: 'madina' }
              ),
              word('Мо́жно ка́ртой и́ли то́лько нали́чные?', "5. To'lovni so'rang", { voice: 'madina' }),
              word('Э́то всё, спаси́бо! До свида́ния!', '6. Tugating va xayrlashing', {
                voice: 'madina',
              }),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: ruscha xarid',
          minutes: 4,
          goal: 'life',
          body: `Bu topshiriq ekrandan tashqarida bajariladi.

1. 5-kundagi ro'yxatingizni oling va bozorga yoki do'konga boring.
2. Bitta savolni **ruscha** bering: «Ско́лько сто́ит?» Javobni eshitib, narxni telefonga raqam bilan yozing.
3. Sotuvchi ruscha bilmasa, uyda o'ynang: oila a'zosi — sotuvchi, siz — xaridor.
4. Uydagi mahsulotlarga ruscha narx qo'ying va bittasini sotib ko'ring!`,
        },
        // ---------------------------------------------- Ish
        {
          type: 'words',
          title: "Missiya so'zlari: mijozga xizmat",
          minutes: 4,
          goal: 'work',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('меню́', "menyu (o'zgarmaydi)", {
                hint: 'minyu',
                example: 'Вот меню́, пожа́луйста.',
              }),
              word('клие́нт', 'mijoz', { hint: 'kliyent' }),
              word('блю́до', 'taom', { hint: 'blyuda' }),
              word('по́рция', 'porsiya', { hint: 'portsiya' }),
              word('чек', 'chek', { hint: 'chek', example: 'Чек, пожа́луйста.' }),
              word('ка́рта', 'karta', { hint: 'karta', example: 'Нали́чные и́ли ка́рта?' }),
              word('Что́-нибудь ещё?', 'Yana biror narsa?', { hint: 'shto-nibut yisho' }),
              word('Прия́тного аппети́та!', 'Yoqimli ishtaha!', { hint: 'priyatnava apitita' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: 'Namuna: buyurtma qabul qilish',
          minutes: 4,
          goal: 'work',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Kafeda',
                lines: [
                  line(
                    'madina',
                    'До́брый день! Вот меню́, пожа́луйста.',
                    'Xayrli kun! Mana menyu, marhamat.',
                    'Siz'
                  ),
                  line('viktor', 'Спаси́бо. А суп горя́чий?', "Rahmat. Sho'rva issiqmi?", 'Mijoz'),
                  line(
                    'madina',
                    'Да, горя́чий и о́чень вку́сный.',
                    'Ha, issiq va juda mazali.',
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Хорошо́. Да́йте суп и лепёшку.',
                    "Yaxshi. Sho'rva va lepyoshka bering.",
                    'Mijoz'
                  ),
                  line(
                    'madina',
                    'Что́-нибудь ещё? Что вы пьёте?',
                    'Yana biror narsa? Nima ichasiz?',
                    'Siz'
                  ),
                  line('viktor', 'Чай, пожа́луйста. Э́то всё.', 'Choy, iltimos. Shu xolos.', 'Mijoz'),
                  line(
                    'madina',
                    'Со́рок ты́сяч. Нали́чные и́ли ка́рта?',
                    'Qirq ming. Naqdmi yoki karta?',
                    'Siz'
                  ),
                  line('viktor', 'Ка́рта.', 'Karta.', 'Mijoz'),
                  line(
                    'madina',
                    'Вот ваш чек. Прия́тного аппети́та!',
                    'Mana chekingiz. Yoqimli ishtaha!',
                    'Siz'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Mijozga nima deysiz?',
          minutes: 3,
          goal: 'work',
          data: {
            questions: [
              pick(
                'Ovqatni olib keldingiz:',
                ['Прия́тного аппети́та!', 'До свида́ния!', 'Ско́лько сто́ит?'],
                0,
                'Прия́тного аппети́та!'
              ),
              pick(
                "To'lov turini so'raysiz:",
                ['Нали́чные и́ли ка́рта?', 'Где де́ньги?', 'Мо́жно меню́?'],
                0,
                'Нали́чные и́ли ка́рта?'
              ),
              typed('Что вы … ? (хоте́ть)', 'хоти́те', 'вы хоти́те.'),
              pick(
                'Nimani eshitdingiz?',
                ['Что́-нибудь ещё?', 'Что э́то ещё?', 'Кто там ещё?'],
                0,
                'Yana biror narsa?',
                'Что́-нибудь ещё?'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: mijoz bilan',
          minutes: 6,
          goal: 'work',
          body: `Siz ofitsiant, sotuvchi yoki kassirsiz. O'zbekcha rejaga qarab **ruscha ayting** va ovozingizni yozing. Taomlar o'z ishingizdan bo'lsin. Keyin namunani ochib, solishtiring.

**O'zingizni baholang**, har biriga 1 ball:

- Salom va xayr bor.
- Summa aniq.
- «Вы» bilan gapirdim.
- Yo'q narsa o'rniga boshqasini taklif qildim.
- 5 soniyadan uzoq to'xtamadim.`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word(
                'До́брый день! Вот меню́, пожа́луйста. Что вы хоти́те?',
                "1. Salom bering, menyuni bering, buyurtmani so'rang",
                { voice: 'madina' }
              ),
              word(
                'Ры́ба? Извини́те, сейча́с нет. Есть ку́рица.',
                "2. Yo'q taom o'rniga boshqasini taklif qiling",
                { voice: 'madina' }
              ),
              word('Что́-нибудь ещё?', "3. Yana biror narsa kerakmi, so'rang", { voice: 'madina' }),
              word(
                'Со́рок пять ты́сяч. Нали́чные и́ли ка́рта?',
                "4. Summani ayting, to'lov turini so'rang",
                { voice: 'madina' }
              ),
              word('Вот ваш чек. Прия́тного аппети́та!', '5. Chekni bering va yaxshi tilak ayting', {
                voice: 'madina',
              }),
              word('Спаси́бо! До свида́ния!', '6. Xayrlashing', { voice: 'madina' }),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: mijozga xizmat',
          minutes: 4,
          goal: 'work',
          body: `Bu topshiriq ekrandan tashqarida bajariladi.

1. Ishingizdagi 6 ta mahsulot yoki taomni narxi bilan ruscha yozing. Bu — sizning menyungiz.
2. Hamkasbingiz yoki oila a'zongiz mijoz bo'lsin. Menyuni bering va buyurtma oling.
3. Mijoz menyuda yo'q narsani so'rasin. Boshqasini taklif qiling: «Извини́те, сейча́с нет. Есть…»
4. Bugun ishda bitta iborani haqiqatan ishlating: «Что́-нибудь ещё?» yoki «Прия́тного аппети́та!»`,
        },
        {
          type: 'notebook',
          title: 'Yozish: kechki ovqatga taklif',
          minutes: 5,

          data: {
            dictation: [
              phrase('Ско́лько сто́ят я́йца?', 'Tuxum qancha turadi?'),
              phrase('Я не ем мя́со.', "Men go'sht yemayman."),
              phrase('Да́йте буты́лку воды́.', 'Bir shisha suv bering.'),
            ],
            own: {
              task: "Do'stingizga xabar yozing: salom, kechqurun sizlarda kechki ovqat bor. Nima pishirasiz, nima sotib olmoqchisiz? Undan nimani yaxshi ko'rishini so'rang.",
              sample:
                'Приве́т! Ве́чером у нас у́жин. Я гото́влю ры́бу и рис. Я хочу́ купи́ть о́вощи и фру́кты. А что ты лю́бишь?',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Hafta yakuni',
          minutes: 2,
          body: `**Bu hafta siz:**

- bozor, do'kon va kafeda ruscha gaplasha olasiz;
- ikkinchi kelishikni o'rgandingiz: "-ni" (ры́бу, во́ду);
- narxni million so'mgacha tushunasiz va chegirma so'raysiz;
- ruscha chek va menyuni o'qiysiz.

**Ikki kelishikni solishtiring:** Я **в** кварти́р**е** (qayerda?) — Я хочу́ кварти́р**у** (nimani?).

**Keyingi hafta:** kursning yarmi! Soat, hafta kunlari va ish jadvali. Rustam aka Jasurga birinchi **sinovni** e'lon qiladi, jadval esa chalkashib ketadi: Jasur va Dima bitta smenaga kelishadi. Yoki hech kim kelmaydimi?`,
        },
      ],
    },
  ],
};
