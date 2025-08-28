// src/components/Layout.jsx
import { useState, useEffect } from "react";
import { Header } from "./Header";
import { Toaster } from "@/components/ui/sonner";

export function Layout({ children, onSearch }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // Load user + token from localStorage on component mount
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");

    if (savedUser && savedToken) {
      try {
        const parsedUser = JSON.parse(savedUser);

        // Only accept if it's a real object (backend response)
        if (parsedUser && typeof parsedUser === "object") {
          setUser(parsedUser);
          setToken(savedToken);
        } else {
          // Bad data — clear storage
          localStorage.removeItem("user");
          localStorage.removeItem("token");
        }
      } catch (error) {
        console.error("Corrupted user data in localStorage:", error);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
    }
  }, []);

  // Save user + token from backend after login
  const handleLogin = (userData, userToken) => {
    if (!userData || !userToken) return; // don’t save if backend didn’t send both

    setUser(userData);
    setToken(userToken);
    localStorage.setItem("token", userToken);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // Logout clears everything
  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onSearch={onSearch}
      />
      <Toaster />
      {children}
    </div>
  );
}
