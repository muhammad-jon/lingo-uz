import type { CourseContent } from '../../src/server/content/format';

import { say } from './voice';

// ----------------------------------------------------------------------

export const week1: CourseContent['modules'][number] = {
  slug: 'h01-alifbo-va-salom',
  title: '1-hafta. Alifbo va birinchi salom',
  description: "33 harf, 45 so'z va ibora: o'qish, salomlashish, ismini aytish.",
  days: [
    {
      slug: 'alifbo-tanish-harflar',
      title: "Siz allaqachon o'qiy olasiz",
      summary:
        "Bugun 9 ta harf va 10 ta so'z. Ko'chadagi МЕТРО, КАССА, РЕСТОРАН yozuvlarini o'qiysiz. Kechasi esa Jasurning eshigini kimdir tirnaydi…",
      items: [
        {
          type: 'exercise',
          title: 'Kurs qanday ishlaydi va mening rejam',
          minutes: 3,
          body: `Xush kelibsiz! Bu kurs — Toshkentdagi «Chinor» xostelida ishlayotgan Jasur haqidagi hikoya. Jasur ham sizdek rus tilini noldan boshlaydi. 16 hafta ichida u — va siz — mehmon kutib olishni, do'konda, yo'lda, shifokor qabulida va ishda gaplashishni o'rganasiz.

Har kun 45 daqiqa atrofida. Vaqt bo'lmasa — faqat ★ belgili qismlarni qiling, bu ham hisobga o'tadi. Bir kun o'tkazib yuborsangiz, hech narsa yo'qolmaydi: reja shunchaki bir kunga suriladi.

Halol gap: 16 haftada erkin gapirib ketmaysiz. Lekin oddiy vaziyatlarda o'zingizni eplay olasiz — bu haqiqiy va'da.

**Hozir bitta ish qiling.** Quyidagi gapni to'ldirib, daftaringizga yoki telefoningizga yozib qo'ying:

«Men har kuni soat ____ da, ____ (qayerda) rus tili bilan shug'ullanaman. Agar o'sha payt band bo'lsam, ____ da qilaman.»

Aniq vaqt va joy yozgan odam rejasini bajarishi osonroq bo'ladi.

Ovozlar kompyuterda yaratilgan ([Piper](https://github.com/OHF-Voice/piper1-gpl)); ayol ovozi SOVA TTS «natasha» yozuvlari asosida ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), tezligi va balandligi o'zgartirilgan.`,
        },
        {
          type: 'quiz',
          title: 'Kirill harflarini bilasizmi? Tezkor tekshiruv (ixtiyoriy)',
          body: `Agar kirill harflarini bilsangiz, shu 10 ta so'zni ovoz chiqarib o'qing: ШКОЛА, ЖУРНАЛ, ЧАЙ, ЦЕНТР, ЮРИСТ, ЩИ, ЭТАЖ, МЫЛО, ОБЪЯВЛЕНИЕ, СЕМЬЯ. Keyin 5 ta savolga javob bering. Bilmasangiz — bu testni o'tkazib yuboring, hammasini o'rgatamiz.

5 tadan 5 ta va 10 ta so'zni qiynalmay o'qidingizmi? Unda bu haftadagi "harf" mashqlarini tez ko'zdan kechirib o'tsangiz bo'ladi. Lekin dialog, so'zlar va talaffuz qismlarini o'tkazib yubormang — ular hamma uchun yangi.`,
          data: {
            questions: [
              {
                question: "«ЖУРНАЛ» qanday o'qiladi?",
                options: ['"jurnal"', '"xurnal"', '"kurnal"'],
                answer: 0,
                explanation: 'Ж — "jurnal" so\'zidagi "j".',
              },
              {
                question: "«ЦЕНТР» qanday o'qiladi?",
                options: ['"sentr"', '"tsentr"', '"chentr"'],
                answer: 1,
                explanation:
                  'Ц — "ts". O\'zbekchada "sentr" deymiz, ruschada boshida aniq "ts" eshitiladi.',
              },
              {
                question: "«ЩИ» so'zidagi birinchi harf qanday tovush?",
                options: ['qattiq "sh"', '"ch"', 'uzun, yumshoq "sh"'],
                answer: 2,
                explanation: 'Щ — Ш dan yumshoqroq va uzunroq.',
              },
              {
                question: "«МЫЛО» so'zida «Ы» qanday tovush?",
                options: [
                  '"u"',
                  'qattiq "i" (o\'zbekcha "qiz" so\'zidagiga yaqin)',
                  "tovushi yo'q",
                ],
                answer: 1,
                explanation: 'Ы — И dan qattiqroq, til orqaroqda turadi.',
              },
              {
                question: "«СЕМЬЯ» qanday o'qiladi?",
                options: ['"sem-ya"', '"semba"', '"semiya"'],
                answer: 0,
                explanation: "Ь tovush bermaydi, М ni yumshatadi va Я ni ajratib o'qitadi.",
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: 'Bilasizmi?',
          minutes: 2,
          body: `Hali hech narsa o'rgatmadik. Shunchaki taxmin qiling — xato qilish mumkin.`,
          data: {
            questions: [
              {
                question: "Ko'chada yozuv: МЕТРО. Bu nima?",
                options: ['Metro', 'Maktab', 'Bozor'],
                answer: 0,
                explanation: 'М-Е-Т-Р-О. Faqat bitta ayyor harf bor: Р — bu "r".',
              },
              {
                question: 'Yozuv: РЕСТОРАН. Bu nima?',
                options: ['Dorixona', 'Restoran', '"Pektopah" degan joy'],
                answer: 1,
                explanation:
                  'Lotincha o\'qisangiz "PECTOPAH" chiqadi — bu eng mashhur xato. Ruschada Р = r, С = s, Н = n.',
              },
              {
                question: 'Yozuv: КАССА. Bu nima?',
                options: ['Kafe', 'Kassa', 'Kacha'],
                answer: 1,
                explanation: 'С — bu "s".',
              },
              {
                question: 'Yozuv: ТЕАТР. Bu nima?',
                options: ['Traktor', 'Tort', 'Teatr'],
                answer: 2,
                explanation: "Ko'rdingizmi? Siz allaqachon ruscha o'qiyapsiz.",
              },
            ],
          },
        },
        {
          type: 'words',
          title: "Besh do'st harf: А К М О Т",
          minutes: 4,
          core: true,
          body: `Bu beshta harf lotin harflariga o'xshaydi va deyarli o'shanday o'qiladi.

🔊 tugmasi harfning o'zini emas, **namuna so'zni** o'qiydi: harf so'z ichida qanday eshitilishini tinglang.

Endi o'zingiz o'qing: **КОТ · ТОК · КТО · ТАМ · МАМА · АТОМ · ТОМАТ**`,
          data: {
            words: [
              {
                ru: 'А а',
                uz: 'lotincha A kabi',
                hint: 'a',
                example: 'а́том — atom',
                audio: say('а́том'),
              },
              {
                ru: 'К к',
                uz: 'lotincha K kabi',
                hint: 'k',
                example: 'ток — elektr toki',
                audio: say('ток'),
              },
              {
                ru: 'М м',
                uz: 'kichigi ham shu shaklda',
                hint: 'm',
                example: 'ма́ма — oyi, ona',
                audio: say('ма́ма'),
              },
              {
                ru: 'О о',
                uz: '"tort" so\'zidagi kabi',
                hint: 'o',
                example: 'кот — mushuk',
                audio: say('кот'),
              },
              {
                ru: 'Т т',
                uz: 'lotincha T kabi',
                hint: 't',
                example: 'там — u yerda',
                audio: say('там'),
              },
            ],
          },
        },
        {
          type: 'words',
          title: "Uch ayyor harf va bitta yarim do'st: Н Р С Е",
          minutes: 5,
          core: true,
          body: `Bu harflar lotin harflariga o'xshaydi, lekin **boshqacha** o'qiladi. Shu yerda adashmasangiz — yarim yo'l bosildi.

O'qing: **НОС · РОТ · СОН · СОК · ТОРТ · НЕТ · МОСТ · МЕТРО · КАССА · ТЕАТР · РЕСТОРАН**

Tuzoq: «РЕСТОРАН» ni lotincha o'qimang. Har harfni barmoq bilan ko'rsatib o'qing: Р-Е-С-Т-О-Р-А-Н.`,
          data: {
            words: [
              {
                ru: 'Н н',
                uz: 'lotincha H emas',
                hint: 'n',
                example: 'нос — burun',
                audio: say('нос'),
              },
              {
                ru: 'Р р',
                uz: 'lotincha P emas',
                hint: 'r',
                example: "рот — og'iz",
                audio: say('рот'),
              },
              {
                ru: 'С с',
                uz: 'lotincha C emas',
                hint: 's',
                example: 'сок — sharbat',
                audio: say('сок'),
              },
              {
                ru: 'Е е',
                uz: 'so\'z boshida "ye"; undoshdan keyin "e" va undosh yumshaydi',
                hint: 'ye / e',
                example: 'нет ("nyet") — yo\'q',
                audio: say('нет'),
              },
            ],
          },
        },
        {
          type: 'video',
          title: 'Alifbo: 33 ta harfning nomi',
          minutes: 2,
          url: 'https://www.youtube.com/watch?v=pbznlAfmkKc',
          sourceName: 'Russian Level 1',
          body: `Boshidan oxirigacha bir marta ko'ring. Bugungi 9 ta harf aytilganda ekranda toping.

Videoda harflarning **nomi** aytiladi: Н — "en", Р — "er", С — "es". So'z o'qiganda esa harfning **tovushi** kerak: "n", "r", "s". Qolgan harflarni hozircha yodlash shart emas.`,
        },
        {
          type: 'dialog',
          title: '1-epizod: «Кто там?»',
          minutes: 6,
          core: true,
          body: `Jasur Qo'qondan Toshkentga keldi. Vokzaldan chiqdi — hamma yozuv ruscha: **МЕТРО**… **КАССА**… Ko'chaning narigi betida **РЕСТОРАН** va **ТЕАТР**. Do'kon oynasida: **СОК**, **ТОРТ**. "O'qiy olyapman-ku!" — deb o'ylaydi Jasur.

Kechqurun. «Chinor» xostelidagi kichkina xona. Jasur charchagan. Birdan… eshikni kimdir tirnaydi.

**Yordamchi so'zlar** (yodlash shart emas): **там** — u yerda.`,
          data: {
            scenes: [
              {
                lines: [
                  {
                    speaker: 'Jasur',
                    ru: 'Кто там?',
                    uz: 'Kim u yerda?',
                    audio: say('Кто там?', 'jasur'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Ма́ма?..',
                    uz: "Oyi?.. (o'zicha hazillashadi)",
                    audio: say('Ма́ма?..', 'jasur'),
                  },
                  { speaker: 'Jasur', ru: 'Нет.', uz: "Yo'q.", audio: say('Нет.', 'jasur') },
                  {
                    speaker: 'Jasur',
                    ru: 'Кот!',
                    uz: 'Mushuk! (eshikni ochadi)',
                    audio: say('Кот!', 'jasur'),
                  },
                ],
              },
            ],
            choice: {
              question: "Eshik oldida mushuk o'tiribdi. Jasur nima deb xitob qiladi?",
              options: ['Торт!', 'Кот!', 'Сок!'],
              answer: 1,
              explanation: "КОТ — mushuk. ТОРТ va СОК — do'kon oynasidagi yozuvlar edi.",
            },
            after: `Mushukning bo'ynida tasma bor — demak, egasi bor. Lekin kim? Buni Jasur ertaga biladi.`,
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar",
          minutes: 6,
          core: true,
          body: `"Mitro", "ristaran" — nega "metro", "restoran" emas? Rus tilida urg'u tushmagan unli kuchsiz aytiladi. Buni hozircha qoida sifatida yodlamang — ovozga quloq soling va takrorlang.`,
          data: {
            vocab: true,
            words: [
              {
                ru: 'метро́',
                uz: 'metro',
                hint: 'mitro',
                example: 'МЕТРО там. — Metro u yerda.',
                audio: say('метро́'),
              },
              {
                ru: 'ка́сса',
                uz: 'kassa',
                hint: 'kassa',
                example: 'КАССА — chipta shu yerda sotiladi',
                audio: say('ка́сса'),
              },
              {
                ru: 'рестора́н',
                uz: 'restoran',
                hint: 'ristaran',
                example: 'РЕСТОРАН там.',
                audio: say('рестора́н'),
              },
              {
                ru: 'теа́тр',
                uz: 'teatr',
                hint: 'tiatr',
                example: 'ТЕАТР там.',
                audio: say('теа́тр'),
              },
              { ru: 'сок', uz: 'sharbat', hint: 'sok', example: 'Сок? — Нет.', audio: say('сок') },
              { ru: 'торт', uz: 'tort', hint: 'tort', example: 'Торт? — Нет.', audio: say('торт') },
              {
                ru: 'ма́ма',
                uz: 'oyi, ona',
                hint: 'mama',
                example: 'Ма́ма там. — Oyim u yerda.',
                audio: say('ма́ма'),
              },
              { ru: 'кот', uz: 'mushuk', hint: 'kot', example: 'Кот там.', audio: say('кот') },
              { ru: 'нет', uz: "yo'q", hint: 'nyet', example: 'Ма́ма? — Нет.', audio: say('нет') },
              { ru: 'кто', uz: 'kim', hint: 'kto', example: 'Кто там? — Кот.', audio: say('кто') },
            ],
          },
        },
        {
          type: 'words',
          title: "O'qish mashqi: 16 ta so'z",
          minutes: 4,
          body: `Bu so'zlarni yodlash shart emas. Maqsad — harflarni tez tanish. Avval o'zingiz o'qing, keyin ovozni bosib tekshiring.`,
          data: {
            hide: 'uz',
            words: [
              { ru: 'нос', uz: 'burun', audio: say('нос') },
              { ru: 'рот', uz: "og'iz", audio: say('рот') },
              { ru: 'сон', uz: 'uyqu', audio: say('сон') },
              { ru: 'мост', uz: "ko'prik", audio: say('мост') },
              { ru: 'ко́смос', uz: 'kosmos', audio: say('ко́смос') },
              { ru: 'секре́т', uz: 'sir', audio: say('секре́т') },
              { ru: 'анана́с', uz: 'ananas', audio: say('анана́с') },
              { ru: 'раке́та', uz: 'raketa', audio: say('раке́та') },
              { ru: 'тра́ктор', uz: 'traktor', audio: say('тра́ктор') },
              { ru: 'мото́р', uz: 'motor', audio: say('мото́р') },
              { ru: 'но́та', uz: 'nota', audio: say('но́та') },
              { ru: 'а́том', uz: 'atom', audio: say('а́том') },
              { ru: 'те́рмос', uz: 'termos', audio: say('те́рмос') },
              { ru: 'самса́', uz: 'somsa', audio: say('самса́') },
              { ru: 'тома́т', uz: 'tomat', audio: say('тома́т') },
              { ru: 'ка́рта', uz: 'xarita', audio: say('ка́рта') },
            ],
          },
        },
        {
          type: 'words',
          title: "Urg'u: so'zning yuragi",
          minutes: 3,
          body: `Har bir ruscha so'zda bitta bo'g'in kuchliroq va cho'ziqroq aytiladi — bu **urg'u**. Bu kursda urg'u harf ustidagi chiziqcha bilan ko'rsatiladi: ма́ма, метро́.

O'zbek tilida urg'u odatda so'z oxirida bo'ladi. Rus tilida u **har qayerda** bo'lishi mumkin va har so'z uchun alohida eslab qolinadi.

Tinglang va urg'uli bo'g'inda qo'lingiz bilan stolni uring.

Ko'chadagi yozuvlar, kitob va xabarlarda urg'u belgisi **qo'yilmaydi**. U faqat o'rganuvchilar uchun.`,
          data: {
            words: [
              { ru: 'ма́ма', uz: "urg'u: MA-ma", audio: say('ма́ма') },
              { ru: 'ка́сса', uz: "urg'u: KAS-sa", audio: say('ка́сса') },
              { ru: 'метро́', uz: "urg'u: met-RO", audio: say('метро́') },
              { ru: 'рестора́н', uz: "urg'u: res-to-RAN", audio: say('рестора́н') },
              { ru: 'теа́тр', uz: "urg'u: te-ATR", audio: say('теа́тр') },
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
              {
                question: '«Р» harfi qaysi tovushni beradi?',
                options: ['r', 'p', 'n'],
                answer: 0,
                explanation: 'Р — "r". Lotincha P ga o\'xshaydi, lekin u emas. РОТ — "rot".',
              },
              {
                question: "«СОК» qanday o'qiladi?",
                options: ['"kok"', '"sok"', '"chok"'],
                answer: 1,
                explanation: 'С — "s".',
              },
              {
                question: '«Н» harfi — bu…',
                options: ['"h"', '"i"', '"n"'],
                answer: 2,
                explanation: 'Н — "n". НОС — "nos", НЕТ — "nyet".',
              },
              {
                question: "Qaysi yozuv tomosha ko'rsatiladigan joyni bildiradi?",
                options: ['ТОРТ', 'ТЕАТР', 'КОТ'],
                answer: 1,
                explanation: 'ТЕАТР — teatr. ТОРТ — tort, КОТ — mushuk.',
              },
              {
                question: '«Нет» nimani anglatadi?',
                options: ["yo'q", 'ha', 'kim'],
                answer: 0,
                explanation: '«Нет» — yo\'q. "Kim" — «кто».',
              },
              {
                question: "«метро́» so'zida urg'u qayerda?",
                options: ["birinchi bo'g'inda: ме-", "oxirgi bo'g'inda: -тро́"],
                answer: 1,
                explanation: 'мет-РО́. Shuning uchun boshidagi «е» kuchsiz, "i"ga yaqin eshitiladi.',
              },
              {
                question: 'Sizga chipta kerak. Qaysi yozuvni qidirasiz?',
                options: ['РЕСТОРАН', 'СОК', 'КАССА'],
                answer: 2,
                explanation: "КАССА — chipta va to'lov joyi.",
              },
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 5,
          body: "Daftar va ruchka oling. **Bosma harflar** bilan, kitobdagidek yozing: qo'shib yoziladigan chiroyli harflar hozir kerak emas.",
          data: {
            letters: 'Аа Кк Мм Оо Тт Нн Рр Сс Ее',
            copy: [
              { ru: 'кот', uz: 'mushuk', audio: say('кот') },
              { ru: 'кто', uz: 'kim', audio: say('кто') },
              { ru: 'нет', uz: "yo'q", audio: say('нет') },
              { ru: 'метро́', uz: 'metro', audio: say('метро́') },
              { ru: 'ка́сса', uz: 'kassa', audio: say('ка́сса') },
            ],
            dictation: [
              { ru: 'кот', uz: 'mushuk', audio: say('кот') },
              { ru: 'нет', uz: "yo'q", audio: say('нет') },
              { ru: 'Кто там?', uz: 'Kim u yerda?', audio: say('Кто там?') },
            ],
            own: {
              task: "Ko'chada nimalarni ko'rasiz? Bugungi so'zlardan uchtasini qarab turmasdan yozing.",
              sample: 'метро́, рестора́н, теа́тр',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: 9 ta harfni taniyman; МЕТРО, КАССА, РЕСТОРАН, ТЕАТР yozuvlarini o'qiyman; «Кто там?» deya olaman.

**Ertaga:** xostelga birinchi mehmon keladi. Jasur unga nima deydi? Va mushuk kimniki?`,
        },
      ],
    },
    {
      slug: 'alifbo-yangi-shakllar',
      title: 'Pasport, taksi, «Привет!»',
      summary:
        '8 ta yangi harf. Xostelga birinchi mehmon keladi — salomlashish, "ha" va "yo\'q", «Как дела?». Bugundan boshlab avval o\'zingiz aytasiz, keyin tekshirasiz.',
      items: [
        {
          type: 'quiz',
          title: '«Eslash» (kechagi kun)',
          minutes: 5,
          data: {
            questions: [
              {
                question: '«кот» — bu…',
                options: ['tort', 'mushuk', 'kim'],
                answer: 1,
                explanation: 'кот — mushuk.',
              },
              {
                question: '"Kim?" ruscha qanday?',
                options: ['кто', 'кот', 'ток'],
                answer: 0,
                explanation:
                  "КТО — kim. Harflar o'rni almashsa, ma'no o'zgaradi: кто — kim, кот — mushuk, ток — elektr toki.",
              },
              {
                question: '«Р» harfi qaysi tovush?',
                options: ['p', 'n', 'r'],
                answer: 2,
                explanation: 'Р — "r".',
              },
              {
                question: 'Qaysi so\'z "oyi, ona" degani?',
                options: ['метро́', 'ма́ма', 'ка́сса'],
                answer: 1,
                explanation: 'ма́ма.',
              },
              {
                question:
                  "«РЕСТОРАН» da nechta ayyor harf bor (lotinchaga o'xshab, boshqacha o'qiladigan)?",
                options: ['1 ta', '2 ta', '4 ta'],
                answer: 2,
                explanation: 'Р (r), С (s), yana Р (r), Н (n).',
              },
              {
                question: '«сок» — bu…',
                options: ['sharbat', 'uyqu', 'burun'],
                answer: 0,
                explanation: 'сок — sharbat; сон — uyqu; нос — burun.',
              },
            ],
          },
        },
        {
          type: 'words',
          title: '8 ta yangi harf: В У Х И Й П Л Д',
          minutes: 6,
          core: true,
          body: `**В, У, Х** — ayyor harflar: lotinchaga o'xshaydi, boshqacha o'qiladi. Qolganlari — yangi shakllar.

🔊 tugmasi harfning o'zini emas, **namuna so'zni** o'qiydi: harf so'z ichida qanday eshitilishini tinglang.

O'qing: **ДА · ПАРК · СУП · ПЛОВ · ВОДА · ПОКА · ТАКСИ · ПРИВЕТ · ПАСПОРТ · АПТЕКА · ХОСТЕЛ**`,
          data: {
            words: [
              {
                ru: 'В в',
                uz: 'lotincha B emas',
                hint: 'v',
                example: 'вода́ — suv',
                audio: say('вода́'),
              },
              {
                ru: 'У у',
                uz: 'lotincha y emas',
                hint: 'u',
                example: "суп — sho'rva",
                audio: say('суп'),
              },
              {
                ru: 'Х х',
                uz: 'o\'zbekcha "x"dan yengilroq, tomoq qirilmaydi',
                hint: 'x',
                example: 'хо́стел — xostel',
                audio: say('хо́стел'),
              },
              {
                ru: 'И и',
                uz: 'teskari N ga o\'xshaydi; lotincha "u" bilan adashmang',
                hint: 'i',
                example: 'такси́ — taksi',
                audio: say('такси́'),
              },
              {
                ru: 'Й й',
                uz: 'qisqa "y", "choy" so\'zidagi kabi',
                hint: 'y',
                example: 'мой — mening',
                audio: say('мой'),
              },
              {
                ru: 'П п',
                uz: "darvozaga o'xshaydi",
                hint: 'p',
                example: 'парк — park',
                audio: say('парк'),
              },
              {
                ru: 'Л л',
                uz: 'lotincha L kabi',
                hint: 'l',
                example: 'лимо́н — limon',
                audio: say('лимо́н'),
              },
              {
                ru: 'Д д',
                uz: "uychaga o'xshaydi",
                hint: 'd',
                example: 'да — ha',
                audio: say('да'),
              },
            ],
          },
        },
        {
          type: 'dialog',
          title: '2-epizod: «Привет!»',
          minutes: 7,
          core: true,
          body: `Ertalab. Xostel eshigi oldiga **ТАКСИ** to'xtaydi. Undan ryukzakli yigit tushadi. Ko'chaning narigi betida ikkita yozuv: **АПТЕКА** va **ПАРК**. Eshik tepasida: **ХОСТЕЛ**.

Administrator Lena hali kelmagan. Jasur yolg'iz. U kecha Lenadan uchta so'z o'rganib olgan…

**Yordamchi so'zlar** (yodlash shart emas): **вот** — mana; **тури́ст** — turist; **су́пер** — zo'r.`,
          data: {
            scenes: [
              {
                lines: [
                  { speaker: 'Dima', ru: 'Приве́т!', uz: 'Salom!', audio: say('Приве́т!', 'dima') },
                  {
                    speaker: 'Jasur',
                    ru: 'Приве́т! Па́спорт?',
                    uz: 'Salom! Pasport?',
                    audio: say('Приве́т! Па́спорт?', 'jasur'),
                  },
                  {
                    speaker: 'Dima',
                    ru: 'Вот па́спорт.',
                    uz: 'Mana pasport.',
                    audio: say('Вот па́спорт.', 'dima'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Тури́ст?',
                    uz: 'Turistmisiz?',
                    audio: say('Тури́ст?', 'jasur'),
                  },
                  {
                    speaker: 'Dima',
                    ru: 'Да, тури́ст. Как дела́?',
                    uz: 'Ha, turistman. Ishlar qalay?',
                    audio: say('Да, тури́ст. Как дела́?', 'dima'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Су́пер! Вода́?',
                    uz: "Zo'r! Suv ichasizmi?",
                    audio: say('Су́пер! Вода́?', 'jasur'),
                  },
                  { speaker: 'Dima', ru: 'Да.', uz: 'Ha.', audio: say('Да.', 'dima') },
                  {
                    speaker: 'Jasur',
                    ru: 'Вот вода́.',
                    uz: 'Mana suv.',
                    audio: say('Вот вода́.', 'jasur'),
                  },
                  {
                    speaker: 'Dima',
                    ru: 'Су́пер. Парк там?',
                    uz: "Zo'r. Park u yoqdami?",
                    audio: say('Су́пер. Парк там?', 'dima'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Да, там.',
                    uz: 'Ha, u yoqda.',
                    audio: say('Да, там.', 'jasur'),
                  },
                  { speaker: 'Dima', ru: 'Пока́!', uz: 'Xayr!', audio: say('Пока́!', 'dima') },
                  { speaker: 'Jasur', ru: 'Пока́!', uz: 'Xayr!', audio: say('Пока́!', 'jasur') },
                ],
              },
            ],
            choice: {
              question: "Dima so'radi: «Как дела́?» Jasur nima deb javob beradi?",
              options: ['Пока́!', 'Па́спорт!', 'Су́пер!'],
              answer: 2,
              explanation:
                '«Как дела́?» — "Ishlar qalay?". Javob: «Су́пер!» (zo\'r). «Пока́» — xayrlashuv.',
            },
            after: `**Rol almashing.** Dialogni ikkinchi marta tinglaganda Jasur o'rnida o'zingiz ayting. Uchinchi marta — Dima o'rnida.

Jasur bitta so'z bilan gapiryapti: «Па́спорт?», «Вода́?» — hozircha shu ham yetadi, uni tushunishdi. Lekin diqqat: «Приве́т» faqat do'stlar va tengdoshlar orasida aytiladi. Mehmonga shunday deyish to'g'rimi? Buni Jasur shu hafta oxirida biladi.`,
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
              { ru: 'да', uz: 'ha', hint: 'da', example: 'Тури́ст? — Да.', audio: say('да') },
              {
                ru: 'приве́т',
                uz: "salom (do'stga, tengdoshga)",
                hint: 'privyet',
                example: 'Приве́т, Ди́ма!',
                audio: say('приве́т'),
              },
              {
                ru: 'пока́',
                uz: "xayr (do'stga)",
                hint: 'paka',
                example: 'Пока́, Ди́ма!',
                audio: say('пока́'),
              },
              {
                ru: 'па́спорт',
                uz: 'pasport',
                hint: 'paspart',
                example: 'Вот па́спорт.',
                audio: say('па́спорт'),
              },
              {
                ru: 'такси́',
                uz: 'taksi',
                hint: 'taksi',
                example: 'Такси́ там.',
                audio: say('такси́'),
              },
              {
                ru: 'парк',
                uz: "park, bog'",
                hint: 'park',
                example: 'Парк там? — Да.',
                audio: say('парк'),
              },
              {
                ru: 'апте́ка',
                uz: 'dorixona',
                hint: 'aptyeka',
                example: 'Апте́ка там.',
                audio: say('апте́ка'),
              },
              {
                ru: 'хо́стел',
                uz: 'xostel',
                hint: 'xostel',
                example: 'Хо́стел там? — Нет.',
                audio: say('хо́стел'),
              },
              { ru: 'вода́', uz: 'suv', hint: 'vada', example: 'Вот вода́.', audio: say('вода́') },
              {
                ru: 'Как дела́?',
                uz: 'Ishlar qalay?',
                hint: 'kak dila',
                example: 'Приве́т! Как дела́?',
                audio: say('Как дела́?'),
              },
            ],
          },
        },
        {
          type: 'words',
          title: "O'qish mashqi: shaharlar va tanish so'zlar",
          minutes: 4,
          body: `Yodlash shart emas — o'qing va tanib oling.`,
          data: {
            hide: 'uz',
            words: [
              { ru: 'кино́', uz: 'kino', audio: say('кино́') },
              { ru: 'суп', uz: "sho'rva", audio: say('суп') },
              { ru: 'плов', uz: 'palov', audio: say('плов') },
              { ru: 'сала́т', uz: 'salat', audio: say('сала́т') },
              { ru: 'лимо́н', uz: 'limon', audio: say('лимо́н') },
              { ru: 'студе́нт', uz: 'talaba', audio: say('студе́нт') },
              { ru: 'до́ктор', uz: 'doktor', audio: say('до́ктор') },
              { ru: 'дире́ктор', uz: 'direktor', audio: say('дире́ктор') },
              { ru: 'институ́т', uz: 'institut', audio: say('институ́т') },
              { ru: 'университе́т', uz: 'universitet', audio: say('университе́т') },
              { ru: 'Москва́', uz: 'Moskva', audio: say('Москва́') },
              { ru: 'Самарка́нд', uz: 'Samarqand', audio: say('Самарка́нд') },
              { ru: 'Кока́нд', uz: "Qo'qon", audio: say('Кока́нд') },
              { ru: 'Хива́', uz: 'Xiva', audio: say('Хива́') },
              { ru: 'Нуку́с', uz: 'Nukus', audio: say('Нуку́с') },
              { ru: 'Навои́', uz: 'Navoiy', audio: say('Навои́') },
            ],
          },
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 5,
          body: `Yangi mashq turi. O'zbekchasini o'qing (yoki tinglang) → **ovoz chiqarib** ruschasini ayting → keyin javobni oching va tinglang. Xato qilsangiz — yaxshi: eslashga urinishning o'zi xotirani mustahkamlaydi.`,
          data: {
            hide: 'ru',
            words: [
              { ru: 'Приве́т!', uz: "Salom! (do'stga)", audio: say('Приве́т!') },
              { ru: 'Пока́!', uz: "Xayr! (do'stga)", audio: say('Пока́!') },
              { ru: 'Да.', uz: 'Ha.', audio: say('Да.') },
              { ru: 'Нет.', uz: "Yo'q.", audio: say('Нет.') },
              { ru: 'Как дела́?', uz: 'Ishlar qalay?', audio: say('Как дела́?') },
              { ru: 'Вот па́спорт.', uz: 'Mana pasport.', audio: say('Вот па́спорт.') },
              { ru: 'Кто там?', uz: 'Kim u yerda?', audio: say('Кто там?') },
              { ru: 'Вот вода́.', uz: 'Mana suv.', audio: say('Вот вода́.') },
            ],
          },
        },
        {
          type: 'words',
          title: 'Talaffuz burchagi: "vada", "paka"',
          minutes: 3,
          body: `Avval tinglang, qaysi «о» urg'uli ekanini toping, keyin tekshiring.

Yozilishi «о», aytilishi "a"ga yaqin. Nega? Chunki bu «о» larga urg'u tushmagan. Urg'uli «о» esa aniq "o": **хо́стел**, **кот**, **сок**. To'liq qoida keyingi haftada.`,
          data: {
            hide: 'uz',
            words: [
              { ru: 'вода́', uz: '"vada": «о» urg\'usiz', audio: say('вода́') },
              { ru: 'пока́', uz: '"paka": «о» urg\'usiz', audio: say('пока́') },
              { ru: 'хо́стел', uz: "«о» urg'uli", audio: say('хо́стел') },
              { ru: 'метро́', uz: "«о» urg'uli", audio: say('метро́') },
              { ru: 'па́спорт', uz: '"paspart": «о» urg\'usiz', audio: say('па́спорт') },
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
              {
                question: '«В» harfi qaysi tovush?',
                options: ['b', 'v', 'f'],
                answer: 1,
                explanation:
                  'В — "v": вода́. "B" tovushi uchun boshqa harf bor — uni ertaga ko\'rasiz.',
              },
              {
                question: '«У» harfi qaysi tovush?',
                options: ['u', 'y', 'i'],
                answer: 0,
                explanation: 'У — "u": суп, тури́ст.',
              },
              {
                question: '«И» harfi qaysi tovush?',
                options: ['n', 'u', 'i'],
                answer: 2,
                explanation: 'И — "i": такси́, приве́т.',
              },
              {
                question: "Do'stingiz bilan xayrlashyapsiz. Nima deysiz?",
                options: ['Приве́т!', 'Пока́!', 'Да!'],
                answer: 1,
                explanation: "«Пока́!» — do'stona xayrlashuv. «Приве́т!» — salom.",
              },
              {
                question: '«Как дела́?» nimani anglatadi?',
                options: ['Isming nima?', 'Qayerdansan?', 'Ishlar qalay?'],
                answer: 2,
                explanation: "«Как дела́?» — hol-ahvol so'rash.",
              },
              {
                question: 'Sizga dori kerak. Qaysi yozuvni qidirasiz?',
                options: ['АПТЕКА', 'ПАРК', 'ТАКСИ'],
                answer: 0,
                explanation: 'АПТЕКА — dorixona.',
              },
              {
                question: "Bu so'z qanday aytiladi?",
                audio: say('вода́'),
                options: ['"voda"', '"vada"', '"boda"'],
                answer: 1,
                explanation: 'Urg\'u oxirida: во-ДА́. Urg\'usiz «о» "a"ga yaqin eshitiladi.',
              },
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 5,
          body: 'Diqqat: **и** harfini lotincha **u** kabi emas, ikki tik chiziq va oradagi qiyshiq chiziq bilan yozing.',
          data: {
            letters: 'Вв Уу Хх Ии Йй Пп Лл Дд',
            copy: [
              { ru: 'да', uz: 'ha', audio: say('да') },
              { ru: 'вода́', uz: 'suv', audio: say('вода́') },
              { ru: 'приве́т', uz: 'salom', audio: say('приве́т') },
              { ru: 'па́спорт', uz: 'pasport', audio: say('па́спорт') },
              { ru: 'апте́ка', uz: 'dorixona', audio: say('апте́ка') },
            ],
            dictation: [
              { ru: 'Вот па́спорт.', uz: 'Mana pasport.', audio: say('Вот па́спорт.') },
              { ru: 'Вот вода́.', uz: 'Mana suv.', audio: say('Вот вода́.') },
              { ru: 'Пока́!', uz: 'Xayr!', audio: say('Пока́!') },
            ],
            own: {
              task: "Tanishingizga xabar yozing: salom bering va ishlarini so'rang.",
              sample: 'Приве́т! Как дела́?',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: 17 ta harfni taniyman; «Приве́т!», «Пока́!», «Как дела́?» deya olaman; ПАСПОРТ, ТАКСИ, АПТЕКА, ХОСТЕЛ yozuvlarini o'qiyman.

**Ertaga:** mushukning egasi topiladi. U Jasurdan ismini so'raydi — Jasur nima deydi?`,
        },
      ],
    },
    {
      slug: 'alifbo-men-va-siz',
      title: '«Меня зовут…»',
      summary:
        "8 ta yangi harf. Mushukning egasi topiladi. Siz rasmiy salomlashishni, ismingizni aytishni va so'rashni, \"rahmat\" deyishni o'rganasiz — va o'z ismingizni kirillda yozasiz.",
      items: [
        {
          type: 'quiz',
          title: '«Eslash» (1–2-kunlar)',
          minutes: 5,
          data: {
            questions: [
              {
                question: 'Do\'stingizga "Salom!" deysiz:',
                options: ['Пока́!', 'Приве́т!', 'Нет!'],
                answer: 1,
                explanation: "«Приве́т!» — do'stona salom.",
              },
              {
                question: '«па́спорт» qanday aytiladi?',
                options: ['"nacnopt"', '"raspart"', '"paspart"'],
                answer: 2,
                explanation: 'П — "p", С — "s", Р — "r". Urg\'usiz «о» — "a"ga yaqin.',
              },
              {
                question: '«Да» ning teskarisi:',
                options: ['нет', 'кто', 'кот'],
                answer: 0,
                explanation: "да — ha, нет — yo'q.",
              },
              {
                question: "«такси́» so'zida urg'u qayerda?",
                options: ["birinchi bo'g'inda", "oxirgi bo'g'inda"],
                answer: 1,
                explanation: "так-СИ́ — urg'u oxirgi bo'g'inda.",
              },
              {
                question: "Qaysi so'zni eshitdingiz?",
                audio: say('вода́'),
                options: ['да', 'пока́', 'вода́'],
                answer: 2,
                explanation: 'вода́ — suv.',
              },
              {
                question: "«Как дела́?» degan savolga qaysi javob to'g'ri keladi?",
                options: ['Су́пер!', 'Па́спорт.', 'Кто там?'],
                answer: 0,
                explanation: "«Су́пер!» — zo'r. Bugun yana bir javobni o'rganasiz.",
              },
            ],
          },
        },
        {
          type: 'words',
          title: '8 ta yangi harf: Б Г З Э Ы Я Ш Ж',
          minutes: 6,
          core: true,
          body: `🔊 tugmasi harfning o'zini emas, **namuna so'zni** o'qiydi: harf so'z ichida qanday eshitilishini tinglang.

O'qing: **Я · ВЫ · ТЫ · ЭТО · БАНК · ВИЗА · ШКОЛА · РАБОТА · МАГАЗИН · СПАСИБО · ХОРОШО · ЖАСУР**

Ixtiyoriy: база́р · вокза́л · Ташке́нт · Узбекиста́н · бага́ж · эта́ж · душ · маши́на · шокола́д · шашлы́к · хлеб`,
          data: {
            words: [
              {
                ru: 'Б б',
                uz: 'Б — b, В — v: adashtirmang',
                hint: 'b',
                example: 'банк — bank',
                audio: say('банк'),
              },
              {
                ru: 'Г г',
                uz: '"gul" so\'zidagi "g"',
                hint: 'g',
                example: 'гара́ж — garaj',
                audio: say('гара́ж'),
              },
              {
                ru: 'З з',
                uz: "3 raqamiga o'xshaydi",
                hint: 'z',
                example: 'ви́за — viza',
                audio: say('ви́за'),
              },
              {
                ru: 'Э э',
                uz: 'so\'z boshida toza "e" ("ye" emas)',
                hint: 'e',
                example: 'э́то — bu',
                audio: say('э́то'),
              },
              {
                ru: 'Ы ы',
                uz: '"qiz", "qish" so\'zlaridagi "i"ga yaqin; ikki bo\'lakli bitta harf',
                hint: 'qattiq i',
                example: 'вы — siz',
                audio: say('вы'),
              },
              {
                ru: 'Я я',
                uz: "teskari R ga o'xshaydi",
                hint: 'ya',
                example: 'я — men',
                audio: say('я'),
              },
              {
                ru: 'Ш ш',
                uz: 'qattiq "sh"',
                hint: 'sh',
                example: 'шко́ла — maktab',
                audio: say('шко́ла'),
              },
              {
                ru: 'Ж ж',
                uz: '"jurnal" so\'zidagi "j" ("jo\'ja"dagi emas)',
                hint: 'j',
                example: 'Жасу́р — Jasur',
                audio: say('Жасу́р'),
              },
            ],
          },
        },
        {
          type: 'video',
          title: 'Birinchi suhbat: 1 daqiqada tanishuv',
          minutes: 2,
          url: 'https://www.youtube.com/watch?v=KZcPkVxlRTc',
          sourceName: 'Comprehensible Russian',
          body: `Ikki marta ko'ring: avval shunchaki tomosha, keyin tanish so'zlarni tuting.

O'qituvchi faqat ruscha, juda sekin gapiradi va rasm chizadi. Siz allaqachon biladigan so'zlar: «Приве́т», «я», «ты», «э́то». Yangi ibora: «Меня́ зову́т…» — "Mening ismim…". Oxirida u «А тебя́ как зову́т?» deb so'raydi — bu do'stona shakl ("Sening isming nima?"). Biz bugun hurmat shaklini o'rganamiz: «Как вас зову́т?».`,
        },
        {
          type: 'dialog',
          title: '3-epizod: «Меня зовут Жасур»',
          minutes: 6,
          core: true,
          body: `Mushuk kechasi Jasurning xonasida qoldi. Ertalab xostel eshigini bir ayol taqillatadi. Qo'lida **МАГАЗИН** yozuvli sumka. U xavotirda.

**Yordamchi so'zlar** (yodlash shart emas): **а** — -chi, esa; **мой** — mening; **тут** — shu yerda; **он** — u.`,
          data: {
            scenes: [
              {
                lines: [
                  {
                    speaker: 'Anna Sergeyevna',
                    ru: 'Здра́вствуйте!',
                    uz: 'Assalomu alaykum!',
                    audio: say('Здра́вствуйте!', 'anna'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Здра́вствуйте!',
                    uz: 'Assalomu alaykum!',
                    audio: say('Здра́вствуйте!', 'jasur'),
                  },
                  {
                    speaker: 'Anna Sergeyevna',
                    ru: 'Я А́нна Серге́евна. А вы? Как вас зову́т?',
                    uz: 'Men Anna Sergeyevnaman. Siz-chi? Ismingiz nima?',
                    audio: say('Я А́нна Серге́евна. А вы? Как вас зову́т?', 'anna'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Меня́ зову́т Жасу́р.',
                    uz: 'Mening ismim Jasur.',
                    audio: say('Меня́ зову́т Жасу́р.', 'jasur'),
                  },
                  {
                    speaker: 'Anna Sergeyevna',
                    ru: 'Жасу́р, вы тури́ст?',
                    uz: 'Jasur, siz turistmisiz?',
                    audio: say('Жасу́р, вы тури́ст?', 'anna'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Нет. Э́то рабо́та.',
                    uz: "Yo'q. Bu — ish. (xostelni ko'rsatadi)",
                    audio: say('Нет. Э́то рабо́та.', 'jasur'),
                  },
                  {
                    speaker: 'Anna Sergeyevna',
                    ru: 'А, рабо́та! Хорошо́. Жасу́р, мой кот тут?',
                    uz: 'Ha, ish! Yaxshi. Jasur, mushugim shu yerdami?',
                    audio: say('А, рабо́та! Хорошо́. Жасу́р, мой кот тут?', 'anna'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Кот? Да, тут. Вот он!',
                    uz: 'Mushuk? Ha, shu yerda. Mana u!',
                    audio: say('Кот? Да, тут. Вот он!', 'jasur'),
                  },
                  {
                    speaker: 'Anna Sergeyevna',
                    ru: 'Ба́рсик! Ты тут! Спаси́бо, Жасу́р!',
                    uz: 'Barsik! Sen shu yerda ekansan! Rahmat, Jasur!',
                    audio: say('Ба́рсик! Ты тут! Спаси́бо, Жасу́р!', 'anna'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: '… Хорошо́!',
                    uz: '… Yaxshi!',
                    audio: say('… Хорошо́!', 'jasur'),
                  },
                ],
              },
            ],
            choice: {
              question:
                'Anna Sergeyevna «Спаси́бо!» dedi. Jasur "arzimaydi" demoqchi, lekin bu so\'zni hali bilmaydi. U bilgan so\'zlaridan qaysi birini aytadi?',
              options: ['Пока́!', 'Хорошо́!', 'Нет!'],
              answer: 1,
              explanation:
                '«Хорошо́!» — "yaxshi". Bu xato emas, lekin «спаси́бо» ga aniq javob boshqa so\'z. Uni ertaga bilasiz.',
            },
            after: `E'tibor bering: Anna Sergeyevna Jasurga «вы» deydi (hurmat), mushugiga esa «ты» (sen). Xuddi o'zbekchadagi "siz" va "sen" kabi. Ruslarda kattalarga "aka, opa" deyilmaydi — ism va ota ismi bilan murojaat qilinadi: Anna Sergeyevna.`,
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar",
          minutes: 5,
          core: true,
          body: `- «здра́вствуйте» uzun ko'rinadi, lekin aytilishi osonroq: birinchi «в» **aytilmaydi** — "zdrast-vuy-ti".
- «Как дела́?» ga yangi javob: «Хорошо́!» (yaxshi).
- «магази́н» — do'kon. O'zbekchadagi "magazin" (do'kon) bilan bir xil ildiz.`,
          data: {
            vocab: true,
            words: [
              { ru: 'я', uz: 'men', hint: 'ya', example: 'Я Жасу́р.', audio: say('я') },
              {
                ru: 'вы',
                uz: 'siz',
                hint: 'vi (qattiq i)',
                example: 'Вы тури́ст?',
                audio: say('вы'),
              },
              { ru: 'ты', uz: 'sen', hint: 'ti (qattiq i)', example: 'Ты тут!', audio: say('ты') },
              { ru: 'э́то', uz: 'bu', hint: 'eta', example: 'Э́то кот.', audio: say('э́то') },
              {
                ru: 'спаси́бо',
                uz: 'rahmat',
                hint: 'spasiba',
                example: 'Спаси́бо, Жасу́р!',
                audio: say('спаси́бо'),
              },
              {
                ru: 'хорошо́',
                uz: 'yaxshi',
                hint: 'xarasho',
                example: 'Как дела́? — Хорошо́!',
                audio: say('хорошо́'),
              },
              {
                ru: 'здра́вствуйте',
                uz: 'assalomu alaykum (rasmiy salom)',
                hint: 'zdrastvuyti',
                example: 'Здра́вствуйте, А́нна Серге́евна!',
                audio: say('здра́вствуйте'),
              },
              {
                ru: 'рабо́та',
                uz: 'ish',
                hint: 'rabota',
                example: 'Э́то рабо́та.',
                audio: say('рабо́та'),
              },
              {
                ru: 'магази́н',
                uz: "do'kon",
                hint: 'magazin',
                example: 'Э́то магази́н.',
                audio: say('магази́н'),
              },
              {
                ru: 'Меня́ зову́т…',
                uz: 'Mening ismim…',
                hint: 'minya zavut',
                example: 'Меня́ зову́т Жасу́р.',
                audio: say('Меня́ зову́т'),
              },
              {
                ru: 'Как вас зову́т?',
                uz: 'Ismingiz nima?',
                hint: 'kak vas zavut',
                audio: say('Как вас зову́т?'),
              },
            ],
          },
        },
        {
          type: 'grammar',
          title: "«Э́то кот»: '-dir' va '-man' yo'q",
          minutes: 4,
          body: `Siz bilasiz: **э́то** — bu; **кот** — mushuk; **я** — men. Quyidagi gaplarni avval **o'zingiz tuzing**, keyin javobni oching.

Tuzib bo'lgach, xulosani o'qing:

> O'zbekchada "-man", "-siz", "-dir" qo'shamiz: "men talaba**man**". Rus tilida hozirgi zamonda bunday qo'shimcha ham, alohida so'z ham **yo'q**: ikki so'zni yonma-yon qo'yasiz — tamom.
>
> Savolda so'zlar o'zgarmaydi, faqat **ohang** ko'tariladi: «Э́то па́спорт.» va «Э́то па́спорт?». O'zbekchadagi "-mi" o'rnida ovoz ishlaydi.`,
          data: {
            hide: 'ru',
            words: [
              { ru: 'Э́то кот.', uz: 'Bu — mushuk.', audio: say('Э́то кот.') },
              { ru: 'Э́то магази́н.', uz: "Bu — do'kon.", audio: say('Э́то магази́н.') },
              { ru: 'Я Жасу́р.', uz: 'Men Jasurman.', audio: say('Я Жасу́р.') },
              { ru: 'Э́то па́спорт.', uz: 'Bu — pasport.', audio: say('Э́то па́спорт.') },
              { ru: 'Э́то па́спорт?', uz: 'Bu pasportmi?', audio: say('Э́то па́спорт?') },
              { ru: 'Э́то вода́.', uz: 'Bu — suv.', audio: say('Э́то вода́.') },
              { ru: 'Э́то рабо́та.', uz: 'Bu — ish.', audio: say('Э́то рабо́та.') },
              { ru: 'Э́то такси́?', uz: 'Bu taksimi?', audio: say('Э́то такси́?') },
              { ru: 'Я тури́ст.', uz: 'Men turistman.', audio: say('Я тури́ст.') },
            ],
          },
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 3,
          body: `O'zbekchasini o'qing → **ovoz chiqarib** ruschasini ayting → keyin tekshiring.`,
          data: {
            hide: 'ru',
            words: [
              {
                ru: 'Здра́вствуйте!',
                uz: 'Assalomu alaykum! (rasmiy)',
                audio: say('Здра́вствуйте!'),
              },
              { ru: 'Меня́ зову́т …', uz: "Mening ismim … (o'z ismingiz)", audio: say('Меня́ зову́т') },
              { ru: 'Как вас зову́т?', uz: 'Ismingiz nima?', audio: say('Как вас зову́т?') },
              { ru: 'Спаси́бо!', uz: 'Rahmat!', audio: say('Спаси́бо!') },
              { ru: 'Хорошо́.', uz: 'Yaxshi.', audio: say('Хорошо́.') },
              { ru: 'Э́то кот.', uz: 'Bu — mushuk.', audio: say('Э́то кот.') },
              { ru: 'Э́то магази́н.', uz: "Bu — do'kon.", audio: say('Э́то магази́н.') },
              { ru: 'Вы тури́ст?', uz: 'Siz turistmisiz?', audio: say('Вы тури́ст?') },
            ],
          },
        },
        {
          type: 'words',
          title: 'Birinchi ovoz yozuvingiz',
          minutes: 4,
          body: `Telefoningiz diktofonini (yoki Telegramdagi "Saqlangan xabarlar"ga ovozli xabarni) oching va namunadagi gapni **o'z ismingiz bilan** ayting. Keyin namunani tinglab, solishtiring:

- «Здра́вствуйте» da birinchi «в» ni aytmadim.
- «Меня́» da urg'u oxirida: mi-NYA.
- «зову́т» da urg'u oxirida: za-VUT.
- «Как вас зову́т?» savolida ovozim gap oxirida ko'tarilib ketmadi.

Bu yozuvni saqlab qo'ying — 16-haftada qayta tinglaysiz.`,
          data: {
            words: [
              {
                ru: 'Здра́вствуйте! Меня́ зову́т Жасу́р. А вы? Как вас зову́т?',
                uz: 'Assalomu alaykum! Mening ismim Jasur. Siz-chi? Ismingiz nima?',
                audio: say('Здра́вствуйте! Меня́ зову́т Жасу́р. А вы? Как вас зову́т?', 'jasur'),
              },
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Ismingizni ruscha yozing',
          minutes: 2,
          body: `Ismingizni bosma kirill harflari bilan yozing. Yordam uchun:

| Lotin | Kirill | Lotin | Kirill | Lotin | Kirill |
|---|---|---|---|---|---|
| a | а | k, q | к | sh | ш |
| b | б | l | л | ch | ч (ertaga) |
| d | д | m | м | x, h | х |
| e | е (so'z boshida э) | n | н | y | й |
| g, gʻ | г | o | о (ba'zan а) | ya | я |
| i | и | oʻ | у | yu | ю (ertaga) |
| j | ж (ba'zan дж) | p | п | z | з |
| u | у | r | р | f | ф (ertaga) |
| v | в | s | с | t | т |

Misollar: Jasur — Жасу́р · Zarina — Зари́на · Shahlo — Шахло́ · Bobur — Бобу́р.

**Muhim:** pasportingiz yoki boshqa hujjatingizda ismingiz ruscha yozilgan bo'lsa — o'sha yozuv to'g'ri hisoblanadi. Bu jadval taxminiy.`,
        },
        {
          type: 'words',
          title: 'Talaffuz burchagi',
          minutes: 2,
          body: `Har birini tinglang va uch martadan takrorlang. «Ы» da til orqaga tortiladi, lablar jilmaygan holatda qoladi. Oxirgi ikki qatordagi so'zlarning ma'nosi hozir muhim emas — faqat tovush.`,
          data: {
            words: [
              {
                ru: 'хорошо́',
                uz: '"xa-ra-SHO": ikkala urg\'usiz «о» ham "a"ga yaqin',
                audio: say('хорошо́'),
              },
              { ru: 'спаси́бо', uz: '"spa-SI-ba"', audio: say('спаси́бо') },
              { ru: 'здра́вствуйте', uz: '"ZDRAST-vuy-ti"', audio: say('здра́вствуйте') },
              {
                ru: 'был – бил',
                uz: 'Ы – И: avval qattiq, keyin yumshoq',
                audio: say('был. бил.'),
              },
              { ru: 'мыл – мил', uz: 'Ы – И', audio: say('мыл. мил.') },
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
              {
                question: 'Notanish, yoshi kattaroq odamga salom berasiz:',
                options: ['Приве́т!', 'Здра́вствуйте!', 'Пока́!'],
                answer: 1,
                explanation: "«Здра́вствуйте!» — hurmat bilan salom. «Приве́т!» — faqat do'stlarga.",
              },
              {
                question: '«Меня́ зову́т Жасу́р» nimani anglatadi?',
                options: ['Mening ismim Jasur.', 'Men Jasurni chaqiryapman.', 'Jasur qayerda?'],
                answer: 0,
                explanation: '«Меня́ зову́т…» — ismni aytishning odatiy usuli.',
              },
              {
                question: '«Ж» harfi qaysi tovush?',
                options: ['"z"', '"jo\'ja" so\'zidagi "j"', '"jurnal" so\'zidagi "j"'],
                answer: 2,
                explanation: 'Ж — sirg\'aluvchi "j": Жасу́р, гара́ж, бага́ж.',
              },
              {
                question: '"Bu — pasport." ruscha qanday?',
                options: ['Я па́спорт.', 'Э́то па́спорт.', 'Па́спорт э́то.'],
                answer: 1,
                explanation:
                  'Ruschada "-dir" o\'rnida hech narsa qo\'yilmaydi: «Э́то па́спорт.» («Я па́спорт» esa "Men pasportman" degani.)',
              },
              {
                question: "Bu so'z qanday aytiladi?",
                audio: say('хорошо́'),
                options: ['"xorosho"', '"xarasho"', '"xorasha"'],
                answer: 1,
                explanation: "Urg'u oxirgi bo'g'inda; undan oldingi ikkala «о» \"a\"ga yaqin.",
              },
              {
                question: "Sizdan «Как вас зову́т?» deb so'rashdi. Javobingiz:",
                options: ['Хорошо́.', 'Спаси́бо.', 'Меня́ зову́т …'],
                answer: 2,
                explanation: '«Как вас зову́т?» — "Ismingiz nima?".',
              },
              {
                question: "Qaysi so'zda «Ы» tovushi bor?",
                options: ['вы', 'ви́за', 'такси́'],
                answer: 0,
                explanation: 'ВЫ — qattiq "i". ви́за va такси́ da — oddiy «И».',
              },
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 5,
          data: {
            letters: 'Бб Гг Зз Ээ Ыы Яя Шш Жж',
            copy: [
              { ru: 'я', uz: 'men', audio: say('я') },
              { ru: 'вы', uz: 'siz', audio: say('вы') },
              { ru: 'спаси́бо', uz: 'rahmat', audio: say('спаси́бо') },
              { ru: 'рабо́та', uz: 'ish', audio: say('рабо́та') },
              { ru: 'магази́н', uz: "do'kon", audio: say('магази́н') },
            ],
            dictation: [
              { ru: 'Спаси́бо!', uz: 'Rahmat!', audio: say('Спаси́бо!') },
              { ru: 'Э́то магази́н.', uz: "Bu — do'kon.", audio: say('Э́то магази́н.') },
              { ru: 'Как вас зову́т?', uz: 'Ismingiz nima?', audio: say('Как вас зову́т?') },
            ],
            own: {
              task: 'Mehmonga yozing: rasmiy salom bering va ismingizni ayting. Ismingizni yuqoridagi jadval yordamida yozing.',
              sample: 'Здра́вствуйте! Меня́ зову́т Жасу́р.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: 25 ta harfni taniyman; rasmiy salomlashaman; ismimni aytaman va so'rayman; «Э́то…» bilan narsani ko'rsataman; ismimni kirillda yozdim.

**Ertaga:** «Спаси́бо!» ga nima deb javob beriladi? Va bitta sehrli so'z — uning uch xil vazifasi bor.`,
        },
      ],
    },
    {
      slug: 'alifbo-songgi-harflar',
      title: '«Что это?» Choy, kofe, kalit',
      summary:
        "Oxirgi 6 ta harf. Narsa haqida «Что это?» deb so'raysiz, choy yoki kofe so'raysiz va «пожалуйста» so'zining uch vazifasini topasiz.",
      items: [
        {
          type: 'quiz',
          title: '«Eslash» (1–3-kunlar)',
          minutes: 5,
          data: {
            questions: [
              {
                question: '"Rahmat" ruscha:',
                options: ['хорошо́', 'спаси́бо', 'пока́'],
                answer: 1,
                explanation: 'спаси́бо — rahmat.',
              },
              {
                question: '«вы» — bu…',
                options: ['men', 'sen', 'siz'],
                answer: 2,
                explanation: 'я — men, ты — sen, вы — siz.',
              },
              {
                question: '«магази́н» — bu…',
                options: ["do'kon", 'maktab', 'bank'],
                answer: 0,
                explanation: "магази́н — do'kon.",
              },
              {
                question: "Bu so'zda nechta «в» eshitiladi?",
                audio: say('здра́вствуйте'),
                options: ['ikkita', 'bitta', 'eshitilmaydi'],
                answer: 1,
                explanation: 'Yozuvda ikkita «в» bor, lekin birinchisi aytilmaydi: "zdrastvuyti".',
              },
              {
                question: '"Bu — ish." ruscha:',
                options: ['Э́то рабо́та.', 'Я рабо́та.', 'Э́то магази́н.'],
                answer: 0,
                explanation: 'э́то — bu; рабо́та — ish.',
              },
              {
                question: '«кто» — bu… (1-kundan)',
                options: ['mushuk', 'kim', "yo'q"],
                answer: 1,
                explanation: 'кто — kim; кот — mushuk.',
              },
            ],
          },
        },
        {
          type: 'words',
          title: 'Oxirgi 6 ta harf: Ч Ц Щ Ю Ё Ф',
          minutes: 5,
          core: true,
          body: `🔊 tugmasi harfning o'zini emas, **namuna so'zni** o'qiydi: harf so'z ichida qanday eshitilishini tinglang.

O'qing: **ЧАЙ · ЧТО · КЛЮЧ · КОФЕ · ЦЕНТР · ЕЩЁ · ТЕЛЕФОН · ПОЖАЛУЙСТА · ДО СВИДАНИЯ**`,
          data: {
            words: [
              {
                ru: 'Ч ч',
                uz: "4 raqamiga o'xshaydi",
                hint: 'ch',
                example: 'чай — choy',
                audio: say('чай'),
              },
              {
                ru: 'Ц ц',
                uz: '"t" va "s" birga, tez; "s" emas',
                hint: 'ts',
                example: 'центр — markaz',
                audio: say('центр'),
              },
              {
                ru: 'Щ щ',
                uz: "Ш dan yumshoqroq va cho'ziqroq; dumchasi bor",
                hint: 'yumshoq sh',
                example: 'ещё — yana',
                audio: say('ещё'),
              },
              {
                ru: 'Ю ю',
                uz: '"yulduz" so\'zidagi "yu"',
                hint: 'yu',
                example: 'ключ — kalit',
                audio: say('ключ'),
              },
              {
                ru: 'Ё ё',
                uz: "doim urg'uli; kitob va xabarlarda ko'pincha «е» deb yoziladi",
                hint: 'yo',
                example: 'актёр — aktyor',
                audio: say('актёр'),
              },
              {
                ru: 'Ф ф',
                uz: '"p" emas',
                hint: 'f',
                example: 'ко́фе — kofe, qahva',
                audio: say('ко́фе'),
              },
            ],
          },
        },
        {
          type: 'dialog',
          title: '4-epizod: «Что это?»',
          minutes: 7,
          core: true,
          body: `Tushlik payti. Xostel oshxonasiga Jasurning amakivachchasi Nilufar kirib keladi — qo'lida issiq somsa. Birozdan keyin Dima ham paydo bo'ladi: u doim nimanidir yo'qotib yuradi.

**Yordamchi so'zlar** (yodlash shart emas): **самса́** — somsa; **А ты как?** — O'zing qalaysan?; **Нет, спаси́бо** — Yo'q, rahmat (muloyim rad).`,
          data: {
            scenes: [
              {
                title: '1-sahna. Choymi, kofemi?',
                lines: [
                  {
                    speaker: 'Nilufar',
                    ru: 'Приве́т, Жасу́р! Как дела́?',
                    uz: 'Salom, Jasur! Ishlar qalay?',
                    audio: say('Приве́т, Жасу́р! Как дела́?', 'nilufar'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Приве́т, Нилуфа́р! Хорошо́, спаси́бо! А ты как?',
                    uz: "Salom, Nilufar! Yaxshi, rahmat! O'zing qalaysan?",
                    audio: say('Приве́т, Нилуфа́р! Хорошо́, спаси́бо! А ты как?', 'jasur'),
                  },
                  {
                    speaker: 'Nilufar',
                    ru: 'Су́пер. Чай? Ко́фе?',
                    uz: "Zo'r. Choymi? Kofemi?",
                    audio: say('Су́пер. Чай? Ко́фе?', 'nilufar'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Чай, пожа́луйста.',
                    uz: 'Choy, iltimos.',
                    audio: say('Чай, пожа́луйста.', 'jasur'),
                  },
                ],
              },
              {
                title: '2-sahna. Dimaning kaliti',
                lines: [
                  {
                    speaker: 'Dima',
                    ru: 'Приве́т! Жасу́р, мой ключ тут?',
                    uz: 'Salom! Jasur, kalitim shu yerdami?',
                    audio: say('Приве́т! Жасу́р, мой ключ тут?', 'dima'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Да. Вот ключ.',
                    uz: 'Ha. Mana kalit.',
                    audio: say('Да. Вот ключ.', 'jasur'),
                  },
                  {
                    speaker: 'Dima',
                    ru: 'Спаси́бо! А мой телефо́н?',
                    uz: 'Rahmat! Telefonim-chi?',
                    audio: say('Спаси́бо! А мой телефо́н?', 'dima'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Телефо́н?.. Вот он!',
                    uz: 'Telefon?.. Mana u!',
                    audio: say('Телефо́н?.. Вот он!', 'jasur'),
                  },
                  {
                    speaker: 'Dima',
                    ru: 'Су́пер! Жасу́р, что э́то? Центр?',
                    uz: "Zo'r! Jasur, bu nima? Markazmi? (xaritani ko'rsatadi)",
                    audio: say('Су́пер! Жасу́р, что э́то? Центр?', 'dima'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Да, э́то центр. А э́то — хо́стел.',
                    uz: 'Ha, bu markaz. Bu esa — xostel.',
                    audio: say('Да, э́то центр. А э́то — хо́стел.', 'jasur'),
                  },
                  {
                    speaker: 'Dima',
                    ru: 'А что э́то?',
                    uz: 'Bu-chi, bu nima? (likopchaga qarab)',
                    audio: say('А что э́то?', 'dima'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Э́то самса́.',
                    uz: 'Bu somsa.',
                    audio: say('Э́то самса́.', 'jasur'),
                  },
                  {
                    speaker: 'Dima',
                    ru: 'Самса́?.. М-м-м! Хорошо́!',
                    uz: 'Somsa?.. M-m-m! Yaxshi!',
                    audio: say('Самса́?.. М-м-м! Хорошо́!', 'dima'),
                  },
                  {
                    speaker: 'Nilufar',
                    ru: 'Ди́ма, ко́фе?',
                    uz: 'Dima, kofe ichasizmi?',
                    audio: say('Ди́ма, ко́фе?', 'nilufar'),
                  },
                  {
                    speaker: 'Dima',
                    ru: 'Да, пожа́луйста.',
                    uz: 'Ha, iltimos.',
                    audio: say('Да, пожа́луйста.', 'dima'),
                  },
                  {
                    speaker: 'Nilufar',
                    ru: 'Ещё ко́фе?',
                    uz: 'Yana kofe?',
                    audio: say('Ещё ко́фе?', 'nilufar'),
                  },
                  {
                    speaker: 'Dima',
                    ru: 'Нет, спаси́бо. Спаси́бо, Жасу́р! Пока́!',
                    uz: "Yo'q, rahmat. Rahmat, Jasur! Xayr!",
                    audio: say('Нет, спаси́бо. Спаси́бо, Жасу́р! Пока́!', 'dima'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Пожа́луйста! Пока́!',
                    uz: 'Arzimaydi! Xayr!',
                    audio: say('Пожа́луйста! Пока́!', 'jasur'),
                  },
                ],
              },
              {
                title: "3-sahna. Anna Sergeyevna deraza oldidan o'tib ketyapti",
                lines: [
                  {
                    speaker: 'Anna Sergeyevna',
                    ru: 'До свида́ния, Жасу́р!',
                    uz: 'Xayr, Jasur!',
                    audio: say('До свида́ния, Жасу́р!', 'anna'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'До свида́ния!',
                    uz: 'Xayr!',
                    audio: say('До свида́ния!', 'jasur'),
                  },
                ],
              },
            ],
            choice: {
              question: "Nilufar so'radi: «Чай? Ко́фе?» Jasur choy istaydi. Qaysi javob muloyim?",
              options: ['Чай!', 'Чай, пожа́луйста.', 'Нет чай.'],
              answer: 1,
              explanation: "Bitta «пожа́луйста» qo'shilsa — buyruq iltimosga aylanadi.",
            },
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar",
          minutes: 5,
          core: true,
          body: `- «что» yozilishi "chto", aytilishi **"shto"**.
- «пожа́луйста» da «уй» deyarli eshitilmaydi: **"pa-JA-lus-ta"**.`,
          data: {
            vocab: true,
            words: [
              { ru: 'что', uz: 'nima', hint: 'shto', example: 'Что э́то?', audio: say('что') },
              {
                ru: 'чай',
                uz: 'choy',
                hint: 'chay',
                example: 'Чай, пожа́луйста.',
                audio: say('чай'),
              },
              {
                ru: 'ко́фе',
                uz: 'kofe, qahva',
                hint: 'kofe',
                example: 'Ещё ко́фе?',
                audio: say('ко́фе'),
              },
              { ru: 'ключ', uz: 'kalit', hint: 'klyuch', example: 'Вот ключ.', audio: say('ключ') },
              {
                ru: 'телефо́н',
                uz: 'telefon',
                hint: 'tilifon',
                example: 'Вот телефо́н.',
                audio: say('телефо́н'),
              },
              {
                ru: 'центр',
                uz: 'markaz',
                hint: 'tsentr',
                example: 'Э́то центр.',
                audio: say('центр'),
              },
              {
                ru: 'пожа́луйста',
                uz: 'iltimos; marhamat; arzimaydi',
                hint: 'pajalusta',
                example: 'Чай, пожа́луйста.',
                audio: say('пожа́луйста'),
              },
              {
                ru: 'до свида́ния',
                uz: "xayr, ko'rishguncha (rasmiy)",
                hint: 'da svidaniya',
                example: 'До свида́ния, А́нна Серге́евна!',
                audio: say('до свида́ния'),
              },
              {
                ru: 'ещё',
                uz: 'yana',
                hint: 'yishshyo',
                example: 'Ещё ко́фе? — Нет, спаси́бо.',
                audio: say('ещё'),
              },
            ],
          },
        },
        {
          type: 'grammar',
          title: '«Кто?», «Что?» va «пожа́луйста»',
          minutes: 7,
          body: `**1. «Кто э́то?» yoki «Что э́то?»**

Siz bilasiz: **кто** — kim, **что** — nima, **э́то** — bu. O'ylab ko'ring: "Bu nima?" ruscha qanday bo'ladi? "Bu kim?"-chi?

Endi solishtiring:

| Savol | Kim yoki nima haqida | Javob |
|---|---|---|
| Кто э́то? | odam, hayvon | Э́то Ди́ма. Э́то кот. |
| Что э́то? | narsa | Э́то ключ. Э́то чай. |

So'roq so'z **oldinda** turadi: so'zma-so'z "Nima bu?". Va qiziq joyi: rus tilida «кто» odamlar **va hayvonlar** uchun. Mushuk haqida o'zbekcha "bu nima?" deymiz, ruscha esa — «Кто э́то?».

Tekshiring, qaysi savol kerak: kalit → Что э́то? · Barsik → Кто э́то? · telefon → Что э́то? · Anna Sergeyevna → Кто э́то?

**2. Bir so'z — uch vazifa**

Dialogda «пожа́луйста» uch xil ma'noda keldi:

| Vaziyat | Ma'nosi | Misol |
|---|---|---|
| Biror narsa so'rayapsiz | iltimos | Ко́фе, пожа́луйста. |
| Taklifga rozi bo'lyapsiz | ha, iltimos | — Чай? — Да, пожа́луйста. |
| Sizga «спаси́бо» deyishdi | arzimaydi | — Спаси́бо! — Пожа́луйста! |

Demak, kechagi savolga javob: «Спаси́бо!» ga **«Пожа́луйста!»** deyiladi. Ertaga to'rtinchi vazifasini ham ko'rasiz.`,
        },
        {
          type: 'words',
          title: 'Gap tuzing',
          minutes: 3,
          body: `So'zlar aralashib ketgan. Ularni to'g'ri tartibda ayting yoki daftarga yozing, keyin javobni oching.`,
          data: {
            hide: 'ru',
            words: [
              { ru: 'Что э́то?', uz: 'э́то / что / ?', audio: say('Что э́то?') },
              { ru: 'Э́то ключ.', uz: 'ключ / э́то / .', audio: say('Э́то ключ.') },
              {
                ru: 'Ко́фе, пожа́луйста.',
                uz: 'пожа́луйста / ко́фе / ,',
                audio: say('Ко́фе, пожа́луйста.'),
              },
              { ru: 'Нет, спаси́бо.', uz: 'спаси́бо / нет / ,', audio: say('Нет, спаси́бо.') },
              { ru: 'Ещё ко́фе?', uz: 'ко́фе / ещё / ?', audio: say('Ещё ко́фе?') },
              { ru: 'Кто э́то?', uz: 'э́то / кто / ?', audio: say('Кто э́то?') },
            ],
          },
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 2,
          data: {
            hide: 'ru',
            words: [
              { ru: 'Что э́то?', uz: 'Bu nima?', audio: say('Что э́то?') },
              { ru: 'Э́то ключ.', uz: 'Bu — kalit.', audio: say('Э́то ключ.') },
              { ru: 'Чай, пожа́луйста.', uz: 'Choy, iltimos.', audio: say('Чай, пожа́луйста.') },
              { ru: 'Ещё ко́фе?', uz: 'Yana kofe?', audio: say('Ещё ко́фе?') },
              { ru: 'Нет, спаси́бо.', uz: "Yo'q, rahmat.", audio: say('Нет, спаси́бо.') },
              { ru: 'Пожа́луйста!', uz: 'Arzimaydi! (rahmatga javob)', audio: say('Пожа́луйста!') },
              { ru: 'До свида́ния!', uz: 'Xayr! (rasmiy)', audio: say('До свида́ния!') },
              { ru: 'Кто э́то?', uz: 'Bu kim?', audio: say('Кто э́то?') },
            ],
          },
        },
        {
          type: 'words',
          title: 'Talaffuz burchagi',
          minutes: 2,
          body: `Tinglang va takrorlang: Ц, Щ, Ф.`,
          data: {
            words: [
              { ru: 'центр', uz: '"tsentr", "sentr" emas', audio: say('центр') },
              { ru: 'цирк', uz: 'sirk, "ts" bilan', audio: say('цирк') },
              {
                ru: 'ещё – хорошо́',
                uz: 'Щ – Ш: avval yumshoq, keyin qattiq',
                audio: say('ещё. хорошо́.'),
              },
              { ru: 'ко́фе', uz: '"f": pastki lab yuqori tishlarga tegadi', audio: say('ко́фе') },
              { ru: 'телефо́н', uz: '"telefon", "telepon" emas', audio: say('телефо́н') },
            ],
          },
        },
        {
          type: 'words',
          title: "O'qish mashqi: shahar yozuvlari",
          minutes: 2,
          body: `Tarjimani yopib o'qing, keyin tekshiring. Yodlash shart emas.`,
          data: {
            hide: 'uz',
            words: [
              { ru: 'цирк', uz: 'sirk', audio: say('цирк') },
              { ru: 'цена́', uz: 'narx', audio: say('цена́') },
              { ru: 'конце́рт', uz: 'konsert', audio: say('конце́рт') },
              { ru: 'поли́ция', uz: 'politsiya', audio: say('поли́ция') },
              { ru: 'ста́нция', uz: 'bekat, stansiya', audio: say('ста́нция') },
              { ru: 'у́лица', uz: "ko'cha", audio: say('у́лица') },
              { ru: 'чек', uz: 'chek', audio: say('чек') },
              { ru: 'врач', uz: 'shifokor', audio: say('врач') },
              { ru: 'по́чта', uz: 'pochta', audio: say('по́чта') },
              { ru: 'челове́к', uz: 'odam', audio: say('челове́к') },
              { ru: 'чайхана́', uz: 'choyxona', audio: say('чайхана́') },
              { ru: 'меню́', uz: 'menyu', audio: say('меню́') },
              { ru: 'кафе́', uz: 'kafe', audio: say('кафе́') },
              { ru: 'фо́то', uz: 'foto', audio: say('фо́то') },
              { ru: 'о́фис', uz: 'ofis', audio: say('о́фис') },
              { ru: 'футбо́л', uz: 'futbol', audio: say('футбо́л') },
              { ru: 'борщ', uz: 'borsh', audio: say('борщ') },
              { ru: 'щи', uz: "karam sho'rva", audio: say('щи') },
              { ru: 'актёр', uz: 'aktyor', audio: say('актёр') },
              { ru: 'юри́ст', uz: 'yurist', audio: say('юри́ст') },
              { ru: 'Чиланза́р', uz: 'joy nomi (Toshkent)', audio: say('Чиланза́р') },
              { ru: 'Юнусаба́д', uz: 'joy nomi (Toshkent)', audio: say('Юнусаба́д') },
              { ru: 'Чорсу́', uz: 'joy nomi (Toshkent)', audio: say('Чорсу́') },
              { ru: 'всё', uz: 'hammasi', audio: say('всё') },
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
              {
                question: "Stolda notanish narsa turibdi. Qanday so'raysiz?",
                options: ['Кто э́то?', 'Что э́то?', 'Как дела́?'],
                answer: 1,
                explanation: 'Narsa haqida — «Что э́то?».',
              },
              {
                question: "Kimdir mushukni ko'rsatib so'rayapti. Ruschada qaysi savol to'g'ri?",
                options: ['Кто э́то?', 'Что э́то?'],
                answer: 0,
                explanation:
                  'Rus tilida hayvonlar haqida ham «кто» ishlatiladi: «Кто э́то?» — «Э́то кот.»',
              },
              {
                question: '«что» qanday aytiladi?',
                options: ['"chto"', '"sto"', '"shto"'],
                answer: 2,
                explanation: 'Yozilishi «ч» bilan, aytilishi "sh" bilan.',
              },
              {
                question: '— Спаси́бо! — …',
                options: ['Пожа́луйста!', 'Приве́т!', 'Ещё!'],
                answer: 0,
                explanation: '«Спаси́бо» ga javob — «Пожа́луйста» (arzimaydi).',
              },
              {
                question: '"Yana kofe?" ruscha:',
                options: ['Что ко́фе?', 'Ещё ко́фе?', 'Нет ко́фе?'],
                answer: 1,
                explanation: 'ещё — yana.',
              },
              {
                question: '«Ц» harfi qaysi tovush?',
                options: ['"s"', '"ch"', '"ts"'],
                answer: 2,
                explanation: 'центр — "tsentr", цирк — "tsirk".',
              },
              {
                question: "Yoshi katta qo'shningiz bilan xayrlashyapsiz:",
                options: ['Пока́!', 'До свида́ния!', 'Приве́т!'],
                answer: 1,
                explanation: "«До свида́ния!» — hurmat bilan xayrlashuv. «Пока́!» — do'stlarga.",
              },
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 5,
          data: {
            letters: 'Чч Цц Щщ Юю Ёё Фф',
            copy: [
              { ru: 'что', uz: 'nima', audio: say('что') },
              { ru: 'чай', uz: 'choy', audio: say('чай') },
              { ru: 'ключ', uz: 'kalit', audio: say('ключ') },
              { ru: 'центр', uz: 'markaz', audio: say('центр') },
              { ru: 'ещё', uz: 'yana', audio: say('ещё') },
            ],
            dictation: [
              { ru: 'Что э́то?', uz: 'Bu nima?', audio: say('Что э́то?') },
              { ru: 'Э́то ключ.', uz: 'Bu — kalit.', audio: say('Э́то ключ.') },
              { ru: 'Нет, спаси́бо.', uz: "Yo'q, rahmat.", audio: say('Нет, спаси́бо.') },
            ],
            own: {
              task: "Kafedasiz. Bitta ichimlik so'rang, «iltimos»ni unutmang.",
              sample: 'Ко́фе, пожа́луйста.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: 31 ta harfni taniyman; «Что э́то?» va «Кто э́то?» deb so'rayman; muloyim so'rayman («…, пожа́луйста») va rad etaman («Нет, спаси́бо»); «Спаси́бо» ga javob beraman.

**Ertaga:** xostelga yangi mehmon keladi va Jasur katta xato qiladi. Qaysi so'z tufayli — taxmin qila olasizmi?`,
        },
      ],
    },
    {
      slug: 'alifbo-belgilar-va-salomlar',
      title: '«Добрый день!»',
      summary:
        "Oxirgi ikki belgi — Ь va Ъ: alifbo tugadi! Kunning vaqtiga qarab salomlashasiz, uzr so'raysiz va kimga «Привет», kimga «Здравствуйте» deyishni bilib olasiz.",
      items: [
        {
          type: 'quiz',
          title: '«Eslash» (1–4-kunlar)',
          minutes: 5,
          data: {
            questions: [
              {
                question: '"Kalit" ruscha:',
                options: ['чай', 'центр', 'ключ'],
                answer: 2,
                explanation: 'ключ — kalit.',
              },
              {
                question: '«Чай, пожа́луйста» nimani anglatadi?',
                options: ['Choy, iltimos.', "Choy yo'q.", 'Bu choymi?'],
                answer: 0,
                explanation: 'Narsa nomi + «пожа́луйста» = muloyim iltimos.',
              },
              {
                question: "So'z o'rtasida qaysi tovush eshitildi?",
                audio: say('ко́фе'),
                options: ['"p"', '"f"', '"x"'],
                answer: 1,
                explanation: 'ко́фе — "f" bilan.',
              },
              {
                question: '«ещё» — bu…',
                options: ["yo'q", 'yana', 'nima'],
                answer: 1,
                explanation: 'ещё — yana.',
              },
              {
                question: '"Mening ismim…" ruscha (3-kundan):',
                options: ['Меня́ зову́т…', 'Как вас зову́т?', 'Э́то я.'],
                answer: 0,
                explanation: "«Меня́ зову́т…» — ismni aytish; «Как вас зову́т?» — ismni so'rash.",
              },
              {
                question: "«па́спорт» so'zida urg'u qayerda (2-kundan)?",
                options: ["birinchi bo'g'inda", "ikkinchi bo'g'inda"],
                answer: 0,
                explanation: "ПА́С-порт. Shuning uchun ikkinchi bo'g'indagi «о» kuchsiz.",
              },
            ],
          },
        },
        {
          type: 'words',
          title: 'Ikki belgi: Ь va Ъ. Alifbo tugadi!',
          minutes: 5,
          core: true,
          body: `Bu ikki belgining **o'z tovushi yo'q**. Ular yonidagi harfga ta'sir qiladi:

- **Ь** — oldidagi undoshni yumshatadi (til tanglayga ko'tariladi);
- **Ъ** — undosh va unlini ajratib o'qitadi, juda kam uchraydi.

**Butun alifbo, tartib bilan (33 harf):**

А Б В Г Д Е Ё Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я

Tabriklaymiz — siz endi har qanday ruscha so'zni harfma-harf o'qiy olasiz.`,
          data: {
            words: [
              { ru: 'день', uz: 'kun: Ь «н» ni yumshatadi', audio: say('день') },
              { ru: 'гость', uz: 'mehmon: Ь «т» ni yumshatadi', audio: say('гость') },
              { ru: 'норма́льно', uz: 'joyida: Ь «л» ni yumshatadi', audio: say('норма́льно') },
              { ru: 'О́льга', uz: 'ism: Ь «л» ni yumshatadi', audio: say('О́льга') },
              {
                ru: 'подъе́зд',
                uz: "yo'lak (uyga kirish): Ъ «д» va «е» ni ajratadi",
                audio: say('подъе́зд'),
              },
            ],
          },
        },
        {
          type: 'video',
          title: 'Alifbo: endi birga ayting',
          minutes: 2,
          url: 'https://www.youtube.com/watch?v=pbznlAfmkKc',
          sourceName: 'Russian Level 1',
          body: `Bu safar har bir harfni o'qituvchi bilan **birga** ayting. 1-kunda 9 tasini tanigan edingiz — endi hammasini.`,
        },
        {
          type: 'dialog',
          title: '5-epizod: «Гости!»',
          minutes: 7,
          core: true,
          body: `Ertalab xostelga chamadonli ayol kiradi. Kunduzi Anna Sergeyevna qo'lida quti bilan keladi. Kechqurun esa xostel egasi Rustam aka.

**Yordamchi so'zlar** (yodlash shart emas): **Ой** — voy; **администра́тор** — administrator.`,
          data: {
            scenes: [
              {
                title: '1-sahna. Ertalab, soat 9:00',
                lines: [
                  {
                    speaker: 'Mehmon',
                    ru: 'До́брое у́тро!',
                    uz: 'Xayrli tong!',
                    audio: say('До́брое у́тро!', 'olga'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Приве́т! … Ой, извини́те! До́брое у́тро! Здра́вствуйте!',
                    uz: 'Salom! … Voy, kechirasiz! Xayrli tong! Assalomu alaykum!',
                    audio: say('Приве́т! … Ой, извини́те! До́брое у́тро! Здра́вствуйте!', 'jasur'),
                  },
                  {
                    speaker: 'Mehmon',
                    ru: 'Здра́вствуйте. Вы администра́тор?',
                    uz: 'Assalomu alaykum. Siz administratormisiz?',
                    audio: say('Здра́вствуйте. Вы администра́тор?', 'olga'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Нет. Вот администра́тор.',
                    uz: "Yo'q. Mana administrator.",
                    audio: say('Нет. Вот администра́тор.', 'jasur'),
                  },
                  {
                    speaker: 'Lena',
                    ru: 'До́брое у́тро! Меня́ зову́т Ле́на. Как вас зову́т?',
                    uz: 'Xayrli tong! Mening ismim Lena. Ismingiz nima?',
                    audio: say('До́брое у́тро! Меня́ зову́т Ле́на. Как вас зову́т?', 'lena'),
                  },
                  {
                    speaker: 'Mehmon',
                    ru: 'Меня́ зову́т О́льга.',
                    uz: 'Mening ismim Olga.',
                    audio: say('Меня́ зову́т О́льга.', 'olga'),
                  },
                  {
                    speaker: 'Lena',
                    ru: 'Хорошо́, О́льга. Па́спорт, пожа́луйста.',
                    uz: 'Yaxshi, Olga. Pasportingizni bering, iltimos.',
                    audio: say('Хорошо́, О́льга. Па́спорт, пожа́луйста.', 'lena'),
                  },
                  {
                    speaker: 'Olga',
                    ru: 'Вот, пожа́луйста.',
                    uz: 'Mana, marhamat.',
                    audio: say('Вот, пожа́луйста.', 'olga'),
                  },
                  {
                    speaker: 'Lena',
                    ru: 'Спаси́бо. Вот ключ.',
                    uz: 'Rahmat. Mana kalit.',
                    audio: say('Спаси́бо. Вот ключ.', 'lena'),
                  },
                  {
                    speaker: 'Olga',
                    ru: 'Спаси́бо!',
                    uz: 'Rahmat!',
                    audio: say('Спаси́бо!', 'olga'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Пожа́луйста! Чай? Ко́фе?',
                    uz: 'Arzimaydi! Choymi? Kofemi?',
                    audio: say('Пожа́луйста! Чай? Ко́фе?', 'jasur'),
                  },
                  {
                    speaker: 'Olga',
                    ru: 'Ко́фе, пожа́луйста.',
                    uz: 'Kofe, iltimos.',
                    audio: say('Ко́фе, пожа́луйста.', 'olga'),
                  },
                ],
              },
              {
                title: '2-sahna. Kunduzi, soat 14:00',
                lines: [
                  {
                    speaker: 'Anna Sergeyevna',
                    ru: 'До́брый день, Жасу́р!',
                    uz: 'Xayrli kun, Jasur!',
                    audio: say('До́брый день, Жасу́р!', 'anna'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'До́брый день, А́нна Серге́евна!',
                    uz: 'Xayrli kun, Anna Sergeyevna!',
                    audio: say('До́брый день, А́нна Серге́евна!', 'jasur'),
                  },
                  {
                    speaker: 'Anna Sergeyevna',
                    ru: 'Вот торт. Спаси́бо!',
                    uz: 'Mana tort. Rahmat! (mushukni topib bergani uchun)',
                    audio: say('Вот торт. Спаси́бо!', 'anna'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Торт?! Спаси́бо!',
                    uz: 'Tort?! Rahmat!',
                    audio: say('Торт?! Спаси́бо!', 'jasur'),
                  },
                ],
              },
              {
                title: '3-sahna. Kechqurun, soat 19:00',
                lines: [
                  {
                    speaker: 'Rustam aka',
                    ru: 'До́брый ве́чер, Жасу́р! Как дела́?',
                    uz: 'Xayrli kech, Jasur! Ishlar qalay?',
                    audio: say('До́брый ве́чер, Жасу́р! Как дела́?', 'rustam'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'До́брый ве́чер! Норма́льно.',
                    uz: 'Xayrli kech! Yomon emas.',
                    audio: say('До́брый ве́чер! Норма́льно.', 'jasur'),
                  },
                  {
                    speaker: 'Rustam aka',
                    ru: 'Жасу́р! Гость — «Здра́вствуйте». Ди́ма — «Приве́т». Хорошо́?',
                    uz: 'Jasur! Mehmonga — «Здра́вствуйте». Dimaga — «Приве́т». Tushunarlimi?',
                    audio: say('Жасу́р! Гость — «Здра́вствуйте». Ди́ма — «Приве́т». Хорошо́?', 'rustam'),
                  },
                  {
                    speaker: 'Jasur',
                    ru: 'Хорошо́. Извини́те.',
                    uz: "Xo'p. Kechirasiz.",
                    audio: say('Хорошо́. Извини́те.', 'jasur'),
                  },
                ],
              },
            ],
            choice: {
              question:
                'Ertalab notanish mehmon kirib, «До́брое у́тро!» dedi. Jasur qanday javob berishi kerak edi?',
              options: ['Приве́т!', 'До́брое у́тро!', 'Пока́!'],
              answer: 1,
              explanation:
                'Notanish va mehmon odamga — «До́брое у́тро!» yoki «Здра́вствуйте!». «Приве́т» — faqat yaqinlarga.',
            },
            after: `2-kunda Jasur Dimaga «Приве́т!» degan edi. Dima tengdoshi bo'lgani uchun xafa bo'lmadi. Lekin mehmonxonada, do'konda, idorada — doim «Здра́вствуйте» yoki kun vaqtiga mos salom.`,
          },
        },
        {
          type: 'words',
          title: "Yangi so'zlar",
          minutes: 4,
          core: true,
          body: `Endi «Как дела́?» ga uchta javobingiz bor: **Су́пер!** (zo'r) → **Хорошо́.** (yaxshi) → **Норма́льно.** (yomon emas). «Здра́вствуйте» — kunning istalgan vaqtida to'g'ri keladi.`,
          data: {
            vocab: true,
            words: [
              {
                ru: 'До́брое у́тро!',
                uz: 'Xayrli tong!',
                hint: 'dobraye utra',
                example: 'ertalab, taxminan tushgacha',
                audio: say('До́брое у́тро!'),
              },
              {
                ru: 'До́брый день!',
                uz: 'Xayrli kun!',
                hint: 'dobriy den',
                example: 'kunduzi',
                audio: say('До́брый день!'),
              },
              {
                ru: 'До́брый ве́чер!',
                uz: 'Xayrli kech!',
                hint: 'dobriy vecher',
                example: 'kechqurun',
                audio: say('До́брый ве́чер!'),
              },
              {
                ru: 'извини́те',
                uz: 'kechirasiz',
                hint: 'izviniti',
                example: 'xato qilganda; notanish odamga murojaat qilishdan oldin',
                audio: say('извини́те'),
              },
              {
                ru: 'гость',
                uz: 'mehmon',
                hint: 'gost (yumshoq t)',
                example: 'Гость там.',
                audio: say('гость'),
              },
              {
                ru: 'норма́льно',
                uz: 'yomon emas, joyida',
                hint: 'narmalna (yumshoq l)',
                example: 'Как дела́? — Норма́льно.',
                audio: say('норма́льно'),
              },
            ],
          },
        },
        {
          type: 'quiz',
          title: "«Quloq mashqi» (ovozli savollar; baho qo'yilmaydi)",
          minutes: 6,
          body: `Yumshoq va qattiq undosh rus tilida so'z ma'nosini o'zgartiradi. Bu so'zlarni yodlash shart emas — faqat farqni eshiting.`,
          data: {
            questions: [
              {
                question: "Qaysi so'zni eshitdingiz?",
                audio: say('весь'),
                options: ['вес (qattiq)', 'весь (yumshoq)'],
                answer: 1,
                explanation:
                  "вес — vazn, og'irlik; весь — butun, hamma. Yumshoq «сь» da til tanglayga ko'tariladi.",
              },
              {
                question: "Qaysi so'zni eshitdingiz?",
                audio: say('брат'),
                options: ['брат (qattiq)', 'брать (yumshoq)'],
                answer: 0,
                explanation: "брат — aka-uka; брать — olmoq. Bitta belgi — boshqa so'z.",
              },
              {
                question: "Qaysi so'zni eshitdingiz?",
                audio: say('говори́ть'),
                options: ['говори́т (qattiq)', 'говори́ть (yumshoq)'],
                answer: 1,
                explanation: 'говори́т — gapiradi; говори́ть — gapirmoq.',
              },
              {
                question: 'Bu salom qachon aytiladi?',
                audio: say('До́брое у́тро!'),
                options: ['ertalab', 'kunduzi', 'kechqurun'],
                answer: 0,
                explanation: 'у́тро — tong.',
              },
              {
                question: 'Bu salom qachon aytiladi?',
                audio: say('До́брый ве́чер!'),
                options: ['ertalab', 'kunduzi', 'kechqurun'],
                answer: 2,
                explanation: 'ве́чер — kech.',
              },
              {
                question: "Buni kimga aytsa bo'ladi?",
                audio: say('Приве́т!'),
                options: ["do'stingizga", 'notanish mehmonga', "boshlig'ingizga"],
                answer: 0,
                explanation: "«Приве́т» — faqat do'stlar va tengdoshlar uchun.",
              },
            ],
          },
        },
        {
          type: 'video',
          title: "Salomlashish va xayrlashish (o'zbekcha tushuntirish)",
          minutes: 4,
          url: 'https://www.youtube.com/watch?v=Zqcd99wIJwE',
          sourceName: 'Learn with Ozodakhon',
          body: `Boshidan taxminan 4 daqiqasini ko'ring: salomlashish va xayrlashish qismi.

Bu videoda o'qituvchi salomlashuv iboralarini o'zbek tilida tushuntiradi. Biz o'rgangan so'zlarni tanib oling: «Приве́т», «Здра́вствуйте», «До́брое у́тро», «До́брый день», «До́брый ве́чер», «Пока́», «До свида́ния», «Спаси́бо», «Извини́те». Videoda bulardan tashqari yangi iboralar ham bor — ularni hozir yodlash **shart emas**.`,
        },
        {
          type: 'exercise',
          title: "Telefoningizga rus klaviaturasini qo'shing",
          minutes: 3,
          body: `1. Telefon sozlamalari → Klaviatura → Tillar → **Русский** ni qo'shing.
2. Klaviaturani ruschaga o'tkazing va yozing: **Привет! Как дела?**
3. Yana yozing: **Здравствуйте! Меня зовут …** (ismingiz).
4. Xohlasangiz, buni rus tilini biladigan tanishingizga yuboring.

Eslatma: «ё» harfi ko'p telefonlarda «е» ni bosib turganda chiqadi; «ъ» — «ь» ni bosib turganda.`,
        },
        {
          type: 'words',
          title: "Avval o'zingiz ayting",
          minutes: 3,
          data: {
            hide: 'ru',
            words: [
              { ru: 'До́брое у́тро!', uz: 'Xayrli tong!', audio: say('До́брое у́тро!') },
              { ru: 'До́брый день!', uz: 'Xayrli kun!', audio: say('До́брый день!') },
              { ru: 'До́брый ве́чер!', uz: 'Xayrli kech!', audio: say('До́брый ве́чер!') },
              { ru: 'Извини́те!', uz: 'Kechirasiz!', audio: say('Извини́те!') },
              {
                ru: 'Па́спорт, пожа́луйста.',
                uz: 'Pasportingizni bering, iltimos.',
                audio: say('Па́спорт, пожа́луйста.'),
              },
              { ru: 'Вот, пожа́луйста.', uz: 'Mana, marhamat.', audio: say('Вот, пожа́луйста.') },
              { ru: 'Норма́льно.', uz: '(Ishlar qalay?) — Yomon emas.', audio: say('Норма́льно.') },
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
              {
                question: 'Soat 9:00. Ish joyingizga mehmon kirdi. Nima deysiz?',
                options: ['До́брый ве́чер!', 'До́брое у́тро!', 'Пока́!'],
                answer: 1,
                explanation: 'Ertalab — «До́брое у́тро!».',
              },
              {
                question: "Soat 15:00. Do'konga kirdingiz. Sotuvchiga nima deysiz?",
                options: ['До́брый день!', 'До́брое у́тро!', 'Приве́т!'],
                answer: 0,
                explanation:
                  'Kunduzi — «До́брый день!». Sotuvchi — notanish odam, shuning uchun «Приве́т» emas.',
              },
              {
                question: "Adashib, mehmonga «Приве́т!» dedingiz. Qanday to'g'rilaysiz?",
                options: ['Пока́!', 'Ещё!', 'Извини́те! Здра́вствуйте!'],
                answer: 2,
                explanation: '«Извини́те» — kechirasiz.',
              },
              {
                question: '«гость» — bu…',
                options: ['mehmon', "do'kon", 'kalit'],
                answer: 0,
                explanation: 'гость — mehmon.',
              },
              {
                question: '«Ь» belgisi nima qiladi?',
                options: [
                  '"i" deb o\'qiladi',
                  "o'zi tovush bermaydi, oldidagi undoshni yumshatadi",
                  "so'zni tugatadi",
                ],
                answer: 1,
                explanation: 'день, гость — oxirgi undosh yumshoq aytiladi.',
              },
              {
                question: '— Как дела́? — …',
                options: ['До свида́ния.', 'Па́спорт.', 'Норма́льно.'],
                answer: 2,
                explanation: '«Норма́льно» — yomon emas, joyida.',
              },
              {
                question: "Mehmondan pasportini muloyim so'rang:",
                options: ['Па́спорт!', 'Па́спорт, пожа́луйста.', 'Что па́спорт?'],
                answer: 1,
                explanation:
                  "2-kunda Jasur «Па́спорт?» degan edi. Lena esa «Па́спорт, пожа́луйста» deydi — bu muloyim va to'g'ri.",
              },
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 5,
          body: "**Ь** va **ъ** so'z boshida kelmaydi, shuning uchun faqat kichigini yozib mashq qilamiz.",
          data: {
            letters: 'ь ъ',
            copy: [
              { ru: 'день', uz: 'kun', audio: say('день') },
              { ru: 'гость', uz: 'mehmon', audio: say('гость') },
              { ru: 'подъе́зд', uz: "yo'lak", audio: say('подъе́зд') },
              { ru: 'извини́те', uz: 'kechirasiz', audio: say('извини́те') },
              { ru: 'норма́льно', uz: 'yomon emas', audio: say('норма́льно') },
            ],
            dictation: [
              { ru: 'До́брый день!', uz: 'Xayrli kun!', audio: say('До́брый день!') },
              { ru: 'Извини́те!', uz: 'Kechirasiz!', audio: say('Извини́те!') },
              {
                ru: 'Па́спорт, пожа́луйста.',
                uz: 'Pasportingizni bering, iltimos.',
                audio: say('Па́спорт, пожа́луйста.'),
              },
            ],
            own: {
              task: 'Ertalab. Xostelga yangi mehmon keldi. Unga salom bering va ismingizni ayting.',
              sample: 'До́брое у́тро! Меня́ зову́т Жасу́р.',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Bugun men…',
          minutes: 1,
          body: `Bugun men: **butun alifboni** bilaman; kun vaqtiga qarab salomlashaman; uzr so'rayman; kimga «Приве́т», kimga «Здра́вствуйте» deyishni bilaman; telefonimda ruscha yozdim.

**Ertaga:** dam olish kuni — multfilm va ko'cha yozuvlari. Indinga esa birinchi nazorat va missiya.`,
        },
      ],
    },
    {
      slug: 'dam-1-masha-va-yozuvlar',
      title: 'Dam: Masha, alifbo va yozuvlar',
      summary:
        "Bugun yangi so'z yo'q. Multfilm tomosha qilasiz, ko'cha yozuvlarini o'qiysiz va hafta dialoglarini ovozga ergashib aytasiz.",
      items: [
        {
          type: 'quiz',
          title: 'Aralash «Eslash»: butun hafta',
          minutes: 6,
          core: true,
          data: {
            questions: [
              {
                question: 'КАССА yozuvi ostida nima qilinadi?',
                options: ['ovqatlaniladi', "chipta olinadi, pul to'lanadi", 'dori olinadi'],
                answer: 1,
                explanation: 'КАССА — kassa (1-kun).',
              },
              {
                question: '«Здра́вствуйте» va «Приве́т» ning farqi nimada?',
                options: [
                  "farqi yo'q",
                  '«Здра́вствуйте» — ertalab, «Приве́т» — kechqurun',
                  "«Здра́вствуйте» — hurmat bilan, «Приве́т» — do'stlarga",
                ],
                answer: 2,
                explanation: '5-kundagi Jasurning xatosini eslang.',
              },
              {
                question: "Bu so'z nimani anglatadi?",
                audio: say('спаси́бо'),
                options: ['rahmat', 'iltimos', 'kechirasiz'],
                answer: 0,
                explanation: 'спаси́бо — rahmat (3-kun).',
              },
              {
                question: '"Mening ismim…" ruscha:',
                options: ['Как вас зову́т?', 'Меня́ зову́т…', 'Как дела́?'],
                answer: 1,
                explanation: '3-kun.',
              },
              {
                question: '«Кто э́то?» savoli kim yoki nima haqida beriladi?',
                options: [
                  'faqat narsalar haqida',
                  'odamlar va hayvonlar haqida',
                  'faqat joylar haqida',
                ],
                answer: 1,
                explanation: '4-kun: «Кто э́то?» — «Э́то кот.»',
              },
              {
                question: '«И» harfi qaysi tovush?',
                options: ['"u"', '"n"', '"i"'],
                answer: 2,
                explanation: '2-kun: такси́, приве́т.',
              },
              {
                question: '"Yana" ruscha:',
                options: ['ещё', 'что', 'нет'],
                answer: 0,
                explanation: '4-kun: «Ещё ко́фе?»',
              },
              {
                question: 'Soat 20:00. Qanday salomlashasiz?',
                options: ['До́брое у́тро!', 'До́брый день!', 'До́брый ве́чер!'],
                answer: 2,
                explanation: '5-kun.',
              },
            ],
          },
        },
        {
          type: 'video',
          title: '«Маша и Медведь»: 1-seriya',
          minutes: 7,
          core: true,
          url: 'https://www.youtube.com/watch?v=1V3ZY_TXKwU',
          sourceName: 'Маша и Медведь',
          body: `Bu multfilmda so'z juda kam — hammasi harakatdan tushunarli. Shunchaki tomosha qiling. Vazifa bitta: tanish so'zlarni eshitganingizda barmog'ingizni buking. Qidiradigan so'zlar: **ма́ма, ты, вы, кто, тут, ещё**.`,
        },
        {
          type: 'quiz',
          title: 'Multfilmdan keyin: 3 ta savol',
          core: true,
          data: {
            questions: [
              {
                question:
                  "Multfilmda «Ты кто тако́й?» degan gap bor. Unda qaysi ikki tanish so'z bor?",
                options: ['вы, что', 'ты, кто', 'я, э́то'],
                answer: 1,
                explanation:
                  '«Ты кто тако́й?» — "Sen kimsan o\'zi?". «тако́й» — yangi so\'z, yodlash shart emas.',
              },
              {
                question: '«Ещё!» nimani anglatadi?',
                options: ["Yo'q!", 'Xayr!', 'Yana!'],
                answer: 2,
                explanation: 'ещё — yana (4-kun).',
              },
              {
                question: '«Ой, ма́ма!» — bu yerda nima deyilmoqda?',
                options: [
                  'hayrat yoki qo\'rquv xitobi: "Voy, onajon!"',
                  'salomlashuv',
                  'xayrlashuv',
                ],
                answer: 0,
                explanation: 'Ruslar ham cho\'chiganda "onajon" deb yuborishadi.',
              },
            ],
          },
        },
        {
          type: 'video',
          title: "Alifbo: ovozsiz sinab ko'ring",
          minutes: 2,
          url: 'https://www.youtube.com/watch?v=pbznlAfmkKc',
          sourceName: 'Russian Level 1',
          body: `Videoni ovozsiz qo'ying va har bir harfni **o'zingiz** ayting; keyin ovoz bilan tekshiring.`,
        },
        {
          type: 'video',
          title: "Alifbo qo'shig'i (ixtiyoriy)",
          url: 'https://www.youtube.com/watch?v=PNQt6bu2MtE',
          sourceName: 'Синий трактор',
          body: "Bolalar uchun alifbo qo'shig'i. Kayfiyat uchun.",
        },
        {
          type: 'words',
          title: "Ko'cha yozuvlari: 15 ta",
          minutes: 5,
          core: true,
          body: `Bularni siz allaqachon o'qiy olasiz. Avval o'zingiz o'qing, keyin tarjimasini oching.

Kichik vazifa — qaysi yozuv kerak? 1) Xat jo'natmoqchisiz. 2) Poyezdga chiqasiz. 3) Do'kon eshigida shu yozuv tursa, kirib bo'lmaydi.

Javob: ПОЧТА · ВОКЗАЛ · ЗАКРЫТО`,
          data: {
            hide: 'uz',
            words: [
              { ru: 'АПТЕКА', uz: 'dorixona', audio: say('апте́ка') },
              { ru: 'БАНК', uz: 'bank', audio: say('банк') },
              { ru: 'КАССА', uz: 'kassa', audio: say('ка́сса') },
              { ru: 'МЕТРО', uz: 'metro', audio: say('метро́') },
              { ru: 'ТАКСИ', uz: 'taksi', audio: say('такси́') },
              { ru: 'ХОСТЕЛ', uz: 'xostel', audio: say('хо́стел') },
              { ru: 'МАГАЗИН', uz: "do'kon", audio: say('магази́н') },
              { ru: 'КАФЕ', uz: 'kafe', audio: say('кафе́') },
              { ru: 'ПОЧТА', uz: 'pochta', audio: say('по́чта') },
              { ru: 'ВОКЗАЛ', uz: 'vokzal', audio: say('вокза́л') },
              { ru: 'ВХОД', uz: 'kirish', audio: say('вход') },
              { ru: 'ВЫХОД', uz: 'chiqish', audio: say('вы́ход') },
              { ru: 'ТУАЛЕТ', uz: 'hojatxona', audio: say('туале́т') },
              { ru: 'ОТКРЫТО', uz: 'ochiq', audio: say('откры́то') },
              { ru: 'ЗАКРЫТО', uz: 'yopiq', audio: say('закры́то') },
            ],
          },
        },
        {
          type: 'exercise',
          title: 'Soyadek ergashing',
          minutes: 5,
          body: `1. 2-kunni oching va «Привет!» dialogini matnga qarab tinglang.
2. Ikkinchi marta — ovoz bilan **bir vaqtda**, yarim qadam orqada ayting. Tushunish emas, ohang va tezlik muhim.
3. Xuddi shunday: 3-kun dialogi va 5-kun dialogining 1-sahnasi.
4. Qiynalgan joyingizni 3 marta alohida takrorlang.`,
        },
        {
          type: 'words',
          title: 'Hafta hikoyasi',
          minutes: 3,
          body: `Bu matnda yangi so'z yo'q. O'qing — tarjimasiz tushunasiz. Oxirida o'zingizga javob bering: Dima kim? Barsik kim? Taksida kim keldi?`,
          data: {
            hide: 'uz',
            words: [
              {
                ru: 'Э́то Ташке́нт. Э́то хо́стел «Чино́р».',
                uz: 'Bu Toshkent. Bu «Chinor» xosteli.',
                audio: say('Э́то Ташке́нт. Э́то хо́стел «Чино́р».'),
              },
              {
                ru: 'Тут Жасу́р. Хо́стел — э́то рабо́та.',
                uz: 'Jasur shu yerda. Xostel — bu ish.',
                audio: say('Тут Жасу́р. Хо́стел — э́то рабо́та.'),
              },
              {
                ru: 'Тут Ди́ма. Ди́ма — тури́ст.',
                uz: 'Dima shu yerda. Dima — turist.',
                audio: say('Тут Ди́ма. Ди́ма — тури́ст.'),
              },
              {
                ru: 'А э́то А́нна Серге́евна. Э́то кот Ба́рсик.',
                uz: 'Bu esa Anna Sergeyevna. Bu — Barsik mushuk.',
                audio: say('А э́то А́нна Серге́евна. Э́то кот Ба́рсик.'),
              },
              {
                ru: 'До́брый ве́чер, Жасу́р!',
                uz: 'Xayrli kech, Jasur!',
                audio: say('До́брый ве́чер, Жасу́р!', 'anna'),
              },
              { ru: 'До́брый ве́чер!', uz: 'Xayrli kech!', audio: say('До́брый ве́чер!', 'jasur') },
              {
                ru: 'Жасу́р, кто там?',
                uz: 'Jasur, kim u yerda?',
                audio: say('Жасу́р, кто там?', 'anna'),
              },
              {
                ru: 'Там?.. Э́то такси́. Гость!',
                uz: 'U yerdami?.. Bu taksi. Mehmon!',
                audio: say('Там?.. Э́то такси́. Гость!', 'jasur'),
              },
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Bugungi yozuv',
          minutes: 5,
          data: {
            copy: [
              { ru: 'вход', uz: 'kirish', audio: say('вход') },
              { ru: 'вы́ход', uz: 'chiqish', audio: say('вы́ход') },
              { ru: 'откры́то', uz: 'ochiq', audio: say('откры́то') },
              { ru: 'закры́то', uz: 'yopiq', audio: say('закры́то') },
              { ru: 'вокза́л', uz: 'vokzal', audio: say('вокза́л') },
            ],
            dictation: [
              {
                ru: 'Тут Ди́ма. Ди́ма — тури́ст.',
                uz: 'Dima shu yerda. Dima — turist.',
                audio: say('Тут Ди́ма. Ди́ма — тури́ст.'),
              },
              {
                ru: 'Тут Жасу́р. Хо́стел — э́то рабо́та.',
                uz: 'Jasur shu yerda. Xostel — bu ish.',
                audio: say('Тут Жасу́р. Хо́стел — э́то рабо́та.'),
              },
              {
                ru: 'До́брый ве́чер, Жасу́р!',
                uz: 'Xayrli kech, Jasur!',
                audio: say('До́брый ве́чер, Жасу́р!', 'anna'),
              },
            ],
            own: { task: 'Barsik kim? Hikoyadagidek bitta gap yozing.', sample: 'Э́то кот Ба́рсик.' },
          },
        },
        {
          type: 'exercise',
          title: 'Ertaga nazorat',
          minutes: 2,
          body: `Ertaga — 1-nazorat: 15 ta savol, ovoz yozish va kichik missiya. Qo'rqmang: natija sizga qaysi kunni takrorlash kerakligini ko'rsatadi, xolos.

Tayyorgarlik uchun bitta ish: 1–5-kunlardagi «Yangi so'zlar»ni tarjimasini yashirib, bir marta aylanib chiqing.

**Va yana:** bugun kechqurun taksida kelgan mehmon kim? Javobi — keyingi haftada.`,
        },
      ],
    },
    {
      slug: 'nazorat-1',
      title: '1-nazorat va missiya: yozuvlar ovi',
      summary:
        "Birinchi hafta yakuni: 15 savolli test, ovozli tanishuv, ismingizni kirillda yozish va ko'chadagi 10 ta yozuvni topish missiyasi.",
      items: [
        {
          type: 'quiz',
          title: '1-nazorat: 15 savol',
          minutes: 12,
          core: true,
          body: `Bu sinov emas, ko'zgu. 15 tadan 11 ta va undan ko'p to'g'ri javob — hafta o'zlashtirildi. Har izoh oxirida qaysi kunni takrorlash kerakligi yozilgan.

- **13–15 ta to'g'ri:** A'lo! Alifbo va birinchi iboralar sizniki.
- **11–12 ta to'g'ri:** Yaxshi. Xato qilingan savollardagi kunlarning "Yangi so'zlar" qismini bir marta takrorlang.
- **10 ta va kam:** Hali erta emas, shoshilmang. Belgilangan kunlarni qayta o'ting — bu odatiy hol, alifbo vaqt talab qiladi.

Bu rasmiy sertifikat emas.`,
          data: {
            questions: [
              {
                question: 'Yozuv: ХОСТЕЛ. Bu nima?',
                options: ['kasalxona', 'xostel', '"xoctel"'],
                answer: 1,
                explanation: 'Х — "x", С — "s". (1–2-kun)',
              },
              {
                question: 'Qaysi yozuv dorixonani bildiradi?',
                options: ['АПТЕКА', 'КАССА', 'ПАРК'],
                answer: 0,
                explanation: 'апте́ка — dorixona. (2-kun)',
              },
              {
                question: '«Ш» harfi qaysi tovush?',
                options: ['"s"', '"ch"', '"sh"'],
                answer: 2,
                explanation: 'шко́ла, хорошо́. (3-kun)',
              },
              {
                question: '«Н» harfi qaysi tovush?',
                options: ['"n"', '"h"', '"i"'],
                answer: 0,
                explanation: 'Н — "n": нет, нос. (1-kun)',
              },
              {
                question: "Qaysi so'zni eshitdingiz?",
                audio: say('здра́вствуйте'),
                options: ['До свида́ния', 'Здра́вствуйте', 'Спаси́бо'],
                answer: 1,
                explanation: 'Rasmiy salom. (3-kun)',
              },
              {
                question: "Sizdan nima so'rashdi?",
                audio: say('Как вас зову́т?'),
                options: ['Ishlaringiz qalay?', 'Bu nima?', 'Ismingiz nima?'],
                answer: 2,
                explanation: 'Javob: «Меня́ зову́т…». (3-kun)',
              },
              {
                question: "Qaysi so'zni eshitdingiz?",
                audio: say('ключ'),
                options: ['ключ', 'чай', 'что'],
                answer: 0,
                explanation: 'ключ — kalit. (4-kun)',
              },
              {
                question: '«вода́» — bu…',
                options: ['choy', 'suv', 'sharbat'],
                answer: 1,
                explanation: 'вода́ — suv; чай — choy; сок — sharbat. (2-kun)',
              },
              {
                question: '"Ish" ruscha:',
                options: ['магази́н', 'рабо́та', 'хо́стел'],
                answer: 1,
                explanation: 'рабо́та — ish. (3-kun)',
              },
              {
                question: 'Mehmon sizga «Спаси́бо!» dedi. Javobingiz:',
                options: ['Извини́те!', 'Приве́т!', 'Пожа́луйста!'],
                answer: 2,
                explanation: '«Пожа́луйста» — arzimaydi. (4-kun)',
              },
              {
                question: "Ertalab boshlig'ingizni ko'rdingiz. Nima deysiz?",
                options: ['До́брое у́тро!', 'Пока́!', 'До́брый ве́чер!'],
                answer: 0,
                explanation: 'Ertalab — «До́брое у́тро!». (5-kun)',
              },
              {
                question: "Do'stingiz «Как дела́?» deb so'radi. Javobingiz:",
                options: ['До свида́ния!', 'Хорошо́, спаси́бо!', 'Меня́ зову́т…'],
                answer: 1,
                explanation: '«Хорошо́, спаси́бо!» — "Yaxshi, rahmat!". (3-kun)',
              },
              {
                question: '"Bu — kalit." ruscha:',
                options: ['Э́то ключ.', 'Я ключ.', 'Ключ что.'],
                answer: 0,
                explanation: '«Э́то» + narsa nomi; "-dir" o\'rnida hech narsa yo\'q. (3–4-kun)',
              },
              {
                question: "Suratdagi odam haqida so'rayapsiz:",
                options: ['Что э́то?', 'Кто э́то?', 'Как дела́?'],
                answer: 1,
                explanation: 'Odam (va hayvon) haqida — «Кто э́то?». (4-kun)',
              },
              {
                question: "«хорошо́» so'zida urg'u qayerda?",
                options: ["birinchi bo'g'inda", "ikkinchi bo'g'inda", "oxirgi bo'g'inda"],
                answer: 2,
                explanation: 'ха-ра-ШО́. (3-kun)',
              },
            ],
          },
        },
        {
          type: 'words',
          title: 'Gapirish: mehmonni kutib oling',
          minutes: 6,
          body: `Tasavvur qiling: siz «Чино́р» xostelidasiz va yangi mehmonni kutib olyapsiz. Quyidagi o'zbekcha gaplarni **ruscha ayting** va ovozingizni yozib oling (diktofon yoki Telegramdagi "Saqlangan xabarlar"). Keyin namunani oching va solishtiring:

- «Здра́вствуйте» ni birinchi «в» siz aytdim.
- «Меня́ зову́т» da ikkala urg'u ham oxirida.
- «Спаси́бо» — "spasiba", «пожа́луйста» — "pajalusta".
- «ключ» da «ч» aniq eshitildi.
- To'xtagan joyimni 3 marta takrorladim.`,
          data: {
            hide: 'ru',
            words: [
              {
                ru: 'Здра́вствуйте! Меня́ зову́т Жасу́р. Как вас зову́т?',
                uz: 'Assalomu alaykum! Mening ismim Jasur. Ismingiz nima?',
                audio: say('Здра́вствуйте! Меня́ зову́т Жасу́р. Как вас зову́т?', 'jasur'),
              },
              {
                ru: 'Па́спорт, пожа́луйста.',
                uz: 'Pasportingizni bering, iltimos.',
                audio: say('Па́спорт, пожа́луйста.', 'jasur'),
              },
              {
                ru: 'Спаси́бо! Вот ключ. До свида́ния!',
                uz: 'Rahmat! Mana kalit. Xayr!',
                audio: say('Спаси́бо! Вот ключ. До свида́ния!', 'jasur'),
              },
            ],
          },
        },
        {
          type: 'notebook',
          title: 'Yozish',
          minutes: 6,
          data: {
            dictation: [
              {
                ru: 'Приве́т! Как дела́?',
                uz: 'Salom! Ishlar qalay?',
                audio: say('Приве́т! Как дела́?'),
              },
              { ru: 'Э́то ключ.', uz: 'Bu — kalit.', audio: say('Э́то ключ.') },
              { ru: 'Чай, пожа́луйста.', uz: 'Choy, iltimos.', audio: say('Чай, пожа́луйста.') },
            ],
            own: {
              task: 'Yangi mehmonga xat qoldiring: salom, ism va familiyangiz, «Mana kalit», xayr. Ism uchun 3-kundagi jadval yordam beradi.',
              sample: 'Здра́вствуйте! Меня́ зову́т Жасу́р Кари́мов. Вот ключ. До свида́ния!',
            },
          },
        },
        {
          type: 'exercise',
          title: 'Missiya: «10 ta yozuv ovi»',
          minutes: 10,
          body: `Bu topshiriq ekrandan tashqarida bajariladi.

1. Atrofingizdan **10 ta kirill yozuvini** toping: ko'cha va do'kon yozuvlari, mahsulot qadoqlari, dori qutilari, telefoningizdagi ilovalar.
2. Har birini **ovoz chiqarib** o'qing. Ma'nosini bilmasangiz ham — o'qiy olishingiz muhim.
3. Eng qiziq 5 tasini daftaringizga ko'chirib yozing.
4. Bugun bitta odamga ruscha salom bering: tanishingizga «Приве́т! Как дела́?» yoki rasmiy vaziyatda «Здра́вствуйте!». Hech kim bo'lmasa — o'zingizga ovozli xabar yuboring.

Maslahat: o'zbekcha so'zlar ham kirillda yozilgan bo'lishi mumkin — ularni ham o'qiy olasiz.`,
        },
        {
          type: 'exercise',
          title: 'Hafta yakuni',
          minutes: 4,
          body: `**Bir haftada siz:**

- 33 ta harfni taniysiz va bosma yozuvni sekin o'qiysiz;
- 45 ta so'z va iborani bilasiz;
- do'stona va rasmiy salomlashasiz, xayrlashasiz;
- ismingizni aytasiz, so'raysiz va kirillda yozasiz;
- «Кто э́то?», «Что э́то?» deb so'raysiz va «Э́то…» deb javob berasiz;
- muloyim so'raysiz, rahmat aytasiz, uzr so'raysiz.

Bir hafta oldin bularning birortasini ham bilmas edingiz.

**Keyingi haftada:** kechagi taksida kelgan mehmon pasportini ko'rsatmadi va g'alati savol berdi. U kim? Qayerdan? Buni bilish uchun Jasurga yangi so'zlar kerak bo'ladi: «он», «она́», «отку́да»… va 0 dan 10 gacha sonlar.`,
        },
        {
          type: 'video',
          title: "Mukofot: siz bilgan ruscha so'zlar (ixtiyoriy)",
          url: 'https://www.youtube.com/watch?v=MFLSFvvEMFw',
          sourceName: 'Easy Languages',
          body: "Ko'chadagi odamlar ruscha gapiradi, ekranda subtitr bor. Nutq tez — hammasini tushunish shart emas. Nechta tanish so'zni ilg'ab olasiz: кафе́, парк, меню́, ко́фе…?",
        },
      ],
    },
  ],
};
