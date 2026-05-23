import {
  independentVowels,
  consonants,
  vowelSigns,
  complexClusters
} from "./mappings";

// Reverse maps
const reverseIndependent: Record<string, string> = Object.fromEntries(
  Object.entries(independentVowels).map(([k, v]) => [v, k])
);

const reverseConsonants: Record<string, string> = {};
for (const [si, sg] of Object.entries(consonants)) {
  // remove inherent "a"
  const root = sg.endsWith("a") ? sg.slice(0, -1) : sg;
  reverseConsonants[root] = si;
}

const reverseVowelSigns: Record<string, string> = Object.fromEntries(
  Object.entries(vowelSigns).map(([k, v]) => [v, k])
);

const reverseClusters: Record<string, string> = Object.fromEntries(
  Object.entries(complexClusters).map(([k, v]) => [v, k])
);

// Sorted longest first
const clusterKeys = Object.keys(reverseClusters).sort(
  (a, b) => b.length - a.length
);

const consonantRoots = Object.keys(reverseConsonants).sort(
  (a, b) => b.length - a.length
);

const vowelKeys = Object.keys(reverseVowelSigns).sort(
  (a, b) => b.length - a.length
);

const independentKeys = Object.keys(reverseIndependent).sort(
  (a, b) => b.length - a.length
);

export function toSinhala(text: string): string {
  let result = "";
  let i = 0;

  while (i < text.length) {
    let matched = false;

    // 1. Complex clusters
    for (const key of clusterKeys) {
      if (text.startsWith(key, i)) {
        result += reverseClusters[key];
        i += key.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    // 2. Consonant + vowel sign
    for (const root of consonantRoots) {
      if (text.startsWith(root, i)) {
        const consonantChar = reverseConsonants[root];
        const nextPart = text.slice(i + root.length);

        let vowelMatched = false;

        for (const vowelKey of vowelKeys) {
          if (nextPart.startsWith(vowelKey)) {
            result += consonantChar + reverseVowelSigns[vowelKey];
            i += root.length + vowelKey.length;
            vowelMatched = true;
            matched = true;
            break;
          }
        }

        if (vowelMatched) break;

        // inherent vowel "a"
        if (text.startsWith(root + "a", i)) {
          result += consonantChar;
          i += root.length + 1;
          matched = true;
          break;
        }

        // hal consonant
        result += consonantChar + "්";
        i += root.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    // 3. Independent vowels
    for (const key of independentKeys) {
      if (text.startsWith(key, i)) {
        result += reverseIndependent[key];
        i += key.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    // 4. Unknown chars
    result += text[i];
    i++;
  }

  return result;
}