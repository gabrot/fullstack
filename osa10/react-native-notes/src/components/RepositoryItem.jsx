import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import theme from '../theme';

const styles = StyleSheet.create({
  container: { padding: 12, backgroundColor: 'white', marginBottom: 10 },
  topRow: { flexDirection: 'row' },
  avatar: { width: 48, height: 48, borderRadius: 4, marginRight: 12 },
  info: { flex: 1 },
  fullName: { fontWeight: theme.fontWeights.bold, marginBottom: 4, color: theme.colors.textPrimary },
  description: { color: theme.colors.textSecondary, marginBottom: 6 },
  language: { alignSelf: 'flex-start', backgroundColor: theme.colors.primary, color: 'white', paddingHorizontal: 6, paddingVertical: 4, borderRadius: 4 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 },
  statItem: { alignItems: 'center' },
  statNumber: { fontWeight: theme.fontWeights.bold },
  statLabel: { color: theme.colors.textSecondary },
});

const formatCount = (n) => {
  if (n >= 1000) {
    const v = (n / 1000).toFixed(1);
    return v.endsWith('.0') ? `${v.slice(0, -2)}k` : `${v}k`;
  }
  return String(n);
};

const Stat = ({ number, label }) => (
  <View style={styles.statItem}>
    <Text style={styles.statNumber}>{formatCount(number)}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const RepositoryItem = ({ repo }) => {
  return (
    <View testID="repositoryItem" style={styles.container}>
      <View style={styles.topRow}>
        <Image source={{ uri: repo.ownerAvatarUrl }} style={styles.avatar} testID="avatar" />
        <View style={styles.info}>
          <Text style={styles.fullName}>{repo.fullName}</Text>
          <Text style={styles.description}>{repo.description}</Text>
          <Text style={styles.language}>{repo.language}</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <Stat number={repo.forksCount} label="Forks" />
        <Stat number={repo.stargazersCount} label="Stars" />
        <Stat number={repo.ratingAverage} label="Rating" />
        <Stat number={repo.reviewCount} label="Reviews" />
      </View>
    </View>
  );
};

export { formatCount };
export default RepositoryItem;
