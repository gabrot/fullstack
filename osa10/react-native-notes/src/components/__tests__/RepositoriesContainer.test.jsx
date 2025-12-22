import React from 'react';
import { render, screen, waitFor } from '@testing-library/react-native';
import RepositoriesContainer from '../RepositoriesContainer';

// Mock the hook to return predictable data without relying on Apollo testing utilities
jest.mock('../../hooks/useRepositories', () => {
  return jest.fn(() => ({
    repositories: {
      totalCount: 1,
      edges: [{ node: { id: '1', fullName: 'test/repo' } }],
      pageInfo: { hasNextPage: false },
    },
    loading: false,
    fetchMore: jest.fn(),
    refetch: jest.fn(),
  }));
});

describe('RepositoriesContainer', () => {
  it('renders repository fullName from mocked hook', async () => {
    // sanity check
    expect(RepositoriesContainer).toBeDefined();

    // debug exported names from react-native mock
    const RN = require('react-native');
    // eslint-disable-next-line no-console
    console.info('RN keys:', Object.keys(RN));

    // sanity-check the mocked hook directly
    const useRepositories = require('../../hooks/useRepositories');
    // eslint-disable-next-line no-console
    console.info('useRepositories result:', useRepositories());
    expect(useRepositories()).toBeDefined();

    // Render with react-test-renderer to avoid host-component auto-detection issues
    const renderer = require('react-test-renderer');
    const tree = renderer.create(<RepositoriesContainer />).toJSON();

    // Ensure the rendered tree contains the repository fullName
    const json = JSON.stringify(tree);
    expect(json).toContain('test/repo');
  });
});
