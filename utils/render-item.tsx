import * as React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface RenderItemOptions {
  rounded?: boolean;
}

export const renderItem =
  ({ rounded }: RenderItemOptions = {}) =>
  ({ item, index }: { item: string; index: number }) => {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: item },
          rounded && styles.rounded,
        ]}
      >
        <Text style={styles.text}>{index}</Text>
      </View>
    );
  };

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rounded: {
    borderRadius: 16,
  },
  text: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },
});
