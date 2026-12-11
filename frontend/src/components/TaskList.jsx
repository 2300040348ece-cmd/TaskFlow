
import axios from "axios";
import { CheckCircle, Trash2, Pencil, X, Save } from "lucide-react";
import { useState } from "react";

function TaskList({ tasks, onTaskUpdated, onTaskDeleted }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const startEditing = (task) => {
    setEditingId(task._id);
    setEditForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status
    });
  };

  const updateTask = async (id) => {
    try {
      const response = await axios.put(
        `https://taskflow-backend-uii6.onrender.com/api/tasks/${id}`,
        editForm
      );

      onTaskUpdated(response.data);
      setEditingId(null);
    } catch (error) {
      alert(error.response?.data?.message || "Unable to update task.");
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await axios.delete(`https://taskflow-backend-uii6.onrender.com/api/tasks/${id}`);
      onTaskDeleted(id);
    } catch (error) {
      alert(error.response?.data?.message || "Unable to delete task.");
    }
  };

  const changeStatus = async (task) => {
    const newStatus =
      task.status === "Completed" ? "Pending" : "Completed";

    try {
      const response = await axios.put(
        `https://taskflow-backend-uii6.onrender.com/api/tasks/${task._id}`,
        { status: newStatus }
      );

      onTaskUpdated(response.data);
    } catch (error) {
      alert(error.response?.data?.message || "Unable to change status.");
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <CheckCircle size={40} />
        <h3>No tasks yet</h3>
        <p>Create your first task to get started.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div className="task-card" key={task._id}>
          {editingId === task._id ? (
            <div className="edit-form">
              <input
                value={editForm.title}
                onChange={(e) =>
                  setEditForm({ ...editForm, title: e.target.value })
                }
                maxLength={100}
              />

              <textarea
                value={editForm.description}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    description: e.target.value
                  })
                }
              />

              <select
                value={editForm.priority}
                onChange={(e) =>
                  setEditForm({ ...editForm, priority: e.target.value })
                }
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              <select
                value={editForm.status}
                onChange={(e) =>
                  setEditForm({ ...editForm, status: e.target.value })
                }
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

              <button onClick={() => updateTask(task._id)}>
                <Save size={16} /> Save
              </button>

              <button
                className="secondary-button"
                onClick={() => setEditingId(null)}
              >
                <X size={16} /> Cancel
              </button>
            </div>
          ) : (
            <>
              <div className="task-card-header">
                <h3 className={task.status === "Completed" ? "completed" : ""}>
                  {task.title}
                </h3>

                <span className={`priority ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>
              </div>

              <p>{task.description || "No description provided."}</p>

              <div className="task-card-footer">
                <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
                  {task.status}
                </span>

                <div className="task-actions">
                  <button
                    title="Change status"
                    onClick={() => changeStatus(task)}
                  >
                    <CheckCircle size={17} />
                  </button>

                  <button
                    title="Edit task"
                    onClick={() => startEditing(task)}
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    title="Delete task"
                    className="delete-button"
                    onClick={() => deleteTask(task._id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default TaskList;

