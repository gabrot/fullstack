import 'dotenv/config';

export default ({ config }) => {
  const apolloUri = process.env.APOLLO_URI || 'http://localhost:4000/graphql';

  return {
    ...config,
    extra: {
      ...(config.extra || {}),
      apolloUri,
    },
  };
};
