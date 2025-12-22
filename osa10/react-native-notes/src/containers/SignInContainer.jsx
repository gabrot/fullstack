import React from 'react';
import SignIn from '../components/SignIn';
import useSignIn from '../hooks/useSignIn';
import AuthStorage from '../utils/authStorage';

const SignInContainer = ({ apolloClient, onSignIn }) => {
  const { signIn } = useSignIn();

  const handleSubmit = async (values) => {
    const auth = await signIn(values);
    if (auth?.accessToken) {
      await AuthStorage.setAccessToken(auth.accessToken);
      if (apolloClient && typeof apolloClient.resetStore === 'function') {
        await apolloClient.resetStore();
      }
      onSignIn && onSignIn();
    }
    return auth;
  };

  return <SignIn onSubmit={handleSubmit} />;
};

export default SignInContainer;
