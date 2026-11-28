import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ChevronLeftIcon } from '~/assets/svg/tabs';
import { IconButton } from '~/components/ui/IconButton';
import { Text } from '~/components/ui/Text';
import { Colors } from '~/styles/colors';

type Props = {
  title: string;
  children: ReactNode;
  showBack?: boolean;
};

export function Screen({ title, children, showBack = false }: Props) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        {showBack ? (
          <IconButton
            onPress={() => router.back()}
            accessibilityLabel="Back"
            size={40}
            Icon={
              <ChevronLeftIcon width={24} height={24} color={Colors.grey900} />
            }
          />
        ) : null}
        <Text variant="headlineSmall" weight="bold">
          {title}
        </Text>
      </View>
      <View style={styles.body}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.grey50,
  },
  header: {
    minHeight: 56,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  body: {
    flex: 1,
  },
});
