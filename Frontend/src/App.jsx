import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

const AuthHandler = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const url = new URL(window.location.href);
    const code = url.searchParams.get("code");

    if (code) {
      fetch(`http://localhost:9191/auth/google/callback?code=${code}`)
        .then((res) => res.json())
        .then((data) => {
          localStorage.setItem("token", data.tokens.access_token);
          navigate("/dashboard");
        });
    }
  }, []);

  return null;
};

const App = () => {
  return (
    <BrowserRouter>
      <AuthHandler />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
