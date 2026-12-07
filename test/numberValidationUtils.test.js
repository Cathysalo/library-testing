import { expect } from 'chai';
import {
  inRange,
  isFiniteNumber
} from '../src/validation/numberValidationUtils.js';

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

describe('inRange()', function () {
  it('should accept a value inside the range', function () {
    expect(inRange(60.17, -90, 90)).to.equal(true);
  });

  it('should include both range boundaries', function () {
    expect(inRange(-90, -90, 90)).to.equal(true);
    expect(inRange(90, -90, 90)).to.equal(true);
    expect(inRange(-180, -180, 180)).to.equal(true);
    expect(inRange(180, -180, 180)).to.equal(true);
  });

  it('should reject values below or above the range', function () {
    expect(inRange(-90.1, -90, 90)).to.equal(false);
    expect(inRange(90.1, -90, 90)).to.equal(false);
    expect(inRange(-180.1, -180, 180)).to.equal(false);
    expect(inRange(180.1, -180, 180)).to.equal(false);
  });

  it('should accept a value when the minimum and maximum are equal', function () {
    expect(inRange(5, 5, 5)).to.equal(true);
  });
});