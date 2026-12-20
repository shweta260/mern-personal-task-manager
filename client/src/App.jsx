import { useEffect, useMemo, useState } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import { taskApi } from "./services/taskApi.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [allTasks, setAllTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadTasks(currentFilter = filter) {
    setLoading(true);
    setError("");
    try {
      const [response, allResponse] = await Promise.all([
        taskApi.list(currentFilter),
        taskApi.list("all"),
      ]);
      setTasks(response.data);
      setAllTasks(allResponse.data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks(filter);
  }, [filter]);

  const counts = useMemo(
    () => ({
      all: allTasks.length,
      pending: allTasks.filter((task) => task.status === "pending").length,
      completed: allTasks.filter((task) => task.status === "completed").length,
    }),
    [allTasks],
  );

  async function saveTask(taskValues) {
    setBusyId(editingTask?._id || "new");
    setError("");
    setNotice("");

    try {
      if (editingTask) {
        await taskApi.update(editingTask._id, taskValues);
        setNotice("Task updated");
      } else {
        await taskApi.create(taskValues);
        setNotice("Task added");
      }
      setEditingTask(null);
      await loadTasks(filter);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusyId(null);
    }
  }

  async function toggleTask(task) {
    setBusyId(task._id);
    setError("");
    try {
      await taskApi.update(task._id, {
        status: task.status === "completed" ? "pending" : "completed",
      });
      await loadTasks(filter);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusyId(null);
    }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;

    setBusyId(task._id);
    setError("");
    try {
      await taskApi.remove(task._id);
      setNotice("Task deleted");
      await loadTasks(filter);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Personal workspace</p>
          <h1>Task Manager</h1>
          <p>Keep today clear, focused, and manageable.</p>
        </div>
        <div className="header-summary">
          <strong>{counts.pending}</strong>
          <span>pending tasks</span>
        </div>
      </header>

      <div className="app-grid">
        <aside>
          <TaskForm
            editingTask={editingTask}
            onSave={saveTask}
            onCancel={() => setEditingTask(null)}
            busy={busyId === "new" || Boolean(editingTask && busyId)}
          />
        </aside>

        <section className="task-section">
          <div className="list-heading">
            <div>
              <p className="eyebrow">Your day</p>
              <h2>Tasks</h2>
            </div>
            <div className="filters" aria-label="Filter tasks">
              {["all", "pending", "completed"].map((value) => (
                <button
                  key={value}
                  type="button"
                  className={filter === value ? "active" : ""}
                  onClick={() => setFilter(value)}
                >
                  {value}
                  <span>{counts[value]}</span>
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="alert error-alert" role="alert">
              {error}
            </div>
          )}
          {notice && (
            <div className="alert success-alert" role="status">
              {notice}
            </div>
          )}

          <TaskList
            tasks={tasks}
            loading={loading}
            busyId={busyId}
            onEdit={setEditingTask}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        </section>
      </div>
    </main>
  );
}
