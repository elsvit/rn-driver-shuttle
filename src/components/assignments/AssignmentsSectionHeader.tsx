import { StyleSheet, View } from 'react-native';

import { Text } from '~/components/ui/Text';
import { Colors, spacing } from '~/styles';

type Props = {
  title: string;
  isToday?: boolean;
  isTomorrow?: boolean;
};

const sectionLabel = (title: string, isToday: boolean, isTomorrow: boolean) => {
  if (isToday) {
    return `${title} (Today)`;
  }

  if (isTomorrow) {
    return `${title} (Tomorrow)`;
  }

  return title;
};

export const AssignmentsSectionHeader = ({
  title,
  isToday = false,
  isTomorrow = false,
}: Props) => (
  <View style={styles.header}>
    <Text
      variant="titleMedium"
      weight="bold"
      style={isToday ? styles.today : styles.title}
    >
      {sectionLabel(title, isToday, isTomorrow)}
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
  today: {
    color: Colors.green600,
  },
});
