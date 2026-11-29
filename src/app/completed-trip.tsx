import { ScrollView, StyleSheet, View } from 'react-native';

import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import { Screen } from '~/components/blocks/Screen';
import { TripDetails } from '~/components/trip';
import { Text } from '~/components/ui/Text';
import { selectAssignments } from '~/store/assignments';
import { Colors, spacing } from '~/styles';
import { tripFromAssignment } from '~/utils/trip';

export default function CompletedTripScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const assignmentId = Array.isArray(id) ? id[0] : id;
  const assignments = useSelector(selectAssignments);
  const assignment = assignments.find(item => item.id === assignmentId);
  const trip = assignment ? tripFromAssignment(assignment) : null;

  return (
    <Screen
      title={
        assignmentId ? `Completed Trip (${assignmentId})` : 'Completed Trip'
      }
      showBack
    >
      {trip ? (
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingBottom: insets.bottom + spacing(4) },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <TripDetails trip={trip} status={assignment?.status} readOnly />
        </ScrollView>
      ) : (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Trip not found.</Text>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing(4),
    paddingTop: spacing(2),
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing(4),
  },
  emptyText: {
    textAlign: 'center',
    color: Colors.grey500,
  },
});
