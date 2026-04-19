import { http } from './client';

export interface CurrentUser {
  userid: number;
  email: string;
  firstname: string;
  lastname: string;
}

export const authApi = {
  login: (email: string, password: string) =>
    http.post('/auth/login', { email, password }).then(() => undefined),
  logout: () => http.post('/auth/logout').then(() => undefined),
  me: () => http.get<CurrentUser>('/auth/me').then((r) => r.data),
};
