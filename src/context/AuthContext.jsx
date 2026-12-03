import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage';
import { MOCK_VALID_PHONE, normalizePhone, validatePhone } from '../utils/validatePhone';

const STORAGE_KEY = 'codeeasy.auth.phone';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [phone, setPhone] = useState(() => readStorage(STORAGE_KEY));

  // Mock login: any well-formed +254 number passes validation,
  // but only MOCK_VALID_PHONE is "registered".
  const login = useCallback((input) => {
    const formatError = validatePhone(input);
    if (formatError) {
      return { ok: false, error: formatError };
    }

    const normalized = normalizePhone(input);
    if (normalized !== MOCK_VALID_PHONE) {
      return { ok: false, error: `This number isn't registered. Try ${MOCK_VALID_PHONE}.` };
    }

    writeStorage(STORAGE_KEY, normalized);
    setPhone(normalized);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    writeStorage(STORAGE_KEY, null);
    setPhone(null);
  }, []);

  const value = useMemo(
    () => ({ phone, isAuthenticated: Boolean(phone), login, logout }),
    [phone, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside <AuthProvider>.');
  }
  return context;
}
