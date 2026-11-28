import { useCallback } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';

import { Screen } from '~/components/blocks/Screen';
import { InboxItem } from '~/components/inbox';
import { IconButton } from '~/components/ui/IconButton';
import { Loading } from '~/components/ui/Loading';
import { Text } from '~/components/ui/Text';
import {
  TAB_SCREEN_FAB_SIZE,
  useTabScreenFabBottom,
  useTabScreenListBottomPadding,
} from '~/hooks/useTabBarBottomInset';
import { selectActionError, selectActionLoading } from '~/store/common';
import { fetchInbox, markInboxRead, selectInboxMessages } from '~/store/inbox';
import { Colors, spacing } from '~/styles';

export default function InboxTab() {
  const dispatch = useDispatch();
  const listBottomPadding = useTabScreenListBottomPadding();
  const fabBottom = useTabScreenFabBottom(spacing(2));
  const messages = useSelector(selectInboxMessages);
  const isLoading = useSelector(selectActionLoading(fetchInbox.type));
  const error = useSelector(selectActionError(fetchInbox.type));

  useFocusEffect(
    useCallback(() => {
      dispatch(markInboxRead());
      dispatch(fetchInbox({ markRead: true }));
    }, [dispatch]),
  );

  return (
    <Screen title="Inbox" showAccount>
      {isLoading && messages.length === 0 ? (
        <Loading />
      ) : error && messages.length === 0 ? (
        <Text style={styles.message}>{error.message}</Text>
      ) : (
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingBottom: listBottomPadding },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {messages.map(message => (
            <InboxItem key={message.id} message={message} />
          ))}
        </ScrollView>
      )}
      <View style={[styles.fab, { bottom: fabBottom }]}>
        <IconButton
          disabled
          size={TAB_SCREEN_FAB_SIZE}
          backgroundColor={Colors.blue500}
          accessibilityLabel="Message"
          onPress={() => undefined}
          Icon={
            <MaterialCommunityIcons
              name="message-plus"
              size={28}
              color={Colors.white}
            />
          }
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing(4),
    gap: spacing(2),
  },
  message: {
    paddingHorizontal: spacing(4),
    color: Colors.grey700,
  },
  fab: {
    position: 'absolute',
    right: spacing(4),
  },
});
