const { describe, it } = require('node:test');
const assert = require('node:assert');
const { validateEmail } = require('./validation');

describe('validateEmail', () => {
  it('should accept valid emails', () => {
    assert.strictEqual(validateEmail('user@example.com'), true);
    assert.strictEqual(validateEmail('test.name@domain.co.uk'), true);
  });

  it('should reject invalid emails', () => {
    assert.strictEqual(validateEmail('notanemail'), false);
    assert.strictEqual(validateEmail(''), false);
    assert.strictEqual(validateEmail(null), false);
  });
});
