import type { Language } from "@/lib/types";

const SINHALA_RANGE = /[඀-෿]/;
const SINHALA_HEAVY_THRESHOLD = 0.3;

const TANGLISH_MARKERS = [
  /\b(eka|ekak|eke)\b/i,
  /\b(mama|mage|meka|oya|oyage)\b/i,
  /\b(hondai|hodai|neda|da)\b/i,
  /\b(karanna|ganna|hoyanna|denna)\b/i,
  /\b(aiyoo|aiyo|machan|machang)\b/i,
  /\b(kohomada|mokakda|kawda)\b/i,
  /\b(innawa|enawa|yanawa|karanawa)\b/i,
];

export function detectLanguage(text: string): Language {
  const sinhalaChars = (text.match(/[඀-෿]/g) || []).length;
  const totalChars = text.replace(/\s/g, "").length;

  if (totalChars > 0 && sinhalaChars / totalChars > SINHALA_HEAVY_THRESHOLD) {
    return "si";
  }

  if (SINHALA_RANGE.test(text)) {
    return "tanglish";
  }

  const tanglishMatches = TANGLISH_MARKERS.filter((pattern) =>
    pattern.test(text)
  ).length;

  if (tanglishMatches >= 2) {
    return "tanglish";
  }

  return "en";
}
