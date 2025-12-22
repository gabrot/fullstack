import { formatCount } from '../RepositoryItem';

describe('formatCount', () => {
  it('formats numbers >= 1000 with k suffix and one decimal where needed', () => {
    expect(formatCount(8439)).toBe('8.4k');
    expect(formatCount(21553)).toBe('21.6k');
    expect(formatCount(1000)).toBe('1k');
    expect(formatCount(1500)).toBe('1.5k');
    expect(formatCount(88)).toBe('88');
  });
});
