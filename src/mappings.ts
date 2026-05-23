export const independentVowels: Record<string, string> = {
  "අ": "a",
  "ආ": "aa",
  "ඇ": "ae",
  "ඈ": "aae",
  "ඉ": "i",
  "ඊ": "ii",
  "උ": "u",
  "ඌ": "uu",
  "ඍ": "ru",
  "එ": "e",
  "ඒ": "ee",
  "ඓ": "ai",
  "ඔ": "o",
  "ඕ": "oo",
  "ඖ": "au"
};

export const consonants: Record<string, string> = {
  "ක": "ka",
  "ග": "ga",
  "ච": "cha",
  "ජ": "ja",
  "ට": "ta",
  "ඩ": "da",

  "ත": "tha",
  "ද": "da",
  "ධ": "dha",

  "න": "na",
  "ප": "pa",
  "බ": "ba",
  "ම": "ma",
  "ය": "ya",
  "ර": "ra",
  "ල": "la",
  "ව": "wa",
  "ස": "sa",
  "හ": "ha"
};

export const vowelSigns: Record<string, string> = {
  "ා": "aa",
  "ැ": "ae",
  "ෑ": "aae",
  "ි": "i",
  "ී": "ii",
  "ු": "u",
  "ූ": "uu",
  "ෘ": "ru",
  "ෙ": "e",
  "ේ": "ee",
  "ෛ": "ai",
  "ො": "o",
  "ෝ": "oo",
  "ෞ": "au"
};

export const specialChars: Record<string, string> = {
  "ං": "n",
  "ඃ": "h",
  "්": "" // removes inherent vowel
};

export const complexClusters: Record<string, string> = {
  "ශ්‍රී": "shri",
  "ක්‍ය": "kya",
  "ග්‍ර": "gra",
  "ත්‍ර": "thra"
};

export const unicodeMap: Record<string, { translit: string; type: string }> = {
  ...Object.fromEntries(
    Object.entries(independentVowels).map(([k, v]) => [
      k,
      { translit: v, type: "vowel" }
    ])
  ),
  ...Object.fromEntries(
    Object.entries(consonants).map(([k, v]) => [
      k,
      { translit: v, type: "consonant" }
    ])
  ),
  ...Object.fromEntries(
    Object.entries(vowelSigns).map(([k, v]) => [
      k,
      { translit: v, type: "vowelSign" }
    ])
  ),
  ...Object.fromEntries(
    Object.entries(specialChars).map(([k, v]) => [
      k,
      { translit: v, type: "special" }
    ])
  )
};