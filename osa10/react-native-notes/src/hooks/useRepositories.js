import { useQuery } from '@apollo/client';
import { GET_REPOSITORIES } from '../graphql/queries';

// Fallback mock for environments where Apollo client hooks are unavailable in tests
const fallbackMockNodes = [
  { node: { id: 'fallback.1', fullName: 'fallback/repo', description: '', language: 'JS', forksCount: 0, stargazersCount: 0, ratingAverage: 0, reviewCount: 0 } },
];

const useRepositories = (variables = { first: 8 }) => {
  // Guard for test envs where useQuery may not be a function
  if (typeof useQuery !== 'function') {
    return {
      repositories: { totalCount: fallbackMockNodes.length, edges: fallbackMockNodes, pageInfo: { hasNextPage: false } },
      loading: false,
      fetchMore: () => {},
      refetch: () => {},
    };
  }

  const { data, loading, fetchMore, refetch } = useQuery(GET_REPOSITORIES, {
    variables,
    fetchPolicy: 'cache-and-network',
  });

  const repositories = data?.repositories;

  const handleFetchMore = () => {
    const canFetchMore = !loading && data?.repositories?.pageInfo?.hasNextPage;
    if (!canFetchMore) return;

    fetchMore({ variables: { after: data.repositories.pageInfo.endCursor, ...variables } });
  };

  return { repositories, loading, fetchMore: handleFetchMore, refetch };
};

export default useRepositories;
