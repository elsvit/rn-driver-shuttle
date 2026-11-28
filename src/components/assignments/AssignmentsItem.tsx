import { StyleSheet, View } from 'react-native';

import { Text } from '~/components/ui/Text';
import { Colors, spacing } from '~/styles';
import type { IAssignment } from '~/types/IAssignmet';
import {
  assignmentClockTime,
  assignmentStatusLabel,
} from '~/utils/assignments';

type Props = {
  item: IAssignment;
};

export const AssignmentsItem = ({ item }: Props) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <Text weight="bold" style={styles.client} numberOfLines={1}>
        {item.client}
      </Text>
      <Text variant="bodySmall" style={styles.status}>
        {assignmentStatusLabel(item.status)}
      </Text>
    </View>
    <Text variant="bodyMedium" style={styles.meta}>
      {assignmentClockTime(item.start.time)} –{' '}
      {assignmentClockTime(item.end.time)}
    </Text>
    <Text variant="bodyMedium" style={styles.meta} numberOfLines={1}>
      {item.start.place}
    </Text>
    <Text variant="bodySmall" style={styles.bus}>
      {item.bus.plate} · {item.passengers} passengers
    </Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: spacing(3),
    borderWidth: 1,
    borderColor: Colors.grey200,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing(2),
  },
  client: {
    flex: 1,
    color: Colors.grey900,
  },
  status: {
    color: Colors.blue600,
  },
  meta: {
    marginTop: spacing(1),
    color: Colors.grey700,
  },
  bus: {
    marginTop: spacing(1),
    color: Colors.grey500,
  },
});
