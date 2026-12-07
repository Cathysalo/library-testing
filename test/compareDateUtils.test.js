import { expect } from 'chai';
import { isBefore } from '../src/dates/compareDateUtils.js';

describe('isBefore()', function () {
  const before = new Date('2026-01-01T12:00:00.000Z');
  const deadline = new Date('2026-01-01T12:00:10.000Z');
  const after = new Date('2026-01-01T12:00:11.000Z');

  it.skip('should return true when the first date is earlier', function () {
    expect(isBefore(before, deadline)).to.equal(true);
  });

  it.skip('should return false when the first date is later', function () {
    expect(isBefore(after, deadline)).to.equal(false);
  });

  it('should return false for equal dates', function () {
    expect(isBefore(deadline, new Date(deadline))).to.equal(false);
  });

  it.skip('should allow cancellation just before the deadline', function () {
    const justBefore = new Date('2026-01-01T12:00:09.999Z');

    expect(isBefore(justBefore, deadline)).to.equal(true);
  });

  it('should reject cancellation at the deadline', function () {
    expect(isBefore(deadline, deadline)).to.equal(false);
  });

  it.skip('should reject cancellation after the deadline', function () {
    expect(isBefore(after, deadline)).to.equal(false);
  });
});