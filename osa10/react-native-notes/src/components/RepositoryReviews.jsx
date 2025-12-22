import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ReviewItem from './ReviewItem';

const styles = StyleSheet.create({
  container: { backgroundColor: '#e1e4e8' },
  header: { padding: 12, fontWeight: '700' },
});

const RepositoryReviews = ({ reviews }) => {
  const renderItem = ({ item }) => <ReviewItem review={item} />;

  return (
    <View style={styles.container}>
      <Text testID="reviews-header" style={styles.header}>Reviews</Text>
      <FlatList
        data={reviews}
        keyExtractor={(r) => r.id}
        renderItem={renderItem}
      />
    </View>
  );
};

export default RepositoryReviews;
