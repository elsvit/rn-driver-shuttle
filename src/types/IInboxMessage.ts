export interface IInboxMessage {
  id: string;
  userId: string;
  userName: string;
  title: string;
  body: string;
  time: string;
  unread?: boolean;
  isUrgent?: boolean;
}
