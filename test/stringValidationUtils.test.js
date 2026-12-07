import { expect } from 'chai';
import { isEmptyString } from '../src/validation/stringValidationUtils.js';

// Test whether whitespace-only messages are recognised as empty.
describe('isEmptyString()', function () {
  it('should return true for a string containing only spaces', function () {
    expect(isEmptyString('     ')).to.equal(true);
  });
});