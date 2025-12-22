jest.mock('expo-constants');

const createApolloClient = require('../createApolloClient').default;
const Constants = require('expo-constants');

describe('createApolloClient', () => {
  it('uses provided apolloUri argument when supplied', () => {
    const client = createApolloClient('http://example.com/graphql');
    expect(client).toBeDefined();
    expect(client.__apolloUri).toBe('http://example.com/graphql');
  });

  it('falls back to Constants.expoConfig.extra.apolloUri when not provided', () => {
    const original = Constants.expoConfig;
    Constants.expoConfig = { extra: { apolloUri: 'http://from-constants/graphql' } };
    const client = createApolloClient();
    expect(client).toBeDefined();
    expect(client.__apolloUri).toBe('http://from-constants/graphql');
    Constants.expoConfig = original;
  });
});
