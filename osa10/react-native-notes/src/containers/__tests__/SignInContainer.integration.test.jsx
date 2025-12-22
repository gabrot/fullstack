import React from 'react';

jest.mock('../../hooks/useSignIn', () => ({
  __esModule: true,
  default: () => ({ signIn: jest.fn().mockResolvedValue({ accessToken: 'tok' }) }),
}));

jest.mock('../../utils/authStorage', () => ({
  setAccessToken: jest.fn(),
}));

const renderer = require('react-test-renderer');
const SignInContainer = require('../SignInContainer').default;
const SignIn = require('../../components/SignIn').default;

describe('SignInContainer integration', () => {
  it('calls onSubmit with values from SignIn form', async () => {
    const apollo = { resetStore: jest.fn().mockResolvedValue(null) };
    const onSignIn = jest.fn();

    const tree = renderer.create(<SignInContainer apolloClient={apollo} onSignIn={onSignIn} />);

    const signInEl = tree.root.findByType(SignIn);

    await signInEl.props.onSubmit({ username: 'alice', password: 'secret' });

    // allow microtasks to finish
    await Promise.resolve();

    expect(onSignIn).toHaveBeenCalled();
  });
});