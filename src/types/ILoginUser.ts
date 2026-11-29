export interface ILoginUser {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  password: string;
}

export interface ISessionUser {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
}
