import React from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';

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

const AppBar = () => {
  return (
    <View style={styles.container} testID="appbar">
      <Pressable style={styles.tab} testID="tab-repositories">
        <Text style={styles.tabText}>Repositories</Text>
      </Pressable>
    </View>
  );
};

export default AppBar;
