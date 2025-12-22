import React from 'react';
import useAuthorizedUser from '../hooks/useAuthorizedUser';
import useDeleteReview from '../hooks/useDeleteReview';
import MyReviews from '../components/MyReviews';

const MyReviewsContainer = () => {
  const { authorizedUser, loading, refetch, fetchMore } = useAuthorizedUser({ includeReviews: true });
  const [deleteReview] = useDeleteReview();

  const reviews = authorizedUser?.reviews?.edges?.map((e) => e.node) ?? [];

  const handleDelete = async (id) => {
    // ask for confirmation via global.confirm for tests; fallback to true
    const ok = typeof global.confirm === 'function' ? global.confirm('Are you sure you want to delete this review?') : true;
    if (!ok) return;
    try {
      await deleteReview(id);
      if (typeof refetch === 'function') {
        await refetch();
      }
    } catch (e) {
      // ignore for now; could show toast / error
    }
  };

  const handleFetchMore = async () => {
    if (typeof fetchMore === 'function') {
      await fetchMore();
    }
  };

  if (loading) return null;

  return <MyReviews reviews={reviews} onDelete={handleDelete} onEndReached={handleFetchMore} />;
};

export default MyReviewsContainer;
