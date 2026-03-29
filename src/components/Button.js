import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator } from 'react-native';

export default function Button({ onPress, title, disabled, loading, style, testID }) {
  const canPress = !disabled && !loading;

  return (
    <Pressable
      testID={testID}
      style={[
        styles.button,
        !canPress && styles.buttonDisabled,
        style,
      ]}
      onPress={onPress}
      disabled={!canPress}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={styles.buttonText}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#2F6A4F', 
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
