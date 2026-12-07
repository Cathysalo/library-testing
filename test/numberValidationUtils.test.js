import { expect } from 'chai';
import { isFiniteNumber } from '../src/validation/numberValidationUtils.js';

describe('isFiniteNumber()', function () {
  it('should accept finite integers and decimals', function () {
    expect(isFiniteNumber(12)).to.equal(true);
    expect(isFiniteNumber(-45.6)).to.equal(true);
  });

  it('should accept zero', function () {
    expect(isFiniteNumber(0)).to.equal(true);
  });

  it('should reject NaN and infinities', function () {
    expect(isFiniteNumber(NaN)).to.equal(false);
    expect(isFiniteNumber(Infinity)).to.equal(false);
    expect(isFiniteNumber(-Infinity)).to.equal(false);
  });

  it('should reject numeric strings', function () {
    expect(isFiniteNumber('60.1')).to.equal(false);
  });

  it('should reject non-number values', function () {
    expect(isFiniteNumber(null)).to.equal(false);
    expect(isFiniteNumber(undefined)).to.equal(false);
    expect(isFiniteNumber(true)).to.equal(false);
  });
});