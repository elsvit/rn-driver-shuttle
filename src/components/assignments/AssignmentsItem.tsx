import { Pressable, StyleSheet, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';

import { Button } from '~/components/ui/Button';
import { Text } from '~/components/ui/Text';
import { updateAssignmentStatus } from '~/store/assignments';
import { clearTrip, selectTrip, startTrip } from '~/store/trip';
import { Colors, spacing } from '~/styles';
import { EScreens } from '~/types/ENavigation';
import { EAssignmentStatus, type IAssignment } from '~/types/IAssignmet';
import {
  assignmentClockTime,
  assignmentStatusLabel,
  isAssignmentToday,
} from '~/utils/assignments';

type Props = {
  item: IAssignment;
};

const STATUS_COLOR: Record<EAssignmentStatus, string> = {
  [EAssignmentStatus.NotStarted]: Colors.grey500,
  [EAssignmentStatus.Selected]: Colors.violet600,
  [EAssignmentStatus.OnTheWay]: Colors.blue600,
  [EAssignmentStatus.ArrivedAtPickup]: Colors.orange600,
  [EAssignmentStatus.InProgress]: Colors.blue600,
  [EAssignmentStatus.Completed]: Colors.green600,
  [EAssignmentStatus.Cancelled]: Colors.red600,
};

const ACTIVE_TRIP_STATUSES = new Set<EAssignmentStatus>([
  EAssignmentStatus.OnTheWay,
  EAssignmentStatus.ArrivedAtPickup,
  EAssignmentStatus.InProgress,
]);

export const AssignmentsItem = ({ item }: Props) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const trip = useSelector(selectTrip);
  const showSelect = isAssignmentToday(item.start.time);
  const isSelected = item.status === EAssignmentStatus.Selected;
  const isCompleted = item.status === EAssignmentStatus.Completed;
  const statusColor = STATUS_COLOR[item.status];

  const openCompletedTrip = () => {
    router.push({
      pathname: EScreens.CompletedTrip,
      params: { id: item.id },
    });
  };

  const handleSelect = () => {
    if (isCompleted) {
      openCompletedTrip();
      return;
    }

    if (trip?.assignmentId === item.id && !isSelected) {
      router.navigate('/(tabs)/trip');
      return;
    }

    if (isSelected) {
      dispatch(
        updateAssignmentStatus({
          id: item.id,
          status: EAssignmentStatus.NotStarted,
        }),
      );

      if (trip?.assignmentId === item.id) {
        dispatch(clearTrip());
      }

      return;
    }

    if (ACTIVE_TRIP_STATUSES.has(item.status)) {
      dispatch(startTrip(item));
      router.navigate('/(tabs)/trip');
      return;
    }

    dispatch(
      updateAssignmentStatus({
        id: item.id,
        status: EAssignmentStatus.Selected,
      }),
    );
    dispatch(startTrip(item));
    router.navigate('/(tabs)/trip');
  };

  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text weight="bold" style={styles.client} numberOfLines={2}>
          {item.client}
        </Text>
        <Text variant="bodyMedium" style={styles.meta} numberOfLines={1}>
          {assignmentClockTime(item.start.time)} - {item.start.place}
        </Text>
        <Text variant="bodyMedium" style={styles.meta} numberOfLines={1}>
          {assignmentClockTime(item.end.time)} - {item.end.place}
        </Text>
        <Text variant="bodySmall" style={styles.bus}>
          {item.bus.plate} · {item.passengers} passengers
        </Text>
      </View>
      <View style={styles.right}>
        <Pressable
          disabled={!isCompleted}
          accessibilityRole={isCompleted ? 'button' : undefined}
          onPress={openCompletedTrip}
          style={[styles.status, { borderColor: statusColor }]}
        >
          <Text
            variant="bodySmall"
            weight="medium"
            style={{ color: statusColor }}
          >
            {assignmentStatusLabel(item.status)}
          </Text>
        </Pressable>
        {showSelect ? (
          <Button
            compact
            style={styles.select}
            contentStyle={styles.selectContent}
            labelStyle={styles.selectLabel}
            onPress={handleSelect}
          >
            {isSelected ? 'Selected' : 'Select'}
          </Button>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'stretch',
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.grey200,
    padding: spacing(3),
    gap: spacing(2),
  },
  left: {
    flex: 1,
  },
  right: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  client: {
    color: Colors.grey900,
  },
  status: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(1),
  },
  meta: {
    marginTop: spacing(1),
    color: Colors.grey700,
  },
  bus: {
    marginTop: spacing(1),
    color: Colors.grey500,
  },
  select: {
    alignSelf: 'flex-end',
    minWidth: 0,
    marginTop: spacing(2),
  },
  selectContent: {
    height: 28,
    paddingHorizontal: spacing(2),
  },
  selectLabel: {
    marginVertical: 0,
    fontSize: 12,
    lineHeight: 14,
  },
});
