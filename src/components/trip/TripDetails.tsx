import { StyleSheet, View } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Button, ButtonColors } from '~/components/ui/Button';
import { Text } from '~/components/ui/Text';
import { Colors, spacing } from '~/styles';
import { EAssignmentStatus } from '~/types/IAssignmet';
import type { ITrip } from '~/types/ITrip';
import { assignmentClockTime, tripCardStatusLabel } from '~/utils/assignments';

import { TripStopItem } from './TripStopItem';

const STATUS_COLOR: Record<EAssignmentStatus, string> = {
  [EAssignmentStatus.NotStarted]: Colors.grey500,
  [EAssignmentStatus.Selected]: Colors.grey500,
  [EAssignmentStatus.OnTheWay]: Colors.blue600,
  [EAssignmentStatus.ArrivedAtPickup]: Colors.orange600,
  [EAssignmentStatus.InProgress]: Colors.blue600,
  [EAssignmentStatus.Completed]: Colors.green600,
  [EAssignmentStatus.Cancelled]: Colors.red600,
};

type Props = {
  trip: ITrip;
  status?: EAssignmentStatus;
  readOnly?: boolean;
  locked?: boolean;
  onLocked?: () => void;
  onCancel?: () => void;
  onStart?: () => void;
  onEndTrip?: () => void;
};

const InfoRow = ({
  icon,
  label,
}: {
  icon: 'clock-outline' | 'map-marker-outline' | 'account-group-outline';
  label: string;
}) => (
  <View style={styles.infoRow}>
    <MaterialCommunityIcons name={icon} size={16} color={Colors.grey600} />
    <Text variant="bodySmall" style={styles.infoText}>
      {label}
    </Text>
  </View>
);

export const TripDetails = ({
  trip,
  status = EAssignmentStatus.NotStarted,
  readOnly = false,
  locked = false,
  onLocked,
  onCancel,
  onStart,
  onEndTrip,
}: Props) => {
  const stops = trip.stops ?? [];
  const statusColor = STATUS_COLOR[status];
  const startLabel = trip.started ? 'Arrived' : 'Start';
  const arrived =
    trip.arrived ||
    status === EAssignmentStatus.ArrivedAtPickup ||
    status === EAssignmentStatus.InProgress ||
    status === EAssignmentStatus.Completed;

  return (
    <View style={styles.root}>
      <View style={styles.summary}>
        <View style={[styles.status, { borderColor: statusColor }]}>
          <Text
            variant="bodySmall"
            weight="medium"
            style={{ color: statusColor }}
          >
            {tripCardStatusLabel(status)}
          </Text>
        </View>
        <Text variant="titleMedium" weight="bold">
          {trip.client}
        </Text>
        <Text variant="bodySmall" style={styles.bus}>
          {trip.busPlate} · {trip.busSeats} seats
        </Text>
        <InfoRow
          icon="clock-outline"
          label={`${assignmentClockTime(trip.startTime)}  ${trip.startPlace}`}
        />
        <InfoRow
          icon="clock-outline"
          label={`${assignmentClockTime(trip.endTime)}  ${trip.endPlace}`}
        />
        <InfoRow icon="map-marker-outline" label={`${stops.length} stops`} />
        <InfoRow
          icon="account-group-outline"
          label={`${trip.passengers} passengers`}
        />
        {readOnly ? null : (
          <>
            <View style={styles.actionRow}>
              <View style={styles.actionButton}>
                <Button
                  isFullSize
                  bgColor={ButtonColors.Gray}
                  disabled={trip.donePressed}
                  onPress={onCancel}
                >
                  Cancel
                </Button>
              </View>
              <View style={styles.actionButton}>
                <Button
                  isFullSize
                  bgColor={ButtonColors.Green}
                  disabled={arrived}
                  onPress={onStart}
                >
                  {startLabel}
                </Button>
              </View>
            </View>
            <Button isFullSize onPress={onEndTrip}>
              End trip
            </Button>
          </>
        )}
      </View>
      <View>
        {stops.map((stop, index) => (
          <TripStopItem
            key={stop.id}
            stop={stop}
            index={index}
            isLast={index === stops.length - 1}
            readOnly={readOnly}
            actionsEnabled={trip.started}
            locked={locked}
            onLocked={onLocked}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    gap: spacing(3),
  },
  bus: {
    color: Colors.grey700,
    marginBottom: spacing(1),
  },
  status: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(1),
  },
  summary: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: spacing(3),
    borderWidth: 1,
    borderColor: Colors.grey200,
    gap: spacing(2),
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(2),
  },
  infoText: {
    flex: 1,
    color: Colors.grey800,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing(2),
    marginTop: spacing(2),
  },
  actionButton: {
    flex: 1,
  },
});
