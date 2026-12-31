import { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";

export default function App() {
  const [session, setSession] = useState(() => JSON.parse(localStorage.getItem("session")));

  function login(data) {
    localStorage.setItem("session", JSON.stringify(data));
    setSession(data);
  }

  function logout() {
    localStorage.removeItem("session");
    setSession(null);
  }

  if (!session) return <Login onLogin={login} />;

  return <Dashboard session={session} onLogout={logout} />;
  
}