import React, { useState, useEffect } from "react";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { auth, provider, authReady } from "./firebase";
import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Home from "./components/Home";
import { Logo } from "./components/Icons";

const getInitialTheme = () => {
  try {
    return localStorage.getItem("theme") === "dark";
  } catch {
    return false;
  }
};

const Splash = () => (
  <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }} role="status" aria-live="polite">
    <span className="fm-bob" style={{ display: "inline-flex" }}><Logo size={48} /></span>
    <span className="fm-mono" style={{ fontSize: 14 }}>ENTERING MONK MODE…</span>
  </div>
);

const App = () => {
  const [darkMode, setDarkMode] = useState(getInitialTheme);
  const [user, setUser] = useState(null);
  // Firebase restores a saved session asynchronously on page load. Until it
  // answers we don't know if the user is signed in, so routes wait for it
  // instead of bouncing a signed-in user back to the landing page.
  const [authLoading, setAuthLoading] = useState(true);
  const [loggingIn, setLoggingIn] = useState(false);
  const [videoId, setVideoId] = useState(null);

  useEffect(() => {
    let unsubscribe = () => {};
    authReady.finally(() => {
      unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        setAuthLoading(false);
      });
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
  }, [darkMode]);

  // 🔐 Login — once Firebase reports the user, the "/" route redirects to /dashboard.
  const handleLogin = async () => {
    setLoggingIn(true);
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error(error);
    } finally {
      setLoggingIn(false);
    }
  };

  // 🚪 Logout — the only way back to the landing page for a signed-in user.
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setVideoId(null);
    } catch (error) {
      console.error(error);
    }
  };

  if (authLoading) return <Splash />;

  return (
    <Routes>
      <Route
        path="/"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Home darkMode={darkMode} setDarkMode={setDarkMode} handleLogin={handleLogin} loggingIn={loggingIn} />
          )
        }
      />
      <Route
        path="/dashboard"
        element={
          user ? (
            <Dashboard
              videoId={videoId}
              setVideoId={setVideoId}
              user={user}
              darkMode={darkMode}
              setDarkMode={setDarkMode}
              handleLogout={handleLogout}
            />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} replace />} />
    </Routes>
  );
};

export default App;
