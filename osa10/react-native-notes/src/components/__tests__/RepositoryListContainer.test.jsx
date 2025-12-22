import React from 'react';
import renderer from 'react-test-renderer';

// Mock useRepositories to return sample data
jest.mock('../../hooks/useRepositories', () => jest.fn(() => ({
  repositories: {
    totalCount: 1,
    edges: [
      { node: { id: '1', fullName: 'owner/repo', description: 'desc', language: 'JS', forksCount: 1200, stargazersCount: 3450, ratingAverage: 95, reviewCount: 12, ownerAvatarUrl: 'http://example.com/a.png' } }
    ],
    pageInfo: { hasNextPage: false },
  },
  loading: false,
})));

const RepositoryListContainer = require('../RepositoryListContainer').default;

describe('RepositoryListContainer', () => {
  it('renders repository full details', () => {
    const tree = renderer.create(<RepositoryListContainer />).toJSON();
    const json = JSON.stringify(tree);

    expect(json).toContain('owner/repo');
    expect(json).toContain('desc');
    expect(json).toContain('JS');
    // formatted numbers: 1200 -> 1.2k or 1.2k trimmed to 1.2k; stargazers 3450 -> 3.5k
    expect(json).toContain('1.2k');
    expect(json).toContain('3.5k');
    expect(json).toContain('95');
    expect(json).toContain('12');
  });
});