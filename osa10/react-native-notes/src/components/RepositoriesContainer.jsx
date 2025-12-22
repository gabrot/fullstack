import React from 'react';
import { View, Text, FlatList } from 'react-native';
import useRepositories from '../hooks/useRepositories';

const RepositoryItemSimple = ({ item }) => <Text>{item.fullName}</Text>;

const RepositoriesContainer = ({ variables }) => {
  const { repositories, loading, fetchMore } = useRepositories(variables);

  const nodes = repositories ? repositories.edges.map((e) => e.node) : [];

  if (loading) return <Text>Loading</Text>;

  return (
    <View>
      <FlatList
        testID="repo-list"
        data={nodes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RepositoryItemSimple item={item} />}
        onEndReached={() => fetchMore && fetchMore()}
        onEndReachedThreshold={0.5}
      />
    </View>
  );
};

export default RepositoriesContainer;
