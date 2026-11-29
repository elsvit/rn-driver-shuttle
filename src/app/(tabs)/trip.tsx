import { ScrollView, StyleSheet, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';

import { Screen } from '~/components/blocks/Screen';
import { TripDetails } from '~/components/trip';
import { Text } from '~/components/ui/Text';
import { useTabScreenListBottomPadding } from '~/hooks/useTabBarBottomInset';
import { selectAssignments, updateAssignmentStatus } from '~/store/assignments';
import {
  clearTrip,
  endTrip,
  markTripArrived,
  markTripStarted,
  selectTrip,
} from '~/store/trip';
import { Colors, spacing } from '~/styles';
import { EScreens } from '~/types/ENavigation';
import { EAssignmentStatus } from '~/types/IAssignmet';

export default function TripTab() {
  const dispatch = useDispatch();
  const router = useRouter();
  const listBottomPadding = useTabScreenListBottomPadding();
  const trip = useSelector(selectTrip);
  const assignments = useSelector(selectAssignments);
  const status =
    assignments.find(item => item.id === trip?.assignmentId)?.status ??
    EAssignmentStatus.NotStarted;
  const isCompleted = status === EAssignmentStatus.Completed;

  const openCompletedTrip = () => {
    if (!trip) {
      return;
    }

    router.push({
      pathname: EScreens.CompletedTrip,
      params: { id: trip.assignmentId },
    });
  };

  const handleCancel = () => {
    if (!trip) {
      return;
    }

    if (isCompleted || trip.donePressed) {
      return;
    }

    dispatch(
      updateAssignmentStatus({
        id: trip.assignmentId,
        status: EAssignmentStatus.NotStarted,
      }),
    );
    dispatch(clearTrip());
    router.navigate('/(tabs)/assignments');
  };

  const handleStart = () => {
    if (!trip) {
      return;
    }

    if (isCompleted) {
      openCompletedTrip();
      return;
    }

    if (!trip.started) {
      dispatch(markTripStarted());
      dispatch(
        updateAssignmentStatus({
          id: trip.assignmentId,
          status: EAssignmentStatus.OnTheWay,
        }),
      );
      return;
    }

    if (!trip.arrived && status === EAssignmentStatus.OnTheWay) {
      dispatch(markTripArrived());
      dispatch(
        updateAssignmentStatus({
          id: trip.assignmentId,
          status: EAssignmentStatus.ArrivedAtPickup,
        }),
      );
    }
  };

  const handleEndTrip = () => {
    if (!trip) {
      return;
    }

    if (!isCompleted) {
      dispatch(endTrip());
      dispatch(
        updateAssignmentStatus({
          id: trip.assignmentId,
          status: EAssignmentStatus.Completed,
        }),
      );
      dispatch(clearTrip());
    }

    openCompletedTrip();
  };

  return (
    <Screen title="Ongoing Trip" showAccount>
      {trip ? (
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingBottom: listBottomPadding },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <TripDetails
            trip={trip}
            status={status}
            locked={isCompleted}
            onLocked={openCompletedTrip}
            onCancel={handleCancel}
            onStart={handleStart}
            onEndTrip={handleEndTrip}
          />
        </ScrollView>
      ) : (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No trip selected yet.</Text>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing(4),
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
