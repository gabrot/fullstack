import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { fireEvent } from '@testing-library/react-native';
import MyReviews from '../MyReviews';

describe('MyReviews delete action', () => {
  it('renders delete buttons and calls onDelete', () => {
    const sampleReviews = [
      { id: 'r1', rating: 90, createdAt: '2021-01-01T00:00:00Z', text: 'Great', user: { username: 'alice' } },
    ];

    const onDelete = jest.fn();

    const tree = renderer.create(<MyReviews reviews={sampleReviews} onDelete={onDelete} />);
    const root = tree.root;

    const btn = root.findByProps({ testID: 'delete-r1' });
    act(() => btn.props.onPress());

    expect(onDelete).toHaveBeenCalledWith('r1');
  });
});
