import React from 'react';
import renderer from 'react-test-renderer';

// Mock the hook to return a structure with fetchMore
const fetchMoreMock = jest.fn();
jest.mock('../../hooks/useRepositories', () => jest.fn());

const RepositoriesContainer = require('../RepositoriesContainer').default;

describe('RepositoriesContainer pagination', () => {
  it('calls fetchMore when onEndReached', () => {
    const useRepositories = require('../../hooks/useRepositories');
    const fetchMoreMock = jest.fn();
    useRepositories.mockImplementation(() => ({
      repositories: {
        totalCount: 2,
        edges: [
          { node: { id: '1', fullName: 'a/1' } },
          { node: { id: '2', fullName: 'a/2' } },
        ],
        pageInfo: { hasNextPage: true, endCursor: 'cursor-2' },
      },
      loading: false,
      fetchMore: fetchMoreMock,
    }));

    const tree = renderer.create(<RepositoriesContainer />);
    const root = tree.root;

    const list = root.findByProps({ testID: 'repo-list' });
    // call with event-like object the RN FlatList passes
    list.props.onEndReached({ distanceFromEnd: 0 });

    expect(fetchMoreMock).toHaveBeenCalled();
  });
});
