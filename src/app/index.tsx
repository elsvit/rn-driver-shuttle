import { StyleSheet, Text, View } from 'react-native';

import { StatusBar } from 'expo-status-bar';

import { APP_NAME } from '~/constants/app';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text>Open up src/app/index.tsx to start working on {APP_NAME}!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
