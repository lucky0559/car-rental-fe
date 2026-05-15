import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from '@/stores/authStore';

const mockLogin = {
  accessToken: 'access-token',
  refreshToken: 'refresh-token',
  user: { id: '1', email: 'test@test.com', firstName: 'Test', lastName: 'User', role: 'customer' as const },
};

describe('authStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useAuthStore.setState({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      _hydrated: false,
    });
  });

  it('login sets user, tokens, and isAuthenticated', () => {
    useAuthStore.getState().login(mockLogin);
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(true);
    expect(state.user).toEqual(mockLogin.user);
    expect(state.accessToken).toBe('access-token');
    expect(state.refreshToken).toBe('refresh-token');
  });

  it('logout clears all auth state', () => {
    useAuthStore.getState().login(mockLogin);
    useAuthStore.getState().logout();
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
    expect(state.refreshToken).toBeNull();
  });
});
