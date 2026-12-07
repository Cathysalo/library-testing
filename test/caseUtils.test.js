import { expect } from 'chai';
import { lowercase } from '../src/strings/caseUtils.js';

describe('lowercase()', function () {
  it('should convert uppercase text to lowercase', function () {
    expect(lowercase('BLUE SKY')).to.equal('blue sky');
  });

  it('should convert mixed-case text to lowercase', function () {
    expect(lowercase('Blue Sky')).to.equal('blue sky');
  });

  it('should leave lowercase text unchanged', function () {
    expect(lowercase('blue sky')).to.equal('blue sky');
  });

  it('should preserve spaces and punctuation', function () {
    expect(lowercase('  Blue, Sky!  ')).to.equal('  blue, sky!  ');
  });

  it('should convert Finnish letters to lowercase', function () {
    expect(lowercase('PÄIVÄ')).to.equal('päivä');
  });

  it('should return an empty string for empty input', function () {
    expect(lowercase('')).to.equal('');
  });
});