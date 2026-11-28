import { ScrollView, StyleSheet } from 'react-native';

import { Screen } from '~/components/blocks/Screen';
import { TripDetails } from '~/components/trip';
import { Text } from '~/components/ui/Text';
import { driverAssignments } from '~/data/driverAssignments';
import { useTabScreenListBottomPadding } from '~/hooks/useTabBarBottomInset';
import { Colors, spacing } from '~/styles';
import { getCurrentAssignment } from '~/utils/assignments';

export default function TripTab() {
  const listBottomPadding = useTabScreenListBottomPadding();
  const trip = getCurrentAssignment(driverAssignments.assignments);

  return (
    <Screen title="Trip">
      {trip ? (
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingBottom: listBottomPadding },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <TripDetails trip={trip} />
        </ScrollView>
      ) : (
        <Text style={styles.empty}>No current trip.</Text>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing(4),
  },
  empty: {
    paddingHorizontal: spacing(4),
    color: Colors.grey500,
  },
});
