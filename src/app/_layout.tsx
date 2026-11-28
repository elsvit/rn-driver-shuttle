import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';

import { store } from '~/store';
import { paperTheme } from '~/styles';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <PaperProvider
          theme={paperTheme}
          settings={{
            icon: props => <MaterialCommunityIcons {...props} />,
          }}
        >
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{ animation: 'none' }} />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="more" />
          </Stack>
        </PaperProvider>
      </SafeAreaProvider>
    </Provider>
  );
}
