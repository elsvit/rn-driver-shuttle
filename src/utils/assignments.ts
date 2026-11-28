import { EAssignmentStatus, type IAssignment } from '~/types/IAssignmet';

export type AssignmentDateSection = {
  title: string;
  date: string;
  data: IAssignment[];
};

const STATUS_LABEL: Record<EAssignmentStatus, string> = {
  [EAssignmentStatus.NotStarted]: 'Not started',
  [EAssignmentStatus.InProgress]: 'In progress',
  [EAssignmentStatus.Completed]: 'Completed',
  [EAssignmentStatus.Cancelled]: 'Cancelled',
};

export const assignmentStatusLabel = (status: EAssignmentStatus) =>
  STATUS_LABEL[status];

export const assignmentClockTime = (isoTime: string) => isoTime.slice(11, 16);

export const groupAssignmentsByDate = (
  assignments: IAssignment[],
): AssignmentDateSection[] => {
  const groups = new Map<string, IAssignment[]>();

  [...assignments]
    .sort((left, right) => left.start.time.localeCompare(right.start.time))
    .forEach(assignment => {
      const date = assignment.start.time.slice(0, 10);
      const items = groups.get(date) ?? [];
      items.push(assignment);
      groups.set(date, items);
    });

  return [...groups.entries()].map(([date, data]) => ({
    title: formatDateTitle(date),
    date,
    data,
  }));
};

export const getCurrentAssignment = (assignments: IAssignment[]) =>
  assignments.find(
    assignment => assignment.status === EAssignmentStatus.InProgress,
  ) ??
  assignments.find(
    assignment => assignment.status === EAssignmentStatus.NotStarted,
  ) ??
  assignments[0] ??
  null;

const formatDateTitle = (isoDate: string) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};
