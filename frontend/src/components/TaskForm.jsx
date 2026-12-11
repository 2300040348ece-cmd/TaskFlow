
import { useState } from "react";
import axios from "axios";
import { Plus } from "lucide-react";

function TaskForm({ onTaskAdded }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "https://taskflow-backend-uii6.onrender.com/api/tasks",
        form
      );

      onTaskAdded(response.data);

      setForm({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: ""
      });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create task.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h3>Create New Task</h3>

      {error && <p className="error-message">{error}</p>}

      <input
        type="text"
        name="title"
        placeholder="Enter task title"
        value={form.title}
        onChange={handleChange}
        maxLength={100}
      />

      <textarea
        name="description"
        placeholder="Add task description..."
        value={form.description}
        onChange={handleChange}
      />

      <div className="form-row">
        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>

        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
        />
      </div>

      <button type="submit" disabled={loading}>
        <Plus size={18} />
        {loading ? "Creating..." : "Create Task"}
      </button>
    </form>
  );
}

export default TaskForm;

