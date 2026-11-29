import { DOWNLOAD_ASSIGNMENTS } from '~/constants/settings';
import driverAssignments from '~/data/driverAssignments.json';
import {
  EAssignmentStatus,
  EAssignmentStopStatus,
  type IAssignment,
  type IAssignmentStopHistory,
  type IDriver,
} from '~/types/IAssignmet';
import { isAssignmentFromToday } from '~/utils/assignments';

export type AssignmentsPage = {
  driver: IDriver;
  assignments: IAssignment[];
  hasMore: boolean;
};

type DownloadAssignmentsOptions = {
  offset: number;
  limit?: number;
};

const ASSIGNMENT_STATUSES = new Set<string>(Object.values(EAssignmentStatus));
const STOP_STATUSES = new Set<string>(Object.values(EAssignmentStopStatus));

const toAssignmentStatus = (status: string): EAssignmentStatus => {
  if (!ASSIGNMENT_STATUSES.has(status)) {
    throw new Error(`Unknown assignment status: ${status}`);
  }

  return status as EAssignmentStatus;
};

const toStopHistory = (entries: unknown): IAssignmentStopHistory[] => {
  if (!Array.isArray(entries)) {
    return [];
  }

  return entries.flatMap(entry => {
    if (!entry || typeof entry !== 'object') {
      return [];
    }

    const stopId = 'stopId' in entry ? entry.stopId : undefined;
    const status = 'status' in entry ? entry.status : undefined;

    if (typeof stopId !== 'string' || typeof status !== 'string') {
      return [];
    }

    if (!STOP_STATUSES.has(status)) {
      return [];
    }

    const arrivedAt =
      'arrivedAt' in entry && typeof entry.arrivedAt === 'string'
        ? entry.arrivedAt
        : undefined;
    const departedAt =
      'departedAt' in entry && typeof entry.departedAt === 'string'
        ? entry.departedAt
        : undefined;

    return [
      {
        stopId,
        status: status as EAssignmentStopStatus,
        ...(arrivedAt ? { arrivedAt } : {}),
        ...(departedAt ? { departedAt } : {}),
      },
    ];
  });
};

export const downloadDriverAssignments = async ({
  offset,
  limit = DOWNLOAD_ASSIGNMENTS,
}: DownloadAssignmentsOptions): Promise<AssignmentsPage> => {
  if (
    !driverAssignments.driver?.id ||
    !Array.isArray(driverAssignments.assignments)
  ) {
    throw new Error('Driver assignments file is invalid');
  }

  const assignments = driverAssignments.assignments
    .map(assignment => ({
      ...assignment,
      status: toAssignmentStatus(assignment.status),
      statusHistory: toStopHistory(assignment.statusHistory),
    }))
    .filter(assignment => isAssignmentFromToday(assignment.start.time))
    .sort((left, right) => left.start.time.localeCompare(right.start.time));
  const page = assignments.slice(offset, offset + limit);

  return {
    driver: driverAssignments.driver,
    assignments: page,
    hasMore: offset + page.length < assignments.length,
  };
};
