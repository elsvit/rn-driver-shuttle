import { useCallback, useMemo, useRef } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';

import { useFocusEffect } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';

import {
  AssignmentsItem,
  AssignmentsSectionHeader,
} from '~/components/assignments';
import { Screen } from '~/components/blocks/Screen';
import { Loading } from '~/components/ui/Loading';
import { Text } from '~/components/ui/Text';
import { useTabScreenListBottomPadding } from '~/hooks/useTabBarBottomInset';
import {
  fetchAssignments,
  selectAssignments,
  selectAssignmentsHasMore,
} from '~/store/assignments';
import { selectActionError, selectActionLoading } from '~/store/common';
import { Colors, spacing } from '~/styles';
import type { IAssignment } from '~/types/IAssignmet';
import {
  type AssignmentDateSection,
  groupAssignmentsByDate,
} from '~/utils/assignments';

export default function AssignmentsTab() {
  const dispatch = useDispatch();
  const listBottomPadding = useTabScreenListBottomPadding();
  const assignments = useSelector(selectAssignments);
  const hasMore = useSelector(selectAssignmentsHasMore);
  const isLoading = useSelector(selectActionLoading(fetchAssignments.type));
  const error = useSelector(selectActionError(fetchAssignments.type));
  const sections = useMemo(
    () => groupAssignmentsByDate(assignments),
    [assignments],
  );
  const canLoadMore = useRef(false);

  useFocusEffect(
    useCallback(() => {
      dispatch(fetchAssignments({ offset: 0 }));
    }, [dispatch]),
  );

  const loadNextAssignments = useCallback(() => {
    if (
      !canLoadMore.current ||
      isLoading ||
      !hasMore ||
      assignments.length === 0
    ) {
      return;
    }

    canLoadMore.current = false;
    dispatch(fetchAssignments({ offset: assignments.length }));
  }, [assignments.length, dispatch, hasMore, isLoading]);

  return (
    <Screen title="Assignments" showAccount>
      {isLoading && assignments.length === 0 ? (
        <Loading />
      ) : error && assignments.length === 0 ? (
        <Text style={styles.message}>{error.message}</Text>
      ) : (
        <SectionList<IAssignment, AssignmentDateSection>
          sections={sections}
          keyExtractor={item => item.id}
          stickySectionHeadersEnabled={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.listContent,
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
          renderItem={({ item }) => <AssignmentsItem item={item} />}
          onScroll={() => {
            canLoadMore.current = true;
          }}
          scrollEventThrottle={16}
          onEndReached={loadNextAssignments}
          onEndReachedThreshold={0.3}
          ListFooterComponent={
            isLoading && assignments.length > 0 ? (
              <View style={styles.footer}>
                <Loading />
              </View>
            ) : error && assignments.length > 0 ? (
              <Text style={styles.message}>{error.message}</Text>
            ) : undefined
          }
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  listContent: {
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
});
