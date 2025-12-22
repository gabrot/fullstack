import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppBar from './AppBar';
import RepositoryList from './RepositoryList';
import AuthStorage from '../utils/authStorage';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e1e4e8',
  },
});

const Main = ({ apolloClient }) => {
  const [view, setView] = React.useState('repositories');
  const [isSignedIn, setIsSignedIn] = React.useState(false);

  React.useEffect(() => {
    let mounted = true;
    AuthStorage.getAccessToken().then((t) => {
      if (mounted) setIsSignedIn(!!t);
    });
    return () => { mounted = false; };
  }, []);

  const handleSelect = async (sel) => {
    if (sel === 'signout') {
      await AuthStorage.removeAccessToken();
      if (apolloClient && typeof apolloClient.resetStore === 'function') {
        await apolloClient.resetStore();
      }
      setIsSignedIn(false);
      setView('repositories');
      return;
    }

    setView(sel);
  };

  return (
    <View style={styles.container}>
      <AppBar onSelect={handleSelect} isSignedIn={isSignedIn} />
      {view === 'repositories' && <RepositoryList />}
      {view === 'signin' && (
        // lazy-load SignInContainer to avoid circular deps in tests
        React.createElement(require('../containers/SignInContainer').default, {
          apolloClient,
          onSignIn: () => {
            setIsSignedIn(true);
            setView('repositories');
          }
        })
      )}
      {view === 'myreviews' && (
        React.createElement(require('../containers/MyReviewsContainer').default)
      )}
    </View>
  );
};

export default Main;
