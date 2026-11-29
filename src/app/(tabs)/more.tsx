import type { ComponentType } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';

import {
  HelpCenterIcon,
  NotificationsIcon,
  SettingsIcon,
} from '~/assets/svg/tabs';
import { Screen } from '~/components/blocks/Screen';
import { MoreItem } from '~/components/more';
import type { BottomTabSvgProps } from '~/components/ui/BottomTab';
import { Button } from '~/components/ui/Button';
import { IS_ANDROID } from '~/constants/settings';
import { useTabBarHeight } from '~/hooks/useTabBarBottomInset';
import { clearStoredSession } from '~/services/session';
import { persistor } from '~/store';
import { clearAssignments } from '~/store/assignments';
import { clearDriver, clearSession } from '~/store/auth';
import { clearInbox } from '~/store/inbox';
import { clearTrip } from '~/store/trip';
import { Colors, spacing } from '~/styles';
import { EScreens } from '~/types/ENavigation';

const MORE_ITEMS: {
  title: string;
  href: EScreens;
  Icon: ComponentType<BottomTabSvgProps>;
}[] = [
  { title: 'Settings', href: EScreens.Settings, Icon: SettingsIcon },
  {
    title: 'Notifications',
    href: EScreens.Notifications,
    Icon: NotificationsIcon,
  },
  { title: 'Help Center', href: EScreens.HelpCenter, Icon: HelpCenterIcon },
];

export default function MoreTab() {
  const router = useRouter();
  const dispatch = useDispatch();
  const tabBarHeight = useTabBarHeight();
  const logoutBottom = IS_ANDROID ? tabBarHeight + spacing(2) : spacing(4);

  const handleLogout = () => {
    dispatch(clearSession());
    dispatch(clearDriver());
    dispatch(clearAssignments());
    dispatch(clearTrip());
    dispatch(clearInbox());
    void persistor.flush();
    void clearStoredSession();
    router.replace(EScreens.Login);
  };

  return (
    <Screen title="More" showAccount>
      <View style={styles.body}>
        <ScrollView style={styles.list} contentContainerStyle={styles.content}>
          {MORE_ITEMS.map(item => (
            <MoreItem
              key={item.href}
              title={item.title}
              Icon={item.Icon}
              onPress={() => router.push(item.href)}
            />
          ))}
        </ScrollView>
        <View style={[styles.logout, { paddingBottom: logoutBottom }]}>
          <Button
            mode="text"
            buttonColor="transparent"
            textColor={Colors.red600}
            style={styles.logoutButton}
            contentStyle={styles.logoutContent}
            labelStyle={styles.logoutLabel}
            onPress={handleLogout}
          >
            Log out
          </Button>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing(4),
    gap: spacing(2),
  },
  logout: {
    alignItems: 'center',
  },
  logoutButton: {
    minWidth: 0,
  },
  logoutContent: {
    height: 40,
  },
  logoutLabel: {
    marginVertical: 0,
    lineHeight: 22,
  },
});
