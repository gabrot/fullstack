import React from 'react';
import { FlatList, View, StyleSheet, Text, Pressable, TextInput } from 'react-native';
import RepositoryItem from './RepositoryItem';
import RepositoriesContainer from './RepositoriesContainer';

const styles = StyleSheet.create({
  separator: { height: 10 },
});

const repositories = [
  {
    id: 'jaredpalmer.formik',
    fullName: 'jaredpalmer/formik',
    description: 'Build forms in React, without the tears',
    language: 'TypeScript',
    forksCount: 1589,
    stargazersCount: 21553,
    ratingAverage: 88,
    reviewCount: 4,
    ownerAvatarUrl: 'https://avatars2.githubusercontent.com/u/4060187?v=4',
  },
  {
    id: 'rails.rails',
    fullName: 'rails/rails',
    description: 'Ruby on Rails',
    language: 'Ruby',
    forksCount: 18349,
    stargazersCount: 45377,
    ratingAverage: 100,
    reviewCount: 2,
    ownerAvatarUrl: 'https://avatars1.githubusercontent.com/u/4223?v=4',
  },
  {
    id: 'django.django',
    fullName: 'django/django',
    description: 'The Web framework for perfectionists with deadlines.',
    language: 'Python',
    forksCount: 21015,
    stargazersCount: 48496,
    ratingAverage: 73,
    reviewCount: 5,
    ownerAvatarUrl: 'https://avatars2.githubusercontent.com/u/27804?v=4',
  },
];

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryList = () => {
  const [order, setOrder] = React.useState('Latest');
  const [search, setSearch] = React.useState('');
  const [debounced, setDebounced] = React.useState('');

  React.useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 500);
    return () => clearTimeout(t);
  }, [search]);

  const variables = React.useMemo(() => {
    const base = order === 'Highest' ? { orderBy: 'RATING_AVERAGE', orderDirection: 'DESC' }
      : order === 'Lowest' ? { orderBy: 'RATING_AVERAGE', orderDirection: 'ASC' }
      : { orderBy: 'CREATED_AT', orderDirection: 'DESC' };

    return { first: 8, ...base, searchKeyword: debounced };
  }, [order, debounced]);

  return (
    <View>
      <View style={{ flexDirection: 'row', padding: 8 }}>
        <Pressable testID="order-latest" onPress={() => setOrder('Latest')} style={{ marginRight: 8 }}>
          <Text>Latest</Text>
        </Pressable>
        <Pressable testID="order-highest" onPress={() => setOrder('Highest')} style={{ marginRight: 8 }}>
          <Text>Highest rated</Text>
        </Pressable>
        <Pressable testID="order-lowest" onPress={() => setOrder('Lowest')}>
          <Text>Lowest rated</Text>
        </Pressable>
      </View>

      <View style={{ padding: 8 }}>
        <TextInput testID="search-input" value={search} onChangeText={setSearch} placeholder="Search repositories" />
        <Text testID="search-label">Search: {debounced}</Text>
      </View>

      <Text testID="order-label">Order: {order}</Text>
      <RepositoriesContainer variables={variables} />
    </View>
  );
};

export default RepositoryList;
