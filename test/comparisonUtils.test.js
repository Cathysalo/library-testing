import { expect } from 'chai';
import { equal } from '../src/logic/comparisonUtils.js';

describe('equal()', function () {
  it('should return true for identical phrases', function () {
    expect(equal('blue sky', 'blue sky')).to.equal(true);
  });

  it('should return false for different phrases', function () {
    expect(equal('blue sky', 'sky blue')).to.equal(false);
  });

  it('should compare case-sensitive text', function () {
    expect(equal('Blue Sky', 'blue sky')).to.equal(false);
  });

  it('should compare spacing exactly', function () {
    expect(equal('blue sky', 'blue  sky')).to.equal(false);
  });

  it('should return true for two empty strings', function () {
    expect(equal('', '')).to.equal(true);
  });

  it('should allow JavaScript type coercion', function () {
    expect(equal('5', 5)).to.equal(true);
  });
});