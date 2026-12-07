import { expect } from 'chai';
import { removeExtraSpaces } from '../src/strings/trimUtils.js';

describe('removeExtraSpaces()', function () {
  it('should replace repeated spaces with one space', function () {
    expect(removeExtraSpaces('blue    sky')).to.equal('blue sky');
  });

  it('should trim spaces from both ends', function () {
    expect(removeExtraSpaces('  blue sky  ')).to.equal('blue sky');
  });

  it('should replace tabs and line breaks with spaces', function () {
    expect(removeExtraSpaces('blue\tsky\nsafe')).to.equal('blue sky safe');
  });

  it('should leave single spaces unchanged', function () {
    expect(removeExtraSpaces('blue sky')).to.equal('blue sky');
  });

  it('should return an empty string for whitespace-only input', function () {
    expect(removeExtraSpaces('  \t\n  ')).to.equal('');
  });

  it('should return an empty string for empty input', function () {
    expect(removeExtraSpaces('')).to.equal('');
  });
});