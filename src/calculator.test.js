import calculator from "./calculator.js";

describe("calculator", () => {
  describe("add", () => {
    test("adds two numbers", () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test("works with negative numbers", () => {
      expect(calculator.add(-4, 1)).toBe(-3);
    });

    test("works with decimals", () => {
      expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
    });
  });

  describe("subtract", () => {
    test("subtracts the second number from the first", () => {
      expect(calculator.subtract(10, 4)).toBe(6);
    });

    test("can return a negative number", () => {
      expect(calculator.subtract(4, 10)).toBe(-6);
    });
  });

  describe("multiply", () => {
    test("multiplies two numbers", () => {
      expect(calculator.multiply(6, 7)).toBe(42);
    });

    test("returns 0 when multiplying by 0", () => {
      expect(calculator.multiply(123, 0)).toBe(0);
    });

    test("works with negative numbers", () => {
      expect(calculator.multiply(-3, 5)).toBe(-15);
    });
  });

  describe("divide", () => {
    test("divides the first number by the second", () => {
      expect(calculator.divide(20, 4)).toBe(5);
    });

    test("can return a decimal", () => {
      expect(calculator.divide(7, 2)).toBe(3.5);
    });

    test("throws an error when dividing by 0", () => {
      expect(() => calculator.divide(5, 0)).toThrow("Cannot divide by zero");
    });
  });
});
