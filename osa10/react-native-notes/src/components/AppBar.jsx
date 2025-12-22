import React from 'react';
import { View, Pressable, Text, StyleSheet, ScrollView } from 'react-native';

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: '#24292e',
    flexDirection: 'row',
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tabText: {
    color: 'white',
    fontWeight: '700',
  },
});

const AppBar = ({ onSelect, isSignedIn }) => {
  return (
    <View style={styles.container} testID="appbar">
      <ScrollView horizontal>
        <Pressable style={styles.tab} testID="tab-repositories" onPress={() => onSelect && onSelect('repositories')}>
          <Text style={styles.tabText}>Repositories</Text>
        </Pressable>
        {!isSignedIn && (
          <Pressable style={styles.tab} testID="tab-signin" onPress={() => onSelect && onSelect('signin')}>
            <Text style={styles.tabText}>Sign in</Text>
          </Pressable>
        )}
        {isSignedIn && (
          <>
            <Pressable style={styles.tab} testID="tab-myreviews" onPress={() => onSelect && onSelect('myreviews')}>
              <Text style={styles.tabText}>My reviews</Text>
            </Pressable>
            <Pressable style={styles.tab} testID="tab-signout" onPress={() => onSelect && onSelect('signout')}>
              <Text style={styles.tabText}>Sign out</Text>
            </Pressable>
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default AppBar;
