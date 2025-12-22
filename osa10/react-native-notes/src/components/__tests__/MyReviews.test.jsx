import React from 'react';
import renderer from 'react-test-renderer';
import MyReviews from '../MyReviews';

const sampleReviews = [
  { id: 'r1', rating: 90, createdAt: '2021-01-01T00:00:00Z', text: 'Great', user: { username: 'alice' } },
  { id: 'r2', rating: 50, createdAt: '2021-02-01T00:00:00Z', text: 'Okay', user: { username: 'bob' } },
];

describe('MyReviews component', () => {
  it('shows empty message when no reviews', () => {
    const tree = renderer.create(<MyReviews reviews={[]} />).toJSON();
    const json = JSON.stringify(tree);
    expect(json).toContain('No reviews yet');
  });

  it('renders reviews when provided', () => {
    const tree = renderer.create(<MyReviews reviews={sampleReviews} />).toJSON();
    const json = JSON.stringify(tree);
    expect(json).toContain('Great');
    expect(json).toContain('Okay');
    expect(json).toContain('alice');
  });
});
