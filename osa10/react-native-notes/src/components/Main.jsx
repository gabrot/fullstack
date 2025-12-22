import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppBar from './AppBar';
import RepositoryList from './RepositoryList';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e1e4e8',
  },
});

const Main = () => {
  const [view, setView] = React.useState('repositories');

  return (
    <View style={styles.container}>
      <AppBar onSelect={setView} />
      {view === 'repositories' && <RepositoryList />}
      {view === 'signin' && (
        // lazy-load SignIn to avoid circular deps in tests
        React.createElement(require('./SignIn').default)
      )}
    </View>
  );
};

export default Main;
