import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import * as Linking from 'expo-linking';

const styles = StyleSheet.create({
  container: { padding: 16 },
  fullName: { fontWeight: '700', marginBottom: 8 },
  description: { marginBottom: 8, color: '#586069' },
  detailRow: { marginBottom: 6 },
  openButton: { backgroundColor: '#0366d6', padding: 12, borderRadius: 6, alignItems: 'center' },
  openText: { color: 'white', fontWeight: '700' },
});

const RepositoryDetails = ({ repo }) => {
  if (!repo) return null;

  const openInGitHub = () => {
    if (!repo.url) return;
    Linking.openURL(repo.url);
  };

  return (
    <View style={styles.container} testID="repository-details">
      <Text style={styles.fullName}>{repo.fullName}</Text>
      <Text style={styles.description}>{repo.description}</Text>
      <Text style={styles.detailRow}>Language: {repo.language}</Text>
      <Text style={styles.detailRow}>Stars: {repo.stargazersCount}</Text>
      <Text style={styles.detailRow}>Forks: {repo.forksCount}</Text>

      <Pressable style={styles.openButton} testID="open-github" onPress={openInGitHub}>
        <Text style={styles.openText}>Open in GitHub</Text>
      </Pressable>
    </View>
  );
};

export default RepositoryDetails;
