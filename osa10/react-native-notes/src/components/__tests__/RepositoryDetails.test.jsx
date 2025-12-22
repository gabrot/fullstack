import React from 'react';
import renderer from 'react-test-renderer';

jest.mock('expo-linking', () => ({
  openURL: jest.fn(),
}));

const Linking = require('expo-linking');
const RepositoryDetails = require('../RepositoryDetails').default;

const repo = {
  id: '1',
  fullName: 'owner/repo',
  description: 'A repo',
  language: 'JS',
  stargazersCount: 100,
  forksCount: 20,
  url: 'https://github.com/owner/repo',
};

describe('RepositoryDetails', () => {
  it('renders details and opens GitHub when pressed', () => {
    const tree = renderer.create(<RepositoryDetails repo={repo} />);
    const root = tree.root;

    // find text
    const json = JSON.stringify(tree.toJSON());
    expect(json).toContain('owner/repo');

    const button = root.findByProps({ testID: 'open-github' });
    button.props.onPress();

    expect(Linking.openURL).toHaveBeenCalledWith(repo.url);
  });
});