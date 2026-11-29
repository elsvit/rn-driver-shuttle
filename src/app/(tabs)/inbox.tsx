import { useCallback, useMemo, useRef } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';

import { AssignmentsSectionHeader } from '~/components/assignments';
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
import {
  fetchInbox,
  markInboxRead,
  selectInboxHasMore,
  selectInboxMessages,
} from '~/store/inbox';
import { Colors, spacing } from '~/styles';
import type { IInboxMessage } from '~/types/IInboxMessage';
import { type InboxDateSection, groupMessagesByDate } from '~/utils/inbox';

export default function InboxTab() {
  const dispatch = useDispatch();
  const listBottomPadding = useTabScreenListBottomPadding();
  const fabBottom = useTabScreenFabBottom(spacing(2));
  const messages = useSelector(selectInboxMessages);
  const hasMore = useSelector(selectInboxHasMore);
  const isLoading = useSelector(selectActionLoading(fetchInbox.type));
  const error = useSelector(selectActionError(fetchInbox.type));
  const sections = useMemo(() => groupMessagesByDate(messages), [messages]);
  const canLoadMore = useRef(false);

  useFocusEffect(
    useCallback(() => {
      dispatch(markInboxRead());
      dispatch(fetchInbox({ offset: 0, markRead: true }));
    }, [dispatch]),
  );

  const loadNextMessages = useCallback(() => {
    if (
      !canLoadMore.current ||
      isLoading ||
      !hasMore ||
      messages.length === 0
    ) {
      return;
    }

    canLoadMore.current = false;
    dispatch(fetchInbox({ offset: messages.length, markRead: true }));
  }, [dispatch, hasMore, isLoading, messages.length]);

  return (
    <Screen title="Inbox" showAccount>
      {isLoading && messages.length === 0 ? (
        <Loading />
      ) : error && messages.length === 0 ? (
        <Text style={styles.message}>{error.message}</Text>
      ) : (
        <SectionList<IInboxMessage, InboxDateSection>
          sections={sections}
          keyExtractor={item => item.id}
          stickySectionHeadersEnabled={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            { paddingBottom: listBottomPadding },
          ]}
          renderSectionHeader={({ section }) => (
            <AssignmentsSectionHeader
              title={section.title}
              isToday={section.isToday}
              isTomorrow={section.isTomorrow}
            />
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          SectionSeparatorComponent={() => <View style={styles.sectionGap} />}
          renderItem={({ item }) => <InboxItem message={item} />}
          onScroll={() => {
            canLoadMore.current = true;
          }}
          scrollEventThrottle={16}
          onEndReached={loadNextMessages}
          onEndReachedThreshold={0.3}
          ListFooterComponent={
            isLoading && messages.length > 0 ? (
              <View style={styles.footer}>
                <Loading />
              </View>
            ) : undefined
          }
        />
      )}
      <View style={[styles.fab, { bottom: fabBottom }]}>
        <IconButton
          // disabled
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
    flexGrow: 1,
  },
  sectionGap: {
    height: spacing(2),
  },
  separator: {
    height: spacing(2),
  },
  footer: {
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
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
