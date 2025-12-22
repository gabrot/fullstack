import React from 'react';
import renderer from 'react-test-renderer';

jest.useFakeTimers();

const RepositoryList = require('../RepositoryList').default;

describe('RepositoryList search debounce', () => {
  it('debounces search input and updates label', async () => {
    const { act } = require('react-test-renderer');
    const tree = renderer.create(<RepositoryList />);
    const root = tree.root;

    const input = root.findByProps({ testID: 'search-input' });

    expect(root.findByProps({ testID: 'search-label' }).props.children.join('')).toContain('');

    // simulate typing inside act and advance timers
    await act(async () => {
      input.props.onChangeText('react');
    });

    // advance timers inside act
    await act(async () => {
      jest.advanceTimersByTime(500);
      await Promise.resolve();
    });

    // re-render tree to pick up changes
    const labelAfter = root.findByProps({ testID: 'search-label' });
    expect(labelAfter.props.children.join('')).toContain('react');

    // unmount to cleanup timers
    act(() => {
      tree.unmount();
    });
  });
});