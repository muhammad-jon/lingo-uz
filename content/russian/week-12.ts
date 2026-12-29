import type { CourseContent } from '../../src/server/content/format';

import { line, pick, word, typed } from './helpers';

// ----------------------------------------------------------------------

const SELF_TEST =
  "O'zbekchasini o'qing → **ovoz chiqarib** ruschasini ayting → keyin javobni ochib, tinglang.";

export const week12: CourseContent['modules'][number] = {
  slug: 'h12-telefon-va-iltimos',
  title: '12-hafta. Telefon, xabar va iltimos',
  description:
    "50 so'z va ibora: «Алло́!», «мне нра́вится», «мне на́до», ish chati va muloyim rad javobi. Jasur telefonni birinchi marta o'zi ko'taradi.",
  days: [
    // ------------------------------------------------------------------ 1-kun
    {
      slug: 'kimga',
      title: '«Позвоните мне»: kimga',
      summary:
        'Telefon jiringlayapti, resepshenda faqat Jasur bor. «Мне, вам, бра́ту»: "kimga" savolining javobini o\'rganasiz.',
      items: [
        {
          type: 'quiz',
          title: 'Eslash: 11-hafta',
          minutes: 5,
          data: {
            questions: [
              typed('У меня́ нет … . (па́спорт)', 'па́спорта', 'undosh → +а.'),
              typed('Э́то телефо́н … . (И́ра)', 'И́ры', 'а → ы.'),
              pick('Мне два́дцать два … .', ['год', 'го́да', 'лет'], 1, '2 → го́да.'),
              pick('Мой день рожде́ния … ма́я.', ['пя́тое', 'пя́того'], 1, 'когда́? → -ого.'),
              pick('«по́дпись» — bu…', ['imzo', 'nusxa', 'muddat'], 0, 'по́дпись — imzo.'),
              pick(
                'Nimani eshitdingiz?',
                ['Чай без са́хара.', 'Пода́рок для бра́та.', 'Письмо́ от бра́та.'],
                2,
                'Akamdan xat.',
                'Письмо́ от бра́та.'
              ),
            ],
          },
        },
        {
          type: 'dialog',
          title: '56-epizod: «Телефон звонит!»',
          minutes: 8,
          core: true,
          body: `20-may, chorshanba kechqurun. Jasur hujjat bo'limidan endi qaytdi. Resepshenda hech kim yo'q. Telefon esa tinmayapti!

**Yordamchi so'zlar** (yodlash shart emas): **гру́ппа** — guruh; **запиши́те** — yozib oling; **переда́м** — yetkazaman.`,
          data: {
            scenes: [
              {
                title: "1-sahna. Birinchi qo'ng'iroq",
                lines: [
                  line(
                    'jasur',
                    'Алло́! Хо́стел «Чино́р», здра́вствуйте!',
                    'Allo! «Chinor» xosteli, assalomu alaykum!'
                  ),
                  line(
                    'viktor',
                    'Здра́вствуйте! Э́то Серге́й Петро́вич, фи́рма «Восто́к». Мне ну́жен Руста́м.',
                    'Assalomu alaykum! Bu Sergey Petrovich, «Vostok» firmasi. Menga Rustam kerak.',
                    'Sergey Petrovich'
                  ),
                  line(
                    'jasur',
                    'Извини́те, Руста́ма сейча́с нет.',
                    "Kechirasiz, Rustam aka hozir yo'q."
                  ),
                  line(
                    'viktor',
                    'Тогда́ скажи́те ему́: у нас гру́ппа, де́сять челове́к. Пя́тое ию́ня.',
                    "Unda unga ayting: guruhimiz bor, o'n kishi. Beshinchi iyun.",
                    'Sergey Petrovich'
                  ),
                  line(
                    'jasur',
                    'Де́сять челове́к… Пя́того ию́ня… Поня́тно!',
                    "O'n kishi… Beshinchi iyunda… Tushunarli!"
                  ),
                  line(
                    'viktor',
                    'И позвони́те мне за́втра! Запиши́те но́мер…',
                    "Menga ertaga qo'ng'iroq qiling! Raqamni yozib oling…",
                    'Sergey Petrovich'
                  ),
                ],
              },
              {
                title: '2-sahna. Raqam qayerda?',
                lines: [
                  line('lena', 'Жасу́р! Кто звони́л?', "Jasur! Kim qo'ng'iroq qildi?"),
                  line(
                    'jasur',
                    'Гру́ппа! Де́сять челове́к! Я всё понима́ю, Ле́на! Всё!',
                    "Guruh! O'n kishi! Men hammasini tushunyapman, Lena! Hammasini!"
                  ),
                  line('lena', 'Молоде́ц! А како́й но́мер?', 'Barakalla! Raqami qanday?'),
                  line(
                    'jasur',
                    'Вот. Девяно́сто, сто два́дцать три… Ой. Ба́рсик!',
                    "Mana. To'qson, bir yuz yigirma uch… Voy. Barsik!"
                  ),
                  line(
                    'lena',
                    'Он пьёт твой чай. И чай уже́ на бума́ге.',
                    "U choyingni ichyapti. Choy esa allaqachon qog'ozda."
                  ),
                  line(
                    'jasur',
                    'Со́рок пять… и… шестьдеся́т семь? И́ли се́мьдесят шесть?',
                    'Qirq besh… va… oltmish yettimi? Yoki yetmish oltimi?'
                  ),
                ],
              },
            ],
            choice: pick(
              "Do'stingizdan qo'ng'iroq qilishini so'rang:",
              ['Позвони́ меня́!', 'Позвони́ мне!', 'Позвони́ я!'],
              1,
              'kimga? → мне.'
            ),
            after:
              "O'n kishilik guruh — xostel uchun yilning eng katta buyurtmasi! Lekin oxirgi ikki raqam choy tagida qoldi. Ertaga ikkalasini ham terib ko'rish kerak.",
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: menga, senga, unga",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('мне', 'menga', { hint: 'mnye', example: 'Да́йте мне во́ду.' }),
              word('тебе́', 'senga', { hint: 'tibye', example: 'Э́то тебе́!' }),
              word('ему́', 'unga (erkak)', { hint: 'yimu', example: 'Я звоню́ ему́.' }),
              word('ей', 'unga (ayol)', { hint: 'yey', example: 'Я пишу́ ей.' }),
              word('нам', 'bizga', { hint: 'nam', example: 'Он помога́ет нам.' }),
              word('вам', 'sizga, sizlarga', { hint: 'vam', example: 'Вам письмо́.' }),
              word('им', 'ularga', { hint: 'im', example: 'Я звоню́ им ве́чером.' }),
              word('дава́ть', 'bermoq', { hint: 'davat', example: 'Я даю́ ему́ ключ.' }),
              word('отпра́вить', "jo'natmoq", {
                hint: 'atpravit',
                example: 'Я хочу́ отпра́вить письмо́.',
              }),
              word('показа́ть', "ko'rsatmoq", {
                hint: 'pakazat',
                example: 'Мо́жно показа́ть вам фо́то?',
              }),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Кому́? — kimga',
          minutes: 7,
          body: `O'zbekchada **-ga** bitta, ruschada ikkita savol bor:

- **qayer**ga? → куда́? → в банк, на рабо́ту (10-hafta)
- **kim**ga? → **кому́?** → бра́т**у**, ма́м**е**

| Kim | Kimga | Oxiri |
|---|---|---|
| брат | бра́т**у** | undosh → **+у** |
| врач | врач**у́** | undosh → **+у** |
| гость | го́ст**ю** | ь → **ю** |
| ма́ма | ма́м**е** | а → **е** |
| сестра́ | сестр**е́** | а → **е** |

«Ма́м**е**» sizga tanish shakl: в шко́л**е**, на рабо́т**е** kabi.

**Kishilar:** я → мне, ты → тебе́, он → ему́, она́ → ей, мы → нам, вы → вам, они́ → им.

**Qaysi fe'llar bilan?** O'zbekchadagidek:

- звони́ть, писа́ть, говори́ть — **кому́**
- помога́ть, дава́ть, показа́ть — **кому́**

**Дава́ть** — maxsus fe'l: я даю́, ты даёшь, он даёт, мы даём, вы даёте, они́ даю́т.

> Bu shaklning nomi — **datelniy kelishik**. «Мне два́дцать лет» dagi **мне** ham shu edi!`,
          data: {
            hide: 'ru',
            words: [
              word('Я звоню́ ма́ме ка́ждый день.', "Onamga har kuni qo'ng'iroq qilaman."),
              word('Позвони́те мне за́втра.', "Menga ertaga qo'ng'iroq qiling."),
              word('Мы помога́ем бра́ту.', 'Akamga yordam beryapmiz.'),
              word('Скажи́те ему́, пожа́луйста.', 'Unga ayting, iltimos.'),
              word('Я даю́ ключ го́стю.', 'Mehmonga kalit beryapman.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Kimga?',
          minutes: 5,
          data: {
            questions: [
              typed('Я пишу́ … . (брат)', 'бра́ту', 'undosh → +у.'),
              typed('Он звони́т … . (ма́ма)', 'ма́ме', 'а → е.'),
              typed('Она́ помога́ет … . (мы)', 'нам', 'мы → нам.'),
              pick('Покажи́те … па́спорт. (menga)', ['меня́', 'мне', 'мой'], 1, 'kimga → мне.'),
              pick('Я иду́ … .', ['ба́нку', 'в банк'], 1, 'Bank — odam emas: qayerga? → в банк.'),
              typed('Я звоню́ … . (Ле́на)', 'Ле́не', 'а → е.'),
            ],
          },
        },
        {
          type: 'words',
          title: 'Talaffuz: yumshoq т va д',
          minutes: 4,
          body: `**Те, ти, де, ди** da til uchi pastda, til o'rtasi tanglayga yopishadi. O'zbekcha "te" dan yumshoqroq, deyarli "tsye".

Solishtiring: **там** (qattiq) — **тебе́** (yumshoq).`,
          data: {
            words: [
              word('тебе́', 'senga'),
              word('де́ти', 'bolalar: ikkalasi ham yumshoq'),
              word('де́ньги', 'pul'),
              word('телефо́н', 'telefon'),
              word('там — тебе́', 'qattiq — yumshoq'),
              word('да — де́ти', 'qattiq — yumshoq'),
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
              word('Я звоню́ вам ве́чером.', "Sizga kechqurun qo'ng'iroq qilaman."),
              word('Кто вам помога́ет?', 'Sizga kim yordam beryapti?'),
              word('Я пишу́ сестре́.', 'Opamga yozyapman.'),
              word('Да́йте ей ключ, пожа́луйста.', 'Unga kalitni bering, iltimos. (ayol)'),
              word('Кому́ вы звони́те?', "Kimga qo'ng'iroq qilyapsiz?"),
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
              typed('Позвони́те … . (я)', 'мне', 'я → мне.'),
              typed('Я помога́ю … . (сестра́)', 'сестре́', 'а → е.'),
              pick('«им» — bu…', ['unga', 'ularga', 'bizga'], 1, 'они́ → им.'),
              pick(
                'Nimani eshitdingiz?',
                ['Я звоню́ ему́.', 'Я звоню́ ей.', 'Я звоню́ им.'],
                0,
                "Unga qo'ng'iroq qilyapman (erkak).",
                'Я звоню́ ему́.'
              ),
              pick(
                '"Jo\'natmoq"',
                ['отпра́вить', 'показа́ть', 'дава́ть'],
                0,
                "отпра́вить — jo'natmoq."
              ),
              typed('Он даёт … докуме́нт. (врач)', 'врачу́', 'undosh → +у.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: kimga qo'ng'iroq qilayotganimni, yozayotganimni va yordam berayotganimni aytaman.

**Ertaga:** Jasur birinchi raqamni teradi. Go'shakni esa butunlay boshqa odam ko'taradi…`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2-kun
    {
      slug: 'telefon-suhbati',
      title: 'Telefonda: «Алло!»',
      summary:
        "Telefonda yuz ko'rinmaydi, shuning uchun tayyor iboralar kerak. Uch xil qo'ng'iroqni eshitib, ism va raqamni yozib olasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              typed('Я звоню́ … . (он)', 'ему́', 'он → ему́.'),
              typed('Письмо́ … . (па́па)', 'па́пе', 'kimga? а → е.'),
              pick('«вам» — bu…', ['sizga', 'sizni', 'siz'], 0, 'вы → вам.'),
              typed('Он … мне ключ. (дава́ть)', 'даёт', 'он даёт.'),
              typed('До́ма нет … . (брат)', 'бра́та', "yo'q → +а (kimga emas!)."),
              typed('Raqam bilan yozing.', ['76', 'се́мьдесят шесть'], '76.', 'се́мьдесят шесть'),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: telefon iboralari",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('Алло́!', 'Allo!', { hint: 'allo' }),
              word('Слу́шаю вас.', 'Eshitaman.', { hint: 'slushayu vas' }),
              word('Позови́те, пожа́луйста, Ле́ну.', 'Lenani chaqirib bering, iltimos.', {
                hint: 'pazaviti pajalusta lyenu',
              }),
              word('Его́ нет.', "U yo'q. (ayol: Её нет.)", { hint: 'yivo nyet' }),
              word('Перезвони́те, пожа́луйста.', "Qayta qo'ng'iroq qiling, iltimos.", {
                hint: 'pirizvaniti',
              }),
              word('переда́ть', "yetkazmoq, aytib qo'ymoq", {
                hint: 'piridat',
                example: 'Что ему́ переда́ть?',
              }),
              word('связь', 'aloqa', { hint: 'svyas', example: 'Плоха́я связь.' }),
              word('слы́шно', 'eshitilyapti', { hint: 'slishna', example: 'Вас пло́хо слы́шно.' }),
              word('за́нято', 'band (liniya)', { hint: 'zanyata', example: 'Опя́ть за́нято.' }),
              word('набра́ть', 'termoq (raqam)', { hint: 'nabrat', example: 'Как набра́ть но́мер?' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '57-epizod: «Вы не туда попали»',
          minutes: 8,
          core: true,
          body: `21-may, payshanba. Rustam aka yelkasi ustidan qarab turibdi. Jasur birinchi raqamni teradi: …76.

**Yordamchi so'zlar** (yodlash shart emas): **Вы не туда́ попа́ли.** — Raqamni adashtirdingiz; **запи́сывать** — yozib olmoq; **зна́чит** — demak.`,
          data: {
            scenes: [
              {
                title: '1-sahna. …76',
                lines: [
                  line('anna', 'Алло́! Слу́шаю вас!', 'Allo! Eshitaman!', 'Notanish ayol'),
                  line(
                    'jasur',
                    'До́брый день! Позови́те, пожа́луйста, Серге́я Петро́вича.',
                    'Xayrli kun! Sergey Petrovichni chaqirib bering, iltimos.'
                  ),
                  line(
                    'anna',
                    'Кого́? Вас пло́хо слы́шно!',
                    'Kimni? Sizni yomon eshityapman!',
                    'Notanish ayol'
                  ),
                  line(
                    'jasur',
                    'Серге́я Петро́вича! Он вчера́ звони́л нам!',
                    "Sergey Petrovichni! U kecha bizga qo'ng'iroq qilgan edi!"
                  ),
                  line(
                    'anna',
                    'Молодо́й челове́к, его́ здесь нет. Здесь то́лько я и пять ко́шек. Вы не туда́ попа́ли.',
                    "Yigit, u bu yerda yo'q. Bu yerda faqat men va beshta mushuk. Raqamni adashtirdingiz.",
                    'Notanish ayol'
                  ),
                  line('jasur', 'Ой! Извини́те! До свида́ния!', 'Voy! Kechirasiz! Xayr!'),
                ],
              },
              {
                title: '2-sahna. …67',
                lines: [
                  line(
                    'jasur',
                    'За́нято… Опя́ть за́нято… А! Алло́! Э́то Серге́й Петро́вич?',
                    'Band… Yana band… A! Allo! Bu Sergey Petrovichmi?'
                  ),
                  line('viktor', 'Да, слу́шаю вас.', 'Ha, eshitaman.', 'Sergey Petrovich'),
                  line(
                    'jasur',
                    'Э́то Жасу́р, хо́стел «Чино́р». Вы проси́ли позвони́ть.',
                    "Bu Jasur, «Chinor» xosteli. Qo'ng'iroq qilishimni so'ragan edingiz."
                  ),
                  line(
                    'viktor',
                    'А, да! Отли́чно! Ско́лько сто́ит ко́мната?',
                    "A, ha! Zo'r! Xona qancha turadi?",
                    'Sergey Petrovich'
                  ),
                  line(
                    'jasur',
                    'Мину́ту! Руста́м-ака́, вас! Э́то он!',
                    'Bir daqiqa! Rustam aka, sizni! Bu — u!'
                  ),
                  line('rustam', 'Нет, Жасу́р. Говори́ ты.', "Yo'q, Jasur. O'zing gaplash."),
                ],
              },
            ],
            choice: pick(
              "Hamkasbingizni so'rashyapti, u yo'q. Muloyim javob:",
              ['Его́ нет.', 'Извини́те, его́ сейча́с нет. Что ему́ переда́ть?', 'Не зна́ю!'],
              1,
              "«Что ему́ переда́ть?» — Unga nima deb qo'yay? Shu savol sizni professional qiladi."
            ),
            after:
              "Jasurning qo'llari terlab ketdi, lekin ovozi titramadi. Yetti daqiqalik suhbat! Sergey Petrovich oxirida dedi: «Мы думаем. Нам нужен хороший хостел». Ertaga xostel imtihondan o'tadi.",
          },
        },
        {
          type: 'grammar',
          title: 'Telefon suhbatining skeleti',
          minutes: 5,
          body: `Har bir qo'ng'iroq **to'rt qadamdan** iborat. Skeletni bilsangiz, qo'rqinch yo'qoladi:

| Qadam | Siz qo'ng'iroq qilsangiz | Sizga qo'ng'iroq qilishsa |
|---|---|---|
| 1. Salom | Здра́вствуйте! Э́то Жасу́р. | Алло́! Слу́шаю вас. |
| 2. Kim kerak | Позови́те, пожа́луйста, Ле́ну. | Мину́ту! / Её сейча́с нет. |
| 3. Gap | Скажи́те ей, пожа́луйста: … | Что ей переда́ть? |
| 4. Xayr | Спаси́бо! До свида́ния! | До свида́ния! |

**Kimni?** (chaqirish) va **kimga?** (yetkazish):

- Позови́те **Ле́ну** — Lena**ni** (7-hafta: "-ni")
- Скажи́те **Ле́не** — Lena**ga**
- **Ле́ны** нет — Lena **yo'q** (11-hafta)

Bitta ism, uch xil oxir!

**Eshitilmasa** (xijolat bo'lmang, ruslar ham shunday deydi):

- Вас пло́хо слы́шно. Повтори́те, пожа́луйста!
- Плоха́я связь. Я перезвоню́. — Aloqa yomon. Qayta qo'ng'iroq qilaman.`,
          data: {
            hide: 'ru',
            words: [
              word('Здра́вствуйте! Э́то Жасу́р.', 'Assalomu alaykum! Bu Jasur.'),
              word('Её сейча́с нет. Что ей переда́ть?', "U hozir yo'q. Unga nima deb qo'yay?"),
              word('Плоха́я связь. Я перезвоню́.', "Aloqa yomon. Qayta qo'ng'iroq qilaman."),
              word('Повтори́те но́мер, пожа́луйста.', 'Raqamni takrorlang, iltimos.'),
            ],
          },
        },
        {
          type: 'quiz',
          title: "Tinglang: uchta qo'ng'iroq",
          minutes: 7,
          body: "Resepshendasiz. Qog'oz-ruchka oling: **kim, kimga, raqam**. Har yozuvni ko'pi bilan ikki marta tinglang.",
          data: {
            questions: [
              pick(
                "1-qo'ng'iroq. Kim kerak?",
                ['Lena', 'Dima', 'Rustam aka'],
                1,
                'Позови́те, пожа́луйста, Ди́му.',
                'Алло́! До́брый день! Позови́те, пожа́луйста, Ди́му.'
              ),
              typed(
                "Raqamning oxirgi to'rttasi?",
                ['4567', '45 67', '45-67', 'со́рок пять шестьдеся́т семь'],
                '…45-67.',
                'Мой но́мер: девяно́сто, сто два́дцать три, со́рок пять, шестьдеся́т семь.'
              ),
              pick(
                "2-qo'ng'iroq. Muammo nima?",
                ['Liniya band', 'Aloqa yomon', "Lena yo'q"],
                1,
                'Плоха́я связь.',
                'Алло́! Алло́! Вас пло́хо слы́шно! Плоха́я связь!'
              ),
              pick(
                'Nima qilish kerak?',
                ["Qayta qo'ng'iroq qilish", 'Xat yozish', 'Kelish'],
                0,
                'Перезвони́те.',
                'Перезвони́те, пожа́луйста, че́рез час.'
              ),
              pick(
                "3-qo'ng'iroq. Kimga yetkazish kerak?",
                ['Lenaga', 'Rustam akaga', 'Jasurga'],
                1,
                'Скажи́те Руста́му…',
                'Скажи́те, пожа́луйста, Руста́му: встре́ча за́втра.'
              ),
              typed(
                'Uchrashuv soat nechada?',
                ['3', '15:00', '15', 'в три', 'три', 'три часа́'],
                'в три часа́.',
                'Встре́ча за́втра в три часа́.'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: "Kimni, kimga, kim yo'q?",
          minutes: 4,
          data: {
            questions: [
              pick('Позови́те, пожа́луйста, … .', ['Ди́ма', 'Ди́му', 'Ди́ме'], 1, 'kimni → -у.'),
              pick('… сейча́с нет.', ['Ди́мы', 'Ди́ме', 'Ди́му'], 0, "yo'q → -ы."),
              pick('Скажи́те …, что я звони́л.', ['Ди́ма', 'Ди́мы', 'Ди́ме'], 2, 'kimga → -е.'),
              pick('Liniya band:', ['За́нято.', 'Слы́шно.', 'Слу́шаю.'], 0, 'за́нято — band.'),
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
              word('Алло́! Слу́шаю вас.', 'Allo! Eshitaman.'),
              word('Позови́те, пожа́луйста, Ле́ну.', 'Lenani chaqirib bering, iltimos.'),
              word('Его́ сейча́с нет.', "U hozir yo'q. (erkak)"),
              word('Что ему́ переда́ть?', "Unga nima deb qo'yay?"),
              word('Вас пло́хо слы́шно.', 'Sizni yomon eshityapman.'),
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
                "Go'shakni ko'tardingiz:",
                ['Слу́шаю вас.', 'Перезвони́те.', 'За́нято.'],
                0,
                'Слу́шаю вас — eshitaman.'
              ),
              pick('«связь» — bu…', ['aloqa', 'raqam', 'ovoz'], 0, 'связь — aloqa.'),
              typed('Что … переда́ть? (она́)', 'ей', 'она́ → ей.'),
              pick(
                'Nimani eshitdingiz?',
                ['Его́ нет. Перезвони́те.', 'Её нет. Перезвони́те.', 'Его́ нет. Подожди́те.'],
                1,
                "U (ayol) yo'q. Qayta qo'ng'iroq qiling.",
                'Её нет. Перезвони́те.'
              ),
              pick(
                '«набра́ть но́мер» — bu…',
                ['raqam termoq', 'raqam yozmoq', "raqamni yo'qotmoq"],
                0,
                'набра́ть — termoq.'
              ),
              typed('Позови́те … . (А́нна)', 'А́нну', 'kimni → -у.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: telefonga javob beraman; kimdir yo'q bo'lsa, xabarni olib qolaman; eshitilmasa, muloyim aytaman.

**Ertaga:** Sergey Petrovichning ro'yxati: guruhga nima yoqadi, nima kerak va kim nimani yomon ko'radi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 3-kun
    {
      slug: 'menga-yoqadi-kerak',
      title: '«Мне нравится», «мне надо»',
      summary:
        '"Menga yoqadi", "menga kerak": ruschada ham xuddi o\'zbekchadagidek! Qoidani o\'zingiz topasiz.',
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('… нет. Что ему́ переда́ть?', ['Его́', 'Ему́', 'Он'], 0, "yo'q → его́."),
              typed('Скажи́те … . (Ле́на)', 'Ле́не', 'kimga → -е.'),
              pick(
                '«слы́шно» — bu…',
                ['eshitilyapti', "ko'rinyapti", 'band'],
                0,
                'слы́шно — eshitilyapti.'
              ),
              typed('Я пишу́ … . (они́)', 'им', 'они́ → им.'),
              pick(
                'Здесь … кури́ть. (mumkin emas; кури́ть — chekish)',
                ['мо́жно', 'нельзя́'],
                1,
                'нельзя́ — mumkin emas (4-hafta).'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Слу́шаю вас.', 'Слы́шу вас.', 'Слу́шайте!'],
                0,
                'Eshitaman.',
                'Слу́шаю вас.'
              ),
            ],
          },
        },
        {
          type: 'quiz',
          title: "O'zingiz toping: o'zbekchadek!",
          minutes: 5,
          body: `Ikki tilni solishtiring:

- **Мне** нра́вится го́род. — **Menga** shahar yoqadi.
- **Вам** нра́вится плов? — **Sizga** osh yoqadimi?
- **Ему́** на́до рабо́тать. — **Unga** ishlash kerak.
- Я **люблю́** плов. — **Men** oshni yaxshi ko'raman.`,
          data: {
            questions: [
              pick(
                '«Нра́вится» bilan kim qaysi shaklda?',
                ['я, ты, он', 'мне, тебе́, ему́'],
                1,
                "Xuddi o'zbekchadagidek: menga, senga, unga."
              ),
              pick('«Люблю́» bilan-chi?', ['я', 'мне'], 0, "Men yaxshi ko'raman → я люблю́."),
              typed('"Bizga yoqadi": … нра́вится.', 'нам', 'мы → нам.'),
              typed('"Lenaga yoqadi": … нра́вится. (Ле́на)', 'Ле́не', 'а → е.'),
              pick('… на́до идти́.', ['Я', 'Мне'], 1, 'Menga borish kerak → мне на́до.'),
            ],
          },
        },
        {
          type: 'grammar',
          title: 'Yoqadi, kerak, shart',
          minutes: 7,
          core: true,
          body: `**1. Нра́виться — yoqmoq.** Kimga + нра́вится + narsa:

- Мне **нра́вится** ко́мната. (bitta)
- Мне **нра́вятся** э́ти лю́ди. (ko'p)

**2. На́до / ну́жно + fe'l:** Мне **на́до** позвони́ть. Ikkalasi bir xil ma'noda.

**3. Ну́жен + narsa.** Narsaning jinsiga moslashadi:

| Narsa | Misol |
|---|---|
| он | Мне **ну́жен** па́спорт |
| она́ | Мне **нужна́** ру́чка |
| оно́ | Мне **ну́жно** вре́мя |
| ko'p | Мне **нужны́** де́ньги |

**4. Мо́жно / нельзя́ + кому́:** **Вам** нельзя́ пить ко́фе. **Мне** мо́жно?

**5. До́лжен — boshqacha!** Bu yerda «мне» emas, **я**:

- Я **до́лжен** рабо́тать. (erkak)
- Я **должна́** рабо́тать. (ayol)
- Мы **должны́** рабо́тать.

> «На́до» — kerak. «До́лжен» — burchim, majburman. «Обяза́тельно» — albatta, shart.`,
          data: {
            hide: 'ru',
            words: [
              word('Мне нра́вится э́тот го́род.', 'Menga bu shahar yoqadi.'),
              word('Вам нра́вится ко́мната?', 'Sizga xona yoqdimi?'),
              word('Мне на́до позвони́ть.', "Qo'ng'iroq qilishim kerak."),
              word('Ему́ нужна́ ви́за.', 'Unga viza kerak.'),
              word('Я до́лжен быть там в семь.', "Soat yettida u yerda bo'lishim shart. (erkak)"),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: kerak va muhim",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('нра́виться', 'yoqmoq', { hint: 'nravitsa', example: 'Мне нра́вится чай.' }),
              word('на́до', "kerak (+ fe'l)", { hint: 'nada', example: 'Нам на́до идти́.' }),
              word('ну́жен, нужна́', 'kerak (+ narsa)', {
                hint: 'nujen, nujna',
                example: 'Мне ну́жен но́мер.',
              }),
              word('до́лжен, должна́', 'majbur, shart', {
                hint: 'doljen, daljna',
                example: 'Она́ должна́ рабо́тать.',
              }),
              word('обяза́тельно', 'albatta, shart', {
                hint: 'abyazatilna',
                example: 'Обяза́тельно позвони́те!',
              }),
              word('сро́чно', 'shoshilinch', { hint: 'srochna', example: 'Э́то сро́чно!' }),
              word('ва́жно', 'muhim', { hint: 'vajna', example: 'Э́то о́чень ва́жно.' }),
              word('лу́чше', 'yaxshiroq, yaxshisi', { hint: 'luchshe', example: 'Лу́чше за́втра.' }),
              word('пора́', 'vaqti keldi', { hint: 'para', example: 'Мне пора́. — Ketishim kerak.' }),
              word('жаль', 'afsus', { hint: 'jal', example: 'О́чень жаль!' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '58-epizod: «Им нравится тишина»',
          minutes: 7,
          body: `Payshanba, kechki majlis. Sergey Petrovich talablarini telefonda aytgan, Jasur yozib olgan.

**Yordamchi so'zlar** (yodlash shart emas): **тишина́** — sukunat; **спи́сок** — ro'yxat; **инжене́ры** — muhandislar.`,
          data: {
            scenes: [
              {
                title: "1-sahna. Ro'yxat",
                lines: [
                  line('rustam', 'Жасу́р, что им ну́жно?', 'Jasur, ularga nima kerak?'),
                  line(
                    'jasur',
                    'Они́ инжене́ры. Им нужна́ тишина́. Э́то о́чень ва́жно.',
                    'Ular muhandislar. Ularga sukunat kerak. Bu juda muhim.'
                  ),
                  line(
                    'dima',
                    'Тишина́? У нас? Здесь живу́ я!',
                    'Sukunat? Bizdami? Bu yerda men yashayman-ku!'
                  ),
                  line(
                    'jasur',
                    'Им ну́жен хоро́ший интерне́т и ра́нний за́втрак. В шесть.',
                    'Ularga yaxshi internet va erta nonushta kerak. Oltida.'
                  ),
                  line(
                    'lena',
                    'В шесть?! Кто до́лжен гото́вить в шесть?',
                    'Oltida?! Oltida kim ovqat tayyorlashi kerak?'
                  ),
                  line(
                    'rustam',
                    'Я. Мне нра́вится гото́вить у́тром.',
                    'Men. Menga ertalab ovqat tayyorlash yoqadi.'
                  ),
                ],
              },
              {
                title: '2-sahna. Barsik masalasi',
                lines: [
                  line(
                    'jasur',
                    'И ещё… Одному́ челове́ку нельзя́ жить с ко́шкой.',
                    'Yana bittasi… Bir kishiga mushuk bilan yashash mumkin emas.'
                  ),
                  line(
                    'anna',
                    'А Ба́рсик? Ему́ то́же на́до где́-то жить!',
                    'Barsik-chi? U ham qayerdadir yashashi kerak-ku!'
                  ),
                  line(
                    'lena',
                    'Лу́чше у вас до́ма, А́нна Серге́евна.',
                    'Yaxshisi sizning uyingizda, Anna Sergeyevna.'
                  ),
                  line(
                    'anna',
                    'Жаль. Ему́ о́чень нра́вится ва́ша ку́хня.',
                    'Afsus. Unga oshxonangiz juda yoqadi.'
                  ),
                  line(
                    'dima',
                    'Коне́чно, нра́вится! Там моя́ колбаса́!',
                    'Albatta yoqadi-da! U yerda mening kolbasam bor!'
                  ),
                ],
              },
            ],
            choice: pick(
              "Mehmondasiz, kech bo'ldi. Muloyim aytasiz:",
              ['Спаси́бо, мне пора́.', 'Я до́лжен!', 'Мне нра́вится.'],
              0,
              "Мне пора́ — ketish vaqtim bo'ldi."
            ),
            after:
              "Ro'yxat tayyor. Rustam aka ish chatini ochdi: «Чинор. Работа». Endi hamma xabar yozadi. Dima ham. Afsuski, Dima ham…",
          },
        },
        {
          type: 'quiz',
          title: 'Ну́жен, нужна́, на́до, до́лжен',
          minutes: 5,
          data: {
            questions: [
              pick('Мне … спра́вка.', ['ну́жен', 'нужна́', 'нужны́'], 1, 'спра́вка — она́.'),
              pick('Ей … па́спорт.', ['ну́жен', 'нужна́', 'на́до'], 0, 'па́спорт — он.'),
              pick('Нам … де́ньги.', ['ну́жно', 'нужна́', 'нужны́'], 2, "де́ньги — ko'plik."),
              pick('… до́лжен идти́.', ['Мне', 'Я'], 1, 'до́лжен bilan → я.'),
              typed('… на́до рабо́тать. (Жасу́р)', 'Жасу́ру', 'kimga → +у.'),
              pick(
                'Мне нра́вится … .',
                ['твоя́ ко́мната', 'твою́ ко́мнату'],
                0,
                "Narsa o'zgarmaydi: u — ega."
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
              word('Мне о́чень нра́вится.', 'Menga juda yoqyapti.'),
              word('Мне ну́жен врач.', 'Menga shifokor kerak.'),
              word('Нам на́до идти́.', 'Borishimiz kerak.'),
              word('Э́то сро́чно?', 'Bu shoshilinchmi?'),
              word('Извини́те, мне пора́.', 'Kechirasiz, ketishim kerak.'),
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
              typed('… нра́вится Ташке́нт. (они́)', 'им', 'они́ → им.'),
              pick('Мне … ру́чка.', ['ну́жен', 'нужна́'], 1, 'ру́чка — она́.'),
              pick(
                '«сро́чно» — bu…',
                ['muhim', 'shoshilinch', 'yaxshiroq'],
                1,
                'сро́чно — shoshilinch.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Мне на́до позвони́ть.', 'Вам на́до позвони́ть.', 'Нам на́до позвони́ть.'],
                2,
                "Qo'ng'iroq qilishimiz kerak.",
                'Нам на́до позвони́ть.'
              ),
              pick('Она́ … рабо́тать.', ['до́лжен', 'должна́', 'на́до'], 1, 'она́ → должна́.'),
              pick(
                '«О́чень жаль» — bu…',
                ['Juda afsus', 'Juda muhim', 'Vaqti keldi'],
                0,
                'жаль — afsus.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: nima yoqishini, nima kerakligini va nima shartligini aytaman.

**Ertaga:** ish chati. Dima bitta xabarni noto'g'ri odamga jo'natadi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 4-kun
    {
      slug: 'xabar-yozish',
      title: 'Xabar va chat',
      summary:
        "Ish chatini o'qiysiz va uchta haqiqiy xabar yozasiz: so'rov, tasdiq, uzr. Qisqartmalarni ham tushunasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('Мне … па́спорт.', ['ну́жен', 'нужна́'], 0, 'па́спорт — он.'),
              typed('… нра́вится чай. (вы)', 'вам', 'вы → вам.'),
              pick(
                '«обяза́тельно» — bu…',
                ['albatta', 'taxminan', 'balki'],
                0,
                'обяза́тельно — albatta.'
              ),
              typed('Я … быть там. (majburman, erkak)', 'до́лжен', 'erkak → до́лжен.'),
              pick('… за по́мощь!', ['Извини́те', 'Спаси́бо'], 1, 'Yordam uchun rahmat!'),
              pick(
                'Nimani eshitdingiz?',
                ['Э́то ва́жно.', 'Э́то сро́чно.', 'Э́то мо́жно.'],
                1,
                'Bu shoshilinch.',
                'Э́то сро́чно.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: chat",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('сообще́ние', 'xabar', { hint: 'saapshyeniye', example: 'Вам сообще́ние.' }),
              word('отве́тить', 'javob bermoq', {
                hint: 'atvyetit',
                example: 'Мне на́до отве́тить ему́.',
              }),
              word('написа́ть', 'yozmoq (bir marta)', {
                hint: 'napisat',
                example: 'Я хочу́ написа́ть вам.',
              }),
              word('фо́то', 'surat', { hint: 'fota', example: 'Вот фо́то ко́мнаты.' }),
              word('лока́ция', 'lokatsiya', {
                hint: 'lakatsiya',
                example: 'Мне нужна́ ва́ша лока́ция.',
              }),
              word('ссы́лка', 'havola', { hint: 'ssilka', example: 'Вот ссы́лка.' }),
              word('файл', 'fayl', { hint: 'fayl', example: 'Я не ви́жу файл.' }),
              word('гру́ппа', 'guruh', { hint: 'gruppa', example: 'Напиши́те в гру́ппу.' }),
              word('подтверди́ть', 'tasdiqlamoq', {
                hint: 'pattvirdit',
                example: 'На́до подтверди́ть вре́мя.',
              }),
              word('Спаси́бо за отве́т!', 'Javob uchun rahmat!', { hint: 'spasiba za atvyet' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '59-epizod: «Не туда!»',
          minutes: 8,
          core: true,
          body: `22-may, juma. Xostelning ish chatida Sergey Petrovich ham bor: Rustam aka uni kecha qo'shgan. Dima buni bilmaydi…

**Yordamchi so'zlar** (yodlash shart emas): **удали́ть** — o'chirmoq; **прочита́л** — o'qib bo'ldi; **смешно́** — kulgili.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Xabar ketdi',
                lines: [
                  line('dima', 'Вот! Я написа́л в гру́ппу!', 'Mana! Guruhga yozdim!'),
                  line('lena', 'Ди́ма… Что ты написа́л?', 'Dima… Nima yozding?'),
                  line(
                    'dima',
                    '«Инжене́ры ску́чные. Им нра́вится то́лько тишина́. И фо́то Ба́рсика.»',
                    '«Muhandislar zerikarli. Ularga faqat sukunat yoqadi. Va Barsikning surati.»'
                  ),
                  line(
                    'jasur',
                    'Ди́ма! В гру́ппе — Серге́й Петро́вич!',
                    'Dima! Guruhda Sergey Petrovich bor!'
                  ),
                  line(
                    'dima',
                    'Что?! Сро́чно! Как удали́ть сообще́ние?!',
                    "Nima?! Shoshilinch! Xabarni qanday o'chirsa bo'ladi?!"
                  ),
                  line('lena', 'По́здно. Он уже́ прочита́л.', "Kech. U allaqachon o'qib bo'ldi."),
                ],
              },
              {
                title: '2-sahna. Uzr',
                lines: [
                  line(
                    'jasur',
                    'Ему́ на́до написа́ть. Сейча́с. Я пишу́.',
                    'Unga yozish kerak. Hozir. Men yozaman.'
                  ),
                  line(
                    'jasur',
                    '«Серге́й Петро́вич, извини́те, пожа́луйста. Э́то была́ оши́бка. Нам о́чень жаль.»',
                    '«Sergey Petrovich, kechiring, iltimos. Bu xato edi. Biz juda afsusdamiz.»'
                  ),
                  line('lena', 'Хорошо́ написа́л. Отпра́вил?', "Yaxshi yozding. Jo'natdingmi?"),
                  line(
                    'jasur',
                    'Отпра́вил. Он пи́шет… Пи́шет… Пи́шет…',
                    "Jo'natdim. Yozyapti… Yozyapti… Yozyapti…"
                  ),
                  line('dima', 'Мне пло́хо…', 'Men yomon ahvoldaman…'),
                  line('jasur', '«Кот отли́чный. Как его́ зову́т?»', "«Mushuk zo'r ekan. Oti nima?»"),
                ],
              },
            ],
            choice: pick(
              'Ishga oid savolingizga tez javob berishdi. Nima yozasiz?',
              ['Спаси́бо за отве́т!', 'По́здно.', 'Как удали́ть?'],
              0,
              'Спаси́бо за отве́т! — chatdagi eng foydali ibora.'
            ),
            after:
              'Barsikning surati vaziyatni qutqardi. Lekin darrov yangi xabar keldi: «Можно цену меньше? И можно приехать в пять утра?» Endi muloyim rad etishni bilish kerak.',
          },
        },
        {
          type: 'grammar',
          title: 'Yaxshi ish xabari',
          minutes: 5,
          body: `**Uch gaplik formula:** salom → gap → keyingi qadam.

> Здра́вствуйте, Серге́й Петро́вич! Ко́мнаты гото́вы. Подтверди́те, пожа́луйста, вре́мя.

*(гото́вы — tayyor)*

**Спаси́бо за…** + "-ni" shakli: за отве́т, за по́мощь, за рабо́т**у**, за информа́ци**ю**.

**Fe'l juftlari.** Chatda ko'pincha **tugagan** ish kerak:

| Jarayon | Tugadi | Chatda |
|---|---|---|
| писа́ть | **на**писа́ть | Я написа́л. |
| отправля́ть | отпра́в**ить** | Я отпра́вил файл. |
| отвеча́ть | отве́т**ить** | Он отве́тил. |

(To'liq qoidasi — 14-haftada. Hozircha tayyor shakl.)

**Qisqartmalar** — tanishlar yozadi, siz mijozga yozmang:

- **спс** — спаси́бо
- **ок** — хорошо́
- **пжл** — пожа́луйста
- **норм** — норма́льно

> Rus chatida bitta qavs **)** — tabassum. «Хорошо́)» — do'stona ohang.`,
          data: {
            hide: 'ru',
            words: [
              word('Я отпра́вил вам файл.', "Sizga fayl jo'natdim. (erkak)"),
              word('Подтверди́те, пожа́луйста, вре́мя.', 'Vaqtni tasdiqlang, iltimos.'),
              word('Спаси́бо за рабо́ту!', 'Ish uchun rahmat!'),
              word('Отпра́вьте мне лока́цию, пожа́луйста.', "Menga lokatsiya jo'nating, iltimos."),
            ],
          },
        },
        {
          type: 'exercise',
          title: "O'qing va yozing: ish chati",
          minutes: 11,
          body: `**O'qing (4 daqiqa).**

> **Чинор. Работа**
>
> **Рустам, 9:02.** Доброе утро! Завтра в 10 встреча. Всем обязательно быть.
>
> **Лена, 9:05.** Хорошо. Где?
>
> **Рустам, 9:06.** В офисе. Локацию отправил.
>
> **Дима, 9:40.** Можно в 11? Мне надо к врачу.
>
> **Рустам, 9:41.** Нет, Дима. К врачу лучше после обеда.
>
> **Жасур, 9:45.** Подтверждаю, буду в 10. Нужны документы?
>
> **Рустам, 9:47.** Да, договор. Вот файл. Спасибо за вопрос!

*(всем — hammaga; подтвержда́ю — tasdiqlayman; бу́ду — bo'laman)*

**Savollar:** 1) Uchrashuv qachon va qayerda? 2) Dima nega vaqtni o'zgartirmoqchi? 3) Qaysi hujjat kerak?

**Javoblar:** 1) Ertaga 10 da, ofisda. 2) Shifokorga borishi kerak. 3) Shartnoma.

**Yozing (7 daqiqa).** Uchta xabar, har biri 2–3 gap:

1. **So'rov.** Hamkasbingizdan fayl yoki lokatsiya so'rang. Shoshilinchmi? Ayting.
2. **Tasdiq.** Boshliq: «Встреча в субботу в 9. Подтвердите». Javob yozing.
3. **Uzr.** Kechikyapsiz: sabab va qachon yetib borishingiz.

**Namuna (oldin o'zingiz yozing):**

1. «Здравствуйте, Лена! Отправьте мне, пожалуйста, договор. Это срочно.»
2. «Доброе утро! Подтверждаю. Буду в субботу в 9.»
3. «Извините, я опаздываю: здесь пробка. Буду через 15 минут.»`,
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 4,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Напиши́те мне, пожа́луйста.', 'Menga yozing, iltimos.'),
              word('Вот фо́то и лока́ция.', 'Mana surat va lokatsiya.'),
              word('Я ещё не отве́тил ему́.', 'Unga hali javob bermadim. (erkak)'),
              word('Извини́те, э́то сообще́ние не вам.', 'Kechirasiz, bu xabar sizga emas.'),
              word('Спаси́бо за отве́т!', 'Javob uchun rahmat!'),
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
              pick('«сообще́ние» — bu…', ['xabar', 'havola', 'surat'], 0, 'сообще́ние — xabar.'),
              typed('Спаси́бо за … . (рабо́та)', 'рабо́ту', 'за + -у.'),
              pick('«спс» — bu…', ['спаси́бо', 'пожа́луйста', 'сро́чно'], 0, 'спс = спаси́бо.'),
              pick(
                'Nimani eshitdingiz?',
                ['Отпра́вьте мне файл.', 'Отпра́вьте мне фо́то.', 'Я отпра́вил вам файл.'],
                1,
                "Menga surat jo'nating.",
                'Отпра́вьте мне фо́то.'
              ),
              typed('Я написа́л … . (нача́льник)', 'нача́льнику', 'kimga → +у.'),
              pick(
                '«подтверди́ть» — bu…',
                ['tasdiqlamoq', "o'chirmoq", 'javob bermoq'],
                0,
                'подтверди́ть — tasdiqlamoq.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: ish chatini o'qiyman; so'rov, tasdiq va uzr yozaman.

**Ertaga:** «К сожалению, нет». Yo'q deysiz, lekin mijoz xursand bo'lib qoladi. Bu mumkinmi?`,
        },
      ],
    },
    // ------------------------------------------------------------------ 5-kun
    {
      slug: 'iltimos-va-rad',
      title: 'Muloyim iltimos va rad etish',
      summary:
        '«Вы не могли́ бы…?», «К сожале́нию…», «С удово́льствием!»: iltimos, rozilik va muloyim rad javobini rollarda mashq qilasiz.',
      items: [
        {
          type: 'quiz',
          title: 'Eslash',
          minutes: 5,
          data: {
            questions: [
              pick('«ссы́лка» — bu…', ['havola', 'fayl', 'guruh'], 0, 'ссы́лка — havola.'),
              typed('Напиши́те … . (сестра́)', 'сестре́', 'kimga → -е.'),
              typed('Спаси́бо за … . (отве́т)', 'отве́т', "undosh — o'zgarmaydi."),
              pick('Мне … идти́.', ['на́до', 'ну́жен', 'до́лжен'], 0, "fe'l bilan → на́до."),
              pick(
                'Hamma uchun shart:',
                ['обяза́тельно', 'лу́чше', 'жаль'],
                0,
                'обяза́тельно — shart.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Подтверди́те вре́мя.', 'Повтори́те вре́мя.', 'Напиши́те вре́мя.'],
                0,
                'Vaqtni tasdiqlang.',
                'Подтверди́те вре́мя.'
              ),
            ],
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar: muloyimlik",
          minutes: 6,
          core: true,
          data: {
            vocab: true,
            words: [
              word('мочь', 'qila olmoq', { hint: 'moch', example: 'Я не могу́ говори́ть.' }),
              word('Вы не могли́ бы…?', '…a olmaysizmi? (juda muloyim)', {
                hint: 'vi ni magli bi',
                example: 'Вы не могли́ бы помо́чь?',
              }),
              word('помо́чь', 'yordam bermoq (bir marta)', {
                hint: 'pamoch',
                example: 'Вам помо́чь?',
              }),
              word('попроси́ть', "so'ramoq, iltimos qilmoq", {
                hint: 'paprasit',
                example: 'Мо́жно вас попроси́ть?',
              }),
              word('К сожале́нию…', 'Afsuski…', {
                hint: 'k sajalyeniyu',
                example: 'К сожале́нию, я не могу́.',
              }),
              word('С удово́льствием!', 'Jon deb! Mamnuniyat bilan!', { hint: 's udavolstviyem' }),
              word('Не́ за что.', 'Arzimaydi.', { hint: 'nye za shto' }),
              word('Ничего́ стра́шного.', "Hechqisi yo'q.", { hint: 'nichivo strashnava' }),
              word('мину́тку', 'bir daqiqa (muloyim)', {
                hint: 'minutku',
                example: 'Мину́тку, пожа́луйста.',
              }),
              word('Подожди́те, пожа́луйста.', 'Kutib turing, iltimos.', { hint: 'padajditi' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: '60-epizod: «К сожалению, нет»',
          minutes: 8,
          core: true,
          body: `Juma kechqurun. Sergey Petrovich yana qo'ng'iroq qildi. Bu safar go'shakni hech kim Jasurdan tortib olmaydi.

**Yordamchi so'zlar** (yodlash shart emas): **цена́** — narx; **в пять утра́** — ertalab beshda; **ка́мера хране́ния** — yuk saqlash joyi; **договори́лись** — kelishdik.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Ikki iltimos',
                lines: [
                  line(
                    'viktor',
                    'Жасу́р, вы не могли́ бы сде́лать ски́дку?',
                    'Jasur, chegirma qilib bera olmaysizmi?',
                    'Sergey Petrovich'
                  ),
                  line(
                    'jasur',
                    'Мину́тку… Да, для гру́ппы есть ски́дка — де́сять проце́нтов.',
                    "Bir daqiqa… Ha, guruh uchun chegirma bor — o'n foiz."
                  ),
                  line(
                    'viktor',
                    'Прекра́сно! И ещё: мо́жно прие́хать в пять утра́?',
                    "Ajoyib! Yana bitta: ertalab beshda kelsak bo'ladimi?",
                    'Sergey Petrovich'
                  ),
                  line(
                    'jasur',
                    'К сожале́нию, в пять ко́мнаты ещё не гото́вы.',
                    'Afsuski, beshda xonalar hali tayyor emas.'
                  ),
                  line('viktor', 'Жаль…', 'Afsus…', 'Sergey Petrovich'),
                  line(
                    'jasur',
                    'Но вы мо́жете за́втракать у нас! А ве́щи — в ка́мере хране́ния.',
                    'Lekin bizda nonushta qilishingiz mumkin! Narsalar esa yuk saqlash joyida turadi.'
                  ),
                ],
              },
              {
                title: '2-sahna. Kelishuv',
                lines: [
                  line(
                    'viktor',
                    'За́втрак в пять утра́? Вы мо́жете?',
                    'Ertalab beshda nonushtami? Qila olasizlarmi?',
                    'Sergey Petrovich'
                  ),
                  line(
                    'jasur',
                    'С удово́льствием! Нача́льнику нра́вится гото́вить у́тром.',
                    'Jon deb! Boshliqqa ertalab ovqat tayyorlash yoqadi.'
                  ),
                  line(
                    'viktor',
                    'Договори́лись! Де́сять челове́к, пя́того ию́ня. Спаси́бо вам!',
                    "Kelishdik! O'n kishi, beshinchi iyunda. Sizga rahmat!",
                    'Sergey Petrovich'
                  ),
                  line('jasur', 'Не́ за что! До свида́ния!', 'Arzimaydi! Xayr!'),
                  line('rustam', 'Жасу́р… Кто тебе́ помога́л?', 'Jasur… Senga kim yordam berdi?'),
                  line('jasur', 'Никто́. Я сам. Апчхи́!', "Hech kim. O'zim. Apchxu!"),
                ],
              },
            ],
            choice: pick(
              "Hamkasbingiz bugun smenani almashishni so'rayapti, qila olmaysiz:",
              ['Нет.', 'К сожале́нию, сего́дня не могу́. Мо́жет быть, за́втра?', 'С удово́льствием!'],
              1,
              'Muloyim rad: afsus + sabab yoki boshqa taklif. (мо́жет быть — balki)'
            ),
            after:
              "Rustam aka indamay choy quydi va stakanni Jasurning oldiga qo'ydi. Bu uning tilida «zo'r» degani. Faqat… Jasurning ko'zlari qizargan, tomog'i qirilyapti. «Apchxu!»",
          },
        },
        {
          type: 'grammar',
          title: 'Мочь va «к врачу́»',
          minutes: 6,
          body: `**Мочь** — qila olmoq. O'rtada **г → ж** almashadi:

| | | | |
|---|---|---|---|
| я | мо**г**у́ | мы | мо́**ж**ем |
| ты | мо́**ж**ешь | вы | мо́**ж**ете |
| он | мо́**ж**ет | они́ | мо́**г**ут |

O'tgan zamon: он мог, она́ могла́, они́ могли́.

**Iltimos zinapoyasi** — pastdan yuqoriga muloyimroq:

1. Помоги́те! — Yordam bering!
2. Помоги́те, **пожа́луйста**.
3. **Вы мо́жете** помо́чь?
4. **Вы не могли́ бы** помо́чь? ← notanish va mijozga

**Muloyim rad — uch qadam:** К сожале́нию, не могу́ → sabab → boshqa taklif.

**К + кому́ — kimning oldiga:**

| Odam oldiga | Joyga |
|---|---|
| к врач**у́** | в больни́цу |
| к ма́м**е** | домо́й |
| к нача́льник**у** | в кабине́т |

10-haftadagi «как пройти́ **к метро́, к вокза́лу**» ham shu shakl: biror narsa tomon.`,
          data: {
            hide: 'ru',
            words: [
              word('Я не могу́ сейча́с говори́ть.', 'Hozir gaplasha olmayman.'),
              word('Вы не могли́ бы повтори́ть?', 'Takrorlab yubora olmaysizmi?'),
              word('Мне на́до к врачу́.', 'Shifokorga borishim kerak.'),
              word('К сожале́нию, мы не мо́жем.', 'Afsuski, qila olmaymiz.'),
              word('Я е́ду к бра́ту.', 'Akamnikiga ketyapman.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: "Rolli o'yin: iltimos, rozilik, rad",
          minutes: 7,
          body: `Ikkala rol ham sizniki. **Ohangga** e'tibor bering: iltimosda ovoz oxirida biroz ko'tariladi, rad javobida — yumshoq va sekin.

**1-sahna. Rozilik.** Hamkasb hisobotda yordam so'raydi.

- «Вы не могли́ бы помо́чь?» → «С удово́льствием!» → «Спаси́бо!» → «Не́ за что!»

**2-sahna. Muloyim rad.** Qo'shni yakshanba kuni yordam so'raydi, siz bandsiz.

- «К сожале́нию, …» → sabab → «Мо́жет быть, в суббо́ту?»

**3-sahna. Mijoz.** Mijoz kutishi kerak.

- «Мину́тку, пожа́луйста» → «Подожди́те, пожа́луйста, пять мину́т» → mijoz: «Ничего́ стра́шного»

Har sahnani **ikki marta** o'ynang, ikkinchisini ovozga yozing.

**Tekshiring:** rad javobida «нет» deb tashlab ketmadingizmi? Har safar **boshqa taklif** bo'ldimi?`,
        },
        {
          type: 'quiz',
          title: 'Qaysi biri mos?',
          minutes: 3,
          data: {
            questions: [
              pick(
                '«Спаси́бо!» ga javob:',
                ['Не́ за что.', 'К сожале́нию.', 'Мину́тку.'],
                0,
                'Не́ за что — arzimaydi.'
              ),
              pick(
                '«Извини́те, я опозда́л» ga javob:',
                ['С удово́льствием!', 'Ничего́ стра́шного.', 'Не́ за что.'],
                1,
                "Hechqisi yo'q."
              ),
              typed('Я не … . (мочь)', 'могу́', 'я могу́.'),
              typed('Вы … помо́чь? (мочь)', 'мо́жете', 'вы мо́жете.'),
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
              word('Вы не могли́ бы помо́чь?', 'Yordam bera olmaysizmi?'),
              word('С удово́льствием!', 'Jon deb!'),
              word('К сожале́нию, я не могу́.', 'Afsuski, qila olmayman.'),
              word('Подожди́те, пожа́луйста.', 'Kutib turing, iltimos.'),
              word('Ничего́ стра́шного.', "Hechqisi yo'q."),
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
              typed('Он не … прие́хать. (мочь)', 'мо́жет', 'он мо́жет.'),
              pick(
                'Eng muloyim iltimos:',
                ['Помоги́те!', 'Вы не могли́ бы помо́чь?', 'Вы мо́жете помо́чь?'],
                1,
                'Вы не могли́ бы…? — eng muloyim.'
              ),
              typed('Мне на́до к … . (врач)', 'врачу́', 'к + кому́ → +у.'),
              pick(
                'Nimani eshitdingiz?',
                ['К сожале́нию, его́ нет.', 'К сожале́нию, её нет.', 'К сча́стью, он здесь.'],
                0,
                "Afsuski, u yo'q.",
                'К сожале́нию, его́ нет.'
              ),
              pick(
                '«С удово́льствием» — bu…',
                ['Afsuski', 'Jon deb', 'Arzimaydi'],
                1,
                'С удово́льствием — jon deb.'
              ),
              pick('Она́ не … прийти́ вчера́.', ['мог', 'могла́', 'могли́'], 1, 'она́ → могла́.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: muloyim so'rayman; rozi bo'laman; yo'q deyman, lekin munosabatni buzmayman.

**Ertaga:** dam olamiz. Ikki dugona telefonda gaplashadi, bir buvi esa nevarasini uylantirmoqchi.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6-kun
    {
      slug: 'dam-12-qongiroq',
      title: "Dam: qo'ng'iroqlar",
      summary:
        "Yangi so'z yo'q. Haqiqiy telefon suhbati, Vanya va buvisi haqida hikoya, xostel chati.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: 1–12-haftalar',
          minutes: 5,
          core: true,
          data: {
            questions: [
              typed('Я звоню́ … . (друг)', 'дру́гу', 'kimga → +у.'),
              typed('Нет … . (связь)', 'свя́зи', 'ь (она́) → и.'),
              pick('Мне … маши́на.', ['ну́жен', 'нужна́'], 1, 'маши́на — она́.'),
              pick('Я е́ду … .', ['к сестре́', 'в сестру́'], 0, 'odam oldiga → к + кому́.'),
              typed('Мы … помо́чь. (мочь)', 'мо́жем', 'мы мо́жем.'),
              pick('три́дцать оди́н …', ['год', 'го́да', 'лет'], 0, 'oxirgi raqam 1 → год.'),
              pick(
                'Nimani eshitdingiz?',
                ['Мне нра́вится здесь.', 'Нам нра́вится здесь.', 'Вам нра́вится здесь?'],
                1,
                'Bizga bu yer yoqadi.',
                'Нам нра́вится здесь.'
              ),
            ],
          },
        },
        {
          type: 'video',
          title: 'Buvining syurprizi',
          minutes: 8,
          core: true,
          url: 'https://www.youtube.com/watch?v=vD3mQXYHxN4',
          sourceName: 'Learn Russian with Anya and Ivan',
          body: `Vanya buvisinikiga keldi. Buvisi uni pirojki bilan siylaydi, keyin birdan bir qizning suratini ko'rsatadi! **Тебе́ нужна́…**, **позвони́ ей**, **мне хорошо́** — haftaning butun grammatikasi shu yerda.

Yordamchi so'zlar: **пирожки́** — pirojki; **внук** — nevara (o'g'il); **де́вушка** — qiz; **худо́й** — ozg'in; **обеща́ю** — va'da beraman.

**Vazifa.** Katya qayerda ishlaydi va nimani yaxshi ko'radi? Vanya unga qachon qo'ng'iroq qilmoqchi?

Javob: maktabda ishlaydi; ovqat tayyorlash va futbolni yaxshi ko'radi. Ertaga kunduzi.`,
        },
        {
          type: 'video',
          title: "Telefonda: qachon ko'rishamiz?",
          minutes: 6,
          url: 'https://www.youtube.com/watch?v=j0vRMMRviR4',
          sourceName: "Olisiia's Russian Club",
          body: `Ikki dugona telefonda uchrashuv vaqtini kelishyapti. Video 3 daqiqa: **ikki marta** ko'ring.

Yordamchi so'zlar: **поговори́ть** — gaplashmoq; **встре́тимся** — uchrashamiz; **уви́димся** — ko'rishamiz; **в полови́не тре́тьего** — ikki yarimda; **прове́рю** — tekshiraman.

**Vazifa.** Avval soat nechaga kelishishdi? Nega vaqt o'zgardi va oxirgi vaqt qaysi?

Javob: uchga. Ikki yarimda boshqa uchrashuvi bor ekan. Oxirida — to'rtga.`,
        },
        {
          type: 'words',
          title: "Ikkinchi to'lqin: 5-hafta",
          minutes: 6,
          body: SELF_TEST,
          data: {
            hide: 'ru',
            words: [
              word('Где вы живёте?', 'Qayerda yashaysiz?'),
              word('Мой брат рабо́тает на заво́де.', 'Akam zavodda ishlaydi.'),
              word('Извини́те, где нахо́дится банк?', 'Kechirasiz, bank qayerda joylashgan?'),
              word('Како́й у вас а́дрес?', 'Manzilingiz qanday?'),
              word('Я живу́ на второ́м этаже́.', 'Ikkinchi qavatda yashayman.'),
              word('Вы по́мните мой но́мер?', 'Raqamim esingizdami?'),
              word('Я не по́мню.', "Esimda yo'q."),
            ],
          },
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi: Dimaning xabarlari',
          minutes: 5,
          core: true,
          body: "Dima bir kunda oltita xabar yozdi. O'qing, tinglang, keyin tarjimani oching. Oxirgi xabar kimga?",
          data: {
            hide: 'uz',
            words: [
              word(
                '«Руста́м-ака́, мне жаль. Э́то была́ оши́бка.»',
                '«Rustam aka, afsusdaman. Bu xato edi.»'
              ),
              word(
                '«Ле́на, помоги́ мне! Он не отвеча́ет!»',
                '«Lena, menga yordam ber! U javob bermayapti!»'
              ),
              word(
                '«Серге́й Петро́вич, вам нра́вится колбаса́?»',
                '«Sergey Petrovich, sizga kolbasa yoqadimi?»'
              ),
              word(
                '«Жасу́р, ты где? Тебе́ пло́хо? Я иду́ к тебе́!»',
                '«Jasur, qayerdasan? Ahvoling yomonmi? Oldingga ketyapman!»'
              ),
              word(
                '«Нилуфа́р, ты мо́жешь прийти́? Жасу́ру ну́жен врач.»',
                '«Nilufar, kela olasanmi? Jasurga shifokor kerak.»'
              ),
              word(
                '«Ма́ма, у меня́ всё хорошо́. Я тебе́ за́втра позвоню́.»',
                "«Oyi, menda hammasi yaxshi. Senga ertaga qo'ng'iroq qilaman.»"
              ),
            ],
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 7-kun
    {
      slug: 'nazorat-12',
      title: '12-nazorat: telefon orqali',
      summary: "15 savolli test va og'zaki nazorat: haqiqiydek telefon suhbati.",
      items: [
        {
          type: 'quiz',
          title: '12-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Izoh oxirida qaysi kunni takrorlash kerakligi yozilgan.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              typed('Я пишу́ … . (ма́ма)', 'ма́ме', 'а → е (1-kun).'),
              typed('Он помога́ет … . (брат)', 'бра́ту', 'undosh → +у (1-kun).'),
              typed('Позвони́те … за́втра. (мы)', 'нам', 'мы → нам (1-kun).'),
              pick(
                '«показа́ть» — bu…',
                ["ko'rsatmoq", 'bermoq', "jo'natmoq"],
                0,
                "показа́ть — ko'rsatmoq (1-kun)."
              ),
              pick('Ле́ны нет. Что … переда́ть?', ['ей', 'её', 'она́'], 0, 'kimga → ей (2-kun).'),
              typed(
                'Oxirgi ikki raqam?',
                ['67', 'шестьдеся́т семь'],
                '67 (2-kun).',
                'Девяно́сто, сто два́дцать три, со́рок пять, шестьдеся́т семь.'
              ),
              pick(
                'Nimani eshitdingiz?',
                ['Вас пло́хо слы́шно.', 'Вас хорошо́ слы́шно.', 'Нас пло́хо слы́шно?'],
                0,
                'Sizni yomon eshityapman (2-kun).',
                'Вас пло́хо слы́шно.'
              ),
              pick(
                '… нра́вится э́та рабо́та.',
                ['Я', 'Мне', 'Меня́'],
                1,
                'kimga yoqadi → мне (3-kun).'
              ),
              pick('Ему́ … спра́вка.', ['ну́жен', 'нужна́', 'на́до'], 1, 'спра́вка — она́ (3-kun).'),
              pick(
                'Она́ … быть здесь в де́вять.',
                ['на́до', 'должна́', 'до́лжен'],
                1,
                'она́ → должна́ (3-kun).'
              ),
              typed('Спаси́бо за … . (рабо́та)', 'рабо́ту', 'за + -у (4-kun).'),
              pick(
                '«подтверди́ть» — bu…',
                ['tasdiqlamoq', "jo'natmoq", 'kutmoq'],
                0,
                'подтверди́ть — tasdiqlamoq (4-kun).'
              ),
              typed('Я не … прийти́. (мочь)', 'могу́', 'я могу́ (5-kun).'),
              typed('Я иду́ к … . (врач)', 'врачу́', 'к + кому́ (5-kun).'),
              pick(
                '«Спаси́бо!» — «…»',
                ['Не́ за что.', 'Жаль.', 'Мину́тку.'],
                0,
                'Не́ за что — arzimaydi (5-kun).'
              ),
            ],
          },
        },
        // ---------------------------------------------- Kundalik hayot
        {
          type: 'words',
          title: "Missiya so'zlari: xizmatga qo'ng'iroq",
          minutes: 4,
          goal: 'life',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('записа́ться', 'yozilmoq (qabulga)', {
                hint: 'zapisatsa',
                example: 'Я хочу́ записа́ться к врачу́.',
              }),
              word('на како́е вре́мя?', 'qaysi vaqtga?', { hint: 'na kakoye vryemya' }),
              word('Вам удо́бно?', 'Sizga qulaymi?', { hint: 'vam udobna' }),
              word('отмени́ть', 'bekor qilmoq', { hint: 'atminit' }),
              word('Не клади́те тру́бку.', "Go'shakni qo'ymang.", { hint: 'ni kladiti trupku' }),
              word('Вы не туда́ попа́ли.', 'Raqamni adashtirdingiz.', { hint: 'vi ni tuda papali' }),
              word('автоотве́тчик', 'avtojavob', { hint: 'aftaatvyetchik' }),
              word('Я вас слу́шаю.', 'Sizni eshityapman.', { hint: 'ya vas slushayu' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: "Namuna: sartaroshxonaga qo'ng'iroq",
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
                    'Парикма́херская, здра́вствуйте! Слу́шаю вас.',
                    'Sartaroshxona, assalomu alaykum! Eshitaman.',
                    'Xodim'
                  ),
                  line(
                    'madina',
                    'Здра́вствуйте! Я хочу́ записа́ться на суббо́ту.',
                    'Assalomu alaykum! Shanbaga yozilmoqchiman.',
                    'Siz'
                  ),
                  line('viktor', 'В де́сять вам удо́бно?', "O'nda sizga qulaymi?", 'Xodim'),
                  line(
                    'madina',
                    'К сожале́нию, в де́сять я не могу́. А в двена́дцать мо́жно?',
                    "Afsuski, o'nda kela olmayman. O'n ikkida bo'ladimi?",
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Мину́тку… Да, мо́жно. Как вас зову́т?',
                    "Bir daqiqa… Ha, bo'ladi. Ismingiz nima?",
                    'Xodim'
                  ),
                  line('madina', 'Мади́на. Мой но́мер вам ну́жен?', 'Madina. Raqamim kerakmi?', 'Siz'),
                  line(
                    'viktor',
                    'Нет, спаси́бо, я ви́жу. Ждём вас!',
                    "Yo'q, rahmat, ko'rib turibman. Kutamiz!",
                    'Xodim'
                  ),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: "Qo'ng'iroqda nima deysiz?",
          minutes: 3,
          goal: 'life',
          data: {
            questions: [
              pick(
                'Vaqt sizga mos emas:',
                ['К сожале́нию, в де́сять я не могу́.', 'Нет.', 'Вы не туда́ попа́ли.'],
                0,
                'Muloyim rad + yangi taklif.'
              ),
              pick(
                "Sizga adashib qo'ng'iroq qilishdi:",
                ['Вы не туда́ попа́ли.', 'Ждём вас!', 'Не́ за что.'],
                0,
                'Raqamni adashtirdingiz.'
              ),
              pick(
                "Kutishingizni so'rashdi. Nima deyishdi?",
                ["Go'shakni qo'ymang", "Qayta qo'ng'iroq qiling"],
                0,
                'Не клади́те тру́бку.',
                'Мину́тку, не клади́те тру́бку.'
              ),
              typed(
                'Soat nechaga yozishdi?',
                ['12', '12:00', 'двена́дцать', 'на двена́дцать'],
                'на двена́дцать.',
                'Хорошо́, суббо́та, на двена́дцать.'
              ),
            ],
          },
        },
        {
          type: 'exercise',
          title: "Og'zaki nazorat: telefon suhbati",
          minutes: 10,
          goal: 'life',
          body: `Bu — haftaning **og'zaki nazorati**. Telefonni qulog'ingizga tuting: ekranga qarash yo'q!

**1-qo'ng'iroq (siz qo'ng'iroq qilasiz).** Poliklinikaga yoki sartaroshxonaga yoziling: salom → nima kerak → vaqt → birinchi vaqt mos emas, muloyim rad → yangi vaqt → xayr.

**2-qo'ng'iroq (sizga qo'ng'iroq qilishdi).** Akangizni so'rashyapti, u uyda yo'q: «Его́ нет» → «Что ему́ переда́ть?» → ism va raqamni **qaytarib** ayting.

**3-qo'ng'iroq.** Aloqa yomon: «Вас пло́хо слы́шно» → «Я перезвоню́».

Uchalasini **ovozga yozing**, keyin tinglang.

**O'zingizni baholang**, har biriga 1 ball: skelet to'liq (salom, gap, xayr) · "kimga" shakllari to'g'ri · raqamni to'g'ri qaytardim · muloyim rad bor · 5 soniyadan uzoq to'xtamadim.

4–5 ball — a'lo. 3 dan kam — 2- va 5-kunlarni takrorlang.`,
        },
        // ---------------------------------------------- Ish
        {
          type: 'words',
          title: "Missiya so'zlari: ish qo'ng'irog'i",
          minutes: 4,
          goal: 'work',
          body: "Bu 8 ta so'z faqat missiya uchun. Keyingi kunlarda so'ralmaydi.",
          data: {
            vocab: true,
            words: [
              word('по по́воду зака́за', 'buyurtma yuzasidan', { hint: 'pa povadu zakaza' }),
              word('соедини́ть', "bog'lamoq (telefonda)", {
                hint: 'saidinit',
                example: 'Вас соедини́ть?',
              }),
              word('на совеща́нии', 'majlisda', {
                hint: 'na savishaniyi',
                example: 'Он на совеща́нии.',
              }),
              word('доба́вочный', 'ichki raqam', { hint: 'dabavachniy' }),
              word('перенести́', "ko'chirmoq (vaqtni)", {
                hint: 'pirinisti',
                example: 'Мо́жно перенести́ встре́чу?',
              }),
              word('Не клади́те тру́бку.', "Go'shakni qo'ymang.", { hint: 'ni kladiti trupku' }),
              word('Как вас предста́вить?', 'Sizni kim deb tanishtiray?', {
                hint: 'kak vas pritstavit',
              }),
              word('Я ему́ переда́м.', 'Unga yetkazaman.', { hint: 'ya yimu piridam' }),
            ],
          },
        },
        {
          type: 'dialog',
          title: "Namuna: boshliqni so'rashyapti",
          minutes: 4,
          goal: 'work',
          body: 'Tinglang, keyin «Siz» satrlarini ovoz chiqarib ayting.',
          data: {
            scenes: [
              {
                title: 'Ofisda',
                lines: [
                  line(
                    'madina',
                    'До́брый день! Компа́ния «Мост», слу́шаю вас.',
                    'Xayrli kun! «Most» kompaniyasi, eshitaman.',
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Здра́вствуйте! Позови́те, пожа́луйста, дире́ктора.',
                    'Assalomu alaykum! Direktorni chaqirib bering, iltimos.',
                    'Mijoz'
                  ),
                  line(
                    'madina',
                    'К сожале́нию, он на совеща́нии. Как вас предста́вить?',
                    'Afsuski, u majlisda. Sizni kim deb tanishtiray?',
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Ивано́в. Я по по́воду зака́за. Э́то сро́чно.',
                    'Ivanov. Buyurtma yuzasidan. Bu shoshilinch.',
                    'Mijoz'
                  ),
                  line(
                    'madina',
                    'Поня́тно. Я ему́ переда́м. Како́й у вас но́мер?',
                    'Tushunarli. Unga yetkazaman. Raqamingiz qanday?',
                    'Siz'
                  ),
                  line(
                    'viktor',
                    'Он зна́ет мой но́мер. Спаси́бо вам!',
                    'U raqamimni biladi. Sizga rahmat!',
                    'Mijoz'
                  ),
                  line('madina', 'Не́ за что! До свида́ния!', 'Arzimaydi! Xayr!', 'Siz'),
                ],
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: "Ish qo'ng'irog'ida nima deysiz?",
          minutes: 3,
          goal: 'work',
          data: {
            questions: [
              pick(
                'Mijoz ismini bilmoqchisiz:',
                ['Как вас предста́вить?', 'Кто э́то?!', 'Ско́лько вам лет?'],
                0,
                'Как вас предста́вить? — eng professional savol.'
              ),
              pick(
                "Uchrashuv vaqtini o'zgartirmoqchisiz:",
                ['Мо́жно перенести́ встре́чу?', 'Я не хочу́.', 'Его́ нет.'],
                0,
                "перенести́ — ko'chirmoq."
              ),
              pick(
                'Direktor qayerda?',
                ['Majlisda', "Ta'tilda", 'Safarda'],
                0,
                'на совеща́нии — majlisda.',
                'К сожале́нию, дире́ктор на совеща́нии.'
              ),
              typed('Я … переда́м. (дире́ктор)', 'дире́ктору', 'kimga → +у.'),
            ],
          },
        },
        {
          type: 'exercise',
          title: "Og'zaki nazorat: ish qo'ng'irog'i",
          minutes: 10,
          goal: 'work',
          body: `Bu — haftaning **og'zaki nazorati**. Telefonni qulog'ingizga tuting: ekranga qarash yo'q!

**1-qo'ng'iroq (sizga qo'ng'iroq qilishdi).** Mijoz boshliqni so'raydi, u majlisda: kompaniya nomi → «К сожале́нию…» → «Как вас предста́вить?» → nima yuzasidan → «Я ему́ переда́м».

**2-qo'ng'iroq (siz qo'ng'iroq qilasiz).** Uchrashuvni ko'chirish kerak: salom → «Мо́жно перенести́ встре́чу?» → sabab → yangi vaqt → tasdiq.

**3-qadam. Yozma.** 1-qo'ng'iroq bo'yicha boshliqqa xabar yozing, 3 gap: kim, nima yuzasidan, shoshilinchmi.

Qo'ng'iroqlarni **ovozga yozing**, keyin tinglang.

**O'zingizni baholang**, har biriga 1 ball: skelet to'liq (salom, gap, xayr) · "kimga" shakllari to'g'ri · ism va sababni so'radim · muloyim iboralar bor · 5 soniyadan uzoq to'xtamadim.

4–5 ball — a'lo. 3 dan kam — 2- va 5-kunlarni takrorlang.`,
        },
        {
          type: 'exercise',
          title: 'Hafta yakuni',
          minutes: 5,
          body: `**Bu hafta siz:**

- telefonga javob berasiz va xabar qoldirasiz;
- nima yoqishi va nima kerakligini aytasiz;
- ish chatida so'rov, tasdiq va uzr yozasiz;
- muloyim so'raysiz va muloyim rad etasiz.

**Bitta ism, to'rtta oxir:**

| Savol | Ле́на | брат |
|---|---|---|
| kimni? | Ле́н**у** | бра́т**а** |
| kimning? kim yo'q? | Ле́н**ы** | бра́т**а** |
| kimga? | Ле́н**е** | бра́т**у** |

**Yozing (2 daqiqa):** «Мне нра́вится…», «Мне на́до…», «Я ча́сто звоню́…» — uchta gap.

**Keyingi hafta:** Jasur betob. «У меня́ боли́т го́рло…» Nilufar shifokor chaqiradi: tana a'zolari, dorixona va «Не дыши́те!»`,
        },
      ],
    },
  ],
};
