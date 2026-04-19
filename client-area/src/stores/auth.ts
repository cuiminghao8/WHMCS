import { defineStore } from 'pinia';
import { authApi, type CurrentUser } from '../api/auth';
import { ApiError } from '../api/client';

interface State {
  user: CurrentUser | null;
  loading: boolean;
  hydrated: boolean;
}

export const useAuthStore = defineStore('auth', {
  state: (): State => ({ user: null, loading: true, hydrated: false }),
  getters: {
    isAuthenticated: (s) => s.user !== null,
  },
  actions: {
    async hydrate() {
      if (this.hydrated) return;
      this.loading = true;
      try {
        this.user = await authApi.me();
      } catch (err) {
        if (!(err instanceof ApiError) || err.status !== 401) throw err;
        this.user = null;
      } finally {
        this.loading = false;
        this.hydrated = true;
      }
    },
    async login(email: string, password: string) {
      await authApi.login(email, password);
      this.user = await authApi.me();
    },
    async logout() {
      await authApi.logout();
      this.user = null;
    },
  },
});
