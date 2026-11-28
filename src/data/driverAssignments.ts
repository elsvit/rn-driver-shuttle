import { EAssignmentStatus, type IDriverAssignments } from '~/types/IAssignmet';

export const driverAssignments: IDriverAssignments = {
  driver: {
    id: 'drv-014',
    name: 'Test Driver',
    email: 'driver@example.com',
    avatarUrl: 'https://via.placeholder.com/150',
  },
  assignments: [
    {
      id: 'asg-1042',
      driverId: 'drv-014',
      type: 'shuttle',
      client: 'Northfield Manufacturing',
      bus: {
        plate: 'ABC-123',
        seats: 49,
      },
      start: {
        time: '2026-12-02T05:20:00+01:00',
        place: 'Central Bus Station, Bay 4',
        stopId: 'cb-001',
      },
      end: {
        time: '2026-12-02T06:10:00+01:00',
        place: 'Northfield Plant, Gate 2',
        stopId: 'np-001',
      },
      passengers: 42,
      itinerary: [
        { time: '05:20', stop: 'Central Bus Station', stopId: 'cb-001' },
        { time: '05:35', stop: 'Market Square', stopId: 'ms-001' },
        { time: '06:10', stop: 'Northfield Plant', stopId: 'np-001' },
      ],
      status: EAssignmentStatus.NotStarted,
      statusHistory: [],
      changeNotice: null,
      updatedAt: '2026-12-01T18:00:00+01:00',
    },
    {
      id: 'asg-1048',
      driverId: 'drv-014',
      type: 'shuttle',
      client: 'Harbor Logistics',
      bus: {
        plate: 'KLM-440',
        seats: 32,
      },
      start: {
        time: '2026-12-03T14:00:00+01:00',
        place: 'Riverside Depot',
        stopId: 'rd-001',
      },
      end: {
        time: '2026-12-03T15:05:00+01:00',
        place: 'Harbor Terminal',
        stopId: 'ht-001',
      },
      passengers: 18,
      itinerary: [
        { time: '14:00', stop: 'Riverside Depot', stopId: 'rd-001' },
        { time: '14:25', stop: 'City Library', stopId: 'cl-001' },
        { time: '15:05', stop: 'Harbor Terminal', stopId: 'ht-001' },
      ],
      status: EAssignmentStatus.NotStarted,
      statusHistory: [],
      changeNotice: null,
      updatedAt: '2026-12-01T18:00:00+01:00',
    },
  ],
};
