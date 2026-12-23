import { useRef, useState } from "react";
import AuthContext from "./AuthContext";

function AuthProvider({ children }) {
  const [loggedUser, setLoggedUser] = useState(() => {
    const savedUser = localStorage.getItem("userData");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const refreshPromiseRef = useRef(null);

  function loginUser(user) {
    localStorage.setItem("userData", JSON.stringify(user));
    setLoggedUser(user);
  }

  function logoutUser() {
    localStorage.removeItem("userData");
    setLoggedUser(null);
  }

  async function refreshAccessToken() {
    if (refreshPromiseRef.current) {
      return refreshPromiseRef.current;
    }

    if (!loggedUser) {
      throw new Error("Cannot refresh access token: user is not logged in.");
    }

    refreshPromiseRef.current = fetch(
      `https://localhost:7096/api/auth/refresh/${loggedUser?.id}`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      },
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Refresh failed");
        }
        return res.json();
      })
      .then((data) => {
        if (data.accessToken) {
          localStorage.setItem("accessToken", data.accessToken);
        }
      })
      .catch((err) => {
        logoutUser();
        throw err;
      })
      .finally(() => {
        refreshPromiseRef.current = null;
      });

    return refreshPromiseRef.current;
  }

  async function authFetch(url, options = {}, _retry = false) {
    const accessToken = localStorage.getItem("accessToken");

    const res = await fetch(url, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
    });

    if (res.status === 401 && !_retry) {
      const newToken = await refreshAccessToken();
      return authFetch(
        url,
        {
          ...options,
          headers: {
            ...(options.headers || {}),
            ...(newToken ? { Authorization: `Bearer ${newToken}` } : {}),
          },
        },
        true,
      );
    }

    return res;
  }

  return (
    <AuthContext.Provider
      value={{
        loggedUser,
        loginUser,
        logoutUser,
        authFetch,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
