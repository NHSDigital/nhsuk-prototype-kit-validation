const path = require('path');
const { createValidationMiddleware } = require('./middleware');
const { formatErrors } = require('./format-errors');
const { validate, classifyPhoneNumber } = require('./validators');

module.exports = {
  createValidationMiddleware,
  formatErrors,
  validate,
  classifyPhoneNumber,
  macroPath: path.join(__dirname, '..', 'macros', 'validation.njk'),
};
