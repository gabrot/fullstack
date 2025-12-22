const signInFlow = async (signInFn, storage, apolloClient, credentials) => {
  const auth = await signInFn(credentials);
  if (auth?.accessToken) {
    await storage.setAccessToken(auth.accessToken);
    if (apolloClient && typeof apolloClient.resetStore === 'function') {
      await apolloClient.resetStore();
    }
  }
  return auth;
};

export default signInFlow;
