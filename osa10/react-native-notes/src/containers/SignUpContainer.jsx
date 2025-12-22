import React from 'react';
import SignUpForm from '../components/SignUpForm';
import useSignUp from '../hooks/useSignUp';
import useSignIn from '../hooks/useSignIn';
import AuthStorage from '../utils/authStorage';

const SignUpContainer = ({ apolloClient, onSignUp }) => {
  const { signUp } = useSignUp();
  const { signIn } = useSignIn();

  const handleSubmit = async ({ username, password }) => {
    const user = await signUp({ username, password });
    if (user) {
      // auto sign-in
      const auth = await signIn({ username, password });
      if (auth?.accessToken) {
        await AuthStorage.setAccessToken(auth.accessToken);
        if (apolloClient && typeof apolloClient.resetStore === 'function') {
          await apolloClient.resetStore();
        }
        onSignUp && onSignUp();
      }
    }
  };

  return <SignUpForm onSubmit={handleSubmit} />;
};

export default SignUpContainer;