import { describe, it, expect } from "vitest";
import {
  transliterate,
  toSinhala,
  singlishDetailed
} from "./index";

describe("Sinhala → Singlish", () => {
  it("simple words", () => {
    expect(transliterate("මම")).toBe("mama");
    expect(transliterate("කොහොමද")).toBe("kohomada");
  });
});

describe("Singlish → Sinhala", () => {
  it("reverse transliteration", () => {
    expect(toSinhala("mama")).toBe("මම");
    expect(toSinhala("kohomada")).toBe("කොහොමද");
  });
});

describe("Detailed breakdown", () => {
  it("combined vowels", () => {
    const result = singlishDetailed("කො");

    expect(result.result).toBe("ko");
    expect(result.breakdown[0].original).toBe("කො");
    expect(result.breakdown[0].transliterated).toBe("ko");
  });
});