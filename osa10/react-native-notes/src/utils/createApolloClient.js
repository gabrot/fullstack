import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import Constants from 'expo-constants';

const createApolloClient = (apolloUri) => {
  const uri = apolloUri || (Constants?.expoConfig?.extra?.apolloUri || 'http://localhost:4000/graphql');

  const httpLink = createHttpLink({ uri });

  const client = new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache(),
  });

  // expose chosen uri for easier testing
  client.__apolloUri = uri;

  return client;
};

export default createApolloClient;
