import { useCallback, useMemo, useState } from "react";
import { AuthContext } from "./auth-context";

const TOKEN_KEY = "token";
const USER_NAME_KEY = "userName";

function readStoredValue(key) {
  try {
    return localStorage.getItem(key) || "";
  } catch {
    return "";
  }
}

function AuthProvider({ children }) {
  const [token, setToken] = useState(() => readStoredValue(TOKEN_KEY));
  const [userName, setUserName] = useState(() => readStoredValue(USER_NAME_KEY));

  const login = useCallback((newToken, name) => {
    const cleanName = (name || "").trim();

    try {
      localStorage.setItem(TOKEN_KEY, newToken);
      if (cleanName) {
        localStorage.setItem(USER_NAME_KEY, cleanName);
      } else {
        localStorage.removeItem(USER_NAME_KEY);
      }
    } catch {
      // The in-memory state below still signs the user in for this session.
    }

    setToken(newToken);
    setUserName(cleanName);
  }, []);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_NAME_KEY);
    } catch {
      // Clearing the in-memory state below still signs the user out.
    }

    setToken("");
    setUserName("");
  }, []);

  const value = useMemo(
    () => ({
      token,
      userName,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [token, userName, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
