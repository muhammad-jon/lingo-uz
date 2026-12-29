import type { CourseContent } from '../../src/server/content/format';

import { line, pick, word, typed } from './helpers';

// ----------------------------------------------------------------------

const SELF_TEST =
  "O'zbekchasini o'qing → **ovoz chiqarib** ruschasini ayting → keyin javobni ochib, tinglang.";

export const week14: CourseContent['modules'][number] = {
  slug: 'h14-ish-joyi',
  title: '14-hafta. Ish: suhbat, topshiriq va hamkasblar',
  description:
    "55 so'z va ibora: «Я рабо́таю администра́тором», «с кем?», «де́лал» va «сде́лал», ish suhbati. Ikki aka-uka bir kunda ikkita imtihon topshiradi.",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'kim-bolib',
      title: '«Я работаю администратором»',
      summary:
        "Kim bo'lib ishlaysiz va kim bo'lmoqchisiz? Kasb nomini gapga to'g'ri qo'yasiz. Sardor suhbatga tayyorlanyapti.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 13-hafta',
          minutes: 5,
          data: {
            questions: [
              typed('За́втра я … рабо́тать. (быть)', 'бу́ду', 'я бу́ду + -ть.'),
              pick('У меня́ … глаза́.', ['боли́т', 'боля́т'], 1, "глаза́ — ko'plik."),
              typed('вы: … , пожа́луйста! (сказа́ть → ска́жут)', 'скажи́те', 'undosh → -ите.'),
              typed('табле́тки от … (температу́ра)', 'температу́ры', 'от + -ы.'),
              pick(
                'Он … . (U — administrator)',
                ['администра́тор', 'администра́тора'],
                0,
                "Kim? — o'zgarmaydi."
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Я верну́сь за́втра.', 'Я бу́ду за́втра.', 'Я был вчера́.'],
                0,
                'Ertaga qaytaman.',
                'Я верну́сь за́втра.'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '66-epizod: «Я хочу стать мастером»',
          minutes: 8,
          core: true,
          body: `27-may, chorshanba. Jasur hali yotibdi. Telefonda — Qozondan akasi. U galstuk taqqan va terlab ketgan.

**Yordamchi so'zlar** (yodlash shart emas): **ма́стер** — usta, sex boshlig'i; **га́лстук** — galstuk; **перенесли́** — ko'chirishdi; **экза́мен** — imtihon.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Akaning rejasi',
                lines: [
                  line(
                    'viktor',
                    'Брат, приве́т! Я иду́ на собесе́дование.',
                    'Uka, salom! Men ish suhbatiga ketyapman.',
                    'Sardor'
                  ),
                  line('jasur', 'Ты в га́лстуке?! Что случи́лось?', "Galstukdamisan?! Nima bo'ldi?"),
                  line(
                    'viktor',
                    'Я пять лет рабо́таю строи́телем. А тепе́рь есть вака́нсия: ну́жен ма́стер!',
                    "Besh yildan beri quruvchi bo'lib ishlayman. Endi esa bo'sh o'rin bor: usta kerak!",
                    'Sardor'
                  ),
                  line('jasur', 'Ты хо́чешь стать ма́стером?', "Usta bo'lmoqchimisan?"),
                  line(
                    'viktor',
                    'Да! О́пыт есть, резюме́ есть. Образова́ние… то́же есть. То́лько стра́шно.',
                    "Ha! Tajriba bor, rezyume bor. Ma'lumot… u ham bor. Faqat qo'rqinchli.",
                    'Sardor'
                  ),
                ],
              },
              {
                title: '2-sahna. Bir kunda ikki imtihon',
                lines: [
                  line(
                    'jasur',
                    'А я в пя́тницу рабо́таю администра́тором. Оди́н!',
                    "Men esa juma kuni administrator bo'lib ishlayman. Yolg'iz!"
                  ),
                  line(
                    'viktor',
                    'Ты? Администра́тором? Вчера́ ты был стажёром!',
                    'Senmi? Administrator? Kechagina stajyor eding-ku!',
                    'Sardor'
                  ),
                  line('jasur', 'Вчера́ я был… больны́м.', 'Kecha men… bemor edim.'),
                  line(
                    'viktor',
                    'Подожди́, мне звоня́т… Собесе́дование перенесли́. На пя́тницу!',
                    "Kutib tur, qo'ng'iroq qilishyapti… Suhbatni ko'chirishdi. Jumaga!",
                    'Sardor'
                  ),
                  line(
                    'jasur',
                    'На пя́тницу?! У нас экза́мен в оди́н день!',
                    'Jumaga?! Imtihonimiz bir kunda ekan!'
                  ),
                ],
              },
            ],
            choice: pick(
              "Suhbatda so'rashdi: «Кем вы рабо́таете?» Siz haydovchisiz:",
              ['Я рабо́таю води́тель.', 'Я рабо́таю води́телем.', 'Я води́теля.'],
              1,
              'рабо́таю + кем? → води́телем.'
            ),
            after:
              'Sardor galstugini yechdi: «Ещё девять дней я буду строителем». Jasur kalendarga qaradi: 5-iyun, juma. Ikki aka-uka, ikki shahar, bitta qizil doira.',
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: ishga kirish",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('стать', "bo'lmoq (kimdir bo'lib yetishmoq)", {
                hint: 'stat',
                example: 'Я хочу́ стать врачо́м.',
              }),
              word('о́пыт', 'tajriba', { hint: 'opit', example: 'У меня́ есть о́пыт.' }),
              word('образова́ние', "ma'lumot (ta'lim)", {
                hint: 'abrazavaniye',
                example: 'Како́е у вас образова́ние?',
              }),
              word('резюме́', 'rezyume', { hint: 'rizyume', example: 'Вот моё резюме́.' }),
              word('вака́нсия', "bo'sh ish o'rni", {
                hint: 'vakansiya',
                example: 'У вас есть вака́нсия?',
              }),
              word('до́лжность', 'lavozim', { hint: 'doljnast', example: 'Кака́я у вас до́лжность?' }),
              word('обя́занности', 'vazifalar, majburiyatlar', {
                hint: 'abyazannasti',
                example: 'Каки́е у меня́ обя́занности?',
              }),
              word('сотру́дник', 'xodim', { hint: 'satrudnik', example: 'Он наш но́вый сотру́дник.' }),
              word('клие́нт', 'mijoz', { hint: 'kliyent', example: 'Клие́нт ждёт.' }),
              word('зака́з', 'buyurtma', { hint: 'zakas', example: 'Ваш зака́з гото́в.' }),
              word('стажёр', 'stajyor', { hint: 'stajor', example: 'Я пока́ стажёр.' }),
            ],
          },
        },
        {
          type: 'grammar',
          title: "Кем? — kim bo'lib",
          minutes: 7,
          body: `O'zbekchada "administrator **bo'lib** ishlayman". Ruschada "bo'lib" so'zi yo'q, uning o'rnida **qo'shimcha** bor:

| Kim? | Кем? | Oxiri |
|---|---|---|
| администра́тор | администра́тор**ом** | +ом |
| врач | врач**о́м** | +ом |
| води́тель | води́тел**ем** | ь → ем |
| ме́неджер | ме́неджер**ом** | +ом |
| медсестра́ | медсестр**о́й** | а → ой |
| ня́ня | ня́н**ей** | я → ей |

**Qaysi fe'llar bilan?**

- **рабо́тать** кем: Я рабо́таю по́вар**ом**.
- **стать** кем: Я хочу́ стать врач**о́м**.
- **был / бу́ду** кем: Он был стажёр**ом**.

**Diqqat!** «Я — по́вар» (hozir, fe'lsiz) → o'zgarmaydi. Fe'l kelsa — o'zgaradi.

| Fe'lsiz | Fe'l bilan |
|---|---|
| Я води́тель. | Я рабо́таю води́телем. |

> Bu shaklning nomi — **tvoritelniy kelishik**. Ertaga uning ikkinchi vazifasi: "**bilan**".`,
          data: {
            hide: 'ru',
            words: [
              word('Кем вы рабо́таете?', "Kim bo'lib ishlaysiz?"),
              word('Я рабо́таю по́варом.', "Oshpaz bo'lib ishlayman."),
              word('Она́ рабо́тает медсестро́й.', "U hamshira bo'lib ishlaydi."),
              word('Мой брат хо́чет стать врачо́м.', "Ukam shifokor bo'lmoqchi."),
              word('Ра́ньше я был стажёром.', 'Avval men stajyor edim.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Кто yoki кем?',
          minutes: 5,
          data: {
            questions: [
              typed('Я рабо́таю … . (по́вар)', 'по́варом', 'undosh → -ом.'),
              typed('Он рабо́тает … . (учи́тель)', 'учи́телем', '-ь → -ем.'),
              typed('Она́ хо́чет стать … . (медсестра́)', 'медсестро́й', '-а → -ой.'),
              pick('Мой брат — … .', ['инжене́р', 'инжене́ром'], 0, "Fe'l yo'q → o'zgarmaydi."),
              pick('… вы рабо́таете?', ['Кто', 'Кем', 'Кому́'], 1, "kim bo'lib → кем."),
              pick('Де́сять лет наза́д он был … .', ['води́тель', 'води́телем'], 1, 'был + кем.'),
            ],
          },
        },
        {
          type: 'words',
          title: "Talaffuz: urg'usiz -ом, -ем",
          minutes: 4,
          body: `Yozuvda **-ом**, aytilishda deyarli **"-am"**: по́вар**ом** → "povar**am**". **-ем** esa "-im"ga yaqin: учи́тел**ем** → "uchitil**im**".

Urg'u qo'shimchaga tushsa, aniq eshitiladi: врач**о́м** → "vrach**om**".`,
          data: {
            words: [
              word('по́варом', 'oshpaz bo\'lib: "povaram"'),
              word('учи́телем', 'o\'qituvchi bo\'lib: "uchitilim"'),
              word('води́телем', 'haydovchi bo\'lib: "vaditilim"'),
              word('врачо́м', 'shifokor bo\'lib: "vrachom"'),
              word('администра́тором', "administrator bo'lib"),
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
              word('Я рабо́таю администра́тором.', "Administrator bo'lib ishlayman."),
              word('У вас есть вака́нсия?', "Bo'sh ish o'rni bormi?"),
              word('У меня́ есть о́пыт рабо́ты.', 'Ish tajribam bor.'),
              word('Каки́е у меня́ обя́занности?', 'Mening vazifalarim qanday?'),
              word('Я хочу́ стать ме́неджером.', "Menejer bo'lmoqchiman."),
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
              typed('Я рабо́таю … . (води́тель)', 'води́телем', '-ь → -ем.'),
              pick(
                '«до́лжность» — bu…',
                ['lavozim', 'tajriba', 'buyurtma'],
                0,
                'до́лжность — lavozim.'
              ),
              pick('Он хо́чет … по́варом.', ['стать', 'рабо́та', 'есть'], 0, 'стать + кем.'),
              pick(
                'Nimani eshitdingiz?',
                ['Она́ рабо́тает врачо́м.', 'Она́ хоро́ший врач.', 'Она́ была́ у врача́.'],
                0,
                "U shifokor bo'lib ishlaydi.",
                'Она́ рабо́тает врачо́м.'
              ),
              pick('«сотру́дник» — bu…', ['mijoz', 'xodim', 'stajyor'], 1, 'сотру́дник — xodim.'),
              typed('Ра́ньше она́ была́ … . (ня́ня)', 'ня́ней', '-я → -ей.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: kim bo'lib ishlashimni va kim bo'lmoqchi ekanimni aytaman. O'zingiz haqingizda bitta gap ayting: «Я рабо́таю…» yoki «Я хочу́ стать…».

**Ertaga:** Jasur tuzaldi. Katta tozalash: kim kim bilan va… nima bilan? Barsik chelakka tushib ketadi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'kim-bilan',
      title: '«С кем? С чем?» — bilan',
      summary:
        'Kim bilan ishlaysiz, choy nima bilan, xat nima bilan yoziladi? «С» qachon kerak-u, qachon kerak emasligini bilib olasiz.',
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Я рабо́таю … . (администра́тор)', 'администра́тором', 'undosh → -ом.'),
              typed('Она́ рабо́тает … . (медсестра́)', 'медсестро́й', '-а → -ой.'),
              pick('«о́пыт» — bu…', ['tajriba', "ma'lumot", 'rezyume'], 0, 'о́пыт — tajriba.'),
              typed('Да́йте, пожа́луйста, … . (вода́)', 'во́ду', '-а → -у (7-hafta).'),
              pick('Он … стажёр.', ['—', 'рабо́тает'], 0, "«рабо́тает стажёром» bo'lardi."),
              pick(
                'Nimani eshitdingiz?',
                ['Кем вы рабо́таете?', 'Где вы рабо́таете?', 'Когда́ вы рабо́таете?'],
                0,
                "Kim bo'lib ishlaysiz?",
                'Кем вы рабо́таете?'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: jamoa va asboblar",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('с', 'bilan', { hint: 's', example: 'чай с лимо́ном', audio: 'с лимо́ном' }),
              word('кома́нда', 'jamoa', { hint: 'kamanda', example: 'У нас хоро́шая кома́нда.' }),
              word('партнёр', 'sherik, hamkor', { hint: 'partnyor', example: 'Э́то наш партнёр.' }),
              word('нож', 'pichoq', { hint: 'nosh', example: 'Осторо́жно, нож!' }),
              word('ло́жка', 'qoshiq', { hint: 'loshka', example: 'Да́йте, пожа́луйста, ло́жку.' }),
              word('ви́лка', 'sanchqi', { hint: 'vilka', example: 'Ви́лка на столе́.' }),
              word('тря́пка', 'latta', { hint: 'tryapka', example: 'Тря́пка гря́зная.' }),
              word('ведро́', 'chelak', { hint: 'vidro', example: 'Где ведро́?' }),
              word('инструме́нт', 'asbob', { hint: 'instrument', example: 'Возьми́те инструме́нт.' }),
              word('компью́тер', 'kompyuter', {
                hint: 'kampyutir',
                example: 'Компью́тер не рабо́тает.',
              }),
              word('фо́рма', 'ish kiyimi', { hint: 'forma', example: 'Мне нужна́ фо́рма.' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '67-epizod: «Кто с кем?»',
          minutes: 8,
          core: true,
          body: `1-iyun, dushanba. Viktor ko'rikdan o'tkazdi: Jasur sog'! To'rt kundan keyin o'nta mehmon keladi, xostel esa… Rustam aka vazifa taqsimlayapti.

**Yordamchi so'zlar** (yodlash shart emas): **о́кна** — derazalar; **мо́ет пол** — pol yuvyapti; **мо́крый** — ho'l; **без** — …siz.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Vazifalar',
                lines: [
                  line(
                    'rustam',
                    'Кома́нда! Жасу́р рабо́тает с Ле́ной. Ди́ма — со мной.',
                    'Jamoa! Jasur Lena bilan ishlaydi. Dima — men bilan.'
                  ),
                  line(
                    'dima',
                    'С ва́ми?.. А мо́жно с Жасу́ром?',
                    'Siz bilanmi?.. Jasur bilan mumkinmi?'
                  ),
                  line(
                    'rustam',
                    'Нельзя́! С Жасу́ром ты то́лько пьёшь чай.',
                    'Mumkin emas! Jasur bilan sen faqat choy ichasan.'
                  ),
                  line(
                    'lena',
                    'Жасу́р, вот тря́пка и ведро́. О́кна мо́ем тря́пкой, не футбо́лкой!',
                    'Jasur, mana latta va chelak. Derazani latta bilan yuvamiz, futbolka bilan emas!'
                  ),
                  line(
                    'jasur',
                    'Поня́тно. А с кем рабо́тает Ба́рсик?',
                    'Tushunarli. Barsik kim bilan ishlaydi?'
                  ),
                ],
              },
              {
                title: '2-sahna. Barsik va chelak',
                lines: [
                  line('dima', 'Осторо́жно! Кот в ведре́!', 'Ehtiyot! Mushuk chelakda!'),
                  line('lena', 'Он мо́крый! Жасу́р, полоте́нце!', "U ho'l! Jasur, sochiq!"),
                  line(
                    'jasur',
                    'Ба́рсик, стой! Он мо́ет пол… хвосто́м!',
                    "Barsik, to'xta! U polni… dumi bilan yuvyapti!"
                  ),
                  line(
                    'rustam',
                    'Хоро́ший сотру́дник. Рабо́тает без тря́пки!',
                    'Yaxshi xodim. Lattasiz ishlaydi!'
                  ),
                  line(
                    'anna',
                    'Переры́в! Чай с лимо́ном, хлеб с ма́слом!',
                    "Tanaffus! Limonli choy, yog'li non!"
                  ),
                ],
              },
            ],
            choice: pick(
              "Kafedasiz. Limonli choy so'raysiz:",
              ['Чай лимо́н, пожа́луйста.', 'Чай с лимо́ном, пожа́луйста.', 'Чай лимо́ном, пожа́луйста.'],
              1,
              'Ichida / yonida bor → с + -ом.'
            ),
            after:
              "Kechqurun hamma xona yarqirardi. Faqat koridorda g'alati naqsh qoldi: nam panjalar izi oshxonadan to Rustam akaning kreslosigacha.",
          },
        },
        {
          type: 'grammar',
          title: "Ikki xil «bilan»: «с» bor va «с» yo'q",
          minutes: 7,
          body: `O'zbekchada ikkalasi ham "bilan". Ruschada farq bor:

| Ma'no | «С» | Misol |
|---|---|---|
| **birga** (kim bilan) | bor | Я рабо́таю **с** Ди́м**ой**. |
| **ichida, yonida** (nima bilan) | bor | чай **с** лимо́н**ом** |
| **asbob** (nima yordamida) | **yo'q** | мыть тря́пк**ой** |

Sinov savoli: "**yordamida**" desa bo'ladimi? Ha → «с» kerak emas. «Пишу́ ру́чкой» — ruchka yordamida. «Пишу́ с ру́чкой» — ruchka bilan birga o'tirib yozyapman!

**Kishilar:**

| | | | |
|---|---|---|---|
| я | со мной | мы | с на́ми |
| ты | с тобо́й | вы | с ва́ми |
| он | с ним | они́ | с ни́ми |
| она́ | с ней | | |

«**Со** мной» — talaffuz oson bo'lishi uchun «о» qo'shiladi.

**Siz bilgan tayyor iboralar aslida shu shakl:** ка́рт**ой** (karta bilan), **с** днём рожде́ния, **с** удово́льстви**ем**, рейс но́чь**ю**.

> Shoshilmang: qo'shimcha kechagining o'zi. Yangilik — faqat «с».`,
          data: {
            hide: 'ru',
            words: [
              word('Я рабо́таю с бра́том.', 'Ukam bilan ishlayman.'),
              word('Вы пойдёте со мной?', 'Men bilan borasizmi?'),
              word('Ко́фе с молоко́м, пожа́луйста.', 'Sutli qahva, iltimos.'),
              word('Мо́жно писа́ть ру́чкой?', "Ruchka bilan yozsa bo'ladimi?"),
              word('Я хочу́ поговори́ть с ва́ми.', 'Siz bilan gaplashmoqchiman.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Tinglang: kim kim bilan?',
          minutes: 6,
          body: "Har yozuvni ko'pi bilan ikki marta tinglang.",
          data: {
            questions: [
              pick(
                'Lena kim bilan ishlaydi?',
                ['Dima bilan', 'Jasur bilan', 'Rustam aka bilan'],
                1,
                'Ле́на рабо́тает с Жасу́ром.',
                'Ле́на сего́дня рабо́тает с Жасу́ром.'
              ),
              pick(
                'Mijoz qanday choy istaydi?',
                ['Limonli', 'Sutli', 'Shakarli'],
                1,
                'чай с молоко́м.',
                'Мне, пожа́луйста, чай с молоко́м, без са́хара.'
              ),
              pick(
                'U nima bilan yozadi?',
                ['Ruchka bilan', 'Kompyuterda', 'Telefonda'],
                0,
                'ру́чкой → ruchka bilan.',
                'Он всегда́ пи́шет ру́чкой.'
              ),
              pick(
                'Kim keladi?',
                ['Mijoz va uning sherigi', 'Faqat mijoz', 'Mijoz va uning xotini'],
                0,
                'клие́нт с партнёром.',
                'За́втра придёт клие́нт с партнёром.'
              ),
              typed(
                'Ular uchrashuvi soat nechada?',
                ['3', 'три', 'в три', '15:00', '15'],
                'в три часа́.',
                'Встре́ча с дире́ктором — в три часа́.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Talaffuz: «с» keyingi so'zga yopishadi",
          minutes: 3,
          body: '«С» alohida o\'qilmaydi: **с Ди́мой** → bitta so\'zdek. Jarangli undosh oldida u **"z"** ga aylanishi ham mumkin: с бра́том → "zbratam".',
          data: {
            words: [
              word('с ма́мой', 'onam bilan'),
              word('с бра́том', 'ukam bilan: "zbratam"'),
              word('со мной', 'men bilan'),
              word('с на́ми', 'biz bilan'),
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
              word('С кем вы рабо́таете?', 'Kim bilan ishlaysiz?'),
              word('Я живу́ с семьёй.', 'Oilam bilan yashayman.'),
              word('Чай с са́харом и́ли без?', 'Choy shakarlimi yoki shakarsiz?'),
              word('Мо́жно с ва́ми?', "Siz bilan bo'ladimi?"),
              word('У нас хоро́шая кома́нда.', 'Jamoamiz yaxshi.'),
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
              typed('Я рабо́таю с … . (Ди́ма)', 'Ди́мой', '-а → -ой.'),
              pick('Он пи́шет … .', ['ру́чкой', 'с ру́чкой'], 0, "Asbob → «с» yo'q."),
              pick('чай … са́харом', ['с', 'без', 'от'], 0, 'с + са́харом.'),
              pick(
                'Nimani eshitdingiz?',
                ['Пойдём со мной!', 'Пойдём с на́ми!', 'Пойдём с ним!'],
                1,
                'Biz bilan yuring!',
                'Пойдём с на́ми!'
              ),
              pick('«ведро́» — bu…', ['chelak', 'latta', 'pichoq'], 0, 'ведро́ — chelak.'),
              typed('Она́ говори́т с … . (клие́нт)', 'клие́нтом', 'undosh → -ом.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: kim bilan va nima bilan ishlashimni aytaman.

**Ertaga:** Dima ikki soat xona tozaladi. Xona esa hali iflos. Qanday qilib? Javob bitta qo'shimchada!`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'tugatdim-vid',
      title: '«Делал» va «сделал»: jarayon va natija',
      summary:
        "«O'qidim» va «o'qib chiqdim» orasidagi farq ruschada ham bor. Uni o'zingiz topasiz va ishni tugatganingizni aytasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Я живу́ с … . (сестра́)', 'сестро́й', '-а → -ой.'),
              pick('Мы мо́ем пол … .', ['тря́пкой', 'с тря́пкой'], 0, "Asbob → «с» yo'q."),
              typed('Он рабо́тает … . (врач)', 'врачо́м', 'undosh → -ом.'),
              typed('Вчера́ она́ … кни́гу. (чита́ть)', 'чита́ла', 'она́ → -ла (9-hafta).'),
              pick('«фо́рма» — bu…', ['ish kiyimi', 'asbob', 'jamoa'], 0, 'фо́рма — ish kiyimi.'),
              pick(
                'Nimani eshitdingiz?',
                ['Вы пойдёте со мной?', 'Вы пойдёте с ней?', 'Вы пойдёте с ним?'],
                0,
                'Men bilan borasizmi?',
                'Вы пойдёте со мной?'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: "O'zingiz toping: jarayonmi yoki natija?",
          minutes: 5,
          body: `Solishtiring:

- Я **чита́л** кни́гу два часа́. — Kitobni ikki soat **o'qidim**.
- Я **прочита́л** кни́гу! — Kitobni **o'qib chiqdim**!
- Он **де́лал** чай. — U choy **damlayotgan edi**.
- Он **сде́лал** чай. Вот он! — U choy **damladi**. Mana!`,
          data: {
            questions: [
              pick(
                '«Я прочита́л кни́гу» — kitob tugadimi?',
                ['Ha', "Yo'q", "Noma'lum"],
                0,
                'про- natijani bildiradi.'
              ),
              pick(
                '«Я чита́л кни́гу» — kitob tugadimi?',
                ['Ha, aniq', "Noma'lum: faqat jarayon aytilgan"],
                1,
                "Faqat nima bilan band bo'lganingiz ma'lum."
              ),
              pick(
                "O'zbekchadagi qaysi yordamchi so'z «про-, с-» ga o'xshaydi?",
                ["…ib chiqdim, …ib bo'ldim", '…yapman', '…moqchiman'],
                0,
                "o'qib chiqdim = прочита́л."
              ),
              pick(
                '«два часа́» (qancha vaqt) bilan:',
                ['де́лал', 'сде́лал'],
                0,
                'Davomiylik → jarayon.'
              ),
              pick('«Гото́во!» bilan:', ['де́лал', 'сде́лал'], 1, 'Natija bor.'),
            ],
          },
        },
        {
          type: 'grammar',
          title: "Fe'l juftlari: jarayon va natija",
          minutes: 7,
          core: true,
          body: `Rus fe'llari ko'pincha **juft** yuradi:

| Jarayon (nima qilardi?) | Natija (nima qildi?) |
|---|---|
| де́лать | **с**де́лать |
| чита́ть | **про**чита́ть |
| гото́вить | **при**гото́вить |
| писа́ть | **на**писа́ть |
| учи́ть | **вы́**учить |
| чини́ть | **по**чини́ть |
| убира́ть | убра́ть |
| проверя́ть | прове́рить |
| покупа́ть | купи́ть |

Ko'pincha old qo'shimcha qo'shiladi, ba'zan esa so'zning o'zi o'zgaradi. Juftni **birga yodlang**.

**Belgi so'zlar:**

- Jarayon: **до́лго** (uzoq), **два часа́**, **ка́ждый день**, **обы́чно**
- Natija: **уже́** (allaqachon), **наконе́ц** (nihoyat), **гото́во**

**Hali tugamadi:** Я **ещё не** убра́л. — Hali yig'ishtirib **bo'lmadim**.

> «Что ты де́лал?» — "Nima bilan band eding?" «Что ты сде́лал?» — "Natija qani?" Boshliq ikkinchisini so'raydi.`,
          data: {
            hide: 'ru',
            words: [
              word('Я уже́ сде́лал отчёт.', "Hisobotni qilib bo'ldim. (erkak)"),
              word('Я ещё не прочита́л письмо́.', "Xatni hali o'qib chiqmadim. (erkak)"),
              word('Она́ пригото́вила обе́д.', 'U tushlik tayyorladi.'),
              word('Мы убра́ли ко́мнату.', "Biz xonani yig'ishtirdik."),
              word('Он до́лго чини́л кран.', "U jo'mrakni uzoq tuzatdi."),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: tayyor!",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('сде́лать', "qilib bo'lmoq", { hint: 'zdelat', example: 'Я всё сде́лал.' }),
              word('прочита́ть', "o'qib chiqmoq", {
                hint: 'prachitat',
                example: 'Прочита́йте пра́вила.',
              }),
              word('пригото́вить', 'tayyorlamoq (tugatib)', {
                hint: 'prigatovit',
                example: 'Я пригото́вил у́жин.',
              }),
              word('убра́ть', "yig'ishtirib bo'lmoq", {
                hint: 'ubrat',
                example: 'На́до убра́ть ку́хню.',
              }),
              word('прове́рить', 'tekshirmoq', {
                hint: 'pravyerit',
                example: 'Прове́рьте, пожа́луйста.',
              }),
              word('зако́нчить', 'tugatmoq', { hint: 'zakonchit', example: 'Я зако́нчил рабо́ту.' }),
              word('вы́учить', "o'rganib olmoq", {
                hint: 'viuchit',
                example: 'Я вы́учил де́сять слов.',
              }),
              word('почини́ть', 'tuzatmoq', { hint: 'pachinit', example: 'На́до почини́ть кран.' }),
              word('оплати́ть', "to'lamoq", { hint: 'aplatit', example: 'Где мо́жно оплати́ть?' }),
              word('гото́во', 'tayyor', { hint: 'gatova', example: 'Всё гото́во!' }),
              word('ещё не', 'hali … emas', { hint: 'yisho ni', example: 'Ещё не гото́во.' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '68-epizod: «Убирал или убрал?»',
          minutes: 7,
          body: `4-iyun, payshanba. Ertaga guruh keladi. Jasur qo'lida ro'yxat bilan xostelni aylanyapti. Birinchi bekat — Dima.

**Yordamchi so'zlar** (yodlash shart emas): **чини́л** — tuzatayotgan edi; **фонта́н** — favvora; **звать** — chaqirmoq.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Ikki soatlik ish',
                lines: [
                  line('jasur', 'Ди́ма, что ты де́лал у́тром?', 'Dima, ertalab nima qilding?'),
                  line('dima', 'Я убира́л ко́мнату. Два часа́!', "Xona yig'ishtirdim. Ikki soat!"),
                  line(
                    'jasur',
                    'Убира́л и́ли убра́л?',
                    "Yig'ishtirdingmi yoki yig'ishtirib bo'ldingmi?"
                  ),
                  line(
                    'dima',
                    'Ну… убира́л. Ещё не убра́л.',
                    "Xo'sh… yig'ishtirdim. Hali bo'lmadim."
                  ),
                  line('jasur', 'А кран? Ты почини́л кран?', "Jo'mrak-chi? Jo'mrakni tuzatdingmi?"),
                ],
              },
              {
                title: '2-sahna. Favvora',
                lines: [
                  line(
                    'dima',
                    'Я его́ чини́л! До́лго! Тепе́рь у нас есть… фонта́н.',
                    'Tuzatdim uni! Uzoq! Endi bizda… favvora bor.'
                  ),
                  line(
                    'jasur',
                    'Что?! Вода́ на полу́! Кто мо́жет помо́чь?!',
                    'Nima?! Suv polda! Kim yordam bera oladi?!'
                  ),
                  line(
                    'rustam',
                    'Я могу́. Дай инструме́нт. Раз, два… Гото́во.',
                    'Men. Asbobni ber. Bir, ikki… Tayyor.'
                  ),
                  line(
                    'dima',
                    'Как?! Я чини́л три часа́!',
                    'Qanday qilib?! Men uch soat tuzatdim-ku!'
                  ),
                  line(
                    'rustam',
                    'Ты чини́л, а я почини́л. Э́то ра́зные глаго́лы, Ди́ма.',
                    "Sen tuzatayotgan eding, men tuzatdim. Bular har xil fe'l, Dima."
                  ),
                ],
              },
            ],
            choice: pick(
              'Boshliq: «Вы сде́лали отчёт?» Hisobot tayyor:',
              ['Да, я де́лал.', 'Да, я уже́ сде́лал.', 'Да, я бу́ду де́лать.'],
              1,
              'Natija bor → уже́ сде́лал.'
            ),
            after:
              "Yarim tunda Jasur ro'yxatdagi oxirgi qatorni o'chirdi: «Всё готово». Keyin sekin qo'shib qo'ydi: «Кроме меня» — mendan tashqari.",
          },
        },
        {
          type: 'quiz',
          title: 'Jarayon yoki natija?',
          minutes: 5,
          data: {
            questions: [
              pick(
                'Я … кни́гу весь день, но не зако́нчил.',
                ['чита́л', 'прочита́л'],
                0,
                'весь день → jarayon.'
              ),
              pick('Ура́! Я уже́ … все слова́!', ['учи́л', 'вы́учил'], 1, 'уже́ → natija.'),
              pick(
                'Она́ ка́ждый день … обе́д.',
                ['гото́вит', 'пригото́вила'],
                0,
                'ка́ждый день → jarayon.'
              ),
              typed('Мы уже́ … рабо́ту. (зако́нчить)', 'зако́нчили', 'мы → -ли.'),
              typed('Он ещё не … ко́мнату. (убра́ть)', 'убра́л', 'он → -л.'),
              pick(
                'Nima deyishdi?',
                ['Hali tayyor emas', 'Hammasi tayyor', 'Tez orada tayyor'],
                0,
                'Ещё не гото́во.',
                'Извини́те, ещё не гото́во.'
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
              word('Всё гото́во!', 'Hammasi tayyor!'),
              word('Я зако́нчил рабо́ту.', 'Ishni tugatdim. (erkak)'),
              word('Прове́рьте, пожа́луйста, зака́з.', 'Buyurtmani tekshiring, iltimos.'),
              word('Вы уже́ оплати́ли?', "To'lab bo'ldingizmi?"),
              word('Я ещё не сде́лал.', "Hali qilganim yo'q. (erkak)"),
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
              pick('Я … письмо́. Вот оно́!', ['писа́л', 'написа́л'], 1, 'Mana u → natija.'),
              pick('Он два часа́ … у́жин.', ['гото́вил', 'пригото́вил'], 0, 'два часа́ → jarayon.'),
              pick(
                '«прове́рить» — bu…',
                ['tekshirmoq', 'tuzatmoq', "to'lamoq"],
                0,
                'прове́рить — tekshirmoq.'
              ),
              typed('Она́ уже́ … . (сде́лать)', 'сде́лала', 'она́ → -ла.'),
              pick(
                'Nimani eshitdingiz?',
                ['Я почини́л кран.', 'Я чини́л кран.', 'На́до почини́ть кран.'],
                0,
                "Jo'mrakni tuzatdim.",
                'Я почини́л кран.'
              ),
              pick(
                '"Hali o\'qib chiqmadim"',
                ['Я ещё не прочита́л.', 'Я уже́ не чита́л.', 'Я не чита́ю.'],
                0,
                'ещё не + natija.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: ish tugadimi yoki yo'qmi — aniq aytaman.

**Ertaga:** 5-iyun. Eshik ochildi: o'nta odam, o'nta kaska. Va oshxonadan tutun chiqyapti…`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'topshiriq-va-xavfsizlik',
      title: 'Topshiriq va xavfsizlik',
      summary:
        "«Я сде́лаю», «я позвоню́»: va'da berasiz. Ish joyidagi belgilarni o'qiysiz va smena hisobotini yozasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('Я уже́ … отчёт.', ['де́лал', 'сде́лал'], 1, 'уже́ → natija.'),
              typed('Она́ ещё не … . (зако́нчить)', 'зако́нчила', 'она́ → -ла.'),
              typed('Я говорю́ с … . (клие́нт)', 'клие́нтом', 'с + -ом.'),
              typed('вы: Не … ! (кури́ть)', 'кури́те', 'не + buyruq.'),
              pick(
                '«оплати́ть» — bu…',
                ["to'lamoq", 'tekshirmoq', 'tugatmoq'],
                0,
                "оплати́ть — to'lamoq."
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Всё гото́во.', 'Ещё не гото́во.', 'Уже́ гото́во?'],
                0,
                'Hammasi tayyor.',
                'Всё гото́во.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: topshiriq va xavfsizlik",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('Я сде́лаю.', 'Qilaman (va tugataman).', {
                hint: 'ya zdelayu',
                example: 'Я сде́лаю э́то сего́дня.',
              }),
              word('Я позвоню́.', "Qo'ng'iroq qilaman.", {
                hint: 'ya pazvanyu',
                example: 'Я позвоню́ вам за́втра.',
              }),
              word('Я приду́.', 'Kelaman.', { hint: 'ya pridu', example: 'Я приду́ в де́вять.' }),
              word('опа́сно', 'xavfli', { hint: 'apasna', example: 'Здесь опа́сно!' }),
              word('ка́ска', 'kaska', { hint: 'kaska', example: 'Наде́ньте ка́ску. (kiying)' }),
              word('перча́тки', "qo'lqop", { hint: 'pirchatki', example: 'Перча́тки обяза́тельны.' }),
              word('Не тро́гать!', 'Tegilmasin!', {
                hint: 'ni trogat',
                example: 'Не тро́гать! Опа́сно!',
              }),
              word('ого́нь', 'olov', { hint: 'agon', example: 'Осторо́жно, ого́нь!' }),
              word('пра́вила', 'qoidalar', {
                hint: 'pravila',
                example: 'пра́вила безопа́сности — xavfsizlik qoidalari',
              }),
              word('отве́тственный', "mas'ul", {
                hint: 'atvyetstvinniy',
                example: 'Кто отве́тственный?',
              }),
              word('зада́ча', 'vazifa, topshiriq', {
                hint: 'zadacha',
                example: 'У меня́ но́вая зада́ча.',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '69-epizod: «Кто ответственный?»',
          minutes: 8,
          core: true,
          body: `5-iyun, juma, soat 14:00. Jasur qabul stolida — bir o'zi. Avtobus to'xtadi. O'nta muhandis, o'nta kaska. Oldinda — Sergey Petrovich.

**Yordamchi so'zlar** (yodlash shart emas): **дым** — tutun; **сковорода́** — tova; **вы́ключи** — o'chir; **гости́ница** — mehmonxona.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Guruh',
                lines: [
                  line(
                    'viktor',
                    'Здра́вствуйте! Серге́й Петро́вич. Нас де́сять челове́к. Кто здесь отве́тственный?',
                    "Assalomu alaykum! Sergey Petrovich. Biz o'n kishimiz. Bu yerda mas'ul kim?",
                    'Sergey Petrovich'
                  ),
                  line(
                    'jasur',
                    'Я. Жасу́р. Я рабо́таю администра́тором.',
                    "Men. Jasur. Administrator bo'lib ishlayman."
                  ),
                  line(
                    'viktor',
                    'А! Вы — го́лос по телефо́ну! А почему́ здесь дым?',
                    'A! Telefondagi ovoz — siz ekansiz-da! Nega bu yerda tutun?',
                    'Sergey Petrovich'
                  ),
                  line('jasur', 'Дым?.. Оди́н моме́нт! Ди́ма!!!', 'Tutun?.. Bir lahza! Dima!!!'),
                ],
              },
              {
                title: '2-sahna. Oshxona',
                lines: [
                  line(
                    'dima',
                    'Я гото́вил сюрпри́з! Плов для гру́ппы!',
                    'Men syurpriz tayyorlayotgan edim! Guruhga osh!'
                  ),
                  line(
                    'jasur',
                    'Не тро́гай сковороду́! Опа́сно! Вы́ключи газ!',
                    "Tovaga tegma! Xavfli! Gazni o'chir!"
                  ),
                  line(
                    'dima',
                    'Вы́ключил! Огня́ нет. Пло́ва… то́же нет.',
                    "O'chirdim! Olov yo'q. Osh… u ham yo'q."
                  ),
                  line(
                    'viktor',
                    'Вы хорошо́ рабо́таете, Жасу́р. Споко́йно. А у нас есть ка́ски!',
                    'Yaxshi ishlaysiz, Jasur. Xotirjam. Bizda esa kaskalar bor!',
                    'Sergey Petrovich'
                  ),
                  line(
                    'jasur',
                    'Спаси́бо. Ключи́ — вот. А у́жин бу́дет в семь. Я сам всё прове́рю!',
                    "Rahmat. Mana kalitlar. Kechki ovqat yettida. Hammasini o'zim tekshiraman!"
                  ),
                ],
              },
            ],
            choice: pick(
              "Boshliq ertaga hisobot so'radi. Va'da berasiz:",
              ['Я де́лал отчёт.', 'Хорошо́, я сде́лаю за́втра.', 'Я сде́лал за́втра.'],
              1,
              'Bir marta, natija bilan, kelajakda → сде́лаю.'
            ),
            after:
              "Muhandislar oshxonani o'n daqiqada tekshirib, bitta varaq osib ketishdi: «Правила для Димы. 1. Не трогать. 2. Смотри пункт 1».",
          },
        },
        {
          type: 'grammar',
          title: "Сде́лаю, позвоню́: va'da zamoni",
          minutes: 5,
          body: `O'tgan hafta: **бу́ду де́лать** — jarayon. Natija fe'llarida «бу́ду» **yo'q**, oddiy qo'shimchaning o'zi kelajakni bildiradi:

| Jarayon | Natija (tugataman) |
|---|---|
| я **бу́ду де́лать** | я **сде́лаю** |
| я **бу́ду звони́ть** | я **позвоню́** |
| я **бу́ду писа́ть** | я **напишу́** |
| я **бу́ду проверя́ть** | я **прове́рю** |

Qo'shimchalar tanish: сде́ла**ю**, сде́ла**ешь**, сде́ла**ет**, сде́ла**ем**, сде́ла**ете**, сде́ла**ют**.

«Прийти́»: я прид**у́**, ты прид**ёшь**, он прид**ёт**, мы прид**ём**, они́ прид**у́т**.

- За́втра я **бу́ду рабо́тать** весь день. — ish jarayoni
- За́втра я **сде́лаю** отчёт. — tayyor bo'ladi

> ❌ «Я бу́ду сде́лать» — bunday shakl yo'q! Boshliqqa va'da berayotganda ko'pincha natija kerak: «**Сде́лаю!**»`,
          data: {
            hide: 'ru',
            words: [
              word('Я сде́лаю э́то сего́дня.', 'Buni bugun qilaman.'),
              word('Он придёт в де́вять.', "U to'qqizda keladi."),
              word('Мы вам позвони́м.', "Sizga qo'ng'iroq qilamiz."),
              word('Я прове́рю и напишу́ вам.', 'Tekshirib, sizga yozaman.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing va yozing: qoidalar va smena hisoboti",
          minutes: 11,
          body: `**1. Belgilar.** Har birini o'qing: nima qilish mumkin emas yoki shart?

> ОПАСНО! ВЫСОКОЕ НАПРЯЖЕНИЕ
>
> НЕ ТРОГАТЬ!
>
> ВХОД ТОЛЬКО В КАСКЕ
>
> НЕ КУРИТЬ
>
> ОСТОРОЖНО, МОКРЫЙ ПОЛ
>
> ВЫХОД ПРИ ПОЖАРЕ

*(напряже́ние — kuchlanish, tok; пожа́р — yong'in. O'zbekistonda yong'in xizmati: 101)*

**Diqqat:** belgilarda buyruq o'rniga «**-ть**» turadi: «Не кури́**ть**» = «Не кури́те».

**2. Smena boshidagi yo'riqnoma.**

> **Правила для сотрудников**
>
> 1. Приходите за 10 минут до смены.
> 2. Работайте в форме и в перчатках.
> 3. Проверьте воду, свет и газ.
> 4. Есть проблема? Позвоните ответственному.
> 5. После смены напишите отчёт.

**Savollar:** 1) Qachon kelish kerak? 2) Nimani tekshirish kerak? 3) Muammo bo'lsa, kimga qo'ng'iroq qilinadi?

**Javoblar:** 1) Smenadan 10 daqiqa oldin. 2) Suv, chiroq va gaz. 3) Mas'ulga.

**3. Namuna: Jasurning hisoboti.**

> **Отчёт. 5 июня, пятница. Администратор: Жасур**
>
> Приехала группа: 10 человек. Я проверил документы и дал ключи.
>
> В 14:10 на кухне был дым. Я выключил газ. Все здоровы.
>
> Ужин приготовили в 19:00. Кухню убрали.
>
> Ещё не сделали: кран на втором этаже. Завтра позвоню мастеру.

**4. O'zingiz yozing (6 daqiqa).** O'z ishingiz yoki uy ishlaringiz haqida 5 qator: sana → nima **qildingiz** (уже́) → qanday muammo bo'ldi → nima **hali qilinmadi** (ещё не) → ertaga nima **qilasiz** (сде́лаю…).

**Tekshiring:** natija fe'llarini ishlatdingizmi: сде́лал, прове́рил, убра́л? «Бу́ду сде́лать» yozib qo'ymadingizmi?`,
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 4,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Я позвоню́ вам за́втра.', "Ertaga sizga qo'ng'iroq qilaman."),
              word('Не тро́гайте, э́то опа́сно!', 'Tegmang, bu xavfli!'),
              word('Кто здесь отве́тственный?', "Bu yerda kim mas'ul?"),
              word('Кака́я у меня́ зада́ча?', 'Mening vazifam nima?'),
              word('Мне нужны́ перча́тки.', "Menga qo'lqop kerak."),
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
                "За́втра я … отчёт. (tayyor bo'ladi)",
                ['сде́лаю', 'бу́ду сде́лать', 'сде́лал'],
                0,
                'Natija + kelajak → сде́лаю.'
              ),
              typed('Он … в де́сять. (прийти́)', 'придёт', 'он придёт.'),
              pick(
                '«НЕ ТРОГАТЬ» — bu…',
                ['Tegilmasin', 'Kirilmasin', 'Chekilmasin'],
                0,
                'тро́гать — tegmoq.'
              ),
              pick('«ка́ска» — bu…', ['kaska', "qo'lqop", 'olov'], 0, 'ка́ска — kaska.'),
              pick(
                'Nimani eshitdingiz?',
                ['Я вам позвоню́.', 'Я вам напишу́.', 'Я вам звони́л.'],
                0,
                "Sizga qo'ng'iroq qilaman.",
                'Я вам позвоню́.'
              ),
              pick(
                '«отве́тственный» — bu…',
                ["mas'ul", 'mijoz', 'ehtiyotkor'],
                0,
                "отве́тственный — mas'ul."
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: va'da beraman, xavfsizlik belgilarini o'qiyman, smena hisobotini yozaman.

**Ertaga:** o'sha kuni, soat 17:00. Qozonda Sardorni suhbatga chaqirishdi. Ekranda esa… xostelning devori?!`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'ish-suhbati',
      title: "Ish suhbati: o'zim haqimda",
      summary:
        "«Расскажи́те о себе́»: suhbatning besh savoliga tayyor javobingiz bo'ladi. Sardor va Jasurning imtihoni kutilmaganda birlashadi.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick(
                'Я … вам за́втра.',
                ['позвоню́', 'бу́ду позвони́ть', 'позвони́л'],
                0,
                'Natija + kelajak.'
              ),
              typed('Мы … в семь. (прийти́)', 'придём', 'мы придём.'),
              typed('Я пять лет рабо́таю … . (строи́тель)', 'строи́телем', '-ь → -ем.'),
              pick('Он … не зако́нчил.', ['уже́', 'ещё'], 1, 'ещё не — hali … emas.'),
              pick('«зада́ча» — bu…', ['vazifa', 'qoida', 'lavozim'], 0, 'зада́ча — vazifa.'),
              pick(
                'Nimani eshitdingiz?',
                ['Я приду́ в де́вять.', 'Я пришёл в де́вять.', 'Он придёт в де́вять.'],
                0,
                "To'qqizda kelaman.",
                'Я приду́ в де́вять.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: suhbat",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('уме́ть', "bilmoq, qo'lidan kelmoq", {
                hint: 'umet',
                example: 'Я уме́ю гото́вить.',
              }),
              word('рассказа́ть', 'aytib bermoq', {
                hint: 'raskazat',
                example: 'Я хочу́ рассказа́ть о рабо́те.',
              }),
              word('о себе́', "o'zi haqida", { hint: 'a sibye', example: 'Расскажи́те о себе́.' }),
              word('гото́в', 'tayyor (erkak); ayol: гото́ва', {
                hint: 'gatof',
                example: 'Я гото́в рабо́тать.',
              }),
              word('аккура́тный', 'tartibli, ozoda', {
                hint: 'akuratniy',
                example: 'Он о́чень аккура́тный.',
              }),
              word('внима́тельный', "e'tiborli", {
                hint: 'vnimatilniy',
                example: 'Она́ внима́тельная.',
              }),
              word('усло́вия', 'shart-sharoit', {
                hint: 'usloviya',
                example: 'Каки́е у вас усло́вия?',
              }),
              word('оформле́ние', 'rasmiylashtirish', {
                hint: 'afarmleniye',
                example: 'официа́льное оформле́ние',
              }),
              word('испыта́тельный срок', 'sinov muddati', {
                hint: 'ispitatilniy srok',
                example: 'Испыта́тельный срок — три ме́сяца.',
              }),
              word('собесе́дование', 'ish suhbati', {
                hint: 'sabisyedavaniye',
                example: 'У меня́ за́втра собесе́дование.',
              }),
              word('успе́х', 'muvaffaqiyat', { hint: 'uspyex', example: 'Жела́ю успе́ха!' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '70-epizod: «Мой брат»',
          minutes: 8,
          core: true,
          body: `5-iyun, soat 17:00 (Qozonda 15:00). Bitta qo'ng'iroq, ikki shahar. Qozondagi ofisda — Sardor va kadrlar bo'limidan Marina. Direktor esa safarda, u ekran orqali qatnashyapti.

**Yordamchi so'zlar** (yodlash shart emas): **сла́бая сторона́** — kuchsiz tomon; **экра́н** — ekran; **дире́ктор** — direktor; **похо́ж** — o'xshaydi.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Qozon, ofis',
                lines: [
                  line(
                    'olga',
                    'Расскажи́те, пожа́луйста, о себе́.',
                    "O'zingiz haqingizda gapirib bering, iltimos.",
                    'Marina'
                  ),
                  line(
                    'viktor',
                    'Меня́ зову́т Сардо́р. Мне два́дцать семь лет. Я пять лет рабо́таю строи́телем.',
                    "Ismim Sardor. Yigirma yetti yoshdaman. Besh yildan beri quruvchi bo'lib ishlayman.",
                    'Sardor'
                  ),
                  line('olga', 'Что вы уме́ете?', "Qo'lingizdan nima keladi?", 'Marina'),
                  line(
                    'viktor',
                    'Я уме́ю рабо́тать с людьми́. Я аккура́тный и внима́тельный.',
                    "Odamlar bilan ishlay olaman. Tartibli va e'tiborliman.",
                    'Sardor'
                  ),
                  line(
                    'olga',
                    'Хорошо́. Наш дире́ктор сейча́с в Ташке́нте. Он вас слу́шает.',
                    'Yaxshi. Direktorimiz hozir Toshkentda. U sizni eshityapti.',
                    'Marina'
                  ),
                ],
              },
              {
                title: '2-sahna. Toshkent, «Chinor»',
                lines: [
                  line(
                    'jasur',
                    'Серге́й Петро́вич, ваш чай с лимо́ном. Ой! Сардо́р?!',
                    'Sergey Petrovich, limonli choyingiz. Voy! Sardor?!'
                  ),
                  line('viktor', 'Вы его́ зна́ете?', 'Uni taniysizmi?', 'Sergey Petrovich'),
                  line(
                    'jasur',
                    'Э́то мой брат! Он… Он о́чень хоро́ший строи́тель. И пло́хо поёт.',
                    "Bu mening akam! U… U juda yaxshi quruvchi. Va yomon qo'shiq aytadi."
                  ),
                  line(
                    'viktor',
                    'Брат? Тогда́ всё поня́тно. Вы о́ба рабо́таете споко́йно.',
                    'Akangizmi? Unda hammasi tushunarli. Ikkalangiz ham xotirjam ishlaysiz.',
                    'Sergey Petrovich'
                  ),
                  line(
                    'viktor',
                    'Мари́на, он нам подхо́дит. Испыта́тельный срок — три ме́сяца.',
                    "Marina, u bizga to'g'ri keladi. Sinov muddati — uch oy.",
                    'Sergey Petrovich'
                  ),
                  line('jasur', 'Ура́!.. Ой, извини́те. Чай?', 'Ura!.. Voy, kechirasiz. Choy?'),
                ],
              },
            ],
            choice: pick(
              "Suhbatda: «У вас есть о́пыт?» Tajribangiz yo'q. Eng yaxshi javob:",
              ['Нет.', 'О́пыта пока́ нет, но я бы́стро учу́сь и гото́в рабо́тать.', 'Не зна́ю.'],
              1,
              "Rost gap + tayyorlik. Yo'q tajribani o'ylab topmang."
            ),
            after:
              "Rustam aka eshik oldida hammasini eshitib turgan ekan. U Jasurga yangi nishon uzatdi. Ustida bitta so'z: «Администратор». Eski nishonni — «Стажёр» — Barsikning bo'yniga taqishdi.",
          },
        },
        {
          type: 'grammar',
          title: 'Уме́ть, мочь, знать: uch xil "bilaman"',
          minutes: 6,
          body: `| Fe'l | Ma'no | Misol |
|---|---|---|
| **знать** | ma'lumotni bilaman | Я зна́ю а́дрес. |
| **уме́ть** + -ть | qo'limdan keladi, o'rganganman | Я уме́ю гото́вить. |
| **мочь** + -ть | hozir imkonim bor | Я могу́ прийти́ за́втра. |

- Я **уме́ю** пла́вать, но сего́дня **не могу́**: боли́т рука́. *(пла́вать — suzmoq)*

**Уме́ть:** я уме́ю, ты уме́ешь, он уме́ет, мы уме́ем, вы уме́ете, они́ уме́ют.

**Гото́в** — qisqa sifat, jinsga qarab: он гото́в, она́ гото́в**а**, они́ гото́в**ы**.

**Suhbatning besh savoli:**

| Savol | Javob boshlanishi |
|---|---|
| Расскажи́те о себе́. | Меня́ зову́т… Мне … лет. Я из… |
| Кем вы рабо́тали? | Я рабо́тал(а) … ом / ой. |
| Что вы уме́ете? | Я уме́ю… |
| Почему́ вы хоти́те рабо́тать у нас? | Потому́ что… |
| Каки́е у вас вопро́сы? | Кака́я зарпла́та? Како́й гра́фик? |

> Oxirgi savolga hech qachon "Нет вопро́сов" demang. Oylik, jadval va rasmiylashtirishni so'rash — odatiy hol.`,
          data: {
            hide: 'ru',
            words: [
              word('Я уме́ю рабо́тать с компью́тером.', 'Kompyuterda ishlashni bilaman.'),
              word('Я гото́в нача́ть в понеде́льник.', 'Dushanbadan boshlashga tayyorman. (erkak)'),
              word('Каки́е у вас усло́вия рабо́ты?', 'Ish sharoitingiz qanday?'),
              word('Испыта́тельный срок опла́чивается?', "Sinov muddatiga haq to'lanadimi?"),
            ],
          },
        },
        {
          type: 'exercise',
          title: "Gapiring: o'zim haqimda 10 gap",
          minutes: 10,
          body: `**1. O'n gap.** Bo'sh joyni to'ldiring va ovoz chiqarib ayting. **Faqat rost** ma'lumot:

1. Здра́вствуйте! Меня́ зову́т … .
2. Мне … лет.
3. Я из … . Сейча́с живу́ в … .
4. У меня́ есть … . (oila)
5. Ра́ньше я рабо́тал(а) … . (кем?)
6. У меня́ есть о́пыт: … го́да / лет.
7. Я уме́ю … и … .
8. Я говорю́ по-узбе́кски и немно́го по-ру́сски.
9. Я аккура́тный (аккура́тная) и … .
10. Я гото́в (гото́ва) рабо́тать … .

**2. Suhbat.** Savollarni birov o'qib bersin yoki telefonga yozib qo'ying. Har javob — kamida ikki gap:

- «Кем вы рабо́тали?»
- «Что вы уме́ете?»
- «Почему́ вы хоти́те рабо́тать у нас?»
- «Когда́ вы мо́жете нача́ть?»
- «Каки́е у вас вопро́сы?» — siz ikkita savol bering.

**3. Ovozga yozing** (1 daqiqa). 1-hafta oxiridagi yozuvingiz bo'lsa, solishtiring. Farqni o'zingiz eshitasiz!

**Tekshiring:** «рабо́тал» dan keyin -ом / -ой bormi? Yosh bilan «лет / го́да» to'g'rimi? Qog'ozga qaramay ayta oldingizmi?`,
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 4,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Расскажи́те о себе́.', "O'zingiz haqingizda gapirib bering."),
              word('Я уме́ю гото́вить.', 'Ovqat pishirishni bilaman.'),
              word('У меня́ за́втра собесе́дование.', 'Ertaga ish suhbatim bor.'),
              word('Како́й у вас гра́фик?', 'Ish jadvalingiz qanday?'),
              word('Жела́ю успе́ха!', 'Muvaffaqiyat tilayman!'),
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
                "Я … гото́вить плов. (o'rganganman)",
                ['уме́ю', 'зна́ю', 'могу́'],
                0,
                "Ko'nikma → уме́ть."
              ),
              pick(
                'Я не … прийти́ сего́дня: я на рабо́те.',
                ['уме́ю', 'могу́', 'зна́ю'],
                1,
                "Imkon yo'q → не могу́."
              ),
              typed('Она́ … рабо́тать. (гото́в)', 'гото́ва', 'она́ → -а.'),
              pick(
                '«испыта́тельный срок» — bu…',
                ['sinov muddati', 'ish jadvali', 'shartnoma'],
                0,
                'Sinov muddati.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Расскажи́те о себе́.', 'Расскажи́те о рабо́те.', 'Расскажи́те о семье́.'],
                0,
                "O'zingiz haqingizda.",
                'Расскажи́те о себе́.'
              ),
              pick(
                '«внима́тельный» — bu…',
                ["e'tiborli", 'tartibli', 'tayyor'],
                0,
                "внима́тельный — e'tiborli."
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: o'zim haqimda 10 gap aytaman va suhbatning besh savoliga javob beraman.

**Ertaga:** dam. Anya ish suhbatida, Barsik esa… o'z rezyumesi bilan.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-14-ish-hayoti',
      title: 'Dam: ish hayoti',
      summary:
        "Yangi so'z yo'q. O'n beshta kasb o'yini, Anyaning ish suhbati va mushukning rezyumesi.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: 1–14-haftalar',
          minutes: 5,
          core: true,
          data: {
            questions: [
              typed('Моя́ сестра́ рабо́тает … . (учи́тель)', 'учи́телем', '-ь → -ем.'),
              pick('Я … у́жин. Вот он!', ['гото́вил', 'пригото́вил'], 1, 'Mana u → natija.'),
              typed('ко́фе с … (молоко́)', 'молоко́м', '-о → -ом.'),
              pick(
                'За́втра я … вам.',
                ['позвоню́', 'бу́ду позвони́ть'],
                0,
                "Natija fe'li + «бу́ду» bo'lmaydi."
              ),
              typed('… нра́вится рабо́та. (я)', 'мне', 'я → мне.'),
              pick('У меня́ нет … .', ['о́пыт', 'о́пыта'], 1, 'нет + -а.'),
              pick(
                'Nimani eshitdingiz?',
                ['С кем вы рабо́таете?', 'Кем вы рабо́таете?', 'Где вы рабо́таете?'],
                0,
                'Kim BILAN ishlaysiz?',
                'С кем вы рабо́таете?'
              ),
            ],
          },
        },
        {
          type: 'video',
          title: "O'yin: bu qaysi kasb?",
          minutes: 7,
          core: true,
          url: 'https://www.youtube.com/watch?v=_0j-C0PWB6M',
          sourceName: 'Learn Russian with Anya and Ivan',
          body: `Anya kasbni tasvirlaydi, Ivan topadi. **Siz undan oldin toping!** Har savoldan keyin videoni to'xtatib, javobni ayting.

Yordamchi so'zlar: **худо́жник** — rassom; **писа́тель** — yozuvchi; **продаве́ц** — sotuvchi; **раке́та** — raketa.

**Vazifa.** 15 tadan nechtasini Ivandan oldin topdingiz? Ivanning eng yoqtirgan kasbi qaysi va nega?

Javob: по́вар — chunki u mazali sho'rvani yaxshi ko'radi. Endi o'zingiz ayting: «Я хочу́ стать…»`,
        },
        {
          type: 'video',
          title: 'Anyaning ish suhbati',
          minutes: 7,
          url: 'https://www.youtube.com/watch?v=X28RwR_V7CQ',
          sourceName: 'Hey.russian',
          body: `Uch daqiqalik haqiqiy suhbat: sayyohlik markazi, menejer Yelena Petrovna va Anya. Kechagi savollarni eshitasiz. Ikki marta ko'ring.

Yordamchi so'zlar: **специа́льность** — mutaxassislik; **перево́дчик** — tarjimon; **тури́ст** — sayyoh; **экску́рсия** — ekskursiya.

**Vazifa.** Anyaning tajribasi bormi? U qachon ish boshlaydi?

Javob: tajribasi yo'q, lekin tez o'rganadi: «Нет. Но я бы́стро учу́сь». Dushanba kuni boshlaydi — sinov muddati bilan.`,
        },
        {
          type: 'words',
          title: "Ikkinchi to'lqin: 7-hafta",
          minutes: 6,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Что вы хоти́те?', 'Nima xohlaysiz?'),
              word('Да́йте, пожа́луйста, во́ду.', 'Suv bering, iltimos.'),
              word('Ско́лько сто́ит ку́рица?', 'Tovuq qancha turadi?'),
              word('Э́то до́рого. Ски́дка есть?', 'Bu qimmat. Chegirma bormi?'),
              word('Мо́жно ка́ртой?', "Karta bilan bo'ladimi?"),
              word('Я не ем мя́со.', "Men go'sht yemayman."),
              word('Э́то всё, спаси́бо.', 'Shu xolos, rahmat.'),
            ],
          },
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi: Barsikning rezyumesi',
          minutes: 5,
          core: true,
          body: "Dima zerikib, Barsikka rezyume yozdi va e'lonlar taxtasiga osib qo'ydi. O'qing, tinglang, keyin tarjimani oching.",
          data: {
            hide: 'uz',
            words: [
              word(
                'Меня́ зову́т Ба́рсик. Мне четы́ре го́да. Я рабо́таю стажёром.',
                "Ismim Barsik. To'rt yoshdaman. Stajyor bo'lib ishlayman."
              ),
              word(
                'О́пыт: я два го́да живу́ в хо́стеле с людьми́. Лю́ди — хоро́шие сотру́дники.',
                'Tajriba: ikki yildan beri xostelda odamlar bilan yashayman. Odamlar — yaxshi xodimlar.'
              ),
              word(
                'Я уме́ю мыть пол хвосто́м и открыва́ть холоди́льник но́чью.',
                'Polni dumim bilan yuvishni va kechasi muzlatkich ochishni bilaman.'
              ),
              word(
                'Вчера́ я пойма́л мышь. Уже́ съел. Отчёт не написа́л.',
                "Kecha sichqon tutdim. Yeb ham bo'ldim. Hisobot yozmadim."
              ),
              word(
                'Мои́ усло́вия: ры́ба с молоко́м и де́сять часо́в сна.',
                "Shartlarim: sutli baliq va o'n soat uyqu."
              ),
              word(
                'Я гото́в рабо́тать дире́ктором. Звони́те по́сле обе́да.',
                "Direktor bo'lib ishlashga tayyorman. Tushlikdan keyin qo'ng'iroq qiling."
              ),
            ],
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-14',
      title: '14-nazorat va missiya: ish suhbati',
      summary: "15 savolli test. Keyin missiya: usta bilan kelishuv yoki to'liq ish suhbati.",
      items: [
        {
          type: 'quiz',
          title: '14-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Izoh oxirida qaysi kunni takrorlash kerakligi yozilgan.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              typed('Он рабо́тает … . (по́вар)', 'по́варом', 'undosh → -ом (1-kun).'),
              typed('Она́ хо́чет стать … . (медсестра́)', 'медсестро́й', '-а → -ой (1-kun).'),
              pick(
                'Мой оте́ц — … .',
                ['води́тель', 'води́телем'],
                0,
                "Fe'lsiz → o'zgarmaydi (1-kun)."
              ),
              pick(
                '«до́лжность» — bu…',
                ['lavozim', 'mijoz', 'vazifa'],
                0,
                'до́лжность — lavozim (1-kun).'
              ),
              typed('Я рабо́таю с … . (брат)', 'бра́том', 'с + -ом (2-kun).'),
              pick('Он пи́шет … .', ['ру́чкой', 'с ру́чкой'], 0, "Asbob → «с» yo'q (2-kun)."),
              pick(
                'Nimani eshitdingiz?',
                ['чай с лимо́ном', 'чай без лимо́на', 'чай и лимо́н'],
                0,
                'Limonli choy (2-kun).',
                'чай с лимо́ном'
              ),
              pick('Я уже́ … отчёт.', ['де́лал', 'сде́лал'], 1, 'уже́ → natija (3-kun).'),
              pick('Она́ до́лго … письмо́.', ['писа́ла', 'написа́ла'], 0, 'до́лго → jarayon (3-kun).'),
              typed('Мы ещё не … . (зако́нчить)', 'зако́нчили', 'мы → -ли (3-kun).'),
              pick('За́втра я … э́то.', ['сде́лаю', 'бу́ду сде́лать'], 0, 'Natija + kelajak (4-kun).'),
              pick(
                '«НЕ ТРОГАТЬ! ОПАСНО!» — nima qilasiz?',
                ['Tegmayman', 'Kiraman', 'Bosaman'],
                0,
                'Tegilmasin, xavfli (4-kun).'
              ),
              typed('Он … за́втра. (прийти́)', 'придёт', 'он придёт (4-kun).'),
              pick('Я … рабо́тать с компью́тером.', ['уме́ю', 'зна́ю'], 0, "Ko'nikma → уме́ть (5-kun)."),
              pick(
                "Nimani so'rashdi?",
                ["O'zim haqimda aytib berishni", 'Oilam haqida aytib berishni', 'Rezyume berishni'],
                0,
                'Расскажи́те о себе́ (5-kun).',
                'Расскажи́те, пожа́луйста, о себе́.'
              ),
            ],
          },
        },
        // ---------------------------------------------- Kundalik hayot
        {
          type: 'words',
          title: "Missiya so'zlari: usta chaqirish",
          minutes: 4,
          goal: 'life',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('ма́стер', 'usta', { hint: 'mastir' }),
              word('сле́сарь', 'santexnik', { hint: 'slyesar' }),
              word('Кран течёт.', "Jo'mrak oqyapti.", { hint: 'kran tichot' }),
              word('слома́ться', 'buzilmoq', { hint: 'slamatsa', example: 'Холоди́льник слома́лся.' }),
              word('Когда́ вы смо́жете прийти́?', 'Qachon kela olasiz?', {
                hint: 'kagda vi smojiti priyti',
              }),
              word('гара́нтия', 'kafolat', { hint: 'garantiya' }),
              word('чек', 'chek', { hint: 'chek', example: 'Да́йте, пожа́луйста, чек.' }),
              word('Ско́лько я вам до́лжен?', 'Sizga qancha berishim kerak? (erkak)', {
                hint: 'skolka ya vam doljin',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: "Namuna: jo'mrak oqyapti",
          minutes: 4,
          goal: 'life',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Telefon va uy',
                lines: [
                  line(
                    'madina',
                    'Здра́вствуйте! У меня́ течёт кран на ку́хне.',
                    "Assalomu alaykum! Oshxonamda jo'mrak oqyapti.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Давно́ течёт? Како́й у вас а́дрес?',
                    'Anchadan beri oqyaptimi? Manzilingiz qanday?',
                    'Usta'
                  ),
                  line(
                    'madina',
                    'Со вчера́шнего дня. У́лица Навои́, дом пять. Когда́ вы придёте?',
                    "Kechadan beri. Navoiy ko'chasi, beshinchi uy. Qachon kelasiz?",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Приду́ сего́дня в шесть. С инструме́нтом.',
                    'Bugun oltida kelaman. Asbob bilan.',
                    'Usta'
                  ),
                  line(
                    'viktor',
                    'Гото́во! Я почини́л кран. Прове́рьте.',
                    "Tayyor! Jo'mrakni tuzatdim. Tekshiring.",
                    'Usta'
                  ),
                  line(
                    'madina',
                    'Всё рабо́тает! Ско́лько с меня́? Мо́жно ка́ртой?',
                    "Hammasi ishlayapti! Qancha bo'ldi? Karta bilan bo'ladimi?",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Сто ты́сяч. Вот чек. Гара́нтия — ме́сяц.',
                    'Yuz ming. Mana chek. Kafolat — bir oy.',
                    'Usta'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Ustaga nima deysiz?',
          minutes: 3,
          goal: 'life',
          data: {
            questions: [
              pick(
                'Muzlatkich buzildi. Telefonda:',
                ['Холоди́льник слома́лся.', 'Холоди́льник хоро́ший.', 'Я купи́л холоди́льник.'],
                0,
                'слома́ться — buzilmoq.'
              ),
              pick(
                'Usta: «Я чини́л два часа́». Ish tugadimi?',
                ["Noma'lum: so'rang «Почини́ли?»", 'Ha, tugadi'],
                0,
                "чини́л — jarayon. Natijani so'rang!"
              ),
              typed(
                'Usta soat nechada keladi?',
                ['5', 'пять', 'в пять', '17', '17:00'],
                'в пять часо́в.',
                'Я приду́ за́втра в пять часо́в.'
              ),
              pick(
                'Pul berishdan oldin:',
                ['Прове́рить рабо́ту и взять чек', 'Ничего́'],
                0,
                'Tekshirish va chek olish.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: ustani chaqiring va ishni qabul qiling',
          minutes: 10,
          goal: 'life',
          body: `Uyda nima buzildi? Tanlang: кран, холоди́льник, розе́тка, дверь.

**1-qadam. Qo'ng'iroq.** Salom → nima bo'ldi → qachondan beri → manzil → «Когда́ вы придёте?»

**2-qadam. Usta keldi.** Unga tushuntiring:

- nima ishlamayapti: «… не рабо́тает»
- o'zingiz nima qildingiz: «Я проверя́л…, но…»
- xavfsizlik: «Осторо́жно, вода́ / свет!»

**3-qadam. Qabul qilish.** «Вы уже́ зако́нчили?» → tekshiring → narx → chek → kafolat.

**4-qadam. Uydagilarga xabar.** Uch gap yozing: usta keldi, nima **qildi**, nima **hali qilinmadi**.

**Ovozga yozib oling.**

**O'zingizni baholang**, har biriga 1 ball: manzil to'liq · «почини́л / чини́л» farqi to'g'ri · narx va chek so'raldi · «с» bilan bitta gap bor · 5 soniyadan uzoq to'xtamadim.`,
        },
        // ---------------------------------------------- Ish
        {
          type: 'words',
          title: "Missiya so'zlari: ishga qabul",
          minutes: 4,
          goal: 'work',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('трудово́й догово́р', 'mehnat shartnomasi', { hint: 'trudavoy dagavor' }),
              word('официа́льно', 'rasman', {
                hint: 'afitsialna',
                example: 'Я хочу́ рабо́тать официа́льно.',
              }),
              word('на́выки', "ko'nikmalar", { hint: 'naviki' }),
              word('пунктуа́льный', 'vaqtga rioya qiladigan', { hint: 'punktualniy' }),
              word('рекоменда́ция', 'tavsiyanoma', { hint: 'rikamindatsiya' }),
              word('ава́нс', "avans, oldindan to'lov", { hint: 'avans' }),
              word('Вы нам подхо́дите.', "Siz bizga to'g'ri kelasiz.", { hint: 'vi nam patxoditi' }),
              word('Когда́ мо́жно нача́ть?', "Qachon boshlasa bo'ladi?", {
                hint: 'kagda mojna nachat',
              }),
            ],
          },
        },
        {
          type: 'dialog',
          title: 'Namuna: ish suhbati',
          minutes: 4,
          goal: 'work',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Ofisda',
                lines: [
                  line(
                    'viktor',
                    'Здра́вствуйте! Сади́тесь. Расскажи́те о себе́.',
                    "Assalomu alaykum! O'tiring. O'zingiz haqingizda gapirib bering.",
                    'Menejer'
                  ),
                  line(
                    'madina',
                    'Меня́ зову́т Мади́на. Я три го́да рабо́тала продавцо́м.',
                    "Ismim Madina. Uch yil sotuvchi bo'lib ishlaganman.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Почему́ вы хоти́те рабо́тать у нас?',
                    'Nega bizda ishlamoqchisiz?',
                    'Menejer'
                  ),
                  line(
                    'madina',
                    'Мне нра́вится рабо́тать с людьми́. И ваш магази́н ря́дом с до́мом.',
                    "Odamlar bilan ishlash menga yoqadi. Do'koningiz ham uyimga yaqin.",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Хорошо́. Каки́е у вас вопро́сы?',
                    'Yaxshi. Qanday savollaringiz bor?',
                    'Menejer'
                  ),
                  line(
                    'madina',
                    'Како́й гра́фик? И оформле́ние официа́льное?',
                    'Jadval qanday? Rasmiylashtirish rasmiymi?',
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Да, официа́льное. Гра́фик — пять дней. Мы вам позвони́м.',
                    "Ha, rasmiy. Jadval — besh kun. Sizga qo'ng'iroq qilamiz.",
                    'Menejer'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Suhbatda nima deysiz?',
          minutes: 3,
          goal: 'work',
          data: {
            questions: [
              pick(
                '«Каки́е у вас вопро́сы?»',
                ['Нет вопро́сов.', 'Како́й гра́фик и кака́я зарпла́та?', 'Всё равно́.'],
                1,
                'Savol berish — qiziqish belgisi.'
              ),
              typed(
                'Я рабо́тал … . (продаве́ц)',
                'продавцо́м',
                'продаве́ц → продавцо́м: «е» tushib qoladi.'
              ),
              pick(
                'Menejer nima dedi?',
                ["Siz bizga to'g'ri kelasiz", "Sizga qo'ng'iroq qilamiz", 'Tajriba kerak'],
                0,
                'Вы нам подхо́дите.',
                'Хорошо́. Вы нам подхо́дите.'
              ),
              pick(
                'Shartnomani imzolashdan oldin:',
                ['Прочита́ть догово́р', 'Не чита́ть'],
                0,
                "Oxirigacha o'qing; tushunmagan joyni so'rang."
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: "Missiya: to'liq ish suhbati",
          minutes: 10,
          goal: 'work',
          body: `Sizga yoqadigan bitta ishni tanlang: администра́тор, води́тель, по́вар, продаве́ц, строи́тель yoki o'z kasbingiz.

**1-qadam. Qo'ng'iroq.** «Здра́вствуйте! Я по по́воду вака́нсии…» → qachon kelish mumkin → manzil. *(по по́воду — …bo'yicha)*

**2-qadam. Suhbat, 3 daqiqa.** Ikkala rolni ham o'ynang yoki savollarni oldindan yozib oling:

1. «Расскажи́те о себе́»
2. «Кем вы рабо́тали?»
3. «Что вы уме́ете?»
4. «Почему́ у нас?»
5. «Каки́е у вас вопро́сы?» — oylik, jadval, rasmiylashtirish

**3-qadam. Suhbatdan keyingi xabar.** Menejerga 3 gap: rahmat → qiziqishingiz → «Жду ва́шего звонка́» *(qo'ng'irog'ingizni kutaman)*.

**4-qadam.** 2-qadamni ovozga yozing.

**O'zingizni baholang**, har biriga 1 ball: «рабо́тал + -ом / -ой» to'g'ri · «уме́ю» ishlatildi · hammasi rost ma'lumot · ikkita savol berdim · 5 soniyadan uzoq to'xtamadim.`,
        },
        {
          type: 'exercise',
          title: 'Hafta yakuni',
          minutes: 5,
          body: `**Bu hafta siz:**

- kim bo'lib va kim bilan ishlashingizni aytasiz;
- ish tugaganmi yoki yo'qmi — farqlaysiz;
- va'da berasiz: «сде́лаю», «позвоню́»;
- ish suhbatida o'zingiz haqingizda gapirasiz.

**Fe'lning to'liq manzarasi:**

| | Jarayon | Natija |
|---|---|---|
| Вчера́ | де́лал | сде́лал |
| Сего́дня | де́лаю | — |
| За́втра | бу́ду де́лать | сде́лаю |

**Yozing (2 daqiqa):** bitta ish haqida to'rt gap: «Вчера́ я де́лал(а)…», «Я уже́ сде́лал(а)…», «Я ещё не…», «За́втра я сде́лаю…».

**Keyingi hafta:** Lena ketyapti. Unga syurpriz kecha tayyorlash kerak. Tomda, ochiq havoda! Faqat ob-havo ma'lumotida bitta so'z bor: «дождь»…`,
        },
      ],
    },
  ],
};
