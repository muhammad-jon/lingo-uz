import type { CourseContent } from '../../src/server/content/format';

import { drill } from './drill';
import { build } from './build';
import { picture } from './pictures';
import { line, pick, word, typed, phrase } from './helpers';

// ----------------------------------------------------------------------

const BUILD = "So'zlarni to'g'ri tartibda bosing. Diqqat: ortiqcha so'z ham bor.";

export const week5: CourseContent['modules'][number] = {
  slug: 'h05-qayerda-shahar',
  title: '5-hafta. Qayerda? Shahar va ish joyi',
  description:
    "50 so'z va ibora: shahar joylari, manzil, chapda va o'ngda, ish joyi. Birinchi kelishik: «в ба́нке», «на ры́нке».",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'qayerda-v-na',
      title: '«Я живу в Ташкенте»',
      summary:
        "Telefon jiringlaydi: Svetlana shaharda adashib qolgan. Siz «Где вы?» deb so'rashni va qayerda yashashingizni aytishni o'rganasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 4-hafta',
          minutes: 5,
          data: {
            questions: [
              typed('«Знать»: я …', 'зна́ю', 'я → -ю (4-hafta, 1-kun).'),
              pick(
                '"Sekinroq, iltimos."',
                ['Ме́дленно, пожа́луйста.', 'Бы́стро, пожа́луйста.', 'Мо́жно, пожа́луйста.'],
                0,
                'ме́дленно — sekin (4-hafta, 2-kun).'
              ),
              typed(
                '"Telefonim qayerda?" deb yozing.',
                'Где мой телефо́н?',
                'телефо́н — он → мой (3-hafta).'
              ),
              pick(
                '«нельзя́» — bu…',
                ['mumkin', 'mumkin emas', 'albatta'],
                1,
                'нельзя́ — mumkin emas.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Когда́ переры́в?', 'Где нача́льник?', 'Почему́ вы здесь?'],
                1,
                'Boshliq qayerda?',
                'Где нача́льник?'
              ),
              typed('«Рабо́тать»: они́ …', 'рабо́тают', 'они́ → -ют (4-hafta, 3-kun).'),
            ],
          },
        },
        {
          type: 'dialog',
          title: '21-epizod: «Алло! Где я?»',
          minutes: 8,
          core: true,
          body: `Birinchi marta telefonga Jasur javob beradi. Lena yonida, jilmayib turibdi. Go'shakdan tanish va **juda tez** ovoz keladi.

**Yordamchi so'zlar** (yodlash shart emas): **алло́** — allo; **хоро́ший** — yaxshi; **всё** — hammasi.`,
          data: {
            scenes: [
              {
                title: "1-sahna. Qo'ng'iroq",
                lines: [
                  line(
                    'jasur',
                    'Хо́стел «Чино́р», здра́вствуйте!',
                    '«Chinor» xosteli, assalomu alaykum!'
                  ),
                  line(
                    'svetafast',
                    'Алло́! Жасу́р, э́то Светла́на, я не зна́ю, где я!',
                    'Allo! Jasur, bu Svetlana, men qayerdaligimni bilmayman!'
                  ),
                  line(
                    'jasur',
                    'Светла́на, ме́дленно, пожа́луйста! Где вы?',
                    'Svetlana, sekinroq, iltimos! Qayerdasiz?'
                  ),
                  line('sveta', 'Я на у́лице!', "Men ko'chadaman!"),
                  line('jasur', 'Поня́тно. А что там?', 'Tushunarli. U yerda nima bor?'),
                  line(
                    'sveta',
                    'Здесь магази́н, апте́ка и больни́ца.',
                    "Bu yerda do'kon, dorixona va kasalxona."
                  ),
                  line('jasur', 'Вы в больни́це?!', 'Siz kasalxonadamisiz?!'),
                  line(
                    'sveta',
                    'Нет! Я врач, но сейча́с я не в больни́це. Я на у́лице!',
                    "Yo'q! Men shifokorman, lekin hozir kasalxonada emasman. Ko'chadaman!"
                  ),
                ],
              },
              {
                title: '2-sahna. Somsa hidi',
                lines: [
                  line('jasur', 'А ры́нок там есть?', 'U yerda bozor bormi?'),
                  line(
                    'sveta',
                    'Да, есть! О́чень хоро́ший ры́нок. Здесь самса́!',
                    'Ha, bor! Juda yaxshi bozor. Bu yerda somsa bor!'
                  ),
                  line(
                    'jasur',
                    'Светла́на, вы сейча́с на ры́нке?',
                    'Svetlana, siz hozir bozordamisiz?'
                  ),
                  line('sveta', 'Да… Я на ры́нке.', 'Ha… Bozordaman.'),
                  line(
                    'jasur',
                    'Отли́чно! Я хорошо́ зна́ю ры́нок.',
                    "Zo'r! Men bozorni yaxshi bilaman."
                  ),
                  line('sveta', 'Вы живёте на ры́нке?!', 'Siz bozorda yashaysizmi?!'),
                  line(
                    'jasur',
                    'Нет! Я живу́ в хо́стеле. А на ры́нке я обе́даю.',
                    "Yo'q! Men xostelda yashayman. Bozorda esa tushlik qilaman."
                  ),
                  line(
                    'sveta',
                    'А я живу́ в Москве́. Там я зна́ю всё!',
                    'Men esa Moskvada yashayman. U yerda hammasini bilaman!'
                  ),
                ],
              },
            ],
            choice: pick(
              "Do'stingiz adashib qoldi va sizga qo'ng'iroq qildi. Birinchi savolingiz?",
              ['Где ты?', 'Кто ты?', 'Почему́ ты?'],
              0,
              "Do'stga — «Где ты?», mehmonga — «Где вы?»."
            ),
            after:
              'Topildi! Jasur kurtkasini oldi-da, bozorga yugurdi. Lena orqasidan qaradi: «Aytmoqchi, bozor xosteldan qancha uzoqda?» Javobni ertaga bilasiz va kulasiz.',
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: shahar va ish joylari",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('жить', 'yashamoq', {
                hint: 'jit',
                example: 'Я живу́ здесь. — Shu yerda yashayman.',
              }),
              word('в', '-da (ichida)', {
                hint: 'v / f',
                example: 'в ба́нке — bankda',
                audio: 'в ба́нке',
              }),
              word('на', '-da (ustida, ochiq joyda)', {
                hint: 'na',
                example: 'на рабо́те — ishda',
                audio: 'на рабо́те',
              }),
              word('у́лица', "ko'cha", { hint: 'ulitsa', example: 'Я на у́лице.' }),
              word('ры́нок', 'bozor', { hint: 'rinak', example: 'Ма́ма на ры́нке.' }),
              word('о́фис', 'ofis', { hint: 'ofis', example: 'Он рабо́тает в о́фисе.' }),
              word('заво́д', 'zavod', { hint: 'zavot', example: 'Па́па рабо́тает на заво́де.' }),
              word('склад', 'ombor', { hint: 'sklat', example: 'Я рабо́таю на скла́де.' }),
              word('стро́йка', 'qurilish', {
                hint: 'stroyka',
                example: 'Брат рабо́тает на стро́йке.',
              }),
              word('больни́ца', 'kasalxona', { hint: 'balnitsa', example: 'Врач в больни́це.' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: '«Жить» va qayerda: в, на',
          minutes: 6,
          body: `**Жить** — kerakli, lekin sal qaysar fe'l: ichiga **в** kirib oladi.

| Kim | Ruscha | O'zbekcha |
|---|---|---|
| я | жив**у́** | yashayman |
| ты | жив**ёшь** | yashaysan |
| он / она́ | жив**ёт** | yashaydi |
| мы | жив**ём** | yashaymiz |
| вы | жив**ёте** | yashaysiz |
| они́ | жив**у́т** | yashashadi |

Ё doim urg'uli: "jivyosh", "jivyot".

**Qayerda?** O'zbekchada so'z oxiriga **-da** qo'shiladi: bank**da**. Ruschada kichik so'z **oldinga** qo'yiladi:

- **в** — biror narsaning ichida: **в** ба́нке, **в** Ташке́нте;
- **на** — ustida yoki ochiq joyda: **на** столе́, **на** у́лице.

> Sezdingizmi? So'zning oxiri ham o'zgardi: Ташке́нт → в Ташке́нт**е**. Bu qoidani ertaga o'zingiz topasiz. Bugun gaplarni tayyor holda ayting.`,
          data: {
            hide: 'ru',
            words: [
              word('Я живу́ в Ташке́нте.', 'Men Toshkentda yashayman.'),
              word('Где вы живёте?', 'Qayerda yashaysiz?'),
              word('Он живёт в Самарка́нде.', 'U Samarqandda yashaydi.'),
              word('Мы живём в го́роде.', 'Biz shaharda yashaymiz.'),
              word(
                'Мои́ роди́тели живу́т в Кока́нде.',
                "Ota-onam Qo'qonda yashaydi. (роди́тели — ota-ona)"
              ),
              word('Ты сейча́с на рабо́те?', 'Hozir ishdamisan?'),
            ],
          },
        },
        {
          type: 'quiz',
          title: "Qaysi biri to'g'ri?",
          minutes: 5,
          data: {
            questions: [
              pick('Я … в Ташке́нте.', ['живу́', 'живёт', 'жить'], 0, 'я живу́.'),
              typed('«Жить»: вы …', 'живёте', 'вы живёте.'),
              typed('«Жить»: они́ …', 'живу́т', 'они́ живу́т.'),
              pick(
                '"Men ishdaman."',
                ['Я на рабо́те.', 'Я рабо́та.', 'Я рабо́таю на.'],
                0,
                'на рабо́те — ishda.'
              ),
              {
                ...pick(
                  'Он рабо́тает …',
                  ['на стро́йке', 'на скла́де', 'на ры́нке'],
                  1,
                  'на скла́де — omborda.'
                ),
                image: picture('sklad'),
              },
              pick(
                'Nimani eshitdingiz?',
                ['Он на стро́йке.', 'Он на скла́де.', 'Он на заво́де.'],
                1,
                'на скла́де — omborda.',
                'Он на скла́де.'
              ),
            ],
          },
        },
        {
          type: 'drill',
          title: 'Quloq mashqi: в yoki на?',
          minutes: 2,
          body: `«В» va «на» keyingi so'z bilan **bitta so'zdek** aytiladi, orada to'xtash yo'q: "vbanke", "narabote".

Jarangsiz undosh oldida (к, п, с, т, х, ш) «в» **"f"** ga aylanadi: в шко́ле → "fshkole". Kuchsiz eshitiladi, shuning uchun diqqat bilan tinglang.`,
          data: drill('рабо́те у́лице ры́нке заво́де стро́йке больни́це', [
            ['Я на рабо́те.', 'в на', 'на'],
            ['Я в хо́стеле.', 'в на', 'в'],
            ['Он в о́фисе.', 'в на', 'в'],
            ['Ма́ма на ры́нке.', 'в на', 'на'],
            ['Мы в Ташке́нте.', 'в на', 'в'],
            ['Они́ на у́лице.', 'в на', 'на'],
            ['Врач в больни́це.', 'в на', 'в'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            [
              'Men Toshkentda yashayman.',
              'Я живу́ в Ташке́нте.',
              { extra: 'живёт', also: ['В Ташке́нте я живу́.'] },
            ],
            ['Qayerda yashaysiz?', 'Где вы живёте?', { extra: 'живу́т', also: ['Вы где живёте?'] }],
            [
              'Akam zavodda ishlaydi.',
              'Мой брат рабо́тает на заво́де.',
              {
                extra: 'моя́',
                also: ['На заво́де рабо́тает мой брат.', 'Мой брат на заво́де рабо́тает.'],
              },
            ],
            [
              'Hozir ishdamisan?',
              'Ты сейча́с на рабо́те?',
              { extra: 'рабо́та', also: ['Сейча́с ты на рабо́те?', 'Ты на рабо́те сейча́с?'] },
            ],
            [
              'Biz shaharda yashaymiz.',
              'Мы живём в го́роде.',
              { extra: 'живу́', also: ['В го́роде мы живём.'] },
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
                '"Qayerda yashaysiz?" deb yozing.',
                ['Где вы живёте?', 'Вы где живёте?'],
                'Где + вы живёте.'
              ),
              pick(
                '«стро́йка» — bu…',
                ['qurilish', "ko'cha", 'kasalxona'],
                0,
                'стро́йка — qurilish.'
              ),
              pick(
                'Врач рабо́тает …',
                ['на стро́йке', 'в больни́це', 'на ры́нке'],
                1,
                'больни́ца — kasalxona.'
              ),
              typed('Я … в хо́стеле. (жить)', 'живу́', 'я живу́.'),
              pick(
                'Nimani eshitdingiz?',
                ['Вы живёте в го́роде?', 'Вы рабо́таете в го́роде?', 'Он живёт в го́роде?'],
                0,
                'Shaharda yashaysizmi?',
                'Вы живёте в го́роде?'
              ),
              pick(
                "«в шко́ле» qanday o'qiladi?",
                ['"vshkole"', '"fshkole"', '"va shkole"'],
                1,
                'ш oldida в → "f".'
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
              phrase('я живу́', 'men yashayman'),
              phrase('вы живёте', 'siz yashaysiz'),
              phrase('на рабо́те', 'ishda'),
              phrase('на у́лице', "ko'chada"),
              phrase('больни́ца', 'kasalxona'),
            ],
            dictation: [
              phrase('Где вы живёте?', 'Qayerda yashaysiz?'),
              phrase('Я сейча́с на рабо́те.', 'Men hozir ishdaman.'),
              phrase('Ма́ма на ры́нке.', 'Oyim bozorda.'),
            ],
            own: {
              task: 'Qayerda yashaysiz? Hozir qayerdasiz? Oilangizdan bir kishi hozir qayerda? Uchta gap yozing.',
              sample: 'Я живу́ в Ташке́нте. Сейча́с я на рабо́те. Мой па́па на заво́де.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: qayerda yashashimni va ishlashimni aytaman; «Где вы?» deb so'rayman; «в» va «на» ni eshitaman.

**Ertaga:** ruschadagi "-da" ning sirini o'zingiz topasiz. Va Jasur bozorga yetib boradi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'qayerda-qolipi',
      title: '"-da" ruschada: в, на va -е',
      summary:
        "Birinchi kelishikni qoidasiz, misollardan o'zingiz topasiz. Keyin 10 ta shahar joyi bilan mashq qilasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('«Жить»: он …', 'живёт', 'он живёт (kecha).'),
              pick('"Bozor"', ['заво́д', 'ры́нок', 'склад'], 1, 'ры́нок — bozor.'),
              typed('"Men ishdaman." deb yozing.', 'Я на рабо́те.', 'на рабо́те — ishda.'),
              pick(
                'Nimani eshitdingiz?',
                ['Она́ в о́фисе.', 'Она́ в хо́стеле.', 'Они́ в о́фисе.'],
                0,
                'U ofisda.',
                'Она́ в о́фисе.'
              ),
              pick(
                '«Поня́тно» — bu…',
                ['Tushunarli', 'Albatta', "Ba'zan"],
                0,
                'Поня́тно — tushunarli.'
              ),
              typed(
                '"Nega?" deb yozing.',
                'Почему́?',
                'почему́ — nega; потому́ что — chunki (4-hafta).'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: "O'zingiz toping: oxiri nima bo'ldi?",
          minutes: 4,
          body: `Diqqat bilan qarang. Chapda — lug'atdagi so'z, o'ngda — "qayerda?"

- банк → в ба́нк**е**
- магази́н → в магази́н**е**
- апте́ка → в апте́к**е**
- рабо́та → на рабо́т**е**
- окно́ → на окн**е́**

Qoidani hali o'qimang. Avval javob bering.`,
          data: {
            questions: [
              pick(
                "Bu so'zlarning hammasida oxirgi harf qaysi?",
                ['-а', '-е', '-и'],
                1,
                "To'g'ri topdingiz: «qayerda?» bo'lsa, oxirida -е."
              ),
              pick(
                "«апте́ка» dagi -а ga nima bo'ldi?",
                ["O'z joyida qoldi", "O'rniga -е keldi", 'Ikkitasi ham bor: -ае'],
                1,
                '-а tushadi, -е keladi: апте́ка → в апте́ке.'
              ),
              pick(
                "«банк» ga nima bo'ldi?",
                ["-е qo'shildi", "Hech narsa o'zgarmadi", 'Oxirgi harf tushdi'],
                0,
                "Undosh bilan tugasa, -е shunchaki qo'shiladi: банк + е."
              ),
              typed("Endi o'zingiz: рестора́н → в …", 'рестора́не', 'рестора́н + е.'),
              typed('ка́сса → на …', 'ка́ссе', 'ка́сса: -а → -е.'),
            ],
          },
        },
        {
          type: 'grammar',
          title: '"-da": в / на + -е',
          minutes: 7,
          core: true,
          body: `Tabriklaymiz: birinchi **kelishikni** o'zingiz topdingiz. O'zbekchada bitta qo'shimcha: "-da". Ruschada ikkita qadam: **oldiga в yoki на, oxiriga -е**.

| So'z | Qayerda? | Nima bo'ldi |
|---|---|---|
| банк | в ба́нк**е** | + е |
| шко́ла | в шко́л**е** | а → е |
| окно́ | на окн**е́** | о → е |
| Росси́я, ста́нция | в Росси́**и**, на ста́нци**и** | -ия → -ии |

**В yoki на?** Bino yoki shahar ichida — ko'pincha **в**. Lekin bularni **на** bilan yodlang: на рабо́те, на ры́нке, на у́лице, на заво́де, на скла́де, на стро́йке, на вокза́ле, на остано́вке.

**Alohida yodlanadi:**

- **до́ма** — uyda (в ham, на ham kerak emas);
- **в аэропорту́** — aeroportda;
- **кафе́, метро́, такси́** hech qachon o'zgarmaydi: в кафе́, в метро́, в такси́.`,
          data: {
            hide: 'ru',
            words: [
              word('Я в магази́не.', "Do'kondaman."),
              word('Де́ти в шко́ле.', 'Bolalar maktabda.'),
              word('Па́спорт на столе́.', 'Pasport stol ustida.'),
              word('Он сейча́с на вокза́ле.', 'U hozir vokzalda.'),
              word('Светла́на живёт в Росси́и.', 'Svetlana Rossiyada yashaydi.'),
              word('Вы до́ма?', 'Uydamisiz?'),
              word('Мы в кафе́.', 'Biz kafedamiz.'),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: shahar",
          minutes: 5,
          core: true,
          body: "Har so'z misolda «qayerda?» shaklida ham bor. Ikkalasini birga ayting.",
          data: {
            vocab: true,
            words: [
              word('остано́вка', 'bekat', { hint: 'astanofka', example: 'Я на остано́вке.' }),
              word('ста́нция', 'stansiya (metro)', { hint: 'stantsiya', example: 'Он на ста́нции.' }),
              word('вокза́л', 'vokzal', { hint: 'vagzal', example: 'Мы на вокза́ле.' }),
              word('аэропо́рт', 'aeroport', { hint: 'aeraport', example: 'Она́ в аэропорту́.' }),
              word('шко́ла', 'maktab', { hint: 'shkola', example: 'Сын в шко́ле.' }),
              word('университе́т', 'universitet', {
                hint: 'universityet',
                example: 'Брат в университе́те.',
              }),
              word('поликли́ника', 'poliklinika', {
                hint: 'paliklinika',
                example: 'Ба́бушка в поликли́нике.',
              }),
              word('гости́ница', 'mehmonxona', {
                hint: 'gastinitsa',
                example: 'Гость в гости́нице.',
              }),
              word('ря́дом', 'yonida, yaqinda', { hint: 'ryadam', example: 'Апте́ка ря́дом.' }),
              word('далеко́', 'uzoq', { hint: 'daliko', example: 'Аэропо́рт далеко́.' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '22-epizod: «Где все?»',
          minutes: 7,
          body: `Rustam aka xostelga keldi. Qabulxona bo'sh, faqat Dima o'tiribdi.

**Yordamchi so'zlar** (yodlash shart emas): **все** — hamma; **в моём** — mening … -imda; **смотри́те** — qarang.`,
          data: {
            scenes: [
              {
                title: "1-sahna. Bo'sh qabulxona",
                lines: [
                  line('rustam', 'Ди́ма, где все? Где Жасу́р?', 'Dima, hamma qani? Jasur qayerda?'),
                  line('dima', 'Жасу́р на ры́нке.', 'Jasur bozorda.'),
                  line('rustam', 'На ры́нке?! Почему́?', 'Bozorda?! Nega?'),
                  line(
                    'dima',
                    'Потому́ что там Светла́на. Она́ не зна́ет го́род.',
                    "Chunki Svetlana o'sha yerda. U shaharni bilmaydi."
                  ),
                  line('rustam', 'А Ле́на?', 'Lena-chi?'),
                  line('dima', 'Ле́на до́ма. У неё выходно́й.', 'Lena uyda. Bugun dam oladi.'),
                  line('rustam', 'Поня́тно. А где Ба́рсик?', 'Tushunarli. Barsik qayerda?'),
                  line(
                    'dima',
                    'Ба́рсик на рабо́те. Он в о́фисе, на столе́.',
                    'Barsik ishda. U ofisda, stol ustida.'
                  ),
                  line('rustam', 'В моём о́фисе?!', 'Mening ofisimda?!'),
                ],
              },
              {
                title: '2-sahna. Bozor',
                lines: [
                  line(
                    'sveta',
                    'Жасу́р! Я здесь! Хо́стел далеко́?',
                    'Jasur! Men shu yerdaman! Xostel uzoqmi?'
                  ),
                  line('jasur', 'Нет. Хо́стел ря́дом.', "Yo'q. Xostel yonimizda."),
                  line('sveta', 'Ря́дом? Где?', 'Yonimizda? Qani?'),
                  line('jasur', 'Смотри́те. Вот он!', 'Qarang. Mana u!'),
                ],
              },
            ],
            choice: pick(
              "Mehmon so'radi: «Метро́ далеко́?» Metro 2 daqiqalik yo'lda. Javobingiz?",
              ['Нет, ря́дом.', 'Да, далеко́.', 'Метро́ до́ма.'],
              0,
              'ря́дом — juda yaqin, yonida.'
            ),
            after:
              'Xostel bozorning shundoq yonida ekan! Svetlana bir soat atrofida aylanib yurgan. U Jasurga bitta somsa uzatdi: «Рахма́т!» Ammo sarguzasht hali tugamadi…',
          },
        },
        {
          type: 'quiz',
          title: 'Kim qayerda?',
          minutes: 4,
          data: {
            questions: [
              {
                ...typed('Сын сейча́с в … .', 'шко́ле', 'шко́ла: -а → -е.'),
                image: picture('shkola'),
              },
              typed('Гость в … . (аэропо́рт)', 'аэропорту́', 'Alohida yodlanadi: в аэропорту́.'),
              pick('Мы … вокза́ле.', ['в', 'на', '—'], 1, 'на вокза́ле.'),
              pick('Она́ живёт в … .', ['Росси́я', 'Росси́е', 'Росси́и'], 2, '-ия → -ии: в Росси́и.'),
              pick(
                '"Men uydaman."',
                ['Я в до́ма.', 'Я до́ма.', 'Я на до́ма.'],
                1,
                "Uyda — bitta so'z: до́ма."
              ),
              pick('Я сейча́с в … .', ['метро́', 'метре́', 'метро́е'], 0, "метро́ o'zgarmaydi."),
            ],
          },
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: `${BUILD} «Qayerda?» bo'lsa, so'z oxirida -е bo'ladi.`,
          data: build([
            ['Bolalar maktabda.', 'Де́ти в шко́ле.', { extra: 'шко́ла', also: ['В шко́ле де́ти.'] }],
            [
              'Biz hozir vokzaldamiz.',
              'Мы сейча́с на вокза́ле.',
              { extra: 'вокза́л', also: ['Сейча́с мы на вокза́ле.', 'Мы на вокза́ле сейча́с.'] },
            ],
            ['Aeroport uzoqmi?', 'Аэропо́рт далеко́?', { extra: 'на', also: ['Далеко́ аэропо́рт?'] }],
            [
              "Yo'q, dorixona yonida.",
              'Нет, апте́ка ря́дом.',
              { extra: 'апте́ке', also: ['Нет, ря́дом апте́ка.'] },
            ],
            ['Singlim uyda.', 'Моя́ сестра́ до́ма.', { extra: 'в', also: ['До́ма моя́ сестра́.'] }],
          ]),
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 5,
          core: true,
          data: {
            questions: [
              typed('Я рабо́таю в … . (банк)', 'ба́нке', 'банк + е.'),
              pick('Он … рабо́те.', ['в', 'на', '—'], 1, 'на рабо́те.'),
              pick(
                '«далеко́» — bu…',
                ['yaqin', 'uzoq', 'shu yerda'],
                1,
                'далеко́ — uzoq, ря́дом — yaqin.'
              ),
              typed('"Biz vokzaldamiz." deb yozing.', 'Мы на вокза́ле.', 'на вокза́ле.'),
              pick(
                'Nimani eshitdingiz?',
                ['Я на ста́нции.', 'Я на остано́вке.', 'Я на стро́йке.'],
                1,
                'Bekatdaman.',
                'Я на остано́вке.'
              ),
              pick(
                '«гости́ница» — bu…',
                ['mehmon', 'mehmonxona', 'kasalxona'],
                1,
                'гость — mehmon, гости́ница — mehmonxona.'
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
              phrase('в шко́ле', 'maktabda'),
              phrase('в магази́не', "do'konda"),
              phrase('на вокза́ле', 'vokzalda'),
              phrase('на остано́вке', 'bekatda'),
              phrase('до́ма', 'uyda'),
            ],
            dictation: [
              phrase('Мы на остано́вке.', 'Biz bekatdamiz.'),
              phrase('Гость в гости́нице.', 'Mehmon mehmonxonada.'),
              phrase('Аэропо́рт далеко́.', 'Aeroport uzoq.'),
            ],
            own: {
              task: 'Uyingiz yonida nima bor? Nima uzoqda? Oilangizdan ikki kishi hozir qayerda? Yozing.',
              sample: 'Шко́ла ря́дом. Вокза́л далеко́. Моя́ сестра́ в университе́те. Мой брат до́ма.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: "-da" ni ruscha aytaman (в / на + -е); bekat, vokzal va maktabda ekanimni aytaman; uzoq yoki yaqinligini so'rayman.

**Ertaga:** Svetlana yana qo'ng'iroq qiladi. Endi unga dorixona kerak. Chapda… yo o'ngda?`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'shaharda-qayerda',
      title: '«Где находится аптека?»',
      summary:
        "Chapda, o'ngda, ro'parada: yo'l-yo'riqni eshitib, joyni topasiz. Yana 6 ta foydali fe'l.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Ма́ма на … . (ры́нок)', 'ры́нке', 'ры́нок → на ры́нке («о» tushadi).'),
              pick('Я … до́ма.', ['в', 'на', '—'], 2, "до́ма oldiga hech narsa qo'yilmaydi."),
              pick('"Yonida, yaqinda"', ['далеко́', 'ря́дом', 'там'], 1, 'ря́дом.'),
              typed('«Смотре́ть»: он …', 'смо́трит', '2-tur: он смо́трит (4-hafta, 3-kun).'),
              pick(
                'Nimani eshitdingiz?',
                ['Они́ в шко́ле.', 'Они́ в хо́стеле.', 'Он в шко́ле.'],
                0,
                'Ular maktabda.',
                'Они́ в шко́ле.'
              ),
              typed('"Aeroport uzoq." deb yozing.', 'Аэропо́рт далеко́.', 'далеко́ — uzoq.'),
            ],
          },
        },
        {
          type: 'dialog',
          title: '23-epizod: «Слева или справа?»',
          minutes: 8,
          core: true,
          body: `Yana telefon. Yana Svetlana. Lekin bu safar Jasur xotirjam: u shaharni besh qo'lday biladi.

**Yordamchi so'zlar** (yodlash shart emas): **скажи́те** — ayting; **ви́жу** — ko'ryapman; **узбе́кский** — o'zbek (tili).`,
          data: {
            scenes: [
              {
                title: '1-sahna. Telefonda',
                lines: [
                  line(
                    'sveta',
                    'Жасу́р, скажи́те, пожа́луйста, где нахо́дится апте́ка?',
                    'Jasur, ayting-chi, iltimos, dorixona qayerda joylashgan?'
                  ),
                  line(
                    'jasur',
                    'Апте́ка бли́зко. Где вы сейча́с?',
                    'Dorixona yaqin. Hozir qayerdasiz?'
                  ),
                  line('sveta', 'Я на остано́вке.', 'Bekatdaman.'),
                  line('jasur', 'Хорошо́. Сле́ва — банк.', 'Yaxshi. Chapda — bank.'),
                  line('sveta', 'Да, ви́жу: банк.', "Ha, ko'ryapman: bank."),
                  line(
                    'jasur',
                    'Спра́ва — шко́ла. А апте́ка — напро́тив.',
                    "O'ngda — maktab. Dorixona esa — ro'parada."
                  ),
                  line('sveta', 'Напро́тив… рестора́н!', "Ro'parada… restoran!"),
                  line(
                    'jasur',
                    'Рестора́н?! Светла́на, а банк сле́ва?',
                    'Restoran?! Svetlana, bank chapdami?'
                  ),
                  line(
                    'sveta',
                    'Ой… Банк спра́ва! Я не по́мню, где сле́ва, а где спра́ва!',
                    "Voy… Bank o'ngda! Qayer chap, qayer o'ng ekani esimda yo'q!"
                  ),
                  line('jasur', 'Но вы врач!', 'Lekin siz shifokorsiz-ku!'),
                ],
              },
              {
                title: '2-sahna. Kechqurun',
                lines: [
                  line('sveta', 'Жасу́р, вы лю́бите чай?', "Jasur, choyni yaxshi ko'rasizmi?"),
                  line('jasur', 'Да, о́чень люблю́!', "Ha, juda yaxshi ko'raman!"),
                  line(
                    'sveta',
                    'Вот, пожа́луйста. Э́то ваш чай. Спаси́бо!',
                    'Mana, marhamat. Bu sizning choyingiz. Rahmat!'
                  ),
                  line('jasur', 'А но́чью вы хорошо́ спи́те?', 'Kechasi yaxshi uxlayapsizmi?'),
                  line(
                    'sveta',
                    'Да! Ба́рсик но́чью спит, и я сплю. А днём я учу́ узбе́кский язы́к!',
                    "Ha! Barsik kechasi uxlaydi, men ham uxlayman. Kunduzi esa o'zbek tilini o'rganyapman!"
                  ),
                ],
              },
            ],
            choice: pick(
              "Ko'chada notanish odamdan dorixonani so'raysiz. Eng muloyimi qaysi?",
              ['Извини́те, где нахо́дится апте́ка?', 'Апте́ка! Где?', 'Я не зна́ю апте́ка.'],
              0,
              '«Извини́те» bilan boshlang, keyin «где нахо́дится…?».'
            ),
            after:
              "Svetlana ruchka oldi va qo'llariga yozdi: biriga «сле́ва», biriga «спра́ва». Shifokorlar ham adashadi! Ertaga u aeroportga ketadi. Taksi kerak, taksiga esa — aniq manzil.",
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
              word('бли́зко', 'yaqin', { hint: 'bliska', example: 'Ры́нок бли́зко.' }),
              word('напро́тив', "ro'parada", { hint: 'naprotif', example: 'Банк напро́тив.' }),
              word('сле́ва', 'chapda', { hint: 'slyeva', example: 'Ка́сса сле́ва.' }),
              word('спра́ва', "o'ngda", { hint: 'sprava', example: 'Вход спра́ва.' }),
              word('люби́ть', "yaxshi ko'rmoq", { hint: 'lyubit', example: 'Я люблю́ чай.' }),
              word('учи́ть', "o'rganmoq, yodlamoq", { hint: 'uchit', example: 'Я учу́ язы́к.' }),
              word('гото́вить', 'tayyorlamoq, ovqat qilmoq', {
                hint: 'gatovit',
                example: 'Ма́ма гото́вит плов.',
              }),
              word('звони́ть', "qo'ng'iroq qilmoq", {
                hint: 'zvanit',
                example: 'Он звони́т ка́ждый день.',
              }),
              word('по́мнить', 'eslamoq, yodda tutmoq', { hint: 'pomnit', example: 'Я не по́мню.' }),
              word('спать', 'uxlamoq', { hint: 'spat', example: 'Ребёнок спит.' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: "«Где нахо́дится…?» va 2-tur fe'llar",
          minutes: 6,
          body: `**Joy so'rash** — bitta qolip hamma joyga yetadi:

> **Где нахо́дится** + joy? — «Где нахо́дится **банк**?», «Где нахо́дится **апте́ка**?»

Qisqasi ham to'g'ri: «Где банк?» «Нахо́дится» — "joylashgan", muloyimroq eshitiladi.

**2-tur fe'llar.** «Говори́ть» kabi: oxirida **-и-** eshitiladi.

| Kim | звони́ть | люби́ть | спать |
|---|---|---|---|
| я | звон**ю́** | люб**лю́** | сп**лю** |
| ты | звон**и́шь** | лю́б**ишь** | сп**ишь** |
| он / она́ | звон**и́т** | лю́б**ит** | сп**ит** |
| мы | звон**и́м** | лю́б**им** | сп**им** |
| вы | звон**и́те** | лю́б**ите** | сп**и́те** |
| они́ | звон**я́т** | лю́б**ят** | сп**ят** |

**Faqat «я» da kichik sir:** б, п, в dan keyin **л** qo'shiladi: люб**л**ю́, сп**л**ю, гото́в**л**ю. «Учи́ть» da esa -у: я уч**у́**.

> Ko'p ruslar ham adashadi: to'g'risi **звони́т**, "zvonit" emas, "zva**nit**".`,
          data: {
            hide: 'ru',
            words: [
              word('Извини́те, где нахо́дится банк?', 'Kechirasiz, bank qayerda joylashgan?'),
              word('Я люблю́ ко́фе.', "Qahvani yaxshi ko'raman."),
              word('Он звони́т ка́ждый день.', "U har kuni qo'ng'iroq qiladi."),
              word('Я учу́ ру́сский язы́к.', "Rus tilini o'rganyapman."),
              word('Де́ти спят.', 'Bolalar uxlayapti.'),
              word('Я гото́влю у́жин.', 'Kechki ovqat tayyorlayapman. (у́жин — kechki ovqat)'),
              word('Вы по́мните мой но́мер?', 'Raqamim esingizdami?'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tinglang va xaritada toping',
          minutes: 5,
          body: `Siz **bekatdasiz**. Atrofingizda uchta joy bor: **chapda**, **o'ngda** va **ro'parada**.

Avval faqat tinglang. Kerak bo'lsa, qo'lingiz bilan ko'rsating: chap, o'ng, oldinda.`,
          data: {
            questions: [
              pick(
                'Bank qayerda?',
                ['chapda', "o'ngda", "ro'parada"],
                1,
                "Банк спра́ва. — Bank o'ngda.",
                'Банк спра́ва.'
              ),
              pick(
                'Maktab qayerda?',
                ['chapda', "o'ngda", "ro'parada"],
                2,
                "Шко́ла напро́тив. — Maktab ro'parada.",
                'Шко́ла напро́тив.'
              ),
              pick(
                'Chapda nima bor?',
                ['dorixona', 'bozor', 'mehmonxona'],
                0,
                "Сле́ва апте́ка, а спра́ва ры́нок. — Chapda dorixona, o'ngda bozor.",
                'Сле́ва апте́ка, а спра́ва ры́нок.'
              ),
              pick(
                'Metro uzoqmi?',
                ['Ha, uzoq', "Yo'q, yaqin", 'Aytilmadi'],
                1,
                'Метро́ недалеко́, ря́дом магази́н. — недалеко́ = uzoq emas.',
                'Метро́ недалеко́, ря́дом магази́н.'
              ),
              pick(
                "Kasalxona ro'parasida nima bor?",
                ['bekat', 'park', 'bank'],
                1,
                "Больни́ца сле́ва. Напро́тив парк. — Kasalxona chapda. Ro'parada park.",
                'Больни́ца сле́ва. Напро́тив парк.'
              ),
            ],
          },
        },
        {
          type: 'drill',
          title: "Quloq mashqi: so'z oxiri jarangsiz",
          minutes: 2,
          body: `So'z oxirida **б, в, г, д, ж, з** kuchini yo'qotadi: **п, ф, к, т, ш, с** bo'lib eshitiladi. Yozuv o'zgarmaydi. O'zbekchada ham shunga o'xshash: "kitob" deb yozamiz, "kitop" deb aytamiz.

Oxirgi **tovushni** eshitib tanlang.`,
          data: drill('друг го́род заво́д склад муж напро́тив эта́ж', [
            ['го́род', 'т д', 'т'],
            ['друг', 'к г', 'к'],
            ['муж', 'ш ж', 'ш'],
            ['напро́тив', 'ф в', 'ф'],
            ['заво́д', 'т д', 'т'],
            ['хлеб', 'п б', 'п'],
          ]),
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 3,
          body: BUILD,
          data: build([
            [
              'Kechirasiz, vokzal qayerda joylashgan?',
              'Извини́те, где нахо́дится вокза́л?',
              {
                extra: 'вокза́ле',
                also: ['Извини́те, где вокза́л нахо́дится?', 'Извини́те, вокза́л где нахо́дится?'],
              },
            ],
            ["Kassa o'ngda.", 'Ка́сса спра́ва.', { extra: 'ка́ссе', also: ['Спра́ва ка́сса.'] }],
            [
              "Men choyni yaxshi ko'raman.",
              'Я люблю́ чай.',
              { extra: 'лю́бит', also: ['Чай я люблю́.'] },
            ],
            [
              "U har kuni qo'ng'iroq qiladi. (erkak)",
              'Он звони́т ка́ждый день.',
              { extra: 'звоню́', also: ['Он ка́ждый день звони́т.', 'Ка́ждый день он звони́т.'] },
            ],
            ['Bolalar uxlayapti.', 'Де́ти спят.', { extra: 'спит', also: ['Спят де́ти.'] }],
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
                  "Belgi qayerni ko'rsatyapti?",
                  ['спра́ва', 'сле́ва', 'напро́тив'],
                  1,
                  "сле́ва — chapda, спра́ва — o'ngda."
                ),
                image: picture('sleva'),
              },
              typed(
                '"Dorixona qayerda joylashgan?" deb yozing.',
                ['Где нахо́дится апте́ка?', 'Где апте́ка нахо́дится?'],
                'Где нахо́дится + joy?'
              ),
              typed('Я (люби́ть) … чай.', 'люблю́', 'я → люб + л + ю́.'),
              pick('Ребёнок … .', ['сплю', 'спит', 'спят'], 1, 'ребёнок = он → спит.'),
              pick(
                'Nimani eshitdingiz?',
                ['Банк напро́тив.', 'Парк напро́тив.', 'Банк спра́ва.'],
                0,
                "Bank ro'parada.",
                'Банк напро́тив.'
              ),
              pick(
                '«заво́д» oxirida qaysi tovush eshitiladi?',
                ['"d"', '"t"', '"v"'],
                1,
                'So\'z oxirida д → "t".'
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
              phrase('сле́ва', 'chapda'),
              phrase('спра́ва', "o'ngda"),
              phrase('напро́тив', "ro'parada"),
              phrase('я люблю́', "men yaxshi ko'raman"),
              phrase('я сплю', 'men uxlayman'),
            ],
            dictation: [
              phrase('Где нахо́дится банк?', 'Bank qayerda joylashgan?'),
              phrase('Апте́ка сле́ва.', 'Dorixona chapda.'),
              phrase('Я не по́мню.', "Esimda yo'q."),
            ],
            own: {
              task: "Uyingizdan chiqdingiz. Chapda, o'ngda va ro'parada nima bor? Oxirida nimani yaxshi ko'rishingizni yozing.",
              sample: 'Сле́ва магази́н. Спра́ва шко́ла. Напро́тив парк. Я люблю́ мой го́род.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: istalgan joyni so'rayman; chapda, o'ngda va ro'parada nima borligini tushunaman; nimani yaxshi ko'rishimni aytaman.

**Ertaga:** taksi! Manzilni telefonda shunday aytasizki, haydovchi adashmaydi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'manzil-aytish',
      title: "Manzil: ko'cha, uy, xonadon",
      summary:
        'Manzilingizni ruscha aytasiz: taksiga, kuryerga, klinikaga. Svetlana esa aeroportga ketyapti.',
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('"O\'ngda"', ['сле́ва', 'спра́ва', 'напро́тив'], 1, "спра́ва — o'ngda."),
              typed('Он (звони́ть) … ка́ждый день.', 'звони́т', '2-tur: он звони́т.'),
              typed(
                'Eshiting va raqam bilan yozing.',
                ['12', 'двена́дцать'],
                'двена́дцать — 12 (3-hafta, 4-kun).',
                'двена́дцать'
              ),
              pick('Врач рабо́тает … поликли́нике.', ['в', 'на', '—'], 0, 'в поликли́нике.'),
              pick(
                'Nimani eshitdingiz?',
                ['Я не по́мню.', 'Я не понима́ю.', 'Я не зна́ю.'],
                0,
                "Esimda yo'q.",
                'Я не по́мню.'
              ),
              typed('"Chapda" deb yozing.', 'сле́ва', 'сле́ва — chapda.'),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: manzil",
          minutes: 5,
          core: true,
          data: {
            vocab: true,
            words: [
              word('а́дрес', 'manzil', { hint: 'adris', example: 'Вот мой а́дрес.' }),
              word('дом', 'uy, bino', { hint: 'dom', example: 'Дом два́дцать.' }),
              word('кварти́ра', 'xonadon, kvartira', {
                hint: 'kvartira',
                example: 'Кварти́ра пять.',
              }),
              word('эта́ж', 'qavat', { hint: 'etash', example: 'Эта́ж — тре́тий.' }),
              word('райо́н', 'tuman', { hint: 'rayon', example: 'Мой райо́н — Чиланза́р.' }),
              word('страна́', 'mamlakat', { hint: 'strana', example: 'Узбекиста́н — моя́ страна́.' }),
              word('пе́рвый', 'birinchi', { hint: 'pyerviy', example: 'Пе́рвый эта́ж.' }),
              word('второ́й', 'ikkinchi', { hint: 'ftaroy', example: 'Второ́й подъе́зд.' }),
              word('тре́тий', 'uchinchi', { hint: 'tryetiy', example: 'Тре́тий эта́ж.' }),
              word('подъе́зд', "pod'ezd (uy kirish joyi)", {
                hint: 'padyest',
                example: 'Мой подъе́зд — пе́рвый.',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '24-epizod: «Какой у вас адрес?»',
          minutes: 8,
          core: true,
          body: `Svetlana bugun uyiga uchadi. Jasur birinchi marta ruscha taksi chaqiryapti.

**Yordamchi so'zlar** (yodlash shart emas): **како́й** — qaysi, qanday; **вход** — kirish; **ваш** — sizning.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Taksi chaqiruvi',
                lines: [
                  line(
                    'viktor',
                    'Алло́, такси́! Како́й у вас а́дрес?',
                    'Allo, taksi! Manzilingiz qanday?',
                    'Haydovchi'
                  ),
                  line(
                    'jasur',
                    'Здра́вствуйте! У́лица Навои́, дом двена́дцать.',
                    "Assalomu alaykum! Navoiy ko'chasi, 12-uy."
                  ),
                  line('viktor', 'Дом два?', '2-uymi?', 'Haydovchi'),
                  line(
                    'jasur',
                    'Нет, не два. Двена́дцать! Оди́н, два.',
                    "Yo'q, ikki emas. O'n ikki! Bir, ikki."
                  ),
                  line('viktor', 'Поня́тно. А кварти́ра?', 'Tushunarli. Xonadon-chi?', 'Haydovchi'),
                  line(
                    'jasur',
                    'Э́то не кварти́ра. Э́то хо́стел «Чино́р».',
                    'Bu xonadon emas. Bu «Chinor» xosteli.'
                  ),
                  line('viktor', 'А где вход?', 'Kirish qayerda?', 'Haydovchi'),
                  line(
                    'jasur',
                    'Вход спра́ва. Напро́тив — ры́нок.',
                    "Kirish o'ngda. Ro'parada — bozor."
                  ),
                  line('viktor', 'Хорошо́. Я ря́дом!', 'Yaxshi. Men yaqindaman!', 'Haydovchi'),
                ],
              },
              {
                title: '2-sahna. Xayrlashuv',
                lines: [
                  line('sveta', 'Жасу́р, такси́ здесь?', 'Jasur, taksi keldimi?'),
                  line(
                    'jasur',
                    'Да, напро́тив. Где ва́ши ве́щи?',
                    "Ha, ro'parada. Narsalaringiz qani?"
                  ),
                  line(
                    'sveta',
                    'Су́мка в ко́мнате, на пе́рвом этаже́. Спра́ва… Нет, сле́ва!',
                    "Sumka xonada, birinchi qavatda. O'ngda… Yo'q, chapda!"
                  ),
                  line('viktor', 'А кот то́же ваш?', 'Mushuk ham siznikimi?', 'Haydovchi'),
                  line('sveta', 'Како́й кот?', 'Qanaqa mushuk?'),
                  line('jasur', 'Ба́рсик! Ты в су́мке?!', 'Barsik! Sumkaning ichidamisan?!'),
                  line(
                    'sveta',
                    'Ба́рсик, ты живёшь здесь! До свида́ния, Жасу́р! Я люблю́ ваш хо́стел!',
                    "Barsik, sen shu yerda yashaysan! Xayr, Jasur! Xostelingizni yaxshi ko'raman!"
                  ),
                ],
              },
            ],
            choice: pick(
              'Haydovchi: «Дом пять?» Sizning uyingiz — 15. Nima deysiz?',
              ['Нет, не пять. Пятна́дцать!', 'Да, пять.', 'Я не зна́ю.'],
              0,
              "Sonni xato eshitishsa: «Нет, не …» deb, to'g'risini sekin qaytaring."
            ),
            after:
              "Taksi ketdi. Jasur Barsikni ko'tarib qoldi: ikkalasi ham biroz g'amgin. Lekin Rustam aka allaqachon zinadan tushyapti, qo'lida ro'yxat: «Jasur, ertaga 10 ta yangi xona ochiladi. Va hamma band!»",
          },
        },
        {
          type: 'grammar',
          title: 'Manzil tartibi va «birinchi qavatda»',
          minutes: 4,
          body: `**Tartib o'zbekchadagidek: kattadan kichikka.**

> го́род **Ташке́нт** → райо́н **Чиланза́р** → у́лица **Навои́** → дом **12** → кварти́ра **5**

Farqi bitta: ruschada **so'z oldin, raqam keyin**. "12-uy" emas, «дом двена́дцать».

**Birinchi, ikkinchi, uchinchi** so'zning jinsiga qaraydi, xuddi «мой / моя́» kabi:

| он | она́ |
|---|---|
| пе́рв**ый** эта́ж | пе́рв**ая** кварти́ра |
| втор**о́й** подъе́зд | втор**а́я** у́лица |
| тре́т**ий** дом | тре́ть**я** остано́вка |

**Qaysi qavatda?** Hozircha tayyor ibora qilib yodlang:

- **на пе́рвом этаже́** — birinchi qavatda;
- **на второ́м этаже́** — ikkinchi qavatda;
- **на тре́тьем этаже́** — uchinchi qavatda.`,
          data: {
            hide: 'ru',
            words: [
              word('Како́й у вас а́дрес?', 'Manzilingiz qanday?'),
              word('У́лица Навои́, дом семь.', "Navoiy ko'chasi, 7-uy."),
              word('Кварти́ра оди́ннадцать.', '11-xonadon.'),
              word('Я живу́ на второ́м этаже́.', 'Ikkinchi qavatda yashayman.'),
              word('Пе́рвый подъе́зд, тре́тий эта́ж.', "Birinchi pod'ezd, uchinchi qavat."),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Manzilni eshiting',
          minutes: 3,
          data: {
            questions: [
              typed(
                'Eshiting. Uy raqamini yozing.',
                ['14', 'четы́рнадцать'],
                'Дом четы́рнадцать. — 14-uy.',
                'Дом четы́рнадцать.'
              ),
              typed(
                'Eshiting. Xonadon raqamini yozing.',
                ['9', 'де́вять'],
                'Дом два, кварти́ра де́вять. — 2-uy, 9-xonadon.',
                'Дом два, кварти́ра де́вять.'
              ),
              pick(
                'Qaysi qavat?',
                ['1', '2', '3'],
                2,
                'Второ́й подъе́зд, тре́тий эта́ж.',
                'Второ́й подъе́зд, тре́тий эта́ж.'
              ),
              pick(
                "To'g'ri tartib qaysi?",
                [
                  'дом 5, у́лица Навои́, го́род Ташке́нт',
                  'го́род Ташке́нт, у́лица Навои́, дом 5',
                  '5 дом, Навои́ у́лица, Ташке́нт го́род',
                ],
                1,
                'Kattadan kichikka, raqam oxirida.'
              ),
              pick('… кварти́ра', ['пе́рвый', 'пе́рвая'], 1, 'кварти́ра — она́.'),
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: taksi chaqiraman',
          minutes: 5,
          body: `Haydovchi telefonda, siz esa manzil aytyapsiz. O'zbekcha rejaga qarab **ruscha ayting** va ovozingizni yozing. Keyin namunani ochib, solishtiring.

Ikkinchi urinishda manzilni almashtiring: boshqa ko'cha, boshqa raqam. Notanish haydovchi raqamlaringizni tushunadimi?

> Xavfsizlik uchun haqiqiy manzilingizni notanishlarga yubormang. Mashqda boshqa raqam ishlating.`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word('Алло́, здра́вствуйте! Э́то такси́?', "1. Salom bering, taksimi, so'rang"),
              word('У́лица Навои́, дом пятна́дцать.', "2. Ko'cha va uy raqami"),
              word('Второ́й подъе́зд, тре́тий эта́ж.', "3. Pod'ezd va qavat"),
              word('Вход спра́ва. Напро́тив — шко́ла.', "4. Kirish qayerda, ro'parada nima bor"),
              word('Нет, не пять. Пятна́дцать!', "5. Haydovchi uyni 5 deb eshitdi: to'g'rilang"),
              word(
                'Да, пра́вильно. Спаси́бо!',
                "6. Endi to'g'ri dedi: tasdiqlang (пра́вильно — to'g'ri)"
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing: uchta posilka",
          minutes: 2,
          body: `Kuryer yozuvlari. Lug'atsiz o'qing.

> **1.** г. Ташкент, ул. Навои, д. 12. Хостел «Чинор». Вход справа.
>
> **2.** г. Самарканд, ул. Регистан, д. 3, кв. 8. Второй подъезд, третий этаж.
>
> **3.** г. Бухара, школа 15. Рядом — поликлиника.

**Qisqartmalar:** г. = город, ул. = улица, д. = дом, кв. = квартира.`,
        },
        {
          type: 'quiz',
          title: 'Posilkalarni tushundingizmi?',
          minutes: 2,
          body: "Yozuvlarga qaytib qarasangiz ham bo'ladi: kuryer ham shunday qiladi.",
          data: {
            questions: [
              pick(
                'Qaysi shaharga xonadonga posilka boradi?',
                ['Toshkentga', 'Samarqandga', 'Buxoroga'],
                1,
                'Самарка́нд: кв. 8 — кварти́ра 8.'
              ),
              pick(
                "O'sha xonadon qaysi qavatda?",
                ['birinchi', 'ikkinchi', 'uchinchi'],
                2,
                'тре́тий эта́ж. Второ́й — bu подъе́зд.'
              ),
              pick(
                'Buxorodagi maktab yonida nima bor?',
                ['poliklinika', 'mehmonxona', 'bozor'],
                0,
                'Ря́дом — поликли́ника.'
              ),
            ],
          },
        },
        {
          type: 'build',
          title: 'Gap tuzing',
          minutes: 2,
          body: BUILD,
          data: build([
            [
              'Manzilingiz qanday?',
              'Како́й у вас а́дрес?',
              { extra: 'вы', also: ['У вас како́й а́дрес?'] },
            ],
            [
              'Men ikkinchi qavatda yashayman.',
              'Я живу́ на второ́м этаже́.',
              { extra: 'эта́ж', also: ['На второ́м этаже́ живу́ я.', 'Я на второ́м этаже́ живу́.'] },
            ],
            ["Kirish o'ngda.", 'Вход спра́ва.', { extra: 'на', also: ['Спра́ва вход.'] }],
            ['Bu mening xonadonim.', 'Э́то моя́ кварти́ра.', { extra: 'мой' }],
          ]),
        },
        {
          type: 'quiz',
          title: 'Yakuniy test',
          minutes: 4,
          core: true,
          data: {
            questions: [
              pick('«эта́ж» — bu…', ['qavat', 'uy', 'tuman'], 0, 'эта́ж — qavat.'),
              typed(
                '"Manzilingiz qanday?" deb yozing.',
                ['Како́й у вас а́дрес?', 'Како́й ваш а́дрес?'],
                'Како́й у вас а́дрес?'
              ),
              pick(
                '"Birinchi qavatda yashayman."',
                ['Я живу́ на пе́рвом этаже́.', 'Я живу́ пе́рвый эта́ж.', 'Я живу́ в пе́рвый эта́ж.'],
                0,
                'на пе́рвом этаже́ — tayyor ibora.'
              ),
              pick('«кв. 7» — bu…', ['7-uy', '7-xonadon', '7-qavat'], 1, 'кв. = кварти́ра.'),
              pick(
                'Nimani eshitdingiz?',
                ['Дом двена́дцать.', 'Дом два́дцать.', 'Дом девятна́дцать.'],
                1,
                'два́дцать — 20.',
                'Дом два́дцать.'
              ),
              typed('"Mamlakat" deb yozing.', 'страна́', 'страна́ — mamlakat.'),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 4,
          data: {
            copy: [
              phrase('а́дрес', 'manzil'),
              phrase('у́лица', "ko'cha"),
              phrase('кварти́ра', 'xonadon'),
              phrase('пе́рвый эта́ж', 'birinchi qavat'),
              phrase('тре́тий подъе́зд', "uchinchi pod'ezd"),
            ],
            dictation: [
              phrase('Како́й у вас а́дрес?', 'Manzilingiz qanday?'),
              phrase('Дом пять, кварти́ра семь.', '5-uy, 7-xonadon.'),
              phrase('Я живу́ на пе́рвом этаже́.', 'Birinchi qavatda yashayman.'),
            ],
            own: {
              task: "Posilka uchun manzil yozing (o'ylab topilgani ham bo'ladi): shahar, ko'cha, uy, xonadon, pod'ezd, qavat.",
              sample:
                'Го́род Ташке́нт, у́лица Навои́, дом 12, кварти́ра 5. Второ́й подъе́зд, тре́тий эта́ж.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: manzilimni to'liq aytaman; nechanchi qavatda yashashimni aytaman; qisqartma bilan yozilgan manzilni o'qiyman.

**Ertaga:** xostelga birdaniga o'nta mehmon keladi va hammasi bitta savol beradi: «Где туалет?»`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'ish-joyi-qayerda',
      title: '«Где вы работаете?»',
      summary:
        "Ish joyingiz va bino ichidagi xonalar: oshxona, zal, kabinet. Yangi mehmonlar Jasurni savolga ko'mib tashlaydi.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('"Manzil"', ['а́дрес', 'райо́н', 'подъе́зд'], 0, 'а́дрес — manzil.'),
              typed('"Uchinchi qavat" deb yozing.', 'тре́тий эта́ж', 'эта́ж — он → тре́тий.'),
              typed('Он рабо́тает на … . (заво́д)', 'заво́де', 'заво́д + е.'),
              pick(
                'Nimani eshitdingiz?',
                ['Где нахо́дится шко́ла?', 'Где нахо́дится ка́сса?', 'Где нахо́дится банк?'],
                1,
                'Kassa qayerda joylashgan?',
                'Где нахо́дится ка́сса?'
              ),
              pick('Де́ти … . (uxlayapti)', ['спит', 'спят', 'сплю'], 1, 'де́ти = они́ → спят.'),
              typed('Я (учи́ть) … слова́.', 'учу́', "ч dan keyin -у: учу́. (слова́ — so'zlar)"),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: ish va o'qish",
          minutes: 5,
          core: true,
          data: {
            vocab: true,
            words: [
              word('учи́ться', "o'qimoq (o'quv yurtida)", {
                hint: 'uchitsa',
                example: 'Я учу́сь в шко́ле.',
              }),
              word('ко́лледж', 'kollej', { hint: 'kolledj', example: 'Сестра́ в ко́лледже.' }),
              word('фи́рма', 'firma', { hint: 'firma', example: 'Он рабо́тает в фи́рме.' }),
              word('компа́ния', 'kompaniya', {
                hint: 'kampaniya',
                example: 'Мы рабо́таем в компа́нии.',
              }),
              word('отде́л', "bo'lim", { hint: 'addyel', example: 'Я рабо́таю в отде́ле.' }),
              word('ку́хня', 'oshxona', { hint: 'kuxnya', example: 'По́вар на ку́хне.' }),
              word('зал', 'zal', { hint: 'zal', example: 'Го́сти в за́ле.' }),
              word('ресе́пшен', 'qabulxona', { hint: 'risepshen', example: 'Ле́на на ресе́пшене.' }),
              word('кабине́т', 'kabinet', { hint: 'kabinyet', example: 'Нача́льник в кабине́те.' }),
              word('туале́т', 'hojatxona', { hint: 'tualyet', example: 'Где туале́т?' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '25-epizod: «Где туалет?»',
          minutes: 8,
          core: true,
          body: `10 ta yangi xona ochildi. Avtobus to'la mehmon keldi. Jasur qabulxonada yolg'iz.

**Yordamchi so'zlar** (yodlash shart emas): **у вас** — sizlarda; **кто́-то** — kimdir; **ти́хо** — jim.`,
          data: {
            scenes: [
              {
                title: "1-sahna. Savollar yomg'iri",
                lines: [
                  line(
                    'olga',
                    'Извини́те, где у вас туале́т?',
                    'Kechirasiz, hojatxona qayerda?',
                    'Mehmon ayol'
                  ),
                  line('jasur', 'На пе́рвом этаже́, спра́ва.', "Birinchi qavatda, o'ngda."),
                  line('viktor', 'А где ку́хня?', 'Oshxona qayerda?', 'Mehmon erkak'),
                  line(
                    'jasur',
                    'Ку́хня сле́ва. Там мо́жно гото́вить.',
                    "Oshxona chapda. U yerda ovqat qilsa bo'ladi."
                  ),
                  line('olga', 'А вы здесь у́читесь?', "Siz shu yerda o'qiysizmi?", 'Mehmon ayol'),
                  line(
                    'jasur',
                    'Нет, я не учу́сь. Я рабо́таю здесь, на ресе́пшене.',
                    "Yo'q, o'qimayman. Men shu yerda, qabulxonada ishlayman."
                  ),
                  line(
                    'olga',
                    'А мой сын у́чится в университе́те, в Москве́.',
                    "O'g'lim esa universitetda o'qiydi, Moskvada.",
                    'Mehmon ayol'
                  ),
                ],
              },
              {
                title: '2-sahna. Kabinetdagi sir',
                lines: [
                  line(
                    'viktor',
                    'Извини́те, там кто́-то спит!',
                    'Kechirasiz, u yerda kimdir uxlayapti!',
                    'Mehmon erkak'
                  ),
                  line('jasur', 'Где? В за́ле?', 'Qayerda? Zaldami?'),
                  line('viktor', 'Нет, в кабине́те.', "Yo'q, kabinetda.", 'Mehmon erkak'),
                  line(
                    'jasur',
                    'Ой! Ти́хо, пожа́луйста. Э́то наш нача́льник.',
                    'Voy! Jim, iltimos. Bu bizning boshliq.'
                  ),
                  line('rustam', 'Я не сплю! Я… ду́маю!', "Uxlayotganim yo'q! Men… o'ylayapman!"),
                ],
              },
            ],
            choice: pick(
              "Mehmon hojatxonani so'radi. U ikkinchi qavatda, chapda. Javobingiz?",
              ['На второ́м этаже́, сле́ва.', 'На пе́рвом этаже́, сле́ва.', 'На второ́м этаже́, спра́ва.'],
              0,
              'второ́й — ikkinchi, сле́ва — chapda.'
            ),
            after:
              "Kechqurun hamma joylashdi. Bitta mehmonga joy yetmadi… Rustam aka Jasurga qaradi: «Senda xona bor-ku». Endi Jasurning xonasi — mehmonniki. O'zi-chi, qayerda yashaydi? Bu — keyingi haftaning hikoyasi.",
          },
        },
        {
          type: 'grammar',
          title: '«Учи́ться» va ish joyini aytish',
          minutes: 5,
          body: `**Учи́ться** oxirida **-ся / -сь** bor. U fe'l oxiriga yopishadi:

| Kim | Ruscha | O'zbekcha |
|---|---|---|
| я | учу́**сь** | o'qiyman |
| ты | у́чишь**ся** | o'qiysan |
| он / она́ | у́чит**ся** | o'qiydi |
| мы | у́чим**ся** | o'qiymiz |
| вы | у́чите**сь** | o'qiysiz |
| они́ | у́чат**ся** | o'qishadi |

Unlidan keyin **-сь**, undoshdan keyin **-ся**. «-тся» va «-ться» bir xil o'qiladi: **"tsa"**.

> **Учи́ть** — nimanidir yodlash: «Я учу́ язы́к». **Учи́ться** — qayerdadir o'qish: «Я учу́сь **в ко́лледже**».

**Ish joyini aytish.** Shu haftaning qolipi:

- **в**: в фи́рме, в компа́ни**и**, в отде́ле, в за́ле, в кабине́те, в туале́те;
- **на**: на ку́хне, на ресе́пшене, на скла́де, на заво́де.`,
          data: {
            hide: 'ru',
            words: [
              word('Где вы у́читесь?', "Qayerda o'qiysiz?"),
              word('Я учу́сь в ко́лледже.', "Kollejda o'qiyman."),
              word('Мой брат не у́чится. Он рабо́тает.', "Akam o'qimaydi. U ishlaydi."),
              word('Она́ рабо́тает в компа́нии.', 'U kompaniyada ishlaydi.'),
              word('По́вар на ку́хне.', 'Oshpaz oshxonada.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Kim qayerda ishlaydi?',
          minutes: 4,
          data: {
            questions: [
              pick(
                'По́вар рабо́тает …',
                ['на ку́хне', 'на вокза́ле', 'в ба́нке'],
                0,
                'по́вар — oshpaz, ку́хня — oshxona.'
              ),
              pick(
                'Продаве́ц рабо́тает …',
                ['в поликли́нике', 'в магази́не', 'на заво́де'],
                1,
                'продаве́ц — sotuvchi.'
              ),
              typed('Учи́тель рабо́тает в … . (шко́ла)', 'шко́ле', 'шко́ла: -а → -е.'),
              typed('Он рабо́тает в … . (компа́ния)', 'компа́нии', '-ия → -ии.'),
              typed('Я (учи́ться) … в университе́те.', 'учу́сь', 'unlidan keyin -сь.'),
              pick(
                'Она́ … в ко́лледже.',
                ['у́чит', 'у́чится', 'учу́сь'],
                1,
                "qayerda o'qiydi → у́чится."
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing: xostel sxemasi",
          minutes: 2,
          body: `Lena yangi mehmonlar uchun sxema osdi.

> **ХОСТЕЛ «ЧИНОР»**
>
> **1 этаж.** Ресепшен — вход, справа. Кухня — слева. Туалет — рядом. Комнаты 1–10.
>
> **2 этаж.** Комнаты 11–20. Туалет — справа. Кабинет: начальник.
>
> **На кухне можно готовить. В комнате нельзя!**
>
> Барсик живёт на первом этаже. Он не гость, он коллега.`,
        },
        {
          type: 'quiz',
          title: 'Sxemani tushundingizmi?',
          minutes: 2,
          body: "Siz qabulxonadasiz va mehmonlar so'rayapti. Sxemaga qarab javob bering.",
          data: {
            questions: [
              pick(
                'Где ку́хня?',
                ['На пе́рвом этаже́, сле́ва.', 'На пе́рвом этаже́, спра́ва.', 'На второ́м этаже́.'],
                0,
                'Ку́хня — сле́ва.'
              ),
              pick(
                'Boshliqning xonasi qaysi qavatda?',
                ['birinchi', 'ikkinchi', 'uchinchi'],
                1,
                '2 эта́ж: кабине́т.'
              ),
              pick(
                "Xonada ovqat pishirsa bo'ladimi?",
                ["Yo'q, faqat oshxonada", 'Ha, hamma joyda', 'Ha, faqat xonada'],
                0,
                'На ку́хне мо́жно. В ко́мнате нельзя́!'
              ),
              {
                ...pick(
                  'Bu yozuv nimani bildiradi?',
                  ['ку́хня', 'лифт', 'туале́т'],
                  2,
                  'туале́т — hojatxona.'
                ),
                image: picture('tualet'),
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
              "Men kollejda o'qiyman.",
              'Я учу́сь в ко́лледже.',
              { extra: 'у́чится', also: ['В ко́лледже я учу́сь.'] },
            ],
            [
              "Qayerda o'qiysiz?",
              'Где вы у́читесь?',
              { extra: 'у́чатся', also: ['Вы где у́читесь?'] },
            ],
            [
              'Boshliq kabinetda.',
              'Нача́льник в кабине́те.',
              { extra: 'кабине́т', also: ['В кабине́те нача́льник.'] },
            ],
            [
              'Lena qabulxonada ishlaydi.',
              'Ле́на рабо́тает на ресе́пшене.',
              {
                extra: 'рабо́таю',
                also: ['На ресе́пшене рабо́тает Ле́на.', 'Ле́на на ресе́пшене рабо́тает.'],
              },
            ],
            [
              'Hojatxona birinchi qavatda.',
              'Туале́т на пе́рвом этаже́.',
              { extra: 'пе́рвый', also: ['На пе́рвом этаже́ туале́т.'] },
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
                '"Qayerda ishlaysiz?" deb yozing.',
                ['Где вы рабо́таете?', 'Вы где рабо́таете?'],
                'Где + вы рабо́таете.'
              ),
              pick('«отде́л» — bu…', ["bo'lim", 'zal', 'qavat'], 0, "отде́л — bo'lim."),
              pick('Ле́на … ресе́пшене.', ['в', 'на', '—'], 1, 'на ресе́пшене.'),
              pick(
                'Nimani eshitdingiz?',
                ['Он в за́ле.', 'Он в кабине́те.', 'Он на ку́хне.'],
                1,
                'U kabinetda.',
                'Он в кабине́те.'
              ),
              typed('Нача́льник в … . (кабине́т)', 'кабине́те', 'кабине́т + е.'),
              pick(
                "«у́чится» oxiri qanday o'qiladi?",
                ['"tsya"', '"tsa"', '"sya"'],
                1,
                '-тся = "tsa".'
              ),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv: ish joyim',
          minutes: 5,
          body: "Tekshiring: «в» yoki «на» dan keyin so'z **-е** bilan tugadimi? «До́ма» oldiga hech narsa qo'ymadingizmi?",
          data: {
            copy: [
              phrase('я учу́сь', "men o'qiyman"),
              phrase('она́ у́чится', "u o'qiydi"),
              phrase('на ку́хне', 'oshxonada'),
              phrase('в кабине́те', 'kabinetda'),
              phrase('туале́т', 'hojatxona'),
            ],
            dictation: [
              phrase('Где вы рабо́таете?', 'Qayerda ishlaysiz?'),
              phrase('Мой сын у́чится в шко́ле.', "O'g'lim maktabda o'qiydi."),
              phrase('Туале́т спра́ва.', "Hojatxona o'ngda."),
            ],
            own: {
              task: "4 ta gap yozing: qayerda ishlaysiz yoki o'qiysiz, u qaysi ko'chada, yonida nima bor, u yaqinmi.",
              sample:
                'Я рабо́таю в магази́не. Магази́н нахо́дится на у́лице Навои́. Ря́дом банк и апте́ка. Рабо́та бли́зко, а дом далеко́.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: qayerda ishlashim yoki o'qishimni aytaman; bino ichida xonalarni ko'rsataman; «Где туале́т?» ga javob beraman.

**Ertaga:** yengil kun. Bekatda Anya va Vanya 18-trolleybusni kutyapti, kafe esa…`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-5-shahar-sayri',
      title: "Dam: shahar bo'ylab",
      summary: "Yangi so'z yo'q. Uchta qisqa video, Svetlananing xabari va shahar sayri.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: 1–5-haftalar',
          minutes: 6,
          core: true,
          data: {
            questions: [
              typed('Я … в го́роде. (жить)', 'живу́', 'я живу́.'),
              pick('… кварти́ра (bizning)', ['наш', 'на́ша', 'на́ше'], 1, 'кварти́ра — она́ → на́ша.'),
              pick(
                'Nimani eshitdingiz?',
                ['семна́дцать', 'восемна́дцать', 'девятна́дцать'],
                1,
                "18. Bugun bu son kerak bo'ladi!",
                'восемна́дцать'
              ),
              typed('"Uyda" deb yozing.', 'до́ма', 'до́ма — predlogsiz.'),
              pick(
                'Мой па́па … (haydovchi)',
                ['води́тель', 'учи́тель', 'строи́тель'],
                0,
                'води́тель — haydovchi (2-hafta).'
              ),
              pick('Де́ти … в шко́ле.', ['у́чится', 'у́чатся', 'учу́сь'], 1, 'де́ти = они́ → у́чатся.'),
              typed('Па́спорт на … . (стол)', 'столе́', 'стол + е́.'),
              pick(
                '"Tushunmadim, takrorlang."',
                ['Повтори́те, пожа́луйста.', 'Поня́тно.', 'Извини́те, нет.'],
                0,
                'Повтори́те — takrorlang.'
              ),
            ],
          },
        },
        {
          type: 'video',
          title: 'Kim qayerda yashaydi?',
          minutes: 3,
          url: 'https://www.youtube.com/watch?v=AbVwkRtKfKc',
          sourceName: 'Comprehensible Russian',
          body: `Bir yarim daqiqa, juda sekin. **То́же** — "ham".

**Vazifa.** Kimlar Moskvada yashashini sanang.`,
        },
        {
          type: 'video',
          title: 'Endi savol sizga: «Где ты живёшь?»',
          minutes: 2,
          url: 'https://www.youtube.com/watch?v=vJfzSmy6woQ',
          sourceName: 'Comprehensible Russian',
          body: `Bir daqiqa ham emas. Oxirida sizdan so'rashadi. Videoni to'xtatib, **ovoz chiqarib to'liq gap bilan** javob bering: «Я живу́ в…»`,
        },
        {
          type: 'video',
          title: 'Bekatda: 18-trolleybus qani?',
          minutes: 8,
          core: true,
          url: 'https://www.youtube.com/watch?v=RZIo-TYtBkM',
          sourceName: 'Learn Russian with a Story',
          body: `Anya va Vanya **bekatda** (на остано́вке). Ularga 18-trolleybus kerak, kafe esa 19-uyda. 11 dan 19 gacha hamma sonlar ketma-ket o'tadi.

Hammasini tushunish shart emas. **Nega ular baribir trolleybusga chiqmaydi?** Shuni toping.

Yordamchi so'zlar: **тролле́йбус** — trolleybus; **маршру́т** — yo'nalish; **нам ну́жен** — bizga kerak.`,
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi: Svetlanadan xabar',
          minutes: 3,
          core: true,
          body: "Svetlana Moskvaga yetib bordi va xabar yozdi. O'qing, tinglang, tarjimani faqat tekshirish uchun oching.",
          data: {
            hide: 'uz',
            words: [
              word(
                'Жасу́р, здра́вствуйте! Я до́ма, в Москве́.',
                'Jasur, assalomu alaykum! Men uydaman, Moskvada.',
                { voice: 'sveta' }
              ),
              word(
                'Я живу́ на тре́тьем этаже́. Напро́тив — парк.',
                "Uchinchi qavatda yashayman. Ro'parada — park.",
                { voice: 'sveta' }
              ),
              word(
                'Моя́ рабо́та бли́зко. Я рабо́таю в больни́це.',
                'Ishim yaqin. Kasalxonada ishlayman.',
                { voice: 'sveta' }
              ),
              word(
                'Я по́мню ры́нок. Я о́чень люблю́ самсу́!',
                "Bozor esimda. Somsani juda yaxshi ko'raman!",
                { voice: 'sveta' }
              ),
              word(
                'Сейча́с я хорошо́ зна́ю, где сле́ва, а где спра́ва.',
                "Endi qayer chap, qayer o'ng ekanini yaxshi bilaman.",
                { voice: 'sveta' }
              ),
              word('А как Ба́рсик? Он на рабо́те?', 'Barsik qalay? U ishdami?', { voice: 'sveta' }),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tushundingizmi?',
          minutes: 2,
          body: 'Birinchi ikki savol — videolardan, qolgani Svetlananing xabaridan.',
          data: {
            questions: [
              pick(
                'Birinchi videoda Moskvada kim yashaydi?',
                ["faqat o'zi", 'butun oilasi', 'faqat akasi'],
                1,
                "O'zi, ota-onasi, eri, qizi va akasi: hammasi Moskvada."
              ),
              pick(
                'Nega Anya va Vanya trolleybusga chiqmadi?',
                ['kafe bekatning yonida ekan', 'trolleybus buzilgan', 'kafe yopiq ekan'],
                0,
                'Xuddi Svetlana va xostel kabi: izlagan joyi yonida ekan!'
              ),
              pick(
                'Svetlana nechanchi qavatda yashaydi?',
                ['birinchi', 'ikkinchi', 'uchinchi'],
                2,
                'Я живу́ на тре́тьем этаже́.'
              ),
              pick(
                "U nimani juda yaxshi ko'radi?",
                ['choyni', 'somsani', 'bozorni'],
                1,
                'Я о́чень люблю́ самсу́!'
              ),
              pick(
                'Uning ishi qayerda?',
                ['uzoqda', 'yaqinda', 'uyida'],
                1,
                'бли́зко — yaqin.',
                'Моя́ рабо́та бли́зко. Я рабо́таю в больни́це.'
              ),
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv: Svetlanaga javob',
          minutes: 3,
          data: {
            dictation: [
              phrase('Я живу́ на тре́тьем этаже́.', 'Uchinchi qavatda yashayman.'),
              phrase('Моя́ рабо́та бли́зко.', 'Ishim yaqin.'),
              phrase('Напро́тив — парк.', "Ro'parada — park."),
            ],
            own: {
              task: 'Svetlanaga javob yozing: Barsik qayerda va nima qilyapti, siz qayerdasiz.',
              sample: 'Здра́вствуйте, Светла́на! Ба́рсик на рабо́те, он спит на столе́. Я сейча́с до́ма.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Shahar sayri: 10 ta joy',
          minutes: 3,
          body: `Bugun ko'chaga chiqsangiz, atrofdagi **10 ta joyni** ruscha nomlang. Har biriga bitta gap ayting: «**Апте́ка сле́ва.**» «**Банк напро́тив.**» «**Ры́нок далеко́.**»

Chiqmasangiz, telefonda xaritani oching va uyingiz atrofida shuni qiling.`,
        },
        {
          type: 'exercise',
          title: 'Rolda gapirish: haydovchi va Jasur (ixtiyoriy)',
          body: "4-kunni ochib, 24-epizodda «Rolda gapirish» ni bosing va **Jasur** ni tanlang. Birinchi marta matnga qarab, ikkinchi marta faqat o'zbekchasiga qarab ayting.",
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-5',
      title: '5-nazorat va missiya: manzil va joy',
      summary:
        "15 savolli test. Keyin birinchi marta missiyani o'zingiz tanlaysiz: kundalik hayot yoki ish.",
      items: [
        {
          type: 'quiz',
          title: '5-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Xato qilsangiz, natija tagida qaysi kunni takrorlash kerakligi chiqadi.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              typed('Мы (жить) … в Ташке́нте.', 'живём', 'мы живём (1-kun).'),
              pick('«склад» — bu…', ['ombor', 'zavod', 'qurilish'], 0, 'склад — ombor (1-kun).'),
              pick('Мой брат рабо́тает … стро́йке.', ['в', 'на', '—'], 1, 'на стро́йке (1-kun).'),
              typed('Врач в … . (поликли́ника)', 'поликли́нике', '-а → -е (2-kun).'),
              pick('Она́ живёт в … .', ['Росси́я', 'Росси́и', 'Росси́е'], 1, '-ия → -ии (2-kun).'),
              typed('"Men uydaman." deb yozing.', 'Я до́ма.', 'до́ма — predlogsiz (2-kun).'),
              pick(
                'Nimani eshitdingiz?',
                ['Вокза́л далеко́.', 'Вокза́л ря́дом.', 'Вокза́л сле́ва.'],
                0,
                'далеко́ — uzoq (2-kun).',
                'Вокза́л далеко́.'
              ),
              typed(
                '"Bank qayerda joylashgan?" deb yozing.',
                ['Где нахо́дится банк?', 'Где банк нахо́дится?'],
                'Где нахо́дится…? (3-kun).'
              ),
              pick(
                'Dorixona qayerda?',
                ['chapda', "o'ngda", "ro'parada"],
                1,
                "Банк сле́ва, а апте́ка спра́ва. — Dorixona o'ngda (3-kun).",
                'Банк сле́ва, а апте́ка спра́ва.'
              ),
              pick('Я … ко́фе.', ['любю́', 'люблю́', 'лю́бит'], 1, "я люблю́ — «л» qo'shiladi (3-kun)."),
              pick(
                '«ул. Навои, д. 6, кв. 2» — xonadon raqami?',
                ['6', '2', 'yozilmagan'],
                1,
                'кв. = кварти́ра (4-kun).'
              ),
              pick(
                '"Ikkinchi qavatda"',
                ['второ́й эта́ж', 'на второ́м этаже́', 'в второ́й эта́ж'],
                1,
                'Tayyor ibora: на второ́м этаже́ (4-kun).'
              ),
              typed(
                'Eshiting. Uy raqamini yozing.',
                ['16', 'шестна́дцать'],
                'Дом шестна́дцать (4-kun).',
                'У́лица Навои́, дом шестна́дцать.'
              ),
              pick(
                'Моя́ дочь … в шко́ле.',
                ['у́чит', 'у́чится', 'у́чатся'],
                1,
                'дочь = она́ → у́чится (5-kun).'
              ),
              typed('По́вар на … . (ку́хня)', 'ку́хне', '-я → -е: на ку́хне (5-kun).'),
            ],
          },
        },
        // ---------------------------------------------- Kundalik hayot
        {
          type: 'words',
          title: "Missiya so'zlari: yetkazib berish",
          minutes: 4,
          goal: 'life',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('доста́вка', 'yetkazib berish', { hint: 'dastafka' }),
              word('курье́р', 'kuryer', { hint: 'kuryer' }),
              word('зака́з', 'buyurtma', { hint: 'zakas' }),
              word('двор', 'hovli', { hint: 'dvor', example: 'Я во дворе́. — Hovlidaman.' }),
              word('лифт', 'lift', { hint: 'lift' }),
              word('код', 'kod', { hint: 'kot' }),
              word('домофо́н', 'domofon', { hint: 'damafon' }),
              word('ориенти́р', "mo'ljal", { hint: 'ariyentir' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: "Namuna: kuryer qo'ng'iroq qildi",
          minutes: 4,
          goal: 'life',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Telefonda',
                lines: [
                  line(
                    'viktor',
                    'Алло́! Э́то доста́вка. Како́й у вас а́дрес?',
                    'Allo! Bu yetkazib berish. Manzilingiz qanday?',
                    'Kuryer'
                  ),
                  line(
                    'madina',
                    'Здра́вствуйте! У́лица Навои́, дом пять, кварти́ра оди́ннадцать.',
                    "Assalomu alaykum! Navoiy ko'chasi, 5-uy, 11-xonadon.",
                    'Siz'
                  ),
                  line('viktor', 'Како́й подъе́зд?', "Qaysi pod'ezd?", 'Kuryer'),
                  line(
                    'madina',
                    'Второ́й подъе́зд, тре́тий эта́ж.',
                    "Ikkinchi pod'ezd, uchinchi qavat.",
                    'Siz'
                  ),
                  line('viktor', 'Я во дворе́. Где вход?', 'Hovlidaman. Kirish qayerda?', 'Kuryer'),
                  line(
                    'madina',
                    'Вход сле́ва. Код — два, ноль, семь.',
                    'Kirish chapda. Kod — ikki, nol, yetti.',
                    'Siz'
                  ),
                  line('viktor', 'Поня́тно. А лифт есть?', 'Tushunarli. Lift bormi?', 'Kuryer'),
                  line(
                    'madina',
                    'Есть, но он не рабо́тает. Извини́те!',
                    'Bor, lekin ishlamayapti. Kechirasiz!',
                    'Siz'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Kuryer nima dedi?',
          minutes: 3,
          goal: 'life',
          data: {
            questions: [
              pick(
                'Kuryer: «Я во дворе́». U qayerda?',
                ['hovlida', 'liftda', 'uchinchi qavatda'],
                0,
                'двор — hovli.'
              ),
              pick(
                'Kuryer: «Како́й подъе́зд?» Javob:',
                ['Второ́й.', 'Кварти́ра.', 'До́ма.'],
                0,
                'подъе́зд — он → второ́й.'
              ),
              typed(
                '"5-xonadon" deb yozing.',
                ['кварти́ра пять', 'кварти́ра 5', 'кв. 5'],
                "So'z oldin, raqam keyin."
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Где ваш зака́з?', 'Вот ваш зака́з.', 'Вот ваш а́дрес.'],
                1,
                'Mana buyurtmangiz.',
                'Вот ваш зака́з.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Gapirish: kuryerga yo'l ko'rsataman",
          minutes: 6,
          goal: 'life',
          body: `Kuryer uyingizni topa olmayapti. O'zbekcha rejaga qarab, **o'z uyingiz haqida** ruscha ayting va ovozingizni yozing. Keyin namunani ochib, solishtiring.

**O'zingizni baholang**, har biriga 1 ball: raqamlar tushunarli · tartib to'g'ri · «в / на» dan keyin -е · mo'ljal aytildi · 5 soniyadan uzoq to'xtamadim.`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word('Здра́вствуйте! Где вы сейча́с?', "1. Salom bering, qayerdaligini so'rang", {
                voice: 'madina',
              }),
              word('Мой а́дрес: у́лица Навои́, дом де́сять, кварти́ра три.', "2. Ko'cha, uy, xonadon", {
                voice: 'madina',
              }),
              word('Пе́рвый подъе́зд, второ́й эта́ж.', "3. Pod'ezd va qavat", { voice: 'madina' }),
              word(
                'Ря́дом апте́ка, а напро́тив — шко́ла.',
                "4. Mo'ljal: yonida va ro'parada nima bor",
                { voice: 'madina' }
              ),
              word('Вход сле́ва. Спаси́бо, я до́ма!', '5. Kirish qayerda; uydaligingizni ayting', {
                voice: 'madina',
              }),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: haqiqiy hayotda',
          minutes: 4,
          goal: 'life',
          body: `Bu topshiriq ekrandan tashqarida bajariladi. Bittasini tanlang:

1. Keyingi safar taksi yoki kuryer qo'ng'iroq qilsa, bitta gapni ruscha ayting: «Вход спра́ва» yoki «Я живу́ на второ́м этаже́».
2. Ko'chada yoki do'konda so'rang: «Извини́те, где нахо́дится…?»
3. Do'stingizga ruscha ovozli xabar yuboring: uyingizga qanday topib kelishini tushuntiring.`,
        },
        // ---------------------------------------------- Ish
        {
          type: 'words',
          title: "Missiya so'zlari: ish joyi ichida",
          minutes: 4,
          goal: 'work',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('коридо́р', "yo'lak", { hint: 'karidor', example: 'Туале́т в коридо́ре.' }),
              word('ле́стница', 'zina', { hint: 'lyesnitsa', example: '«т» aytilmaydi' }),
              word('раздева́лка', 'kiyinish xonasi', { hint: 'razdivalka' }),
              word('буфе́т', 'bufet', { hint: 'bufyet', example: 'Мы обе́даем в буфе́те.' }),
              word('бухгалте́рия', 'buxgalteriya', {
                hint: 'bugalteriya',
                example: 'в бухгалте́рии',
              }),
              word('охра́на', "qo'riqchilar, qorovulxona", { hint: 'axrana' }),
              word('парко́вка', 'avtoturargoh', { hint: 'parkofka', example: 'на парко́вке' }),
              word('филиа́л', 'filial', { hint: 'filial', example: 'Наш филиа́л — в Самарка́нде.' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: 'Namuna: yangi hamkasb keldi',
          minutes: 4,
          goal: 'work',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: "Yo'lakda",
                lines: [
                  line(
                    'dima',
                    'Извини́те, у меня́ пе́рвый день. Где нахо́дится склад?',
                    'Kechirasiz, birinchi kunim. Ombor qayerda joylashgan?',
                    'Yangi hamkasb'
                  ),
                  line(
                    'madina',
                    'Склад на пе́рвом этаже́, в коридо́ре спра́ва.',
                    "Ombor birinchi qavatda, yo'lakda o'ngda.",
                    'Siz'
                  ),
                  line('dima', 'А раздева́лка?', 'Kiyinish xonasi-chi?', 'Yangi hamkasb'),
                  line(
                    'madina',
                    'Раздева́лка ря́дом, сле́ва.',
                    'Kiyinish xonasi yonida, chapda.',
                    'Siz'
                  ),
                  line('dima', 'А где бухгалте́рия?', 'Buxgalteriya qayerda?', 'Yangi hamkasb'),
                  line(
                    'madina',
                    'На второ́м этаже́. Ле́стница напро́тив.',
                    "Ikkinchi qavatda. Zina ro'parada.",
                    'Siz'
                  ),
                  line(
                    'dima',
                    'Мо́жно обе́дать в о́фисе?',
                    "Ofisda tushlik qilsa bo'ladimi?",
                    'Yangi hamkasb'
                  ),
                  line(
                    'madina',
                    'Нет, нельзя́. Но у нас есть буфе́т.',
                    "Yo'q, mumkin emas. Lekin bizda bufet bor.",
                    'Siz'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: "Yo'lni ko'rsating",
          minutes: 3,
          goal: 'work',
          data: {
            questions: [
              pick(
                "«Ле́стница напро́тив.» Nima ro'parada?",
                ['zina', 'bufet', 'ombor'],
                0,
                'ле́стница — zina.'
              ),
              pick(
                'Kiyinish xonasi:',
                ['охра́на', 'раздева́лка', 'парко́вка'],
                1,
                'раздева́лка — kiyinish xonasi.'
              ),
              typed('Мы обе́даем в … . (буфе́т)', 'буфе́те', 'буфе́т + е.'),
              pick(
                'Nimani eshitdingiz?',
                ['Она́ в бухгалте́рии.', 'Она́ в коридо́ре.', 'Она́ на парко́вке.'],
                1,
                "U yo'lakda.",
                'Она́ в коридо́ре.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: ish joyimni tanishtiraman',
          minutes: 6,
          goal: 'work',
          body: `Ishga yangi odam keldi. O'zbekcha rejaga qarab, **o'z ish joyingiz haqida** ruscha ayting va ovozingizni yozing. Hozir ishlamasangiz, ishlamoqchi bo'lgan joyingizni tasvirlang. Keyin namunani ochib, solishtiring.

**O'zingizni baholang**, har biriga 1 ball: ish joyi aytildi · 3 ta xona ko'rsatildi · «в / на» dan keyin -е · qoida aytildi · 5 soniyadan uzoq to'xtamadim.`,
          data: {
            hide: 'ru',
            record: true,
            words: [
              word(
                'Здра́вствуйте! Я рабо́таю здесь, в магази́не.',
                '1. Salom bering, qayerda ishlashingizni ayting',
                { voice: 'madina' }
              ),
              word('Ка́сса сле́ва, а склад спра́ва.', "2. Ikkita joy: chapda va o'ngda", {
                voice: 'madina',
              }),
              word('Туале́т на второ́м этаже́.', '3. Bitta joy: qaysi qavatda', { voice: 'madina' }),
              word(
                'Здесь мо́жно обе́дать, а в за́ле нельзя́.',
                '4. Bitta qoida: nima mumkin, nima mumkin emas',
                { voice: 'madina' }
              ),
              word(
                'Нача́льник в кабине́те. Есть вопро́сы?',
                "5. Boshliq qayerda; savoli bormi, so'rang",
                { voice: 'madina' }
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: haqiqiy ishda',
          minutes: 4,
          goal: 'work',
          body: `Bu topshiriq ekrandan tashqarida bajariladi. Bittasini tanlang:

1. Ishda yoki o'qishda uchta joyga ruscha yozuv yopishtiring: «Ка́сса», «Склад», «Ку́хня»…
2. Mijoz yoki hamkasb biror joyni so'rasa, bitta gapni ruscha ayting: «На пе́рвом этаже́, спра́ва».
3. Do'stingizga ruscha ovozli xabar yuboring: qayerda ishlaysiz va u qayerda joylashgan.`,
        },
        {
          type: 'notebook',
          title: 'Yozish: men qayerdaman',
          minutes: 5,
          data: {
            dictation: [
              phrase('Где нахо́дится апте́ка?', 'Dorixona qayerda joylashgan?'),
              phrase('Мы живём в Росси́и.', 'Biz Rossiyada yashaymiz.'),
              phrase('Моя́ дочь у́чится в шко́ле.', "Qizim maktabda o'qiydi."),
            ],
            own: {
              task: "Yangi tanishingizga yozing: qayerda yashaysiz, qayerda ishlaysiz yoki o'qiysiz, uyingiz yonida nima bor. Oxirida undan ham so'rang.",
              sample:
                'Я живу́ в Ташке́нте, на у́лице Навои́. Я рабо́таю в о́фисе. Ря́дом парк и метро́. А где вы живёте?',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Hafta yakuni',
          minutes: 2,
          body: `**Bu hafta siz:**

- birinchi rus kelishigini o'rgandingiz va uni qoidasiz, o'zingiz topdingiz;
- qayerda yashashingiz, ishlashingiz va o'qishingizni aytasiz;
- istalgan joyni so'rab, javobni tushunasiz;
- manzilingizni telefonda ayta olasiz.

**Keyingi hafta:** Jasurning xonasi endi mehmonniki. U ijaraga uy qidiradi, e'londa esa shunday yozilgan: «Комната. Маленькая, но хорошая». Qanchalik kichkina ekan?`,
        },
      ],
    },
  ],
};
