import type { ComponentType } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { BottomTabSvgProps } from '~/components/ui/BottomTab';
import { Text } from '~/components/ui/Text';
import { Colors, spacing } from '~/styles';

type Props = {
  title: string;
  Icon: ComponentType<BottomTabSvgProps>;
  onPress: () => void;
};

export const MoreItem = ({ title, Icon, onPress }: Props) => (
  <Pressable
    accessibilityRole="button"
    onPress={onPress}
    style={({ pressed }) => [styles.item, pressed && styles.pressed]}
  >
    <View style={styles.icon}>
      <Icon width={24} height={24} color={Colors.blue600} />
    </View>
    <Text weight="bold">{title}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  item: {
    minHeight: 52,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.grey200,
    paddingHorizontal: spacing(3),
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(3),
  },
  pressed: {
    opacity: 0.7,
  },
  icon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
