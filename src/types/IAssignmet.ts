export enum EAssignmentStatus {
  NotStarted = 'not_started',
  Selected = 'selected',
  OnTheWay = 'on_the_way',
  ArrivedAtPickup = 'arrived_at_pickup',
  InProgress = 'in_progress',
  Completed = 'completed',
  Cancelled = 'cancelled',
}

export interface IDriver {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  avatarUrl: string;
}

export interface IAssignmentBus {
  plate: string;
  seats: number;
}

export interface IAssignmentEndpoint {
  time: string; // ISO 8601
  place: string;
  stopId: string;
}

export interface IAssignmentItineraryStop {
  time: string; // HH:mm
  stop: string;
  stopId: string;
}

export enum EAssignmentStopStatus {
  Done = 'done',
  Skipped = 'skipped',
  NotCompleted = 'not_completed',
}

export interface IAssignmentStopHistory {
  stopId: string;
  status: EAssignmentStopStatus;
  arrivedAt?: string;
  departedAt?: string;
}

export interface IAssignment {
  id: string;
  driverId: string;
  type: string;
  client: string;
  bus: IAssignmentBus;
  start: IAssignmentEndpoint;
  end: IAssignmentEndpoint;
  passengers: number;
  itinerary: IAssignmentItineraryStop[];
  status: EAssignmentStatus;
  statusHistory: IAssignmentStopHistory[];
  changeNotice: string | null;
  updatedAt: string; // ISO 8601
}

export interface IDriverAssignments {
  driver: IDriver;
  assignments: IAssignment[];
}
