import { createContext, useContext, useState, useCallback } from 'react';

/**
 * ============================================================
 * AUTH CONTEXT — FRONTEND SCAFFOLD ONLY
 * ============================================================
 * This holds client-side auth state (user, token, role) and exposes
 * login/logout/changePassword/switchRole functions.
 *
 * Every function below currently uses a mocked response so the UI
 * is fully clickable/demoable without a backend.
 *
 * BACKEND INTEGRATION (per openapi_property_management_portal.yaml):
 *   - login()          -> POST /auth/login          { email, password }
 *   - forgotPassword() -> POST /auth/forgot-password  (NOT YET IN SPEC — confirm with backend)
 *   - changePassword() -> PUT  /client/profile  or dedicated endpoint (NOT YET IN SPEC — confirm)
 *   - logout()         -> client-side token clear (+ optional POST /auth/logout if backend adds one)
 *   - switchRole()      -> FR-32 has no endpoint in current spec — confirm with backend team
 *
 * Replace the `mock*` calls in src/api/authApi.js with real fetch/axios
 * calls once endpoints are confirmed. Nothing in the components below
 * needs to change — they only talk to this context.
 * ============================================================
 */

const AuthContext = createContext(null);

const SESSION_KEY = 'pmp_session'; // sessionStorage only — cleared on tab close

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  });
  const [activeRole, setActiveRole] = useState(() => user?.activeRole || null);

  const persist = useCallback((nextUser) => {
    setUser(nextUser);
    if (nextUser) {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextUser));
      setActiveRole(nextUser.activeRole);
    } else {
      sessionStorage.removeItem(SESSION_KEY);
      setActiveRole(null);
    }
  }, []);

  const login = useCallback(async ({ email, password }) => {
    // TODO: replace with real POST /auth/login call.
    // Expected response shape (LoginResponse in OpenAPI spec):
    // { token, expires_in, user: { id, name, role } }
    const roles = mockResolveRoles(email);
    const nextUser = {
      id: 1,
      name: mockNameFromEmail(email),
      email,
      roles, // e.g. ['CLIENT'] or ['CLIENT', 'PROPERTY_MANAGER']
      activeRole: roles[0],
      token: 'mock-jwt-token',
    };
    persist(nextUser);
    return nextUser;
  }, [persist]);

  const logout = useCallback(() => {
    persist(null);
  }, [persist]);

  const changePassword = useCallback(async ({ currentPassword, newPassword }) => {
    // TODO: replace with real API call once backend confirms endpoint.
    if (!currentPassword) {
      throw new Error('Current password is required.');
    }
    return { success: true };
  }, []);

  const requestPasswordReset = useCallback(async ({ email }) => {
    // TODO: replace with real POST /auth/forgot-password call.
    return { success: true, email };
  }, []);

  const switchRole = useCallback((role) => {
    if (!user?.roles?.includes(role)) return;
    const nextUser = { ...user, activeRole: role };
    persist(nextUser);
  }, [user, persist]);

  const value = {
    user,
    activeRole,
    isAuthenticated: !!user,
    login,
    logout,
    changePassword,
    requestPasswordReset,
    switchRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

// ---- mock helpers (delete once backend is wired) ----
function mockResolveRoles(email) {
  if (email.includes('manager')) return ['PROPERTY_MANAGER', 'CLIENT'];
  return ['CLIENT'];
}
function mockNameFromEmail(email) {
  const namePart = email.split('@')[0].replace(/[._]/g, ' ');
  return namePart.replace(/\b\w/g, (c) => c.toUpperCase());
}
