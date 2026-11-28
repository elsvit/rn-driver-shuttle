import type { ReactNode } from 'react';
import {
  type GestureResponderEvent,
  Pressable,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import * as Haptics from 'expo-haptics';

type HapticTabProps = PressableProps & {
  href?: string;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPressIn?: (event: GestureResponderEvent) => void;
};

export function HapticTab({
  onPressIn,
  href: _href,
  ...props
}: HapticTabProps) {
  return (
    <Pressable
      {...props}
      onPressIn={event => {
        if (process.env.EXPO_OS === 'ios') {
          void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        onPressIn?.(event);
      }}
    />
  );
}
