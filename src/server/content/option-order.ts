/** Tartibi o'z ma'nosiga ega variantlar: "birinchi bo'g'inda", "7" */
const ORDERED = /^(birinchi|ikkinchi|uchinchi|to'rtinchi|oxirgi|\d)/i;

/** Bir xil matn har safar bir xil son beradi */
function hash(value: string) {
  const sum = Array.from(value).reduce(
    (result, letter) => (result * 31 + letter.charCodeAt(0)) % 2147483647,
    7
  );
  // Oxirgi aralashtirish: o'xshash matnlar yonma-yon tushmasin
  return (((sum * 48271) % 2147483647) * 69621) % 2147483647;
}

/**
 * Variantlarning ekrandagi tartibi (`options` dagi raqamlar).
 * Darsda to'g'ri javob ko'pincha birinchi yozilgan: o'rnidan topib bo'lmasin.
 * Savol matniga bog'liq, tasodifiy emas: server, brauzer va qayta ochilgan sahifada bir xil.
 */
export function getOptionOrder(question: string, options: string[]) {
  const indexes = options.map((_, index) => index);
  if (options.every((option) => ORDERED.test(option))) return indexes;

  const weights = options.map((option) => hash(`${option}|${question}`));
  return indexes.sort((a, b) => weights[a] - weights[b]);
}
