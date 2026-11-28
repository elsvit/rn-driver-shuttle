import { useMemo } from 'react';
import type { ComponentType } from 'react';
import {
  Dimensions,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';

import { Text } from '~/components/ui/Text';
import { Colors } from '~/styles/colors';

export type BottomTabSvgProps = {
  width?: number;
  height?: number;
  color?: string;
};

export type BottomTabSvg = ComponentType<BottomTabSvgProps>;

export type BottomTabProps = {
  Icon: BottomTabSvg;
  ActiveIcon: BottomTabSvg;
  focused?: boolean;
  label?: string;
  compactLabel?: boolean;
  badge?: number | string;
  badgeBackgroundColor?: string;
  badgeTextColor?: string;
  activeColor?: string;
  inactiveColor?: string;
};

const TABLET_MIN_WIDTH = 600;
const PHONE_FALLBACK_WIDTH = 390;
const COMPACT_PHONE_LABEL_FONT_SIZE = 13;
const COMPACT_TABLET_LABEL_FONT_SIZE = 12;

const getTabMetrics = (screenWidth: number) => {
  const width = screenWidth > 0 ? screenWidth : PHONE_FALLBACK_WIDTH;

  if (width >= TABLET_MIN_WIDTH) {
    return {
      iconSize: 32,
      hitWidth: 96,
      hitHeight: 64,
      labelFontSize: 13,
    };
  }

  return {
    iconSize: 26,
    hitWidth: width * 0.22,
    hitHeight: 56,
    labelFontSize: 12,
  };
};

export const BottomTab = ({
  Icon,
  ActiveIcon,
  focused = false,
  label,
  compactLabel = false,
  badge,
  badgeBackgroundColor = Colors.red500,
  badgeTextColor = Colors.white,
  activeColor = Colors.blue400,
  inactiveColor = Colors.grey400,
}: BottomTabProps) => {
  const { width: screenWidth } = useWindowDimensions();
  const layoutWidth =
    screenWidth > 0 ? screenWidth : Dimensions.get('window').width;
  const metrics = useMemo(() => getTabMetrics(layoutWidth), [layoutWidth]);
  const labelFontSize = compactLabel
    ? layoutWidth >= TABLET_MIN_WIDTH
      ? COMPACT_TABLET_LABEL_FONT_SIZE
      : COMPACT_PHONE_LABEL_FONT_SIZE
    : metrics.labelFontSize;
  const iconColor = focused ? activeColor : inactiveColor;
  const TabIcon = focused ? ActiveIcon : Icon;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.hitArea,
          {
            width: metrics.hitWidth,
            height: metrics.hitHeight,
          },
        ]}
      >
        <View style={[styles.iconWrapper, { width: metrics.hitWidth }]}>
          <View
            style={[
              styles.iconSlot,
              {
                width: metrics.iconSize,
                height: metrics.iconSize,
              },
            ]}
          >
            <TabIcon
              width={metrics.iconSize}
              height={metrics.iconSize}
              color={iconColor}
            />

            {badge ? (
              <View
                style={[
                  styles.badge,
                  { backgroundColor: badgeBackgroundColor },
                ]}
              >
                <Text style={[styles.badgeText, { color: badgeTextColor }]}>
                  {String(badge)}
                </Text>
              </View>
            ) : null}
          </View>

          {label ? (
            <View style={[styles.labelOverlay, { width: metrics.hitWidth }]}>
              <Text
                weight="bold"
                style={[
                  styles.labelText,
                  {
                    color: iconColor,
                    fontSize: labelFontSize,
                    lineHeight: labelFontSize + 2,
                  },
                ]}
                numberOfLines={1}
              >
                {label}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  hitArea: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  iconSlot: {
    position: 'relative',
  },
  labelOverlay: {
    alignItems: 'center',
  },
  labelText: {
    textAlign: 'center',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
  },
});
