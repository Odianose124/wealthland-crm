import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const stored = localStorage.getItem("admin");
    return stored ? JSON.parse(stored) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token");
  });

  const login = (adminData, jwtToken) => {
    localStorage.setItem(
      "admin",
      JSON.stringify(adminData)
    );

    localStorage.setItem(
      "token",
      jwtToken
    );

    setAdmin(adminData);
    setToken(jwtToken);
  };

  const logout = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("token");

    setAdmin(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        token,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}