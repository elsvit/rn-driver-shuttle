import { Pressable, StyleSheet, View } from 'react-native';

import { useDispatch, useSelector } from 'react-redux';

import { Text } from '~/components/ui/Text';
import { selectSession } from '~/store/auth';
import { markMessageRead } from '~/store/inbox';
import { Colors, spacing } from '~/styles';
import type { IInboxMessage } from '~/types/IInboxMessage';
import { assignmentClockTime } from '~/utils/assignments';

type Props = {
  message: IInboxMessage;
};

export const InboxItem = ({ message }: Props) => {
  const dispatch = useDispatch();
  const session = useSelector(selectSession);
  const isMine = message.userId === session?.id;

  return (
    <Pressable
      style={[
        styles.card,
        message.isUrgent ? styles.urgent : null,
        isMine ? styles.mine : styles.incoming,
      ]}
      onPress={() => dispatch(markMessageRead(message.id))}
    >
      <View style={styles.header}>
        <View style={styles.titleRow}>
          {message.unread ? <View style={styles.unread} /> : null}
          <Text weight="bold" style={styles.title}>
            {isMine ? 'Me' : message.userName}
          </Text>
        </View>
        <Text variant="bodySmall" style={styles.time}>
          {assignmentClockTime(message.time)}
        </Text>
      </View>
      <Text style={styles.body}>{message.body}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: spacing(3),
    borderWidth: 1,
    borderColor: Colors.grey200,
    gap: spacing(1),
  },
  urgent: {
    borderColor: Colors.red600,
  },
  mine: {
    marginRight: spacing(4),
  },
  incoming: {
    marginLeft: spacing(4),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing(2),
  },
  titleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(2),
  },
  unread: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.blue500,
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
