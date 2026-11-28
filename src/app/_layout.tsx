import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';

import { paperTheme } from '~/styles';

export default function RootLayout() {
  return (
    <PaperProvider
      theme={paperTheme}
      settings={{
        icon: props => <MaterialCommunityIcons {...props} />,
      }}
    >
      <Stack />
    </PaperProvider>
  );
}
