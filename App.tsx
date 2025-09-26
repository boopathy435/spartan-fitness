import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  console.log('=== SIMPLE APP RENDERING ===');
  
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello World!</Text>
      <Text style={styles.text}>Spartan Fitness Gym</Text>
      <Text style={styles.text}>Mobile Test</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  text: {
    fontSize: 20,
    color: '#000000',
    margin: 10,
    textAlign: 'center',
  },
});
