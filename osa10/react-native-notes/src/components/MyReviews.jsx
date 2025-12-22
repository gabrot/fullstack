import React from 'react';
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import ReviewItem from './ReviewItem';

const styles = StyleSheet.create({
  container: { backgroundColor: '#e1e4e8', flex: 1 },
  header: { padding: 12, fontWeight: '700' },
  empty: { padding: 12, color: '#586069' },
});

const MyReviews = ({ reviews = [], onDelete, onEndReached }) => {
  const renderItem = ({ item }) => (
    <View style={{ backgroundColor: 'white', marginBottom: 8 }}>
      <ReviewItem review={item} />
      <Pressable testID={`delete-${item.id}`} onPress={() => onDelete && onDelete(item.id)} style={{ padding: 10 }}>
        <Text>Delete</Text>
      </Pressable>
    </View>
  );

  if (!reviews || reviews.length === 0) {
    return (
      <View style={styles.container}>
        <Text testID="myreviews-header" style={styles.header}>My reviews</Text>
        <Text testID="myreviews-empty" style={styles.empty}>No reviews yet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text testID="myreviews-header" style={styles.header}>My reviews</Text>
      <FlatList
        testID="myreviews-list"
        data={reviews}
        keyExtractor={(r) => r.id}
        renderItem={renderItem}
        onEndReached={() => onEndReached && onEndReached()}
        onEndReachedThreshold={0.5}
      />
    </View>
  );
};

export default MyReviews;
