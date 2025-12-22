import React from 'react';
import { View, FlatList } from 'react-native';
import useRepositories from '../hooks/useRepositories';
import RepositoryItem from './RepositoryItem';

const RepositoryListContainer = () => {
  const { repositories, loading } = useRepositories();

  const nodes = repositories ? repositories.edges.map((e) => e.node) : [];

  if (loading) return null;

  return (
    <View>
      <FlatList data={nodes} keyExtractor={(item) => item.id} renderItem={({ item }) => <RepositoryItem repo={item} />} />
    </View>
  );
};

export default RepositoryListContainer;
