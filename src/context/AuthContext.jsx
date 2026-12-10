/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem('authToken'));
  const [userAccess, setUserAccess] = useState(() => sessionStorage.getItem('userAccess'));
  const [fullName, setFullName] = useState(() => sessionStorage.getItem('fullName'));

  function login(authToken, role, name) {
    sessionStorage.setItem('authToken', authToken);
    sessionStorage.setItem('userAccess', role);
    sessionStorage.setItem('fullName', name);
    setToken(authToken);
    setUserAccess(role);
    setFullName(name);
  }

  function logout() {
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('userAccess');
    sessionStorage.removeItem('fullName');
    setToken(null);
    setUserAccess(null);
    setFullName(null);
  }

  const value = {
    token,
    userAccess,
    fullName,
    isLoggedIn: Boolean(token),
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
