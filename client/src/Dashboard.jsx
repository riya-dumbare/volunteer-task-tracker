import { useEffect, useState } from "react";
import { api } from "./api";

const empty = { title: "", description: "", assignedTo: "", dueDate: "" };

export default function Dashboard({ session, onLogout }) {
  const { token, user } = session;
  const isCoordinator = user.role === "coordinator";
  const [tasks, setTasks] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [form, setForm] = useState(empty);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  async function run(action) {
    setError("");
    try {
      await action();
    } catch (err) {
      setError(err.message);
    }
  }

  const load = async () => setTasks(await api("/tasks", { token }));

  useEffect(() => {
    run(async () => {
      await load();
      if (isCoordinator) setVolunteers(await api("/tasks/volunteers", { token }));
    });
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function create(e) {
    e.preventDefault();
    run(async () => {
      await api("/tasks", { method: "POST", body: form, token });
      setForm(empty);
      await load();
    });
  }

  function setStatus(id, status) {
    run(async () => {
      await api(`/tasks/${id}/status`, { method: "PATCH", body: { status }, token });
      await load();
    });
  }

  const shown = tasks.filter((t) => filter === "all" || t.status === filter);

  return (
    <main>
      <h1>Welcome, {user.name}</h1>
      <button onClick={onLogout}>Log out</button>
      {error && <p role="alert">{error}</p>}

      {isCoordinator && (
        <form onSubmit={create}>
          <h2>New task</h2>
          <input name="title" placeholder="Title" value={form.title} onChange={change} required />
          <textarea name="description" placeholder="Description" value={form.description} onChange={change} />
          <select name="assignedTo" value={form.assignedTo} onChange={change} required>
            <option value="">Choose volunteer</option>
            {volunteers.map((v) => <option key={v._id} value={v._id}>{v.name}</option>)}
          </select>
          <input name="dueDate" type="date" min={today} value={form.dueDate} onChange={change} required />
          <button>Create task</button>
        </form>
      )}

      <h2>Tasks</h2>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="todo">To do</option>
        <option value="in-progress">In progress</option>
        <option value="done">Done</option>
      </select>
      {shown.length === 0 && <p>No tasks.</p>}
      {shown.map((t) => (
        <article key={t._id}>
          <h3>{t.title}</h3>
          <p>{t.description}</p>
          <p>
            {t.assignedTo?.name} · due {t.dueDate.slice(0, 10)}
            {t.status !== "done" && t.dueDate.slice(0, 10) < today && <strong> · Overdue</strong>}
          </p>
          <select value={t.status} onChange={(e) => setStatus(t._id, e.target.value)}>
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </article>
      ))}
    </main>
  );
}