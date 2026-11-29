import type { ReactNode } from 'react';
import {
  Image,
  type ImageSourcePropType,
  StyleSheet,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import { ChevronLeftIcon } from '~/assets/svg/tabs';
import { IconButton } from '~/components/ui/IconButton';
import { Text } from '~/components/ui/Text';
import { avatarForSession } from '~/services/auth';
import { selectSession } from '~/store/auth';
import { Colors, spacing } from '~/styles';

type Props = {
  title: string;
  children: ReactNode;
  showBack?: boolean;
  showAccount?: boolean;
  headerImage?: ImageSourcePropType;
};

const initialsFor = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('');

export function Screen({
  title,
  children,
  showBack = false,
  showAccount = false,
  headerImage,
}: Props) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const session = useSelector(selectSession);
  const avatarUrl = avatarForSession(session);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View
        style={[styles.header, headerImage ? styles.headerWithImage : null]}
      >
        {showBack ? (
          <IconButton
            onPress={() => router.back()}
            accessibilityLabel="Back"
            size={40}
            style={headerImage ? styles.backButton : undefined}
            Icon={
              <ChevronLeftIcon width={24} height={24} color={Colors.grey900} />
            }
          />
        ) : null}
        {headerImage ? (
          <Image
            source={headerImage}
            style={styles.headerImage}
            resizeMode="contain"
            accessibilityIgnoresInvertColors
          />
        ) : null}
        <Text
          variant="headlineSmall"
          weight="bold"
          numberOfLines={1}
          style={[
            headerImage ? styles.centeredTitle : undefined,
            showAccount ? styles.accountTitle : undefined,
          ]}
        >
          {title}
        </Text>
        {showAccount && session ? (
          <View style={styles.account}>
            <Text
              variant="bodyMedium"
              weight="medium"
              numberOfLines={1}
              style={styles.accountName}
            >
              {session.name}
            </Text>
            {avatarUrl ? (
              <Image
                source={{ uri: avatarUrl }}
                style={styles.avatarImage}
                accessibilityIgnoresInvertColors
              />
            ) : (
              <View style={styles.avatar}>
                <Text weight="bold" style={styles.avatarText}>
                  {initialsFor(session.name)}
                </Text>
              </View>
            )}
          </View>
        ) : null}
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
  headerWithImage: {
    flexDirection: 'column',
    justifyContent: 'center',
    paddingTop: spacing(2),
    paddingBottom: spacing(2),
    gap: spacing(1),
  },
  backButton: {
    position: 'absolute',
    left: spacing(2),
    top: spacing(2),
    zIndex: 1,
  },
  headerImage: {
    width: 168,
    height: 72,
  },
  centeredTitle: {
    textAlign: 'center',
  },
  accountTitle: {
    flex: 1,
  },
  account: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(2),
    flexShrink: 1,
  },
  accountName: {
    flexShrink: 1,
    maxWidth: 120,
    textAlign: 'right',
    color: Colors.grey800,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.blue100,
  },
  avatarText: {
    color: Colors.blue600,
  },
  avatarImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  body: {
    flex: 1,
  },
});
