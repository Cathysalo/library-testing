import { expect } from 'chai';
import { splitWords } from '../src/strings/splitUtils.js';

describe('splitWords()', function () {
  it('should split a two-word phrase', function () {
    expect(splitWords('blue sky')).to.deep.equal(['blue', 'sky']);
  });

  it('should handle repeated spaces', function () {
    expect(splitWords('blue   sky')).to.deep.equal(['blue', 'sky']);
  });

  it('should split on tabs and line breaks', function () {
    expect(splitWords('blue\tsky\nsafe')).to.deep.equal([
      'blue',
      'sky',
      'safe'
    ]);
  });

  it('should ignore leading and trailing spaces', function () {
    expect(splitWords('  blue sky  ')).to.deep.equal(['blue', 'sky']);
  });

  it.skip('should return no words for empty or whitespace-only input', function () {
    expect(splitWords('')).to.deep.equal([]);
    expect(splitWords('   \t\n  ')).to.deep.equal([]);
  });
});