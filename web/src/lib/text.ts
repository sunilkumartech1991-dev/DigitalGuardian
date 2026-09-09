/** Devanagari Unicode block — Hindi script detection */
const DEVANAGARI_RE = /[\u0900-\u097F]/;

export function hasDevanagari(text: string): boolean {
  return DEVANAGARI_RE.test(text);
}

/** Apply on elements that may contain Hindi / Hinglish user input */
export const HINDI_TEXT_CLASS = "dg-hindi-text";
