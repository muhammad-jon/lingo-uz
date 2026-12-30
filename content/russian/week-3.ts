import type { CourseContent } from '../../src/server/content/format';

import { drill } from './drill';
import { build } from './build';
import { picture } from './pictures';
import { line, pick, word, typed, phrase } from './helpers';

// ----------------------------------------------------------------------

const SELF_TEST =
  "O'zbekchasini o'qing → **ovoz chiqarib** ruschasini ayting → keyin javobni ochib, tinglang.";

export const week3: CourseContent['modules'][number] = {
  slug: 'h03-oila-va-narsalar',
  title: '3-hafta. Oila va mening narsalarim',
  description: "49 so'z va ibora: oila, мой / моя́ / моё, «У меня́ есть», ko'plik, 11–20 sonlar.",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'oila-azolari',
      title: 'Mening oilam',
      summary:
        "Jasur oilasining rasmini ko'rsatadi, qabulxonada esa egasiz sumka turibdi. Va u… jiringlayapti. 10 ta oila so'zini o'rganasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 2-hafta',
          minutes: 5,
          data: {
            questions: [
              pick(
                '"U shifokor." (ayol)',
                ['Он врач.', 'Она́ врач.', 'Они́ врач.'],
                1,
                'Ayol haqida — она́.'
              ),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['947', '9 4 7'],
                'де́вять, четы́ре, семь.',
                'де́вять, четы́ре, семь'
              ),
              typed(
                '"Qayerdansiz?" deb yozing.',
                'Отку́да вы?',
                'отку́да — qayerdan (2-hafta, 2-kun).'
              ),
              pick(
                '«води́тель» — bu…',
                ["o'qituvchi", 'haydovchi', 'quruvchi'],
                1,
                'води́тель — haydovchi.'
              ),
              pick(
                "Do'stingiz «Как дела́?» dedi. Savolni qaytaring:",
                ['А у вас?', 'А у тебя́?', 'А кто?'],
                1,
                "Do'stga — «А у тебя́?»."
              ),
              pick(
                'Nimani eshitdingiz?',
                ['О́чень прия́тно!', 'До свида́ния!', 'Извини́те!'],
                0,
                'Tanishganimdan xursandman!',
                'О́чень прия́тно!'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '11-epizod: «Это моя семья»',
          minutes: 8,
          core: true,
          body: `Kechqurun, qabulxona tinch. Jasur telefonidagi rasmni ko'rsatyapti.

**Yordamchi so'zlar** (yodlash shart emas): **фо́то** — rasm; **его́** — uning; **алло́** — allo; **ти́хо** — jim.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Rasm',
                lines: [
                  line('dima', 'Жасу́р, что э́то? Фо́то?', 'Jasur, bu nima? Rasmmi?'),
                  line('jasur', 'Да. Э́то моя́ семья́.', 'Ha. Bu — mening oilam.'),
                  line('dima', 'А кто э́то?', 'Bu kim?'),
                  line('jasur', 'Э́то мой па́па. А э́то моя́ ма́ма.', 'Bu — dadam. Bu esa — oyim.'),
                  line('dima', 'А э́то твой брат?', 'Bu akangmi?'),
                  line(
                    'jasur',
                    'Да, э́то мой брат Сардо́р. Он строи́тель.',
                    'Ha, bu akam Sardor. U quruvchi.'
                  ),
                  line('dima', 'А кто она́? Его́ жена́?', 'U-chi, u kim? Xotinimi?'),
                  line(
                    'jasur',
                    'Нет! Э́то моя́ сестра́ Мали́ка. Она́ студе́нтка.',
                    "Yo'q! Bu singlim Malika. U talaba."
                  ),
                  line('dima', 'А ба́бушка и де́душка?', 'Buving va bobong-chi?'),
                  line('jasur', 'Вот они́!', 'Mana ular!'),
                ],
              },
              {
                title: '2-sahna. Jiring-jiring',
                lines: [
                  line('lena', 'Жасу́р! Что э́то?', 'Jasur! Bu nima?'),
                  line('jasur', 'Э́то… су́мка.', 'Bu… sumka.'),
                  line('lena', 'А что там? Телефо́н?', 'Ichida nima bor? Telefonmi?'),
                  line('jasur', 'Алло́?.. Нет. Ти́хо.', "Allo?.. Yo'q. Jim."),
                ],
              },
            ],
            choice: pick(
              "Dima rasmdagi Malikani ko'rsatib «Кто она́?» deb so'radi. Jasur nima deydi?",
              ['Э́то моя́ сестра́.', 'Э́то мой брат.', 'Э́то моя́ жена́.'],
              0,
              'сестра́ — opa yoki singil. жена́ — xotin!'
            ),
            after:
              "Sumka ichida telefon bor ekan, lekin Jasur ulgurmadi. Sumkani kim unutgan? E'tibor bering: Jasur bir joyda «**мой** па́па», boshqa joyda «**моя́** ма́ма» dedi. Nega? Hozircha tayyor ibora sifatida eslab qoling, sababini ertaga o'zingiz topasiz.",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: oila",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('семья́', 'oila', {
                hint: 'simya',
                example: 'Э́то моя́ семья́. — Bu mening oilam.',
              }),
              word('па́па', 'dada', { hint: 'papa', example: 'Мой па́па — води́тель.' }),
              word('брат', 'aka yoki uka', { hint: 'brat', example: 'Э́то мой брат Сардо́р.' }),
              word('сестра́', 'opa yoki singil', {
                hint: 'sistra',
                example: 'Моя́ сестра́ — студе́нтка.',
              }),
              word('сын', "o'g'il", { hint: 'sin', example: 'Э́то мой сын.' }),
              word('дочь', 'qiz (farzand)', { hint: 'doch', example: 'Э́то моя́ дочь.' }),
              word('муж', 'er', { hint: 'mush', example: 'Э́то мой муж. Он врач.' }),
              word('жена́', 'xotin', { hint: 'jina', example: 'Э́то моя́ жена́ Мади́на.' }),
              word('ба́бушка', 'buvi', { hint: 'babushka', example: 'Моя́ ба́бушка из Кока́нда.' }),
              word('де́душка', 'bobo', { hint: 'dyedushka', example: 'Мой де́душка — учи́тель.' }),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'zbekcha va ruscha oila: ikki farq",
          minutes: 2,
          body: `**1. Yosh aytilmaydi.** Ruschada bitta so'z ikkalasini bildiradi:

| Ruscha | O'zbekcha |
|---|---|
| **брат** | aka **ham**, uka **ham** |
| **сестра́** | opa **ham**, singil **ham** |

**2. "Qizim" ikki xil.** Farzand bo'lsa — **дочь**. Shuning uchun begona qizga «дочь» demaymiz.`,
        },
        {
          type: 'quiz',
          title: 'Tekshiring: bu kim?',
          minutes: 1,
          data: {
            questions: [
              pick('Ukangiz ruscha kim?', ['сын', 'брат', 'сестра́'], 1, 'брат — aka ham, uka ham.'),
              {
                ...pick(
                  "Ayolning yonida o'z qizi turibdi. Qizi kim?",
                  ['сестра́', 'дочь', 'жена́'],
                  1,
                  'Farzand — дочь.'
                ),
                image: picture('doch'),
              },
              {
                ...pick(
                  'Opa-singil. Bittasi haqida nima deysiz?',
                  ['Э́то сестра́.', 'Э́то дочь.', 'Э́то жена́.'],
                  0,
                  'сестра́ — opa ham, singil ham.'
                ),
                image: picture('sestra'),
              },
            ],
          },
        },
        {
          type: 'words',
          title: "O'qing: Jasurning oilasi",
          minutes: 3,
          body: `Yangi so'z yo'q. O'qing, tinglang, tarjimasini faqat tekshirish uchun oching.

Keyin pastdagi savollarga matnga qaramasdan javob bering.`,
          data: {
            hide: 'uz',
            words: [
              word(
                'Э́то моя́ семья́. Мы из Кока́нда.',
                "Bu mening oilam. Biz Qo'qondanmiz. (мы — biz)",
                { voice: 'jasur' }
              ),
              word('Э́то мой па́па. Он води́тель.', 'Bu dadam. U haydovchi.', { voice: 'jasur' }),
              word('А э́то моя́ ма́ма. Она́ по́вар.', 'Bu esa oyim. U oshpaz.', { voice: 'jasur' }),
              word('Э́то мой брат и моя́ сестра́.', 'Bu akam va singlim.', { voice: 'jasur' }),
              word('Мой де́душка — учи́тель.', "Bobom — o'qituvchi.", { voice: 'jasur' }),
              word('А э́то ба́бушка. Ба́бушка — э́то су́пер!', "Bu esa buvim. Buvim — zo'r!", {
                voice: 'jasur',
              }),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tushundingizmi?',
          minutes: 1,
          data: {
            questions: [
              pick(
                'Jasurning dadasi kim?',
                ['haydovchi', 'oshpaz', "o'qituvchi"],
                0,
                'Мой па́па. Он води́тель.'
              ),
              pick(
                "Oilada kim o'qituvchi?",
                ['oyisi', 'buvisi', 'bobosi'],
                2,
                'Мой де́душка — учи́тель.'
              ),
              pick(
                'Kim haqida gapiryapti?',
                ['akasi', 'oyisi', 'buvisi'],
                1,
                'ма́ма. Она́ по́вар.',
                'А э́то моя́ ма́ма. Она́ по́вар.'
              ),
            ],
          },
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: "So'zlarni to'g'ri tartibda bosing. Diqqat: ortiqcha so'z ham bor. «мой» va «моя́» ni 11-epizoddagidek tanlang.",
          data: build([
            ['Bu — mening oilam.', 'Э́то моя́ семья́.', { extra: 'мой' }],
            ['Bu — akam.', 'Э́то мой брат.', { extra: 'моя́' }],
            ['Bu — singlim. U talaba.', 'Э́то моя́ сестра́. Она́ студе́нтка.', { extra: 'он' }],
            ['Dadam — haydovchi.', 'Мой па́па — води́тель.', { extra: 'моя́' }],
            [
              'Bu — buvim va bobom.',
              'Э́то ба́бушка и де́душка.',
              { extra: 'он', also: ['Э́то де́душка и ба́бушка.'] },
            ],
          ]),
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: oilada kim?',
          minutes: 2,
          body: '**Муж** oxirida «ж» jarangsiz: "mush". **Дочь** va **ба́бушка** da esa «ч», «ш» aniq eshitiladi. Avval so\'zlarni ayting, keyin eshitib toping.',
          data: drill('брат сестра́ сын дочь муж жена́ ба́бушка де́душка', [
            ['Э́то мой муж.', 'муж брат сын', 'муж'],
            ['Моя́ жена́ — врач.', 'сестра́ жена́', 'жена́'],
            ['Э́то ба́бушка.', 'ба́бушка де́душка', 'ба́бушка'],
            ['Мой де́душка тут.', 'ба́бушка де́душка', 'де́душка'],
            ['Э́то мой сын.', 'сын семь', 'сын'],
            ['Э́то моя́ дочь.', 'дочь друг', 'дочь'],
            ['Моя́ сестра́ — студе́нтка.', 'сестра́ жена́', 'сестра́'],
          ]),
        },
        {
          type: 'exercise',
          title: 'Rasmingizni gapirtiring',
          minutes: 4,
          body: `Telefoningizdan oilaviy rasm toping. Har bir odamga barmoq bilan ko'rsatib ayting:

- erkak: «Э́то **мой** па́па / брат / сын / муж / де́душка.»
- ayol: «Э́то **моя́** ма́ма / сестра́ / дочь / жена́ / ба́бушка.»

Kasbini ham qo'shing: «Он…», «Она́…». Kamida 4 kishi. Bu rasm 7-kundagi missiyada yana kerak bo'ladi.`,
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick(
                'Ukangiz haqida: "Bu — ukam."',
                ['Э́то мой брат.', 'Э́то мой сын.', 'Э́то моя́ сестра́.'],
                0,
                'брат — aka ham, uka ham.'
              ),
              typed('"Oila" deb yozing.', 'семья́', 'семья́: «м» dan keyin «ь» bor.', 'семья́'),
              pick(
                'Nimani eshitdingiz?',
                ['ба́бушка', 'де́душка', 'подру́га'],
                1,
                'де́душка — bobo.',
                'де́душка'
              ),
              pick(
                'Ota-onaning qiz farzandi:',
                ['жена́', 'дочь', 'сестра́'],
                1,
                'дочь — qiz (farzand).'
              ),
              typed('"Bu — singlim." deb yozing.', 'Э́то моя́ сестра́.', 'сестра́ bilan — «моя́».'),
              pick('«муж» — bu…', ['er', "o'g'il", 'bobo'], 0, 'муж — er, жена́ — xotin.'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 4,
          data: {
            copy: [
              phrase('семья́', 'oila'),
              phrase('брат', 'aka yoki uka'),
              phrase('сестра́', 'opa yoki singil'),
              phrase('сын', "o'g'il"),
              phrase('дочь', 'qiz (farzand)'),
            ],
            dictation: [
              phrase('Э́то моя́ семья́.', 'Bu mening oilam.'),
              phrase('Мой па́па — врач.', 'Dadam — shifokor.'),
              phrase('Э́то мой брат и моя́ сестра́.', 'Bu akam va singlim.'),
            ],
            own: {
              task: 'Rasmingizdagi uch kishini yozing: kim va kasbi nima.',
              sample:
                'Э́то мой па́па. Он води́тель. Э́то моя́ ма́ма. Она́ по́вар. Э́то мой брат. Он студе́нт.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: oila a'zolarini ruscha aytaman; rasmdagi odamlarni tanishtiraman: «Э́то мой брат».

**Ertaga:** sumka kimniki? Lena hammadan so'raydi. Siz esa rus tilining eng foydali qoidalaridan birini o'zingiz topasiz.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'jins-moy-moya',
      title: "Мой, моя, моё: so'zning jinsi",
      summary:
        "«Чья э́то су́мка?» Bugun qoidani o'zingiz topasiz: so'zning oxiriga qarab мой, моя́ yoki моё deyishni bilib olasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('«жена́» — bu…', ['qiz', 'xotin', 'singil'], 1, 'жена́ — xotin (kecha).'),
              typed('"Bu — akam." deb yozing.', 'Э́то мой брат.', 'брат bilan — «мой».'),
              pick('Nimani eshitdingiz?', ['сын', 'семь', 'сок'], 0, "сын — o'g'il.", 'сын'),
              pick(
                '"Bu nima?"',
                ['Кто э́то?', 'Что э́то?', 'Кто он?'],
                1,
                'Narsa haqida — «Что э́то?» (1-hafta).'
              ),
              typed("6 ni so'z bilan yozing.", 'шесть', 'шесть — oxirida «ь» (2-hafta).'),
              pick(
                '"Yo\'q, u turist emas."',
                ['Нет, он не тури́ст.', 'Не, он нет тури́ст.', 'Да, он тури́ст.'],
                0,
                'Нет — "yo\'q", не — "emas".'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '12-epizod: «Чья это сумка?»',
          minutes: 7,
          core: true,
          body: `Ertalab sumka hali ham joyida. Lena mehmonlarni bittadan so'roq qiladi.

**Yordamchi so'zlar** (yodlash shart emas): **фо́то** — rasm.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Dima',
                lines: [
                  line('lena', 'Ди́ма, э́то твоя́ су́мка?', 'Dima, bu sening sumkangmi?'),
                  line(
                    'dima',
                    'Нет, не моя́. Моя́ су́мка — вот она́.',
                    "Yo'q, meniki emas. Mening sumkam mana bu."
                  ),
                  line('lena', 'А телефо́н? Он твой?', 'Telefon-chi? U senikimi?'),
                  line(
                    'dima',
                    'Нет, не мой. Мой телефо́н вот.',
                    "Yo'q, meniki emas. Mening telefonim mana."
                  ),
                  line('jasur', 'А чьё э́то фо́то?', 'Bu kimning rasmi?'),
                  line('dima', 'Фо́то? Оно́ то́же не моё!', 'Rasmmi? U ham meniki emas!'),
                ],
              },
              {
                title: '2-sahna. Viktor va Olga',
                lines: [
                  line('lena', 'Ви́ктор, э́то ва́ша су́мка?', 'Viktor, bu sizning sumkangizmi?'),
                  line(
                    'viktor',
                    'Нет, спаси́бо. Я врач, а э́то… секре́т!',
                    "Yo'q, rahmat. Men shifokorman, bu esa… sir!"
                  ),
                  line('lena', 'О́льга, э́то ваш телефо́н?', 'Olga, bu sizning telefoningizmi?'),
                  line(
                    'olga',
                    'Нет, не мой. И су́мка не моя́.',
                    "Yo'q, meniki emas. Sumka ham meniki emas."
                  ),
                  line('jasur', 'Ле́на… А э́то не Ба́рсик?', 'Lena… Bu Barsikniki emasmi? (hazil)'),
                  line('lena', 'Жасу́р! Ба́рсик — кот!', 'Jasur! Barsik — mushuk!'),
                ],
              },
            ],
            choice: pick(
              "Lena «Жасу́р, э́то твоя́ су́мка?» deb so'radi. Sumka Jasurniki emas. U nima deydi?",
              ['Нет, не моя́.', 'Нет, не мой.', 'Нет, не моё.'],
              0,
              'су́мка — она́, shuning uchun «моя́».'
            ),
            after: 'Hech kimniki emas. Ichida esa rasm bor: ikki bola kulib turibdi. Ular kim?',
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
              word('мой', 'mening, meniki', { hint: 'moy', example: 'мой стол, моя́ су́мка' }),
              word('твой', 'sening, seniki', { hint: 'tvoy', example: 'Э́то твой телефо́н?' }),
              word('ваш', 'sizning, sizniki', {
                hint: 'vash',
                example: 'Ваш па́спорт, пожа́луйста.',
              }),
              word('наш', 'bizning, bizniki', { hint: 'nash', example: 'Э́то наш хо́стел.' }),
              word('чей', 'kimniki, kimning', { hint: 'chey', example: 'Чей э́то ключ? — Мой.' }),
              word('оно́', "u (oxiri «о» yoki «е» bo'lgan narsa)", {
                hint: 'ano',
                example: 'Окно́? Вот оно́.',
              }),
              word('окно́', 'deraza', { hint: 'akno', example: 'Э́то моё окно́.' }),
              word('ко́мната', 'xona', { hint: 'komnata', example: 'Э́то на́ша ко́мната.' }),
              word('стол', 'stol', { hint: 'stol', example: 'Э́то ваш стол.' }),
              word('су́мка', 'sumka', { hint: 'sumka', example: 'Чья э́то су́мка?' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: "So'zning jinsi: он, она́, оно́",
          minutes: 5,
          core: true,
          body: `Avval jadvalga qarang va o'zingiz toping: **so'zning oxirgi harfi** nimani hal qilyapti?

| он | она́ | оно́ |
|---|---|---|
| стол | су́мка | окно́ |
| ключ | ко́мната | метро́ |
| чай | семь**я́** | мо́ре (dengiz) |

**Qoida: oxirgi harfga qarang.**

| So'z oxiri | Jinsi | Misol |
|---|---|---|
| undosh yoki **й** | **он** | телефо́н, чай |
| **-а, -я** | **она́** | ка́сса, семья́ |
| **-о, -е** | **оно́** | окно́, фо́то |
| **-ь** | он **yoki** она́: yodlanadi | он: гость, день, учи́тель · она́: дочь |

O'zbekchada bunday narsa yo'q, shuning uchun boshida g'alati tuyuladi. Muhimi: ruslar narsaga ham «он» yoki «она́» deydi. «Где су́мка? — Вот **она́**.»

**Uchta istisno.** Odamda ma'no yutadi: па́па, де́душка oxiri «а», lekin erkak — **он**. Ichimlik ко́фе — **он**. И́мя va вре́мя — **оно́**.`,
        },
        {
          type: 'grammar',
          title: 'Мой, моя́, моё, мои́',
          minutes: 5,
          body: `"Mening" o'zbekchada bitta. Ruschada u **keyingi so'zga** moslashadi:

| | он (стол) | она́ (су́мка) | оно́ (окно́) | ko'plik (ключи́) |
|---|---|---|---|---|
| mening | **мой** | **моя́** | **моё** | **мои́** |
| sening | **твой** | **твоя́** | **твоё** | **твои́** |
| sizning | **ваш** | **ва́ша** | **ва́ше** | **ва́ши** |
| bizning | **наш** | **на́ша** | **на́ше** | **на́ши** |
| kimning? | **чей** | **чья** | **чьё** | **чьи** |

> Gapirayotgan odamning jinsi **ahamiyatsiz**. Jasur ham, Lena ham «**моя́** су́мка» deydi, chunki су́мка — она́.

O'zbekchadagi "sumka**m**, sumka**ng**" qo'shimchasi kerak emas: «моя́ су́мка» — tamom.`,
          data: {
            hide: 'ru',
            words: [
              word('мой па́спорт', 'mening pasportim'),
              word('моя́ ко́мната', 'mening xonam'),
              word('моё и́мя', 'mening ismim'),
              word('Э́то ва́ша су́мка?', 'Bu sizning sumkangizmi?'),
              word('Чей э́то телефо́н?', 'Bu kimning telefoni?'),
              word('Чья э́то су́мка?', 'Bu kimning sumkasi?'),
              word('Э́то наш го́род.', 'Bu — bizning shahrimiz.'),
              word('Нет, не моя́.', "Yo'q, meniki emas. (sumka haqida)"),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Saralash: он, она́ yoki оно́?',
          minutes: 3,
          body: "Oxirgi harfga qarang. Hammasi tanish so'zlar.",
          data: {
            questions: [
              pick('магази́н', ['он', 'она́', 'оно́'], 0, 'Undosh bilan tugaydi — он.'),
              pick('апте́ка', ['он', 'она́', 'оно́'], 1, '-а bilan tugaydi — она́.'),
              pick('метро́', ['он', 'она́', 'оно́'], 2, '-о bilan tugaydi — оно́.'),
              pick('… ма́ма', ['мой', 'моя́', 'моё'], 1, 'ма́ма — она́.'),
              pick('… де́душка', ['мой', 'моя́', 'моё'], 0, 'Oxiri «а», lekin erkak kishi — он.'),
              pick('… фо́то', ['твой', 'твоя́', 'твоё'], 2, 'фо́то — оно́.'),
              pick(
                '… па́спорт, пожа́луйста.',
                ['Ваш', 'Ва́ша', 'Ва́ше'],
                0,
                'па́спорт — он. Buni qabulxonada har kuni aytasiz.'
              ),
              pick('… дочь', ['мой', 'моя́', 'моё'], 1, 'дочь — ayol jinsi, «ь» bilan tugasa ham.'),
            ],
          },
        },
        {
          type: 'video',
          title: "So'zning jinsi: 8 daqiqada (ixtiyoriy)",
          url: 'https://www.youtube.com/watch?v=wCzD2jitlEs',
          sourceName: 'Easy Russian',
          body: "Bugungi qoidani ruscha tushuntirishadi. Gaplar tez va qiyin, hammasini tushunish shart emas. Vazifa: ekrandagi so'zlarni o'qing va «он», «она́» yoki «оно́» deb ayting.",
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: MOY, ma-YA, ma-YO',
          minutes: 2,
          body: '«Мой» bitta bo\'g\'in. Qolganlarida urg\'u oxirida, shuning uchun birinchi «о» "a" bo\'lib qoladi: **моя́** — "maya", **моё** — "mayo", **мои́** — "mai".',
          data: drill('мой моя́ моё мои́ твой твоя́ чей чья', [
            ['Э́то мой стол.', 'мой моя́ моё', 'мой'],
            ['Э́то моя́ су́мка.', 'мой моя́ моё', 'моя́'],
            ['Э́то моё окно́.', 'моя́ моё мои́', 'моё'],
            ['Э́то мои́ ключи́.', 'моя́ моё мои́', 'мои́'],
            ['Чья э́то ко́мната?', 'чей чья', 'чья'],
            ['Чей э́то телефо́н?', 'чей чья', 'чей'],
            ['Э́то твоя́ ко́мната?', 'твой твоя́', 'твоя́'],
            ['Э́то наш хо́стел.', 'наш ваш', 'наш'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: "So'zlarni to'g'ri tartibda bosing. Diqqat: ortiqcha so'z ham bor. Narsaning oxirgi harfiga qarang.",
          data: build([
            ['Bu mening xonam.', 'Э́то моя́ ко́мната.', { extra: 'мой' }],
            [
              'Bu kimning telefoni?',
              'Чей э́то телефо́н?',
              { extra: 'чья', also: ['Э́то чей телефо́н?'] },
            ],
            ['Bu sizning sumkangizmi?', 'Э́то ва́ша су́мка?', { extra: 'ваш' }],
            ["Yo'q, bu mening derazam emas.", 'Нет, э́то не моё окно́.', { extra: 'моя́' }],
            ['Bu bizning stolimiz.', 'Э́то наш стол.', { extra: 'на́ша' }],
          ]),
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick('«окно́» — bu…', ['он', 'она́', 'оно́'], 2, '-о → оно́.'),
              typed('"Mening xonam" deb yozing.', 'моя́ ко́мната', 'ко́мната — она́ → моя́.'),
              typed(
                '"Bu kimning kaliti?" deb yozing.',
                ['Чей э́то ключ?', 'Э́то чей ключ?'],
                'ключ — он → чей.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Э́то ваш стол?', 'Э́то наш стол.', 'Э́то мой стол.'],
                1,
                'наш — bizning.',
                'Э́то наш стол.'
              ),
              pick(
                'Jasur (yigit) sumkasi haqida nima deydi?',
                ['мой су́мка', 'моя́ су́мка', 'моё су́мка'],
                1,
                "Egasining emas, so'zning jinsi muhim."
              ),
              pick("Telefonni ko'rsatyapsiz: «Вот …»", ['он', 'она́', 'оно́'], 0, 'телефо́н — он.'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 4,
          data: {
            copy: [
              phrase('мой стол', 'mening stolim'),
              phrase('моя́ ко́мната', 'mening xonam'),
              phrase('моё окно́', 'mening derazam'),
              phrase('на́ша су́мка', 'bizning sumkamiz'),
            ],
            dictation: [
              phrase('Чья э́то су́мка?', 'Bu kimning sumkasi?'),
              phrase('Э́то мой телефо́н.', 'Bu mening telefonim.'),
              phrase('Нет, не моя́.', "Yo'q, meniki emas. (sumka haqida)"),
            ],
            own: {
              task: 'Xonangizdagi uchta narsani yozing: мой, моя́ yoki моё bilan.',
              sample: 'Э́то моя́ ко́мната. Э́то мой стол. Э́то моё окно́.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: so'zning jinsini oxiriga qarab topaman; мой, моя́, моё ni to'g'ri tanlayman; «Чей э́то…?» deb so'rayman.

**Ertaga:** Lena sumkani ochadi. Ichidan pul, mashina kaliti va bitta jumboq chiqadi. Qoida esa saytdagi «Grammatika» sahifasida turadi, istalgan payt qarang.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'menda-bor',
      title: '«У меня есть…»',
      summary:
        "Sumka ochildi! «Menda bor» va «Sizda bormi?» deyishni o'rganasiz. Bugun quloq kuni: kimda nima borligini eshitib topasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('… су́мка (sizning)', ['ваш', 'ва́ша', 'ва́ше'], 1, 'су́мка — она́ (kecha).'),
              typed('"Mening telefonim" deb yozing.', 'мой телефо́н', 'телефо́н — он.'),
              pick(
                'Nimani eshitdingiz?',
                ['Чья э́то су́мка?', 'Чей э́то стол?', 'Что э́то?'],
                0,
                'Bu kimning sumkasi?',
                'Чья э́то су́мка?'
              ),
              pick(
                '«сестра́» — bu…',
                ['faqat opa', 'faqat singil', 'opa ham, singil ham'],
                2,
                'Ruschada yosh aytilmaydi.'
              ),
              typed(
                '"Deraza" deb yozing.',
                'окно́',
                'окно́: birinchi harf «о», eshitilishi "akno".',
                'окно́'
              ),
              pick(
                'Anketada ФАМИЛИЯ:',
                ['Мади́на', 'Кари́мова', 'Ташке́нт'],
                1,
                'фами́лия — familiya (2-hafta).'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '13-epizod: «У вас есть дети?»',
          minutes: 8,
          core: true,
          body: `Lena chuqur nafas olib, sumkani ochadi. Jasur va Dima bo'yin cho'zib qarashadi.

**Yordamchi so'zlar** (yodlash shart emas): **фо́то** — rasm.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Ichida nima bor?',
                lines: [
                  line('lena', 'Так. Телефо́н, де́ньги… и ключ.', "Xo'sh. Telefon, pul… va kalit."),
                  line('jasur', 'Чей э́то ключ? Наш?', 'Bu kimning kaliti? Biznikimi?'),
                  line('dima', 'Нет! Маши́на!', "Yo'q! Mashinaniki!"),
                  line(
                    'lena',
                    'А вот фо́то. Э́то де́ти: сын и дочь.',
                    "Mana rasm ham. Bu bolalar: o'g'il va qiz."
                  ),
                  line('jasur', 'Ди́ма, у тебя́ есть маши́на?', 'Dima, senda mashina bormi?'),
                  line('dima', 'Нет. У меня́ есть ко́фе и вре́мя!', "Yo'q. Menda kofe va vaqt bor!"),
                ],
              },
              {
                title: '2-sahna. Olga va Viktor',
                lines: [
                  line('lena', 'О́льга, у вас есть де́ти?', 'Olga, bolalaringiz bormi?'),
                  line(
                    'olga',
                    'Да, у меня́ есть сын. Его́ зову́т Ива́н.',
                    "Ha, o'g'lim bor. Uning ismi Ivan."
                  ),
                  line('lena', 'А дочь?', 'Qizingiz-chi?'),
                  line('olga', 'Нет. У меня́ оди́н ребёнок.', "Yo'q. Bitta farzandim bor."),
                  line('lena', 'Ви́ктор, а у вас есть маши́на?', 'Viktor, sizda mashina bormi?'),
                  line('viktor', 'Да, есть.', 'Ha, bor.'),
                  line('jasur', 'Есть?! А де́ти?', 'Bormi?! Bolalar-chi?'),
                  line(
                    'viktor',
                    'Нет. А у меня́ есть вопро́с: чай есть?',
                    "Yo'q. Mening savolim bor: choy bormi?"
                  ),
                ],
              },
            ],
            choice: pick(
              "Mehmon Jasurdan «У вас есть вода́?» deb so'radi. Suv bor. Jasur nima deydi?",
              ['Да, есть. Вот, пожа́луйста.', 'Да, моя́.', 'Нет, он вода́.'],
              0,
              'Qisqa javob: «Да, есть.» yoki «Нет.»'
            ),
            after:
              "Egasining mashinasi, o'g'li va qizi bor. Bunday odamni Jasur taniydi… lekin hali eslay olmayapti. Siz-chi?",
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
              word('У меня́ есть…', 'Menda … bor', {
                hint: 'u minya yest',
                example: 'У меня́ есть брат. — Akam bor.',
              }),
              word('У вас есть…?', 'Sizda … bormi?', {
                hint: 'u vas yest',
                example: 'У вас есть чай?',
              }),
              word('де́ньги', 'pul', { hint: 'dyengi', example: "Э́то мои́ де́ньги. (doim ko'plik)" }),
              word('вре́мя', 'vaqt', { hint: 'vryemya', example: 'У вас есть вре́мя?' }),
              word('вопро́с', 'savol', { hint: 'vapros', example: 'У меня́ есть вопро́с.' }),
              word('маши́на', 'mashina', { hint: 'mashina', example: 'У меня́ есть маши́на.' }),
              word('ребёнок', 'bola (bitta)', { hint: 'ribyonak', example: 'Э́то мой ребёнок.' }),
              word('де́ти', 'bolalar', { hint: 'dyeti', example: 'У вас есть де́ти?' }),
              word('его́', 'uning (erkak)', {
                hint: 'yivo',
                example: 'Э́то его́ су́мка. Его́ зову́т Ива́н.',
              }),
              word('её', 'uning (ayol)', {
                hint: 'yiyo',
                example: 'Э́то её телефо́н. Её зову́т Ле́на.',
              }),
            ],
          },
        },
        {
          type: 'grammar',
          title: '«У меня́ есть…»: menda bor',
          minutes: 6,
          body: `O'zbekchadan ko'prik tayyor: "**menda** … **bor**" → «**У меня́ есть** …». So'zma-so'z deyarli bir xil!

| Kimda | Ruscha | Savol |
|---|---|---|
| menda | **у меня́** есть | |
| senda | **у тебя́** есть | У тебя́ есть вре́мя? |
| sizda | **у вас** есть | У вас есть вопро́с? |

"Akam **bor**", "bolalarim **bor**" ham shu qolipda: «У меня́ есть брат», «У меня́ есть де́ти».

**Javob qisqa:** «Да, есть.» yoki «Нет.» "Menda mashina yo'q" degan to'liq gap 11-haftada keladi, chunki so'z oxiri o'zgaradi. Hozircha «Нет» yetarli.

**Его́ va её o'zgarmaydi:** его́ су́мка, его́ стол, его́ окно́. Мой/моя́ dan osonroq!`,
          data: {
            hide: 'ru',
            words: [
              word('У меня́ есть сестра́.', 'Singlim bor.'),
              word('У меня́ есть вопро́с.', 'Savolim bor.'),
              word('У вас есть де́ти?', 'Bolalaringiz bormi?'),
              word('У тебя́ есть вре́мя?', 'Vaqting bormi?'),
              word('Да, есть.', 'Ha, bor.'),
              word('Э́то его́ маши́на.', 'Bu uning mashinasi. (erkak)'),
              word('Её зову́т Мали́ка.', 'Uning ismi Malika.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Quloq mashqi: kimda nima bor?',
          minutes: 4,
          body: "Har ovozni bir necha marta tinglasangiz ham bo'ladi. Baho qo'yilmaydi.",
          data: {
            questions: [
              pick(
                'Unda nima bor?',
                ['mashina', 'vaqt', 'pul'],
                0,
                'У меня́ есть маши́на.',
                'У меня́ есть маши́на.'
              ),
              pick(
                'Kimi bor?',
                ['akasi va singlisi', "o'g'li va qizi", 'eri'],
                1,
                'сын и дочь.',
                'У меня́ есть сын и дочь.'
              ),
              pick(
                "Nima haqida so'rayapti?",
                ['choy', 'vaqt', 'bolalar'],
                1,
                'вре́мя — vaqt.',
                'У вас есть вре́мя?'
              ),
              pick(
                'Savolmi yoki darak gapmi?',
                ['savol', 'darak'],
                0,
                "Ovoz «есть» da ko'tarildi.",
                'У вас есть вода́?'
              ),
              pick(
                'Kim haqida gapiryapti?',
                ['erkak', 'ayol'],
                1,
                'её — ayol haqida.',
                'Её зову́т А́нна.'
              ),
              pick(
                'Kimning mashinasi?',
                ['mening', 'uning (erkak)', 'sizning'],
                1,
                'его́ — uning.',
                'Э́то его́ маши́на.'
              ),
              typed(
                'Qaysi xona? Raqam bilan yozing.',
                ['8', 'во́семь'],
                'Но́мер во́семь.',
                'Мой но́мер — во́семь.'
              ),
            ],
          },
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: ы yoki и?',
          minutes: 3,
          body: 'O\'zbekchadagi "i" ikkalasining o\'rtasida. **и** — labni tabassum qilib, til oldinda. **ы** — til orqaga tortiladi, "qiz", "qish" so\'zlaridagi "i" ga yaqin. «Маши́на» da «и» yoziladi, lekin «ы» aytiladi.',
          data: drill('ты вы мы сын оди́н три', [
            ['мы́ло', 'ы и'],
            ['ми́ло', 'ы и'],
            ['сын', 'ы и'],
            ['был', 'ы и'],
            ['бил', 'ы и'],
            ['вы', 'ы и'],
            ['три', 'ы и'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: "So'zlarni to'g'ri tartibda bosing. Diqqat: ortiqcha so'z ham bor.",
          data: build([
            ['Savolim bor.', 'У меня́ есть вопро́с.', { extra: 'я', also: ['Есть у меня́ вопро́с.'] }],
            [
              'Sizda choy bormi?',
              'У вас есть чай?',
              { extra: 'вы', also: ['Чай у вас есть?', 'Есть у вас чай?'] },
            ],
            [
              'Akam va singlim bor.',
              'У меня́ есть брат и сестра́.',
              { extra: 'мой', also: ['У меня́ есть сестра́ и брат.'] },
            ],
            ['Bu uning mashinasi. (erkak)', 'Э́то его́ маши́на.', { extra: 'её' }],
            ['Uning ismi Lena.', 'Её зову́т Ле́на.', { extra: 'его́', also: ['Зову́т её Ле́на.'] }],
          ]),
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              typed('"Savolim bor." deb yozing.', 'У меня́ есть вопро́с.', 'У меня́ есть + narsa.'),
              pick(
                'Do\'konda: "Sizda suv bormi?"',
                ['У вас есть вода́?', 'Вы вода́?', 'Ваш вода́?'],
                0,
                'У вас есть…?'
              ),
              pick(
                'Bitta bola:',
                ['де́ти', 'ребёнок', 'дочь и сын'],
                1,
                'ребёнок — bitta bola, де́ти — bolalar.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['де́ньги', 'де́ти', 'де́сять'],
                0,
                'де́ньги — pul.',
                'де́ньги'
              ),
              pick(
                'Lena haqida: "Bu — uning telefoni."',
                ['Э́то его́ телефо́н.', 'Э́то её телефо́н.', 'Э́то она́ телефо́н.'],
                1,
                'Ayol — её.'
              ),
              typed('"Vaqt" deb yozing.', 'вре́мя', 'вре́мя — оно́, oxiri «-мя».', 'вре́мя'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 5,
          data: {
            copy: [
              phrase('У меня́ есть брат.', 'Akam bor.'),
              phrase('де́ньги', 'pul'),
              phrase('вре́мя', 'vaqt'),
              phrase('де́ти', 'bolalar'),
              phrase('вопро́с', 'savol'),
            ],
            dictation: [
              phrase('У меня́ есть вопро́с.', 'Savolim bor.'),
              phrase('У вас есть де́ти?', 'Bolalaringiz bormi?'),
              phrase('Э́то его́ маши́на.', 'Bu uning mashinasi. (erkak)'),
            ],
            own: {
              task: "Sizda nima yoki kim bor? Uchta gap yozing, keyin do'stingizga bitta savol.",
              sample:
                'У меня́ есть сестра́. У меня́ есть телефо́н. У меня́ есть вре́мя. А у тебя́ есть вре́мя?',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: «У меня́ есть…» bilan nimam borligini aytaman; «У вас есть…?» deb so'rayman; его́ va её ni farqlayman.

**Ertaga:** sumka tubidan bir dasta kalit chiqadi. Har birida raqam bor — lekin xostelda bunday xonalar yo'q!`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'koplik-va-sonlar-11-20',
      title: "Ko'plik va 11–20",
      summary:
        'Sumkadan bir dasta sirli kalit chiqdi. 11 dan 20 gacha sanaysiz va «kalitlar, sumkalar, xonalar» deysiz.',
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed(
                '"Sizda vaqt bormi?" deb yozing.',
                'У вас есть вре́мя?',
                'У вас есть…? (kecha).'
              ),
              pick(
                "«его́» qanday o'qiladi?",
                ['"yego"', '"yivo"', '"ego"'],
                1,
                '«г» bu so\'zda "v" bo\'ladi.',
                'его́'
              ),
              pick('… и́мя', ['мой', 'моя́', 'моё'], 2, 'и́мя — оно́ (istisno).'),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['508', '5 0 8'],
                'пять, ноль, во́семь.',
                'пять, ноль, во́семь'
              ),
              pick('«ребёнок» — bu…', ['bolalar', 'bola', "o'g'il"], 1, 'ребёнок — bitta bola.'),
              pick(
                'Anna Sergeyevnaning kasbi:',
                ['врач', 'учи́тель', 'по́вар'],
                1,
                "учи́тель — o'qituvchi (2-hafta)."
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: 11–20",
          minutes: 7,
          core: true,
          body: `Siz ularning yarmini allaqachon bilasiz! **-надцать** — "o'n ustiga": оди́н + надцать = 11. Faqat 12 da «два» → «**две**», 20 da esa **два** + дцать.

«-дцать» "tsat" deb aytiladi: «д» eshitilmaydi.`,
          data: {
            vocab: true,
            words: [
              word('оди́ннадцать', '11', { hint: 'adinnatsat' }),
              word('двена́дцать', '12', { hint: 'dvinatsat' }),
              word('трина́дцать', '13', { hint: 'trinatsat' }),
              word('четы́рнадцать', '14', { hint: 'chitirnatsat' }),
              word('пятна́дцать', '15', { hint: 'pitnatsat' }),
              word('шестна́дцать', '16', { hint: 'shisnatsat' }),
              word('семна́дцать', '17', { hint: 'simnatsat' }),
              word('восемна́дцать', '18', { hint: 'vasimnatsat' }),
              word('девятна́дцать', '19', { hint: 'divitnatsat' }),
              word('два́дцать', '20', { hint: 'dvatsat' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '14-epizod: «Ключи, ключи…»',
          minutes: 7,
          core: true,
          body: `Jasur sumkani ag'daradi. Stolga jaranglab bir dasta kalit tushadi.

**Yordamchi so'zlar** (yodlash shart emas): **номера́** — xonalar (mehmonxonada).`,
          data: {
            scenes: [
              {
                title: '1-sahna. Raqamlar',
                lines: [
                  line('jasur', 'Ле́на! Тут ключи́!', 'Lena! Bu yerda kalitlar bor!'),
                  line('lena', 'Ключи́? Чьи?', 'Kalitlarmi? Kimniki?'),
                  line(
                    'jasur',
                    'Вот: но́мер оди́ннадцать, двена́дцать, трина́дцать…',
                    "Mana: o'n birinchi, o'n ikkinchi, o'n uchinchi…"
                  ),
                  line(
                    'lena',
                    'Жасу́р, наш хо́стел — э́то но́мер оди́н, два… и де́сять.',
                    'Jasur, bizning xostel — bu 1, 2… va 10-xonalar.'
                  ),
                  line(
                    'jasur',
                    'А тут пятна́дцать, девятна́дцать и два́дцать!',
                    'Bu yerda esa 15, 19 va 20 bor!'
                  ),
                  line(
                    'dima',
                    'Э́то не на́ши номера́. Э́то секре́т!',
                    'Bu bizning xonalar emas. Bu sir!'
                  ),
                ],
              },
              {
                title: '2-sahna. Kechqurun',
                lines: [
                  line(
                    'nilufar',
                    'Приве́т! Ой, чьи э́то ве́щи? Су́мка, ключи́, де́ньги…',
                    'Salom! Voy, bu kimning narsalari? Sumka, kalitlar, pul…'
                  ),
                  line(
                    'jasur',
                    'Не мои́. И не твои́. Э́то вопро́с!',
                    'Meniki emas. Seniki ham emas. Savol ham shunda!'
                  ),
                  line(
                    'nilufar',
                    'А телефо́н? У тебя́ есть его́ но́мер?',
                    'Telefon-chi? Senda uning raqami bormi?'
                  ),
                  line('jasur', 'Но́мер?.. Нилуфа́р, э́то су́пер!', "Raqam?.. Nilufar, bu zo'r fikr!"),
                ],
              },
            ],
            choice: pick(
              "Olga so'radi: «Чьи э́то ключи́?» Kalitlar Jasurniki emas. U nima deydi?",
              ['Не мой.', 'Не мои́.', 'Не моя́.'],
              1,
              "ключи́ — ko'plik, shuning uchun «мои́»."
            ),
            after:
              "Kalitlar 11 dan 20 gacha: xostelda bunday xonalar yo'q. Hali yo'q… Nilufar esa zo'r fikr berdi: telefon yana jiringlasa, **javob berish** kerak!",
          },
        },
        {
          type: 'grammar',
          title: "Ko'plik: -ы yoki -и",
          minutes: 6,
          body: `O'zbekchada bitta "-lar". Ruschada ikkita: **-ы** yoki **-и**.

| Bitta | Ko'p | Nima bo'ldi |
|---|---|---|
| стол | стол**ы́** | undoshdan keyin **-ы** |
| ко́мнат**а** | ко́мнат**ы** | **-а** o'rniga **-ы** |
| су́мк**а** | су́мк**и** | **к** dan keyin **-и** |
| ключ | ключ**и́** | **ч** dan keyin **-и** |
| гост**ь** | го́ст**и** | **-ь** o'rniga **-и** |

**Qoida:** odatda **-ы**. Lekin **г, к, х, ж, ш, ч, щ** dan keyin va **-ь, -й, -я** o'rnida — **-и**.

**-о bilan tugasa, -а bo'ladi:** окно́ → о́кна.

**Yodlanadi (eng keraklilari):** брат → бра́тья, друг → друзья́, ребёнок → де́ти, па́спорт → паспорта́, но́мер → номера́.

Ko'plikda jins yo'qoladi, hammasi bir xil: **мои́** столы́, **мои́** су́мки. Va hammasi — **они́**.

> Son bilan birga so'z oxiri yana o'zgaradi ("5 ta kalit"), bu keyinroq keladi. Hozircha faqat sanang: «Ключи́: оди́н, два, три…».`,
          data: {
            hide: 'ru',
            words: [
              word('столы́', 'stollar'),
              word('ко́мнаты', 'xonalar'),
              word('маши́ны', 'mashinalar'),
              word('су́мки', 'sumkalar'),
              word('ключи́', 'kalitlar'),
              word('го́сти', 'mehmonlar'),
              word('Э́то мои́ ве́щи.', 'Bu mening narsalarim.'),
              word('Чьи э́то ключи́?', 'Bu kimning kalitlari?'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Eshiting va raqam bilan yozing',
          minutes: 4,
          body: "Diqqat: 12 va 20, 13 va 3, 19 va 9 ko'p adashtiriladi.",
          data: {
            questions: [
              typed('Qaysi son?', ['12', 'двена́дцать'], 'двена́дцать — 12.', 'двена́дцать'),
              typed('Qaysi son?', ['20', 'два́дцать'], 'два́дцать — 20.', 'два́дцать'),
              typed('Qaysi son?', ['19', 'девятна́дцать'], 'девятна́дцать — 19.', 'девятна́дцать'),
              typed('Qaysi xona?', ['15', 'пятна́дцать'], 'Но́мер пятна́дцать.', 'Но́мер пятна́дцать.'),
              typed(
                'Ikki son:',
                ['11 17', '1117', '11 и 17'],
                'оди́ннадцать, семна́дцать.',
                'оди́ннадцать, семна́дцать'
              ),
              typed(
                'Ikki son:',
                ['14 16', '1416', '14 и 16'],
                'четы́рнадцать, шестна́дцать.',
                'четы́рнадцать, шестна́дцать'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'yin: ovoz chiqarib sanang",
          minutes: 3,
          body: `Uch bosqich, har birida to'xtamay ayting:

1. **Oldinga:** 1 dan 20 gacha. Vaqtni o'lchang.
2. **Orqaga:** 20 dan 10 gacha. Qiyin, lekin eng foydalisi shu.
3. **Sakrab:** 2, 4, 6… 20.

Birinchi urinishdagi vaqtingizni yozib qo'ying, 7-kunda solishtirasiz. Yo'lda mashina raqamlarini ham ruscha o'qib boring.`,
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: "So'zlarni to'g'ri tartibda bosing. Diqqat: ortiqcha so'z ham bor. Hammasi ko'plikda.",
          data: build([
            ['Bular mening kalitlarim.', 'Э́то мои́ ключи́.', { extra: 'мой' }],
            [
              'Bular kimning sumkalari?',
              'Чьи э́то су́мки?',
              { extra: 'чья', also: ['Э́то чьи су́мки?'] },
            ],
            ['Bular bizning xonalarimiz.', 'Э́то на́ши ко́мнаты.', { extra: 'на́ша' }],
            ['Bular sizning bolalaringizmi?', 'Э́то ва́ши де́ти?', { extra: 'ваш' }],
            ["Yo'q, meniki emas. (kalitlar)", 'Нет, не мои́.', { extra: 'моя́' }],
          ]),
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              pick('де́сять + три = ?', ['три', 'трина́дцать', 'два́дцать'], 1, '10 + 3 = 13.'),
              typed('"Kalitlar" deb yozing.', 'ключи́', 'ч dan keyin — и.'),
              pick(
                "«ко́мната» ning ko'pligi:",
                ['ко́мнати', 'ко́мнаты', 'ко́мнатки'],
                1,
                "-а o'rniga -ы."
              ),
              pick('… су́мки', ['мой', 'моя́', 'мои́'], 2, "Ko'plik — doim «мои́»."),
              pick('Nimani eshitdingiz?', ['12', '19', '20'], 0, 'двена́дцать — 12.', 'двена́дцать'),
              typed(
                "15 ni so'z bilan yozing.",
                'пятна́дцать',
                'пят + на́дцать. «ь» faqat oxirida.',
                'пятна́дцать'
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
              phrase('двена́дцать', '12'),
              phrase('пятна́дцать', '15'),
              phrase('два́дцать', '20'),
              phrase('ключи́', 'kalitlar'),
              phrase('ко́мнаты', 'xonalar'),
            ],
            dictation: [
              phrase('Э́то мои́ ключи́.', 'Bular mening kalitlarim.'),
              phrase('Но́мер двена́дцать.', '12-xona.'),
              phrase('Чьи э́то су́мки?', 'Bular kimning sumkalari?'),
            ],
            own: {
              task: "Uyingizdagi uchta narsani ko'plikda yozing. Bittasini sanab, sonini so'z bilan yozing.",
              sample: 'Э́то на́ши столы́: оди́н, два, три. Э́то мои́ ключи́. Э́то на́ши ко́мнаты.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: 20 gacha sanayman; ko'plikni tuzaman: столы́, су́мки, ключи́; «Э́то мои́ ве́щи» deyman.

**Ertaga:** telefon yana jiringlaydi. Bu safar Jasur javob beradi. Go'shakda esa tanish ovoz!`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'narsalar-qayerda',
      title: '«Где мой телефон?»',
      summary:
        "Sumkaning egasi topiladi! «Qayerda?» deb so'raysiz, ruscha e'lon o'qiysiz va birinchi qisqa xabaringizni yozasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed(
                'Eshiting va raqam bilan yozing.',
                ['18', 'восемна́дцать'],
                'восемна́дцать — 18.',
                'восемна́дцать'
              ),
              pick(
                "«су́мка» ning ko'pligi:",
                ['су́мкы', 'су́мки', 'су́мка'],
                1,
                'к dan keyin — и (kecha).'
              ),
              typed(
                '"Bolalaringiz bormi?" deb yozing (hurmat bilan).',
                'У вас есть де́ти?',
                'У вас есть…?'
              ),
              pick('Nimani eshitdingiz?', ['мой', 'моя́', 'мои́'], 2, "мои́ — ko'plik.", 'мои́'),
              pick(
                '«муж и жена́» — bu…',
                ['aka-singil', 'er-xotin', 'buvi va bobo'],
                1,
                'муж — er, жена́ — xotin.'
              ),
              pick(
                'Bu yozuv nimani bildiradi: ЗАКРЫТО?',
                ['ochiq', 'yopiq', 'kirish'],
                1,
                'закры́то — yopiq (1-hafta).'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '15-epizod: «Где моя сумка?»',
          minutes: 8,
          core: true,
          body: `Jiring-jiring! Hamma qotib qoladi. Jasur sumkadan telefonni oladi.

**Yordamchi so'zlar** (yodlash shart emas): **алло́** — allo; **всё** — hammasi; **в хо́стеле** — xostelda; **но** — lekin.`,
          data: {
            scenes: [
              {
                title: "1-sahna. Qo'ng'iroq",
                lines: [
                  line('jasur', 'Алло́? Здра́вствуйте!', 'Allo? Assalomu alaykum!'),
                  line(
                    'rustam',
                    'Здра́вствуйте! Где мой телефо́н? Где моя́ су́мка?',
                    'Assalomu alaykum! Mening telefonim qani? Sumkam qani?',
                    'Ovoz'
                  ),
                  line(
                    'jasur',
                    'Ва́ша су́мка здесь. И ва́ши ве́щи то́же здесь.',
                    'Sumkangiz shu yerda. Narsalaringiz ham shu yerda.'
                  ),
                  line('rustam', 'А де́ньги? А докуме́нты?', 'Pul-chi? Hujjatlar-chi?', 'Ovoz'),
                  line(
                    'jasur',
                    'Да, всё здесь. Извини́те, а кто вы?',
                    'Ha, hammasi shu yerda. Kechirasiz, siz kimsiz?'
                  ),
                  line('rustam', 'Жасу́р?! Э́то я, Руста́м!', 'Jasur?! Bu men, Rustamman!'),
                  line('jasur', 'Руста́м-ака́?! Ой! А где вы?', 'Rustam aka?! Voy! Siz qayerdasiz?'),
                  line('rustam', 'Я до́ма. А где вы?', 'Men uydaman. Sizlar qayerdasiz?'),
                  line('jasur', 'Мы здесь, в хо́стеле.', 'Biz shu yerda, xosteldamiz.'),
                ],
              },
              {
                title: '2-sahna. Bir soatdan keyin',
                lines: [
                  line(
                    'rustam',
                    'Вот она́, моя́ су́мка! Спаси́бо, Жасу́р!',
                    'Mana u, mening sumkam! Rahmat, Jasur!'
                  ),
                  line(
                    'jasur',
                    'Пожа́луйста! Руста́м-ака́, а чьи э́то ключи́?',
                    'Marhamat! Rustam aka, bu kimning kalitlari?'
                  ),
                  line(
                    'rustam',
                    'Мои́. Нет… на́ши! Но́мер оди́ннадцать, двена́дцать… и два́дцать.',
                    "Meniki. Yo'q… bizniki! 11, 12… va 20-xonalar."
                  ),
                  line('lena', 'На́ши?! А где они́, номера́?', 'Biznikimi?! Qani ular, xonalar?'),
                  line('rustam', 'Вот там! Но э́то секре́т.', 'Ana u yerda! Lekin bu sir.'),
                ],
              },
            ],
            choice: pick(
              "Telefonda sizdan «А где вы?» deb so'rashdi. Siz uydasiz. Nima deysiz?",
              ['Я до́ма.', 'Я дом.', 'Я из Ташке́нта.'],
              0,
              'до́ма — "uyda". Yangi shakl yodlash shart emas, tayyor so\'z.'
            ),
            after:
              "Sumka xo'jayinniki ekan! Kalitlar esa — ikkinchi qavatdagi **10 ta yangi xona** uchun: «Chinor» kengayadi. Rustam aka Jasurning telefonda muloyim gaplashganini eshitdi va o'ylanib qoldi: balki uni smenada **yolg'iz** qoldirib ko'rish kerakdir?",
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
              word('где', 'qayerda, qani', { hint: 'gdye', example: 'Где мой телефо́н?' }),
              word('здесь', 'bu yerda, shu yerda', {
                hint: 'zdyes',
                example: 'Я здесь. (тут bilan bir xil)',
              }),
              word('там', 'u yerda', { hint: 'tam', example: 'Ка́сса там.' }),
              word('до́ма', 'uyda', { hint: 'doma', example: 'Я до́ма. — Men uydaman.' }),
              word('ру́чка', 'ruchka', { hint: 'ruchka', example: 'У вас есть ру́чка?' }),
              word('кни́га', 'kitob', { hint: 'kniga', example: 'Чья э́то кни́га?' }),
              word('докуме́нт', 'hujjat', {
                hint: 'dakumyent',
                example: 'Ва́ши докуме́нты, пожа́луйста.',
              }),
              word('ве́щи', 'narsalar, buyumlar', { hint: 'vyeshi', example: 'Э́то мои́ ве́щи.' }),
              word('заря́дка', 'zaryadlovchi, «zaryadka»', {
                hint: 'zaryatka',
                example: 'У тебя́ есть заря́дка?',
              }),
            ],
          },
        },
        {
          type: 'grammar',
          title: '«Где?» va javob: он, она́, оно́, они́',
          minutes: 4,
          body: `**Где** — oldinda turadi va hech narsa qo'shilmaydi: "Sumkam qayer**da**?" → «**Где** моя́ су́мка?»

Javobda narsa o'rniga uning jinsidagi "u" ishlatiladi:

| Savol | Javob |
|---|---|
| Где телефо́н? | Вот **он**. |
| Где кни́га? | **Она́** здесь. |
| Где окно́? | **Оно́** там. |
| Где ключи́? | Вот **они́**. |

**Вот** — ko'rsatib berganda ("mana"). **Здесь / тут** — "shu yerda" (ikkisi bir xil). **Там** — "u yerda".`,
          data: {
            hide: 'ru',
            words: [
              word('Где моя́ ру́чка?', 'Ruchkam qani?'),
              word('Вот она́.', 'Mana u. (ruchka)'),
              word('Где ва́ши докуме́нты?', 'Hujjatlaringiz qayerda?'),
              word('Они́ до́ма.', 'Ular uyda.'),
              word('Мой брат не здесь.', 'Akam bu yerda emas.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing: xostel e'lonlari",
          minutes: 3,
          body: `Oshxona eshigida uchta e'lon turibdi. Lug'atsiz o'qing.

> **1.** ЧЬИ ЭТО КЛЮЧИ? Ключи здесь, у меня. Лена, администратор.

> **2.** Где моя зарядка? Мой номер — шесть. Дима.

> **3.** ВНИМАНИЕ! Чья это книга? Книга и ручка здесь, касса. Спасибо! Жасур.

(**внима́ние** — diqqat; **у меня́** — menda)`,
        },
        {
          type: 'quiz',
          title: "E'lonlarni tushundingizmi?",
          minutes: 2,
          body: "E'lonlarga qaytib qarasangiz ham bo'ladi: hayotda ham shunday o'qiymiz.",
          data: {
            questions: [
              pick(
                'Kalitlar kimda?',
                ['Dimada', 'Lenada', 'Jasurda'],
                1,
                'Ключи́ здесь, у меня́. Ле́на.'
              ),
              {
                ...pick(
                  "Buni kim yo'qotgan?",
                  ['Dima', 'Lena', 'Jasur'],
                  0,
                  "Где моя́ заря́дка? — Dimaning e'loni."
                ),
                image: picture('zaryadka'),
              },
              typed(
                'Dima qaysi xonada turadi? Raqam bilan yozing.',
                ['6', 'шесть'],
                'Мой но́мер — шесть.'
              ),
              pick(
                "Kitobingizni yo'qotdingiz. Qayerga borasiz?",
                ['kassaga', 'oltinchi xonaga', 'uyga'],
                0,
                'Кни́га и ру́чка здесь, ка́сса.'
              ),
            ],
          },
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: "So'zlarni to'g'ri tartibda bosing. Diqqat: ortiqcha so'z ham bor.",
          data: build([
            ['Telefonim qani?', 'Где мой телефо́н?', { extra: 'моя́', also: ['Мой телефо́н где?'] }],
            ['Mana u. (kitob)', 'Вот она́.', { extra: 'он' }],
            [
              'Narsalarim shu yerda.',
              'Мои́ ве́щи здесь.',
              { extra: 'мой', also: ['Здесь мои́ ве́щи.'] },
            ],
            [
              'Hujjatlaringiz qayerda?',
              'Где ва́ши докуме́нты?',
              { extra: 'ваш', also: ['Ва́ши докуме́нты где?'] },
            ],
            ['Akam uyda.', 'Мой брат до́ма.', { extra: 'дом' }],
          ]),
        },
        {
          type: 'words',
          title: 'Gapirish: narsamni qidiryapman',
          minutes: 3,
          body: `Kafeda narsangizni qoldirdingiz va qo'ng'iroq qilyapsiz. O'zbekcha rejaga qarab **ruscha ayting** va ovozingizni yozing. Keyin namunani ochib, solishtiring.

Ikkinchi urinishda sumka o'rniga o'z narsangizni qo'ying: кни́га, телефо́н, ключи́.`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word('Алло́! Здра́вствуйте!', '1. Salom bering'),
              word('Извини́те, у меня́ есть вопро́с.', '2. Savolingiz borligini ayting'),
              word('Моя́ су́мка здесь?', "3. Sumkangiz o'sha yerdami, so'rang"),
              word('Там телефо́н и докуме́нты.', '4. Ichida nima borligini ayting'),
              word('Да, э́то моя́ су́мка! Спаси́бо!', "5. Xursand bo'ling va rahmat ayting"),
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
                '"Kitobim qani?" deb yozing.',
                ['Где моя́ кни́га?', 'Моя́ кни́га где?'],
                'кни́га — она́ → моя́.'
              ),
              pick('— Где ключи́? — Вот …', ['он', 'она́', 'они́'], 2, "ключи́ — ko'plik."),
              pick('"Men uydaman."', ['Я до́ма.', 'Я дом.', 'Мой дом.'], 0, 'до́ма — uyda.'),
              pick(
                'Nimani eshitdingiz?',
                ['здесь', 'где', 'там'],
                0,
                'здесь — shu yerda.',
                'здесь'
              ),
              pick(
                "Idorada so'rashdi: «Ва́ши докуме́нты!» Nima berasiz?",
                ['pul', 'pasport', 'zaryadlovchi'],
                1,
                'докуме́нты — hujjatlar.'
              ),
              typed(
                '"Sizda ruchka bormi?" deb yozing.',
                'У вас есть ру́чка?',
                'ру́чка: «ч» dan keyin «к».'
              ),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv: qisqa xabar',
          minutes: 6,
          body: "Uchinchi topshiriqdagi xabarni keyin telefoningizda ham yozib ko'ring. Urg'u belgisini yozish kerak emas, ruslar ham yozmaydi.",
          data: {
            copy: [
              phrase('где', 'qayerda'),
              phrase('здесь', 'shu yerda'),
              phrase('кни́га', 'kitob'),
              phrase('докуме́нт', 'hujjat'),
              phrase('ве́щи', 'narsalar'),
            ],
            dictation: [
              phrase('Где моя́ су́мка?', 'Sumkam qani?'),
              phrase('Она́ здесь.', 'U shu yerda. (sumka)'),
              phrase('Мои́ докуме́нты до́ма.', 'Hujjatlarim uyda.'),
            ],
            own: {
              task: "Ikkita xabar yozing. 1) Do'stingizga: salom, kitobingiz qani, u do'stingizda emasmi? 2) Guruhga: bu kimning sumkasi, u shu yerda.",
              sample: 'Приве́т! Где моя́ кни́га? Она́ у тебя́? Здра́вствуйте! Чья э́то су́мка? Она́ здесь.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: «Где…?» deb so'rayman; здесь, там, до́ма bilan javob beraman; ruscha e'lonni o'qidim va xabar yozdim.

**Ertaga:** yengil kun. Uchta sekin video — ulardagi so'zlarning ko'pini allaqachon bilasiz.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-3-oila-albomi',
      title: 'Dam: oila albomi',
      summary:
        "Yangi so'z yo'q. Inna oilasini tanishtiradi, bir buvi esa restoranni kosmos deb o'ylaydi. Tarjimasiz tushunasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: uch hafta',
          minutes: 6,
          core: true,
          data: {
            questions: [
              pick('… семья́', ['мой', 'моя́', 'моё'], 1, 'семья́ — она́.'),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['13', 'трина́дцать'],
                'трина́дцать — 13.',
                'трина́дцать'
              ),
              pick(
                'Mehmonga ertalab:',
                ['Приве́т!', 'До́брое у́тро!', 'Пока́!'],
                1,
                'Rasmiy va kun vaqtiga mos (1-hafta).'
              ),
              typed('"Savolim bor." deb yozing.', 'У меня́ есть вопро́с.', 'У меня́ есть…'),
              pick(
                '«Отку́да он?» — bu…',
                ['U kim?', 'U qayerdan?', 'U qayerda?'],
                1,
                'отку́да — qayerdan, где — qayerda.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['де́ти', 'де́душка', 'де́ньги'],
                0,
                'де́ти — bolalar.',
                'де́ти'
              ),
              pick('Oshpaz:', ['по́вар', 'продаве́ц', 'води́тель'], 0, 'по́вар — oshpaz (2-hafta).'),
              typed(
                '"Kalitlarim qani?" deb yozing.',
                ['Где мои́ ключи́?', 'Мои́ ключи́ где?'],
                "ключи́ — ko'plik → мои́."
              ),
            ],
          },
        },
        {
          type: 'video',
          title: 'Inna: «У меня есть муж…»',
          minutes: 3,
          core: true,
          url: 'https://www.youtube.com/watch?v=td5vJlPmV_I',
          sourceName: 'Comprehensible Russian',
          body: `Bir daqiqalik video, ikki marta ko'ring. Vazifa: Innaning kimi bor? Javobni pastdagi «Tushundingizmi?» savollarida tekshirasiz.

Keyin videoni to'xtatib, o'zingiz haqingizda xuddi shunday ayting.`,
        },
        {
          type: 'video',
          title: "Bir oila, ko'p odam",
          minutes: 7,
          core: true,
          url: 'https://www.youtube.com/watch?v=AKRVX3MG-ds',
          sourceName: 'Comprehensible Russian',
          body: `O'qituvchi rasm bo'yicha oilani tanishtiradi: па́па, ма́ма, сын, дочь, брат, сестра́, ба́бушка, де́душка — hammasi tanish.

Eshitasiz, lekin yodlash shart emas: **роди́тели** — ota-ona; **оте́ц, мать** — ota, ona (rasmiyroq); **внук, вну́чка** — nevara; **дя́дя, тётя** — amaki/tog'a, xola/amma; **их** — ularning.

**Vazifa:** ko'rayotib, o'z oila daraxtingizni chizing va ruscha yozib chiqing.`,
        },
        {
          type: 'video',
          title: 'Hikoya: buvi va «Космос»',
          minutes: 4,
          url: 'https://www.youtube.com/watch?v=C4jt_jygv-w',
          sourceName: 'Learn Russian with Anya and Ivan',
          body: `Anya buvisiga nimanidir ko'rsatadi: «Вот там…». Buvi noto'g'ri tushunadi. **Hamma so'zni bilasiz!**

Vazifa: «Ко́смос» aslida nima ekan?`,
        },
        {
          type: 'exercise',
          title: 'Rolda gapirish: Jasur va Rustam aka',
          minutes: 2,
          body: "5-kunni ochib, dialogda «Rolda gapirish» ni bosing va **Jasur** ni tanlang.\n\n1. Birinchi marta matnga qarab ayting.\n2. Ikkinchi marta faqat o'zbekchasiga qarab, hayrat bilan ayting: «Руста́м-ака́?! Ой!»\n3. Vaqtingiz bo'lsa, Rustam akaning o'rnida ham gapiring.",
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi',
          minutes: 3,
          body: `Tanish so'zlar bilan butun hafta. O'qing, tinglang, tarjimani faqat tekshirish uchun oching.

Keyin pastdagi savollarga matnga qaramasdan javob bering.`,
          data: {
            hide: 'uz',
            words: [
              word('Вот су́мка. Чья она́?', 'Mana sumka. U kimniki?'),
              word(
                'Э́то не её су́мка и не его́ су́мка.',
                'Bu na uning (ayol), na uning (erkak) sumkasi.'
              ),
              word(
                'Там телефо́н, де́ньги, докуме́нты и ключи́.',
                'U yerda telefon, pul, hujjatlar va kalitlar bor.'
              ),
              word('А э́то фо́то: сын и дочь.', "Bu esa rasm: o'g'il va qiz."),
              word('Алло́! Где моя́ су́мка?', 'Allo! Sumkam qani?'),
              word('Она́ здесь, Руста́м-ака́!', 'U shu yerda, Rustam aka!'),
              word(
                'Но́мер оди́ннадцать и но́мер два́дцать — э́то то́же наш хо́стел.',
                '11-xona va 20-xona — bu ham bizning xostel.'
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
                'Innaning kimi bor?',
                ["eri va o'g'li", 'eri va qizi', 'akasi va singlisi'],
                1,
                '«У меня́ есть муж. И у меня́ есть дочь.»'
              ),
              pick(
                'Buvi haqidagi hikoyada «Ко́смос» aslida nima?',
                ['restoran', 'mehmonxona', 'raketa'],
                0,
                'Restoranning nomi «Ко́смос» ekan.'
              ),
              pick(
                'Sumka kimniki ekan?',
                ['Viktorniki', 'Olganiki', 'Rustam akaniki'],
                2,
                'Она́ здесь, Руста́м-ака́!'
              ),
              pick(
                'Hikoyadagi rasmda kimlar bor?',
                ["o'g'il va qiz", 'buvi va bobo', 'er va xotin'],
                0,
                'Э́то фо́то: сын и дочь.'
              ),
              pick(
                'Qaysi xona haqida gapiryapti?',
                ['11-xona', '12-xona', '20-xona'],
                2,
                'два́дцать — 20.',
                'Но́мер два́дцать — э́то то́же наш хо́стел.'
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
              phrase('Чья э́то су́мка?', 'Bu kimning sumkasi?'),
              phrase('Там де́ньги и ключи́.', 'U yerda pul va kalitlar bor.'),
              phrase('У меня́ есть сын и дочь.', "O'g'lim va qizim bor."),
            ],
            own: {
              task: 'Sumka haqida hikoyadagidek uchta gap yozing.',
              sample: 'Вот су́мка. Там телефо́н и де́ньги. Она́ не моя́.',
            },
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-3',
      title: '3-nazorat va missiya: oilam',
      summary:
        "15 savolli test va oilaviy rasm bo'yicha 5–6 gaplik ovozli hikoya. Uch hafta oldin bunday gapirishni tasavvur qilganmidingiz?",
      items: [
        {
          type: 'quiz',
          title: '3-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Xato qilsangiz, natija tagida qaysi kunni takrorlash kerakligi chiqadi.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              pick(
                '"Bu — xotinim."',
                ['Э́то моя́ жена́.', 'Э́то мой муж.', 'Э́то моя́ дочь.'],
                0,
                'жена́ — xotin (1-kun).'
              ),
              typed('"Buvi" deb yozing.', 'ба́бушка', 'ба́бушка (1-kun).', 'ба́бушка'),
              pick(
                '«брат» — bu…',
                ['faqat aka', 'faqat uka', 'aka ham, uka ham'],
                2,
                'Yosh aytilmaydi (1-kun).'
              ),
              pick('ко́мната — bu…', ['он', 'она́', 'оно́'], 1, '-а → она́ (2-kun).'),
              pick('… окно́ (mening)', ['мой', 'моя́', 'моё'], 2, 'окно́ — оно́ (2-kun).'),
              typed(
                '"Bu kimning sumkasi?" deb yozing.',
                ['Чья э́то су́мка?', 'Э́то чья су́мка?'],
                'су́мка — она́ → чья (2-kun).'
              ),
              pick(
                'Kimi bor?',
                ["o'g'li", 'akasi', 'qizi'],
                1,
                'У меня́ есть брат (3-kun).',
                'У меня́ есть брат.'
              ),
              typed('"Sizda vaqt bormi?" deb yozing.', 'У вас есть вре́мя?', 'У вас есть…? (3-kun)'),
              pick(
                'Dima haqida: "Bu — uning telefoni."',
                ['Э́то его́ телефо́н.', 'Э́то её телефо́н.', 'Э́то он телефо́н.'],
                0,
                'Erkak — его́ (3-kun).'
              ),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['16', 'шестна́дцать'],
                'шестна́дцать — 16 (4-kun).',
                'шестна́дцать'
              ),
              pick(
                'де́сять + два = ?',
                ['два́дцать', 'двена́дцать', 'два'],
                1,
                '10 + 2 = 12 (4-kun).'
              ),
              pick(
                "«стол» ning ko'pligi:",
                ['столы́', 'столи́', 'стола́'],
                0,
                'Undoshdan keyin -ы (4-kun).'
              ),
              typed(
                '"Bular mening kalitlarim." deb yozing.',
                'Э́то мои́ ключи́.',
                "Э́то ko'plikda ham o'zgarmaydi (4-kun)."
              ),
              pick('— Где твоя́ кни́га? — Вот …', ['он', 'она́', 'они́'], 1, 'кни́га — она́ (5-kun).'),
              pick(
                'Nimani eshitdingiz?',
                ['Я до́ма.', 'Я там.', 'Я здесь.'],
                0,
                'Men uydaman (5-kun).',
                'Я до́ма.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: mening oilam',
          minutes: 8,
          body: `Yangi hamkasbingiz oilangiz haqida so'radi. O'zbekcha rejaga qarab, **o'z oilangiz haqida ruscha ayting** va ovozingizni yozing. Keyin Madinaning namunasini ochib, solishtiring:

- Erkaklarga «мой», ayollarga «моя́» dedim.
- «Его́» ni \"yivo\" deb aytdim.
- «Он есть врач» demadim: ortiqcha so'z yo'q.
- To'xtagan joyimni 3 marta takrorladim.

2-haftadagi yozuvingizni ham tinglang. Farqni sezyapsizmi?`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word('Здра́вствуйте! Э́то моя́ семья́.', "1. Salom bering va oilangizni ko'rsating", {
                voice: 'madina',
              }),
              word('Э́то мой па́па. Его́ зову́т Али́шер. Он инжене́р.', '2. Dadangiz: ismi va kasbi', {
                voice: 'madina',
              }),
              word('Э́то моя́ ма́ма. Её зову́т Дилба́р.', '3. Oyingiz: ismi', { voice: 'madina' }),
              word('У меня́ есть брат и сестра́.', '4. Yana kimingiz bor', { voice: 'madina' }),
              word('А э́то на́ша ба́бушка. Она́ до́ма.', '5. Buvingiz yoki bobongiz: qayerda', {
                voice: 'madina',
              }),
              word('А у вас есть де́ти?', "6. Suhbatdoshdan so'rang", { voice: 'madina' }),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: rasm gapiradi',
          minutes: 10,
          body: `Bu topshiriq ekrandan tashqarida bajariladi.

1. 1-kunda tanlagan oilaviy rasmingizni oling.
2. Uni bitta odamga ko'rsatib, **5–6 gap** ayting: kim, ismi nima, kasbi nima. Kamida bitta «У меня́ есть…» bo'lsin. Qog'ozga qaramang.
3. Undan ham so'rang: «А у вас есть де́ти?» yoki «А у тебя́ есть брат?»
4. Ruscha bilmasa, tarjima qilib bering. Siz endi bir oz o'qituvchisiz!
5. Sherik topilmasa, rasmga qarab ovozingizni yozing va oilangizga eshittiring.`,
        },
        {
          type: 'notebook',
          title: 'Yozish: beshta narsam',
          minutes: 6,
          body: "So'zlar: телефо́н, па́спорт, ключи́, су́мка, кни́га, ру́чка, заря́дка, де́ньги, докуме́нты, стол, окно́.",
          data: {
            dictation: [
              phrase('Э́то моя́ семья́.', 'Bu mening oilam.'),
              phrase('У меня́ есть брат и сестра́.', 'Akam va singlim bor.'),
              phrase('Где мои́ ключи́?', 'Kalitlarim qani?'),
            ],
            own: {
              task: "Sumkangiz yoki stolingizdagi 5 ta narsani yozing: har biriga ikki gap. Kamida bittasi ko'plikda bo'lsin.",
              sample:
                'Э́то мой телефо́н. Он здесь. Э́то моя́ ру́чка. Она́ тут. Э́то мои́ ключи́. Они́ то́же здесь.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Hafta yakuni',
          minutes: 4,
          body: `**Uch haftada siz:**

- 140 ga yaqin so'z va iborani o'rgandingiz;
- oilangizni tanishtirasiz;
- so'zning jinsini topasiz va мой, моя́, моё, мои́ ni to'g'ri tanlaysiz;
- nimangiz borligini aytasiz va so'raysiz;
- 20 gacha sanaysiz (4-kundagi vaqtingizdan tezroqmi?);
- narsani so'rab topasiz: «Где мой телефо́н?».

Qoidalarning hammasi kurs sahifasidagi **«Grammatika»** tugmasi ostida.

**Keyingi haftada:** Rustam aka Jasurni birinchi marta smenada **yolg'iz** qoldiradi. Telefon jiringlaydi, mehmon tez-tez gapiradi, Jasur esa hech narsa tushunmayapti… Qanday qutuladi? Fe'llar boshlanadi: «Я рабо́таю», «Я не понима́ю», «Повтори́те, пожа́луйста!»`,
        },
      ],
    },
  ],
};
