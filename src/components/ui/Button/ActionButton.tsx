import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

export type ActionButtonProps = {
  onPress: () => void;
  children: ReactNode;
  accessibilityLabel?: string;
};

export const ActionButton = ({
  onPress,
  children,
  accessibilityLabel,
}: ActionButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.actionTouchable,
        pressed && styles.pressed,
      ]}
      hitSlop={8}
    >
      {children}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  actionTouchable: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  pressed: {
    opacity: 0.7,
  },
});
