import {
  EAssignmentStatus,
  EAssignmentStopStatus,
  type IAssignment,
  type IAssignmentStopHistory,
} from '~/types/IAssignmet';
import { ETripStopStatus, type ITrip, type ITripStop } from '~/types/ITrip';

const splitPassengers = (total: number, count: number) => {
  if (count === 0) {
    return [];
  }

  const base = Math.floor(total / count);
  let remainder = total % count;

  return Array.from({ length: count }, () => {
    const passengers = base + (remainder > 0 ? 1 : 0);
    remainder -= 1;

    return passengers;
  });
};

const stopStatusFromHistory = (status: EAssignmentStopStatus | undefined) => {
  if (status === EAssignmentStopStatus.Skipped) {
    return ETripStopStatus.Skipped;
  }

  if (status === EAssignmentStopStatus.Done) {
    return ETripStopStatus.Done;
  }

  return ETripStopStatus.Pending;
};

export const tripFromAssignment = (assignment: IAssignment): ITrip => {
  const counts = splitPassengers(
    assignment.passengers,
    assignment.itinerary.length,
  );
  const history = new Map(
    assignment.statusHistory.map(item => [item.stopId, item.status]),
  );

  const started =
    assignment.status === EAssignmentStatus.OnTheWay ||
    assignment.status === EAssignmentStatus.ArrivedAtPickup ||
    assignment.status === EAssignmentStatus.InProgress;

  return {
    assignmentId: assignment.id,
    started,
    arrived:
      assignment.status === EAssignmentStatus.ArrivedAtPickup ||
      assignment.status === EAssignmentStatus.InProgress,
    donePressed: assignment.statusHistory.some(
      item => item.status === EAssignmentStopStatus.Done,
    ),
    client: assignment.client,
    busPlate: assignment.bus.plate,
    busSeats: assignment.bus.seats,
    passengers: assignment.passengers,
    startTime: assignment.start.time,
    startPlace: assignment.start.place,
    endTime: assignment.end.time,
    endPlace: assignment.end.place,
    stops: assignment.itinerary.map((stop, index) => ({
      id: `${assignment.id}-${index}-${stop.stopId}`,
      stopId: stop.stopId,
      name: stop.stop,
      time: stop.time,
      passengers: counts[index] ?? 0,
      status: stopStatusFromHistory(history.get(stop.stopId)),
    })),
  };
};

const historyStatus = (status: ITripStop['status']) => {
  if (status === ETripStopStatus.Skipped) {
    return EAssignmentStopStatus.Skipped;
  }

  if (status === ETripStopStatus.Done || status === ETripStopStatus.DoneOpen) {
    return EAssignmentStopStatus.Done;
  }

  return EAssignmentStopStatus.NotCompleted;
};

export const stopHistoryFromTrip = (trip: ITrip): IAssignmentStopHistory[] =>
  trip.stops.map(stop => ({
    stopId: stop.stopId,
    status: historyStatus(stop.status),
  }));
