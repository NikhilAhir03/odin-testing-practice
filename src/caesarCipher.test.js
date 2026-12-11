import caesarCipher from "./caesarCipher.js";

describe("caesarCipher", () => {
  test("shifts each letter by the given amount", () => {
    expect(caesarCipher("abc", 1)).toBe("bcd");
  });

  test("wraps from z back to a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
  });

  test("keeps the same case", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  });

  test("leaves punctuation, spaces and numbers unchanged", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
    expect(caesarCipher("Route 66", 1)).toBe("Spvuf 66");
  });

  test("works with shifts bigger than 26", () => {
    expect(caesarCipher("abc", 27)).toBe("bcd");
  });

  test("works with negative shifts", () => {
    expect(caesarCipher("abc", -1)).toBe("zab");
    expect(caesarCipher("Khoor, Zruog!", -3)).toBe("Hello, World!");
  });

  test("a shift of 0 returns the same string", () => {
    expect(caesarCipher("Odin", 0)).toBe("Odin");
  });
});
