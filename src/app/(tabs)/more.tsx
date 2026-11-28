import type { ComponentType } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { useRouter } from 'expo-router';

import {
  HelpCenterIcon,
  NotificationsIcon,
  SettingsIcon,
} from '~/assets/svg/tabs';
import { Screen } from '~/components/blocks/Screen';
import { MoreItem } from '~/components/more';
import type { BottomTabSvgProps } from '~/components/ui/BottomTab';
import { useTabScreenListBottomPadding } from '~/hooks/useTabBarBottomInset';
import { spacing } from '~/styles';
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
  const listBottomPadding = useTabScreenListBottomPadding();

  return (
    <Screen title="More">
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: listBottomPadding },
        ]}
      >
        {MORE_ITEMS.map(item => (
          <MoreItem
            key={item.href}
            title={item.title}
            Icon={item.Icon}
            onPress={() => router.push(item.href)}
          />
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing(4),
    gap: spacing(2),
  },
});
