import {
  independentVowels,
  consonants,
  vowelSigns,
  specialChars,
  complexClusters
} from "./mappings";

export function transliterate(text: string): string {
  let result = "";
  let i = 0;

  while (i < text.length) {
    // 1. Complex cluster check (longest first)
    let matched = false;

    for (const cluster of Object.keys(complexClusters).sort(
      (a, b) => b.length - a.length
    )) {
      if (text.startsWith(cluster, i)) {
        result += complexClusters[cluster];
        i += cluster.length;
        matched = true;
        break;
      }
    }

    if (matched) continue;

    const char = text[i];
    const nextChar = text[i + 1];

    // 2. Independent vowels
    if (independentVowels[char]) {
      result += independentVowels[char];
      i++;
      continue;
    }

    // 3. Consonants + vowel signs
    if (consonants[char]) {
      const base = consonants[char]; // e.g. "ka"

      if (nextChar && vowelSigns[nextChar]) {
        // remove inherent "a"
        const root = base.endsWith("a") ? base.slice(0, -1) : base;
        result += root + vowelSigns[nextChar];
        i += 2;
        continue;
      }

      if (nextChar === "්") {
        // remove inherent vowel completely
        const root = base.endsWith("a") ? base.slice(0, -1) : base;
        result += root;
        i += 2;
        continue;
      }

      result += base;
      i++;
      continue;
    }

    // 4. Special characters
    if (specialChars[char]) {
      result += specialChars[char];
      i++;
      continue;
    }

    // 5. Preserve unknown chars (spaces, punctuation, numbers)
    result += char;
    i++;
  }

  return result;
}