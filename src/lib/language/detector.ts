import type { Language } from "@/lib/types";

const SINHALA_RANGE = /[඀-෿]/;
const TAMIL_RANGE = /[஀-௿]/;
const SINHALA_HEAVY_THRESHOLD = 0.3;
const TAMIL_HEAVY_THRESHOLD = 0.3;

const TANGLISH_MARKERS = [
  /\b(eka|ekak|eke|ekai)\b/i,
  /\b(mama|mage|meka|oya|oyage|oyata|mata)\b/i,
  /\b(hondai|hodai|neda|da|ne|nah)\b/i,
  /\b(karanna|ganna|hoyanna|denna|balanna|yanna)\b/i,
  /\b(aiyoo|aiyo|machan|machang|bro)\b/i,
  /\b(kohomada|mokakda|kawda|mokada)\b/i,
  /\b(innawa|enawa|yanawa|karanawa|tiyenawa)\b/i,
  /\b(one|oni|oney)\b/i,
  /\b(kiyanawa|danne|passe|kiyala)\b/i,
  /\b(hariyata|hari|hambalanna|habai)\b/i,
  /\b(wage|wenawa|wela|wenna)\b/i,
  /\b(denawa|gaththu|gatta|arinawa)\b/i,
  /\b(monawada|ehema|mehema|etakota)\b/i,
  /\b(ayye|akke|nangi|malli|putha|duwa)\b/i,
];

const TAMINGLISH_MARKERS = [
  /\b(enna|ennaku|enakku|enoda)\b/i,
  /\b(naan|nee|avan|aval|avanga)\b/i,
  /\b(thaa|tha|thanga|thangachi|anna|akka)\b/i,
  /\b(podu|panna|pannunga|panren)\b/i,
  /\b(vaanga|vaa|vaanga|pogalam)\b/i,
  /\b(romba|nalla|super|sema)\b/i,
  /\b(enna|epdi|enga|yaar|ethu)\b/i,
  /\b(venum|vendaam|mudiyum|mudiyaathu)\b/i,
  /\b(paaru|paarunga|sollu|sollunga)\b/i,
  /\b(thevai|illai|irukku|irukkum)\b/i,
  /\b(kodunga|edhunga|kudunga)\b/i,
  /\b(nanba|thambi|mapla|dei|da|di)\b/i,
  /\b(than|thaan|pola|maari|maadhiri)\b/i,
  /\b(kadai|kadaila|vilai|kaasu|panam)\b/i,
];

export function detectLanguage(text: string): Language {
  const sinhalaChars = (text.match(/[඀-෿]/g) || []).length;
  const tamilChars = (text.match(/[஀-௿]/g) || []).length;
  const totalChars = text.replace(/\s/g, "").length;

  if (totalChars > 0 && sinhalaChars / totalChars > SINHALA_HEAVY_THRESHOLD) {
    return "si";
  }

  if (totalChars > 0 && tamilChars / totalChars > TAMIL_HEAVY_THRESHOLD) {
    return "taminglish";
  }

  if (TAMIL_RANGE.test(text)) {
    return "taminglish";
  }

  if (SINHALA_RANGE.test(text)) {
    return "tanglish";
  }

  const taminglishMatches = TAMINGLISH_MARKERS.filter((pattern) =>
    pattern.test(text)
  ).length;

  if (taminglishMatches >= 1) {
    return "taminglish";
  }

  const tanglishMatches = TANGLISH_MARKERS.filter((pattern) =>
    pattern.test(text)
  ).length;

  if (tanglishMatches >= 1) {
    return "tanglish";
  }

  return "en";
}
