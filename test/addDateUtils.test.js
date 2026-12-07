import { expect } from 'chai';
import { addSeconds } from '../src/dates/addDateUtils.js';

describe('addSeconds()', function () {
  it('should add seconds within the same minute', function () {
    const date = new Date('2026-01-01T12:00:10.000Z');

    expect(addSeconds(date, 5).toISOString())
      .to.equal('2026-01-01T12:00:15.000Z');
  });

  it('should roll over to the next minute', function () {
    const date = new Date('2026-01-01T12:00:58.000Z');

    expect(addSeconds(date, 5).toISOString())
      .to.equal('2026-01-01T12:01:03.000Z');
  });

  it('should roll over to the next day', function () {
    const date = new Date('2026-01-01T23:59:58.000Z');

    expect(addSeconds(date, 3).toISOString())
      .to.equal('2026-01-02T00:00:01.000Z');
  });

  it('should subtract seconds when given a negative value', function () {
    const date = new Date('2026-01-01T12:00:05.000Z');

    expect(addSeconds(date, -10).toISOString())
      .to.equal('2026-01-01T11:59:55.000Z');
  });

  it('should return the same date object', function () {
    const date = new Date('2026-01-01T12:00:00.000Z');

    expect(addSeconds(date, 0)).to.equal(date);
  });
});