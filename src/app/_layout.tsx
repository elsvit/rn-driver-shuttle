import { useEffect, useState } from 'react';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider, useDispatch } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { Loading } from '~/components/ui/Loading';
import { INBOX_REFRESH_MS } from '~/constants/settings';
import { readAppSession } from '~/services/session';
import { persistor, store } from '~/store';
import { hydrateAppSession } from '~/store/auth';
import { fetchInbox } from '~/store/inbox';
import { paperTheme } from '~/styles';

function AppNavigator() {
  const dispatch = useDispatch();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    void readAppSession().then(session => {
      dispatch(hydrateAppSession(session));
      dispatch(fetchInbox({ offset: 0 }));
      setHydrated(true);
    });
  }, [dispatch]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    const timer = setInterval(() => {
      dispatch(fetchInbox({ offset: 0 }));
    }, INBOX_REFRESH_MS);

    return () => clearInterval(timer);
  }, [dispatch, hydrated]);

  if (!hydrated) {
    return <Loading />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ animation: 'none' }} />
      <Stack.Screen name="onboarding" options={{ animation: 'none' }} />
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="completed-trip" />
      <Stack.Screen name="more" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PersistGate loading={<Loading />} persistor={persistor}>
        <SafeAreaProvider>
          <PaperProvider
            theme={paperTheme}
            settings={{
              icon: props => <MaterialCommunityIcons {...props} />,
            }}
          >
            <AppNavigator />
          </PaperProvider>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}
