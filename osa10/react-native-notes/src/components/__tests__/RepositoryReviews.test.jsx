import React from 'react';
import renderer from 'react-test-renderer';

const RepositoryReviews = require('../RepositoryReviews').default;

const reviews = [
  { id: 'r1', rating: 90, user: { username: 'alice' }, createdAt: '2021-05-01T12:00:00Z', text: 'Great!' },
  { id: 'r2', rating: 80, user: { username: 'bob' }, createdAt: '2021-04-12T09:30:00Z', text: 'Nice work' },
];

describe('RepositoryReviews', () => {
  it('renders header and review items with formatted dates', () => {
    const tree = renderer.create(<RepositoryReviews reviews={reviews} />);
    const json = JSON.stringify(tree.toJSON());

    expect(json).toContain('Reviews');
    expect(json).toContain('alice');
    expect(json).toContain('bob');

    // Date formatting: using en-US locale
    expect(json).toContain('5/1/2021');
    expect(json).toContain('4/12/2021');

    expect(json).toContain('Great!');
    expect(json).toContain('Nice work');
  });
});