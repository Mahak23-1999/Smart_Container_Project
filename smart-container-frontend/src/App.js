import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Onboarding from "./pages/Onboarding";
import Welcome from "./pages/Welcome";
import Analytics from "./pages/Analytics";

<Route path="/analytics" element={<Analytics />} />

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const isLoggedIn = !!user;
  const isOnboarded = !!user?.domain;

  return (
    <Router>
      <Routes>

        {/* HOME */}
        <Route path="/" element={<Welcome />} />

        {/* LOGIN */}
        <Route
          path="/login"
          element={
            isLoggedIn ? (
              isOnboarded ? (
                <Navigate to="/dashboard" />
              ) : (
                <Navigate to="/onboarding" />
              )
            ) : (
              <Login setUser={setUser} />
            )
          }
        />

        {/* SIGNUP */}
        <Route path="/signup" element={<Signup />} />

        {/* ONBOARDING */}
        <Route
          path="/onboarding"
          element={
            isLoggedIn ? (
              isOnboarded ? (
                <Navigate to="/dashboard" />
              ) : (
                <Onboarding setUser={setUser} />
              )
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            isLoggedIn ? (
              isOnboarded ? (
                <Dashboard user={user} setUser={setUser} />
              ) : (
                <Navigate to="/onboarding" />
              )
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </Router>
  );
}