import driverAssignments from '~/data/driverAssignments.json';
import { EAssignmentStatus, type IDriverAssignments } from '~/types/IAssignmet';

const ASSIGNMENT_STATUSES = new Set<string>(Object.values(EAssignmentStatus));

const toAssignmentStatus = (status: string): EAssignmentStatus => {
  if (!ASSIGNMENT_STATUSES.has(status)) {
    throw new Error(`Unknown assignment status: ${status}`);
  }

  return status as EAssignmentStatus;
};

export const downloadDriverAssignments =
  async (): Promise<IDriverAssignments> => {
    if (
      !driverAssignments.driver?.id ||
      !Array.isArray(driverAssignments.assignments)
    ) {
      throw new Error('Driver assignments file is invalid');
    }

    return {
      driver: driverAssignments.driver,
      assignments: driverAssignments.assignments.map(assignment => ({
        ...assignment,
        status: toAssignmentStatus(assignment.status),
        statusHistory: assignment.statusHistory.map(toAssignmentStatus),
      })),
    };
  };
