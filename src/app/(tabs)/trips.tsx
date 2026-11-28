import { useMemo } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';

import { Screen } from '~/components/blocks/Screen';
import { TripsItem, TripsSectionHeader } from '~/components/trips';
import { driverAssignments } from '~/data/driverAssignments';
import { useTabScreenListBottomPadding } from '~/hooks/useTabBarBottomInset';
import { spacing } from '~/styles';
import type { IAssignment } from '~/types/IAssignmet';
import {
  type AssignmentDateSection,
  groupAssignmentsByDate,
} from '~/utils/assignments';

export default function TripsTab() {
  const listBottomPadding = useTabScreenListBottomPadding();
  const sections = useMemo(
    () => groupAssignmentsByDate(driverAssignments.assignments),
    [],
  );

  return (
    <Screen title="Trips">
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
          <TripsSectionHeader title={section.title} />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        SectionSeparatorComponent={() => <View style={styles.sectionGap} />}
        renderItem={({ item }) => <TripsItem item={item} />}
      />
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
});
