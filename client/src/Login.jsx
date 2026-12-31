
import { useState } from "react";
import { api } from "./api";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState("");

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");

    try {
      const path = isSignup ? "/auth/register" : "/auth/login";
      onLogin(await api(path, { method: "POST", body: form }));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={submit}>
      <h1>Volunteer Task Tracker</h1>

      {isSignup && (
        <input
          name="name"
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={change}
          required
        />
      )}

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={change}
        required
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={change}
        required
      />

      <button>{isSignup ? "Sign up" : "Log in"}</button>

      <button
        type="button"
        onClick={() => {
          setIsSignup(!isSignup);
          setError("");
        }}
      >
        {isSignup ? "I already have an account" : "Create a volunteer account"}
      </button>

      {error && <p role="alert">{error}</p>}
    </form>
  );
}
