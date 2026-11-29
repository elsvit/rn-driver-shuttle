import { StyleSheet, View } from 'react-native';

import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import {
  AssignmentsIcon,
  InboxIcon,
  MoreIcon,
  TripIcon,
} from '~/assets/svg/tabs';
import { HapticTab } from '~/components/haptic-tab';
import { BottomTab, type BottomTabSvg } from '~/components/ui/BottomTab';
import { IS_ANDROID } from '~/constants/settings';
import {
  TAB_BAR_CONTENT_HEIGHT,
  TAB_BAR_MIN_PADDING_BOTTOM,
  TAB_BAR_PADDING_TOP,
  useTabBarBottomInset,
} from '~/hooks/useTabBarBottomInset';
import {
  selectHasUnreadUrgentMessage,
  selectUnreadMessageCount,
} from '~/store/inbox';
import { Colors } from '~/styles/colors';
import { EMainTabs } from '~/types/ENavigation';

const TAB_BAR_COLOR = Colors.white;
const TAB_ACTIVE_COLOR = Colors.blue400;
const TAB_INACTIVE_COLOR = Colors.grey400;

const MAIN_TABS: {
  name: EMainTabs;
  title: string;
  Icon: BottomTabSvg;
  ActiveIcon: BottomTabSvg;
}[] = [
  {
    name: EMainTabs.Assignments,
    title: 'Assignments',
    Icon: AssignmentsIcon,
    ActiveIcon: AssignmentsIcon,
  },
  {
    name: EMainTabs.Trip,
    title: 'Trip',
    Icon: TripIcon,
    ActiveIcon: TripIcon,
  },
  {
    name: EMainTabs.Inbox,
    title: 'Inbox',
    Icon: InboxIcon,
    ActiveIcon: InboxIcon,
  },
  {
    name: EMainTabs.More,
    title: 'More',
    Icon: MoreIcon,
    ActiveIcon: MoreIcon,
  },
];

function MainTabIcon({
  name,
  title,
  Icon,
  ActiveIcon,
  focused,
  compactLabel,
}: {
  name: EMainTabs;
  title: string;
  Icon: BottomTabSvg;
  ActiveIcon: BottomTabSvg;
  focused: boolean;
  compactLabel: boolean;
}) {
  const unreadMessageCount = useSelector(selectUnreadMessageCount);
  const hasUnreadUrgent = useSelector(selectHasUnreadUrgentMessage);

  return (
    <BottomTab
      Icon={Icon}
      ActiveIcon={ActiveIcon}
      focused={focused}
      label={title}
      compactLabel={compactLabel}
      activeColor={TAB_ACTIVE_COLOR}
      inactiveColor={TAB_INACTIVE_COLOR}
      badge={
        name === EMainTabs.Inbox && unreadMessageCount > 0
          ? unreadMessageCount
          : undefined
      }
      badgeBackgroundColor={hasUnreadUrgent ? Colors.red500 : Colors.blue500}
    />
  );
}

function TabBarBackground() {
  const { bottom } = useSafeAreaInsets();

  return (
    <View
      pointerEvents="none"
      style={[
        styles.tabBarBackground,
        IS_ANDROID && bottom > 0 ? { bottom: -bottom } : null,
      ]}
    />
  );
}

export default function TabLayout() {
  const tabBarPaddingBottom = useTabBarBottomInset(TAB_BAR_MIN_PADDING_BOTTOM);
  const tabBarHeight =
    TAB_BAR_PADDING_TOP + TAB_BAR_CONTENT_HEIGHT + tabBarPaddingBottom;
  const compactTabLabels = MAIN_TABS.some(tab => tab.title.length > 9);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: TAB_ACTIVE_COLOR,
        tabBarInactiveTintColor: TAB_INACTIVE_COLOR,
        tabBarStyle: {
          height: tabBarHeight,
          paddingTop: TAB_BAR_PADDING_TOP,
          paddingBottom: tabBarPaddingBottom,
          paddingHorizontal: 8,
          backgroundColor: TAB_BAR_COLOR,
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: Colors.grey200,
          overflow: 'visible',
          ...(IS_ANDROID
            ? {
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
              }
            : null),
        },
        tabBarBackground: () => <TabBarBackground />,
        tabBarItemStyle: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
        },
        tabBarButton: HapticTab,
      }}
    >
      {MAIN_TABS.map(({ name, Icon, ActiveIcon, title }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarButton: props => (
              <HapticTab {...props} testID={`tab-${name}`} />
            ),
            tabBarIcon: ({ focused }) => (
              <MainTabIcon
                name={name}
                title={title}
                Icon={Icon}
                ActiveIcon={ActiveIcon}
                focused={focused}
                compactLabel={compactTabLabels}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBarBackground: {
    ...StyleSheet.absoluteFill,
    backgroundColor: TAB_BAR_COLOR,
  },
});
