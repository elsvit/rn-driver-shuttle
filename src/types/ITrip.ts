export enum ETripStopStatus {
  Pending = 'pending',
  Done = 'done',
  DoneOpen = 'done_open',
  Skipped = 'skipped',
}

export interface ITripStop {
  id: string;
  stopId: string;
  name: string;
  time: string;
  passengers: number;
  status: ETripStopStatus;
  arrivedAt: string | null;
  departedAt: string | null;
}

export interface ITrip {
  assignmentId: string;
  started: boolean;
  arrived: boolean;
  donePressed: boolean;
  client: string;
  busPlate: string;
  busSeats: number;
  passengers: number;
  startTime: string;
  startPlace: string;
  endTime: string;
  endPlace: string;
  stops: ITripStop[];
}
