import { useNavigate } from "react-router-dom";
import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

const AuthContext = createContext(null);
const readUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const AuthProvider = ({ children }) => {
  const BASE_URL = import.meta.env.VITE_API_URL;
  const [user, setUser] = useState(readUser);
  const navigate = useNavigate();
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    }
  }, [user]);

  const login = async (email, password) => {
    try {
      if (!email || !password) {
        throw new Error("All fields are required");
      } else {
        const res = await fetch(`${BASE_URL}/api/users/login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
          credentials: "include",
        });
        if (!res.ok) {
          console.log("Invalid email or password");
          return false;
        } else {
          const userData = await res.json();
          setUser(userData.user);
          return true;
        }
      }
    } catch (error) {
      console.log("Login error:", error);
      return false;
    }
  };

  const register = async ({ name, email, password }) => {
    try {
      if (!name || !email || !password) {
        throw new Error("All fields are required");
      } else {
        const res = await fetch(`${BASE_URL}/api/users/register`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, password }),
        });
        if (!res.ok) {
          toast.error("Registration failed");
        } else {
          const userData = await res.json();
          navigate("/login");
          return true;
        }
      }
    } catch (error) {
      toast.error("An error occurred during registration");
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: Boolean(user), login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};
