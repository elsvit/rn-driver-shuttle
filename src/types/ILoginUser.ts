export interface ILoginUser {
  email?: string;
  phone?: string;
  password: string;
}

export interface ISessionUser {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
}
