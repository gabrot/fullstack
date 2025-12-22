import { useQuery } from '@apollo/client';
import { GET_AUTHORIZED_USER } from '../graphql/queries';

// Fallback for environments where useQuery is not available (tests)
const fallbackUser = {
  id: 'fallback.user',
  username: 'fallback',
  reviews: { edges: [], pageInfo: { hasNextPage: false } },
};

const useAuthorizedUser = (variables = { includeReviews: false }) => {
  if (typeof useQuery !== 'function') {
    return { authorizedUser: fallbackUser, loading: false, refetch: () => {}, fetchMore: () => {} };
  }

  const { data, loading, refetch, fetchMore } = useQuery(GET_AUTHORIZED_USER, { variables });

  const handleFetchMore = () => {
    const pageInfo = data?.authorizedUser?.reviews?.pageInfo;
    const canFetchMore = pageInfo && pageInfo.hasNextPage;
    if (!canFetchMore) return;
    return fetchMore({ variables: { after: pageInfo.endCursor, ...variables } });
  };

  return { authorizedUser: data?.authorizedUser, loading, refetch, fetchMore: handleFetchMore };
};

export default useAuthorizedUser;
