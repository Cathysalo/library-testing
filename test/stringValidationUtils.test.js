import { expect } from 'chai';
import {
  isAlphabetic,
  isEmptyString
} from '../src/validation/stringValidationUtils.js';

describe('isEmptyString()', function () {
  it('should return true for an empty string', function () {
    expect(isEmptyString('')).to.equal(true);
  });

  it('should return true for whitespace-only input', function () {
    expect(isEmptyString('     ')).to.equal(true);
    expect(isEmptyString('\t\n')).to.equal(true);
  });

  it('should return false for text, including text with surrounding spaces', function () {
    expect(isEmptyString('help')).to.equal(false);
    expect(isEmptyString(' help ')).to.equal(false);
  });
});

describe('isAlphabetic()', function () {
  it('should accept English letters', function () {
    expect(isAlphabetic('blue')).to.equal(true);
  });

  it.skip('should accept Finnish letters', function () {
    expect(isAlphabetic('päivää')).to.equal(true);
  });

  it('should reject numbers, punctuation and spaces', function () {
    expect(isAlphabetic('blue1')).to.equal(false);
    expect(isAlphabetic('blue!')).to.equal(false);
    expect(isAlphabetic('blue sky')).to.equal(false);
    expect(isAlphabetic('')).to.equal(false);
  });
});
it('should return false for an empty string', function () {
  expect(isAlphabetic('')).to.equal(false);
});