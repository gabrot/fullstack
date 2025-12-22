import React from 'react';
import renderer from 'react-test-renderer';

jest.mock('../../hooks/useAuthorizedUser', () => jest.fn());

// mock delete hook so the container won't call Apollo hooks during tests
jest.mock('../../hooks/useDeleteReview', () => jest.fn(() => [jest.fn(), {}]));

const MyReviewsContainer = require('../../containers/MyReviewsContainer').default;

describe('MyReviews pagination', () => {
  it('calls fetchMore when onEndReached', () => {
    const useAuthorizedUser = require('../../hooks/useAuthorizedUser');
    const fetchMoreMock = jest.fn();
    useAuthorizedUser.mockImplementation(() => ({
      authorizedUser: {
        id: 'u1',
        username: 'tester',
        reviews: {
          edges: [
            { node: { id: 'r1', text: 'A', rating: 3, createdAt: '2023-01-01T00:00:00Z', user: { username: 'tester' } } },
            { node: { id: 'r2', text: 'B', rating: 5, createdAt: '2023-01-02T00:00:00Z', user: { username: 'tester' } } },
          ],
          pageInfo: { hasNextPage: true, endCursor: 'cursor-2' },
        }
      },
      loading: false,
      refetch: jest.fn(),
      fetchMore: fetchMoreMock,
    }));

    const tree = renderer.create(<MyReviewsContainer />);
    const root = tree.root;

    const list = root.findByProps({ testID: 'myreviews-list' });
    // call with event-like object
    list.props.onEndReached({ distanceFromEnd: 0 });

    expect(fetchMoreMock).toHaveBeenCalled();
  });
});
