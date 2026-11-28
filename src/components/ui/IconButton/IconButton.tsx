import type { ReactNode } from 'react';
import { Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native';

type Props = {
  onPress: () => void;
  Icon: ReactNode;
  size?: number;
  backgroundColor?: string;
  borderRadius?: number;
  disabled?: boolean;
  accessibilityLabel?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

export const IconButton = ({
  onPress,
  Icon,
  size = 44,
  backgroundColor = 'transparent',
  borderRadius,
  disabled = false,
  accessibilityLabel,
  testID,
  style,
}: Props) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      hitSlop={8}
      style={({ pressed }) => [
        styles.button,
        {
          width: size,
          height: size,
          backgroundColor,
          borderRadius: borderRadius ?? size / 2,
          opacity: disabled ? 0.5 : pressed ? 0.7 : 1,
        },
        style,
      ]}
    >
      {Icon}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
