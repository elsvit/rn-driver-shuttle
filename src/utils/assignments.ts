import { EAssignmentStatus, type IAssignment } from '~/types/IAssignmet';

export type AssignmentDateSection = {
  title: string;
  date: string;
  isToday: boolean;
  isTomorrow: boolean;
  data: IAssignment[];
};

const STATUS_LABEL: Record<EAssignmentStatus, string> = {
  [EAssignmentStatus.NotStarted]: 'Not started',
  [EAssignmentStatus.Selected]: 'Selected',
  [EAssignmentStatus.OnTheWay]: 'On the way',
  [EAssignmentStatus.ArrivedAtPickup]: 'Arrived at pickup',
  [EAssignmentStatus.InProgress]: 'In progress',
  [EAssignmentStatus.Completed]: 'Completed',
  [EAssignmentStatus.Cancelled]: 'Cancelled',
};

export const assignmentStatusLabel = (status: EAssignmentStatus) =>
  STATUS_LABEL[status];

export const tripCardStatusLabel = (status: EAssignmentStatus) => {
  if (
    status === EAssignmentStatus.NotStarted ||
    status === EAssignmentStatus.Selected
  ) {
    return 'Not started';
  }

  return assignmentStatusLabel(status);
};

export const assignmentClockTime = (isoTime?: string) =>
  isoTime ? isoTime.slice(11, 16) : '';

export const groupAssignmentsByDate = (
  assignments: IAssignment[],
): AssignmentDateSection[] => {
  const groups = new Map<string, IAssignment[]>();

  const today = dateKey();

  [...assignments]
    .sort((left, right) => left.start.time.localeCompare(right.start.time))
    .forEach(assignment => {
      const date = assignment.start.time.slice(0, 10);

      if (date < today) {
        return;
      }

      const items = groups.get(date) ?? [];
      items.push(assignment);
      groups.set(date, items);
    });

  const tomorrow = dateKey(1);

  return [...groups.entries()].map(([date, data]) => ({
    title: formatDateTitle(date),
    date,
    isToday: date === today,
    isTomorrow: date === tomorrow,
    data,
  }));
};

export const getCurrentAssignment = (assignments: IAssignment[]) =>
  assignments.find(assignment =>
    [
      EAssignmentStatus.OnTheWay,
      EAssignmentStatus.ArrivedAtPickup,
      EAssignmentStatus.InProgress,
    ].includes(assignment.status),
  ) ??
  assignments.find(
    assignment => assignment.status === EAssignmentStatus.NotStarted,
  ) ??
  assignments[0] ??
  null;

export const isAssignmentToday = (isoTime: string) =>
  isoTime.slice(0, 10) === dateKey();

export const isAssignmentFromToday = (isoTime: string) =>
  isoTime.slice(0, 10) >= dateKey();

export const dateKey = (offsetDays = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${date.getFullYear()}-${month}-${day}`;
};

export const formatDateTitle = (isoDate: string) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};
