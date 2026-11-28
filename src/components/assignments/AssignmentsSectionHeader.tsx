import { StyleSheet, View } from 'react-native';

import { Text } from '~/components/ui/Text';
import { Colors, spacing } from '~/styles';

type Props = {
  title: string;
};

export const AssignmentsSectionHeader = ({ title }: Props) => (
  <View style={styles.header}>
    <Text variant="titleMedium" weight="bold" style={styles.title}>
      {title}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  header: {
    paddingTop: spacing(2),
    paddingBottom: spacing(2),
  },
  title: {
    color: Colors.blue600,
  },
});
