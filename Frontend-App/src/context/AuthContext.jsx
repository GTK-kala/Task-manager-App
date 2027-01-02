import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const BASE_URL = import.meta.env.VITE_API_URL;

  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const navigate = useNavigate();

  // Verify existing session when application starts
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/users/me`, {
          method: "GET",
          credentials: "include",
        });

        if (!res.ok) {
          setUser(null);
          localStorage.removeItem("user");
          return;
        }

        const userData = await res.json();

        setUser(userData.user);
        localStorage.setItem("user", JSON.stringify(userData.user));
      } catch (error) {
        console.error("Authentication check failed:", error);
        setUser(null);
        localStorage.removeItem("user");
      } finally {
        setIsAuthLoading(false);
      }
    };

    checkAuth();
  }, [BASE_URL]);

  // Login
  const login = async (email, password) => {
    try {
      if (!email || !password) {
        throw new Error("All fields are required");
      }

      const res = await fetch(`${BASE_URL}/api/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      if (!res.ok) {
        console.error("Invalid email or password");
        return false;
      }

      const userData = await res.json();

      setUser(userData.user);
      localStorage.setItem("user", JSON.stringify(userData.user));

      return true;
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.message || "Login failed");
      return false;
    }
  };

  // Register
  const register = async ({ name, email, password }) => {
    try {
      if (!name || !email || !password) {
        throw new Error("All fields are required");
      }

      const res = await fetch(`${BASE_URL}/api/users/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      if (!res.ok) {
        toast.error("Registration failed");
        return false;
      }

      navigate("/login");
      return true;
    } catch (error) {
      console.error("Registration error:", error);
      toast.error(error.message || "Registration failed");
      return false;
    }
  };

  // Update user information
  const updateUser = (updatedData) => {
    setUser((prevUser) => {
      if (!prevUser) return prevUser;

      const updatedUser = {
        ...prevUser,
        ...updatedData,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      return updatedUser;
    });
  };

  // Logout
  const logout = async () => {
    try {
      await fetch(`${BASE_URL}/api/users/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isAuthLoading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }

  return ctx;
};
