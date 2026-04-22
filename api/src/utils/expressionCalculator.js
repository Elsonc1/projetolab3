const { evaluate } = require("mathjs");

const ALLOWED_CHARS_REGEX = /^[0-9+\-*/().,\s^]+$/;

function normalizeNumber(value) {
  const asNumber = Number(value);
  if (!Number.isFinite(asNumber)) {
    const error = new Error("Expressao invalida");
    error.statusCode = 400;
    throw error;
  }
  return String(asNumber);
}

function calculateExpression(expression) {
  const sanitized = String(expression ?? "").trim().replace(",", ".");
  if (!sanitized || !ALLOWED_CHARS_REGEX.test(sanitized)) {
    const error = new Error("Expressao invalida");
    error.statusCode = 400;
    throw error;
  }

  try {
    const result = evaluate(sanitized);
    return normalizeNumber(result);
  } catch {
    const error = new Error("Expressao invalida");
    error.statusCode = 400;
    throw error;
  }
}

module.exports = { calculateExpression };
