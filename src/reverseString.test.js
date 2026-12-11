import reverseString from "./reverseString.js";

describe("reverseString", () => {
  test("reverses a word", () => {
    expect(reverseString("hello")).toBe("olleh");
  });

  test("reverses a sentence, including spaces and punctuation", () => {
    expect(reverseString("Hello, World!")).toBe("!dlroW ,olleH");
  });

  test("keeps the case of each letter", () => {
    expect(reverseString("AbC")).toBe("CbA");
  });

  test("returns a palindrome unchanged", () => {
    expect(reverseString("racecar")).toBe("racecar");
  });

  test("handles empty and single character strings", () => {
    expect(reverseString("")).toBe("");
    expect(reverseString("x")).toBe("x");
  });
});
