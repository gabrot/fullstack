import React from 'react';
import renderer from 'react-test-renderer';

jest.mock('../../hooks/useAuthorizedUser', () => {
  return jest.fn(() => ({
    authorizedUser: {
      id: 'u1',
      username: 'tester',
      reviews: {
        edges: [
          { node: { id: 'r1', text: 'Review A', rating: 10, createdAt: '2021-01-02T00:00:00Z', user: { username: 'tester' } } },
          { node: { id: 'r2', text: 'Review B', rating: 8, createdAt: '2021-01-03T00:00:00Z', user: { username: 'tester' } } },
        ]
      }
    },
    loading: false,
    refetch: jest.fn(),
  }));
});

jest.mock('../../hooks/useDeleteReview', () => jest.fn());

const useDeleteReview = require('../../hooks/useDeleteReview');
const deleteMock = jest.fn(() => Promise.resolve());
useDeleteReview.mockImplementation(() => [deleteMock, {}]);

const MyReviewsContainer = require('../../containers/MyReviewsContainer').default;

describe('MyReviewsContainer', () => {
  it('renders reviews from mocked hook', () => {
    const tree = renderer.create(<MyReviewsContainer />).toJSON();
    const json = JSON.stringify(tree);
    expect(json).toContain('Review A');
    expect(json).toContain('Review B');
  });

  it('deletes a review when delete pressed and confirmation accepted', async () => {
    const globalConfirm = global.confirm;
    global.confirm = jest.fn(() => true);

    const tree = renderer.create(<MyReviewsContainer />);
    const root = tree.root;

    const btn = root.findByProps({ testID: 'delete-r1' });

    await renderer.act(async () => {
      btn.props.onPress();
      // allow delete promise to resolve
      await Promise.resolve();
    });

    expect(deleteMock).toHaveBeenCalledWith('r1');

    // restore
    global.confirm = globalConfirm;
  });
});
