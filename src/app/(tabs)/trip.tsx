import { ScrollView, StyleSheet } from 'react-native';

import { useSelector } from 'react-redux';

import { Screen } from '~/components/blocks/Screen';
import { TripDetails } from '~/components/trip';
import { Text } from '~/components/ui/Text';
import { useTabScreenListBottomPadding } from '~/hooks/useTabBarBottomInset';
import { selectAssignments } from '~/store/assignments';
import { Colors, spacing } from '~/styles';
import { getCurrentAssignment } from '~/utils/assignments';

export default function TripTab() {
  const listBottomPadding = useTabScreenListBottomPadding();
  const assignments = useSelector(selectAssignments);
  const trip = getCurrentAssignment(assignments);

  return (
    <Screen title="Trip" showAccount>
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
