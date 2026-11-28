import { StyleSheet, View } from 'react-native';

import { Text } from '~/components/ui/Text';
import type { InboxMessage } from '~/data/messages';
import { Colors, spacing } from '~/styles';

type Props = {
  message: InboxMessage;
};

export const InboxItem = ({ message }: Props) => (
  <View style={styles.card}>
    <View style={styles.header}>
      <Text weight="bold" style={styles.title}>
        {message.title}
      </Text>
      <Text variant="bodySmall" style={styles.time}>
        {message.time}
      </Text>
    </View>
    <Text style={styles.body}>{message.body}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: spacing(3),
    borderWidth: 1,
    borderColor: Colors.grey200,
    gap: spacing(1),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing(2),
  },
  title: {
    flex: 1,
    color: Colors.grey900,
  },
  time: {
    color: Colors.grey500,
  },
  body: {
    color: Colors.grey700,
  },
});
