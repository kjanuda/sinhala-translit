import { transliterate, toSinhala, unicodeInfo, singlishDetailed } from "./index";

console.log("Sinhala → Singlish:");
console.log(transliterate("මම"));       // mama
console.log(transliterate("කොහොමද"));   // kohomada

console.log("\nSinglish → Sinhala:");
console.log(toSinhala("mama"));         // මම
console.log(toSinhala("kohomada"));     // කොහොමද

console.log("\nUnicode Info:");
console.log(unicodeInfo("ම"));

console.log("\nDetailed:");
console.log(singlishDetailed("මම"));