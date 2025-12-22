import React from 'react';
import renderer from 'react-test-renderer';

jest.mock('../../utils/authStorage', () => ({
  getAccessToken: jest.fn(),
  removeAccessToken: jest.fn(),
}));

const AuthStorage = require('../../utils/authStorage');
const Main = require('../Main').default;
const AppBar = require('../AppBar').default;

describe('Main', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('shows sign-out when token present and removes token on signout', async () => {
    AuthStorage.getAccessToken.mockResolvedValue('tok');
    AuthStorage.removeAccessToken.mockResolvedValue(null);

    const apollo = { resetStore: jest.fn().mockResolvedValue(null) };

    let tree;
    const { act } = require('react-test-renderer');

    await act(async () => {
      tree = renderer.create(<Main apolloClient={apollo} />);
      // yield to allow effect microtasks to run
      await Promise.resolve();
    });

    // AppBar should render sign out after effect resolves
    const appbar = tree.root.findByType(AppBar);
    expect(appbar.props.isSignedIn).toBe(true);

    // simulate pressing signout (wrapped in act)
    await act(async () => {
      await appbar.props.onSelect('signout');
      await Promise.resolve();
    });

    expect(AuthStorage.removeAccessToken).toHaveBeenCalled();
    expect(apollo.resetStore).toHaveBeenCalled();

    // Recreate to ensure no crash and new state reads from getAccessToken
    AuthStorage.getAccessToken.mockResolvedValueOnce(null);
    let tree2;
    await act(async () => {
      tree2 = renderer.create(<Main apolloClient={apollo} />);
      await Promise.resolve();
    });

    const appbar2 = tree2.root.findByType(AppBar);
    expect(appbar2.props.isSignedIn).toBe(false);
  });
});