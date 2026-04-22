const { calculateExpression } = require("../../src/utils/expressionCalculator");

describe("expressionCalculator", () => {
  test("calcula expressoes validas", () => {
    expect(calculateExpression("2 + 2 * 3")).toBe("8");
    expect(calculateExpression("(10 - 4) / 2")).toBe("3");
  });

  test("rejeita expressoes invalidas", () => {
    expect(() => calculateExpression("2 + abc")).toThrow("Expressao invalida");
    expect(() => calculateExpression("__proto__")).toThrow("Expressao invalida");
  });
});
