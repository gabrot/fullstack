import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { fireEvent } from '@testing-library/react-native';

const RepositoryList = require('../RepositoryList').default;

describe('RepositoryList ordering', () => {
  it('changes order when buttons pressed', () => {
    const tree = renderer.create(<RepositoryList />);
    const root = tree.root;

    const latest = root.findByProps({ testID: 'order-latest' });
    const highest = root.findByProps({ testID: 'order-highest' });
    const lowest = root.findByProps({ testID: 'order-lowest' });

    const label = root.findByProps({ testID: 'order-label' });
    expect(label.props.children.join('')).toContain('Latest');

    // press highest
    act(() => {
      highest.props.onPress();
    });
    expect(label.props.children.join('')).toContain('Highest');

    // press lowest
    act(() => {
      lowest.props.onPress();
    });
    expect(label.props.children.join('')).toContain('Lowest');

    // press latest again
    act(() => {
      latest.props.onPress();
    });
    expect(label.props.children.join('')).toContain('Latest');

    // unmount to cleanup timers
    act(() => {
      tree.unmount();
    });
  });
});