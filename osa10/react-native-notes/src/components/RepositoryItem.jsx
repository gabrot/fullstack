import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const styles = StyleSheet.create({
  container: { padding: 12 },
  fullName: { fontWeight: '700', marginBottom: 4 },
  description: { color: '#586069', marginBottom: 6 },
});

const RepositoryItem = ({ repo }) => {
  return (
    <View testID="repositoryItem" style={styles.container}>
      <Text style={styles.fullName}>{repo.fullName}</Text>
      <Text style={styles.description}>{repo.description}</Text>
      <Text>{repo.language}</Text>
    </View>
  );
};

export default RepositoryItem;
