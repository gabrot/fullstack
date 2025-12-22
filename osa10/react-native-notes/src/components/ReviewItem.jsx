import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import formatDate from '../utils/formatDate';

const styles = StyleSheet.create({
  container: { padding: 12, borderBottomWidth: 1, borderColor: '#e1e4e8', backgroundColor: 'white' },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  ratingCircle: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: '#0366d6', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  ratingText: { color: '#0366d6', fontWeight: '700' },
  username: { fontWeight: '700' },
  date: { color: '#586069', marginLeft: 8 },
  text: { marginTop: 6 },
});

const ReviewItem = ({ review }) => {
  return (
    <View testID={`review-${review.id}`} style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.ratingCircle}>
          <Text style={styles.ratingText}>{review.rating}</Text>
        </View>
        <View>
          <Text style={styles.username}>{review.user.username}</Text>
        </View>
        <Text style={styles.date}>{formatDate(review.createdAt)}</Text>
      </View>
      <Text style={styles.text}>{review.text}</Text>
    </View>
  );
};

export default ReviewItem;
