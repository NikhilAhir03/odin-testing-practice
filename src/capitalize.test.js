import capitalize from "./capitalize.js";

describe("capitalize", () => {
  test("capitalizes the first letter of a word", () => {
    expect(capitalize("hello")).toBe("Hello");
  });

  test("only changes the first character", () => {
    expect(capitalize("hello world")).toBe("Hello world");
    expect(capitalize("hELLO")).toBe("HELLO");
  });

  test("leaves an already capitalized string alone", () => {
    expect(capitalize("Odin")).toBe("Odin");
  });

  test("works with a single letter", () => {
    expect(capitalize("a")).toBe("A");
  });

  test("returns an empty string unchanged", () => {
    expect(capitalize("")).toBe("");
  });

  test("leaves strings that start with a number or symbol alone", () => {
    expect(capitalize("1st place")).toBe("1st place");
    expect(capitalize("!wow")).toBe("!wow");
  });
});
