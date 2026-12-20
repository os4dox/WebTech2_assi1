const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';
const RULES = {
  name: {
    required: true,
    isValid: isNonEmptyString,
    message: 'name must be a non-empty string',
  },
  category: {
    required: true,
    isValid: isNonEmptyString,
    message: 'category must be a non-empty string',
  },
  price: {
    required: true,
    isValid: (value) => Number.isFinite(value) && value >= 0,
    message: 'price must be a number, 0 or greater',
  },
  inStock: {
    required: false,
    isValid: (value) => typeof value === 'boolean',
    message: 'inStock must be a boolean',
  },
};
function validateProduct(body, { partial = false } = {}) {
  const values = {};
  const errors = [];
  for (const [field, rule] of Object.entries(RULES)) {
    if (!Object.hasOwn(body, field)) {
      if (rule.required && !partial) errors.push(`${field} is required`);
    } else if (rule.isValid(body[field])) {
      values[field] = body[field];
    } else {
      errors.push(rule.message);
    }
  }
  return { values, errors };
}
module.exports = { validateProduct };
