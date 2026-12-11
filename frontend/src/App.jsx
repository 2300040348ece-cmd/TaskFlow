
import { useEffect, useState } from "react";
import axios from "axios";
import { Search, Plus, ListTodo, Clock, CheckCircle2, TrendingUp } from "lucide-react";

import Sidebar from "./components/Sidebar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      setError("");
      const response = await axios.get("https://taskflow-backend-uii6.onrender.com/api/tasks");
      setTasks(response.data);
    } catch (err) {
      setError("Unable to load tasks. Check your backend connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = (task) => {
    setTasks((prev) => [task, ...prev]);
    setShowForm(false);
  };

  const updateTask = (updatedTask) => {
    setTasks((prev) =>
      prev.map((task) =>
        task._id === updatedTask._id ? updatedTask : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task._id !== id));
  };

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description || "").toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="welcome-label">WORKSPACE / OVERVIEW</span>
            <h1>My Dashboard</h1>
            <p>Manage your work and stay productive.</p>
          </div>

          <div className="topbar-right">
            <span className="online-status">● System Online</span>
            <div className="top-avatar">M</div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span className="banner-tag">YOUR PRODUCTIVITY SPACE</span>
            <h2>Make today productive.</h2>
            <p>Organize your tasks, track progress, and achieve your goals.</p>
          </div>
          <TrendingUp size={75} strokeWidth={1.2} />
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple"><ListTodo /></div>
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange"><Clock /></div>
            <p>Pending</p>
            <h2>{pending}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue"><TrendingUp /></div>
            <p>In Progress</p>
            <h2>{inProgress}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon green"><CheckCircle2 /></div>
            <p>Completed</p>
            <h2>{completed}</h2>
          </div>
        </section>

        <section className="tasks-section" id="tasks">
          <div className="section-heading">
            <div>
              <h2>My Tasks</h2>
              <p>Manage and track your daily activities.</p>
            </div>

            <button
              className="add-task-button"
              onClick={() => setShowForm(!showForm)}
            >
              <Plus size={18} />
              {showForm ? "Close Form" : "New Task"}
            </button>
          </div>

          {showForm && (
            <TaskForm onTaskAdded={addTask} />
          )}

          <div className="task-toolbar">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="filter-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Tasks</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {error && <p className="error-message">{error}</p>}

          {loading ? (
            <p className="loading-message">Loading your tasks...</p>
          ) : (
            <TaskList
              tasks={filteredTasks}
              onTaskUpdated={updateTask}
              onTaskDeleted={deleteTask}
            />
          )}
        </section>

        <footer className="footer">
          TaskFlow © 2026 | Built with MERN Stack
        </footer>
      </main>
    </div>
  );
}

export default App;

