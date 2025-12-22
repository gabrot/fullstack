import React from 'react';
import renderer from 'react-test-renderer';

const mockSignIn = jest.fn().mockResolvedValue({ accessToken: 'tok' });

jest.mock('../../hooks/useSignIn', () => ({
  __esModule: true,
  default: () => ({ signIn: mockSignIn }),
}));

jest.mock('../../utils/authStorage', () => ({
  setAccessToken: jest.fn(),
}));

const AuthStorage = require('../../utils/authStorage');
const useSignIn = require('../../hooks/useSignIn').default;
const SignInContainer = require('../SignInContainer').default;
const SignIn = require('../../components/SignIn').default;

describe('SignInContainer', () => {
  it('stores token, resets client, and calls onSignIn', async () => {
    const apollo = { resetStore: jest.fn().mockResolvedValue(null) };
    const onSignIn = jest.fn();

    const tree = renderer.create(<SignInContainer apolloClient={apollo} onSignIn={onSignIn} />);

    const signInEl = tree.root.findByType(SignIn);

    await signInEl.props.onSubmit({ username: 'a', password: 'b' });

    expect(useSignIn().signIn).toHaveBeenCalled();
    expect(AuthStorage.setAccessToken).toHaveBeenCalledWith('tok');
    expect(apollo.resetStore).toHaveBeenCalled();
    expect(onSignIn).toHaveBeenCalled();
  });
});
