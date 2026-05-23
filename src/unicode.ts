import {
  independentVowels,
  consonants,
  vowelSigns
} from "./mappings";

export function unicodeInfo(char: string) {
  const code = "U+" + char.charCodeAt(0).toString(16).toUpperCase();

  if (independentVowels[char]) {
    return {
      char,
      transliterated: independentVowels[char],
      unicode: code,
      type: "vowel"
    };
  }

  if (consonants[char]) {
    return {
      char,
      transliterated: consonants[char],
      unicode: code,
      type: "consonant"
    };
  }

  if (vowelSigns[char]) {
    return {
      char,
      transliterated: vowelSigns[char],
      unicode: code,
      type: "vowel-sign"
    };
  }

  return {
    char,
    transliterated: char,
    unicode: code,
    type: "unknown"
  };
}

export function singlishDetailed(text: string) {
  const breakdown = [];
  let result = "";
  let i = 0;

  while (i < text.length) {
    const current = text[i];
    const next = text[i + 1];

    // consonant + vowel sign combo
    if (consonants[current] && next && vowelSigns[next]) {
      const root = consonants[current].slice(0, -1); // remove inherent "a"
      const transliterated = root + vowelSigns[next];

      breakdown.push({
        original: current + next,
        transliterated,
        position: i,
        unicode:
          "U+" +
          current.charCodeAt(0).toString(16).toUpperCase() +
          " + U+" +
          next.charCodeAt(0).toString(16).toUpperCase(),
        type: "combined"
      });

      result += transliterated;
      i += 2;
      continue;
    }

    const info = unicodeInfo(current);

    breakdown.push({
      original: current,
      transliterated: info.transliterated,
      position: i,
      unicode: info.unicode,
      type: info.type
    });

    result += info.transliterated;
    i++;
  }

  return { result, breakdown };
}