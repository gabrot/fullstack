const mockSignUp = jest.fn().mockResolvedValue({ id: '1', username: 'u' });
jest.mock('../../hooks/useSignUp', () => ({
  __esModule: true,
  default: () => ({ signUp: mockSignUp }),
}));

const mockSignIn = jest.fn().mockResolvedValue({ accessToken: 'tok' });
jest.mock('../../hooks/useSignIn', () => ({
  __esModule: true,
  default: () => ({ signIn: mockSignIn }),
}));

jest.mock('../../utils/authStorage', () => ({ setAccessToken: jest.fn() }));

const React = require('react');
const SignUpContainer = require('../SignUpContainer').default;
const SignUpForm = require('../../components/SignUpForm').default;
const useSignUp = require('../../hooks/useSignUp').default;
const useSignIn = require('../../hooks/useSignIn').default;
const AuthStorage = require('../../utils/authStorage');

const renderer = require('react-test-renderer');

describe('SignUpContainer', () => {
  it('auto signs-in after sign-up and stores token', async () => {
    const apollo = { resetStore: jest.fn().mockResolvedValue(null) };
    const onSignUp = jest.fn();

    const tree = renderer.create(<SignUpContainer apolloClient={apollo} onSignUp={onSignUp} />);
    const signUpEl = tree.root.findByType(SignUpForm);

    await signUpEl.props.onSubmit({ username: 'u', password: 'pw' });

    expect(useSignUp().signUp).toHaveBeenCalled();
    expect(useSignIn().signIn).toHaveBeenCalledWith({ username: 'u', password: 'pw' });
    expect(AuthStorage.setAccessToken).toHaveBeenCalledWith('tok');
    expect(apollo.resetStore).toHaveBeenCalled();
    expect(onSignUp).toHaveBeenCalled();
  });
});