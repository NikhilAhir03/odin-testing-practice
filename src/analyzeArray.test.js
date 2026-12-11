import analyzeArray from "./analyzeArray.js";

describe("analyzeArray", () => {
  test("returns the average, min, max and length", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });

  test("works with negative numbers", () => {
    expect(analyzeArray([-5, 0, 5])).toEqual({
      average: 0,
      min: -5,
      max: 5,
      length: 3,
    });
  });

  test("works with a single number", () => {
    expect(analyzeArray([7])).toEqual({
      average: 7,
      min: 7,
      max: 7,
      length: 1,
    });
  });

  test("the average can be a decimal", () => {
    expect(analyzeArray([1, 2]).average).toBe(1.5);
  });

  test("does not change the original array", () => {
    const numbers = [3, 1, 2];
    analyzeArray(numbers);
    expect(numbers).toEqual([3, 1, 2]);
  });

  test("throws an error for an empty array", () => {
    expect(() => analyzeArray([])).toThrow("Array must not be empty");
  });
});
