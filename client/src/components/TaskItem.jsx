function formatDate(value) {
  if (!value) return null;
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export default function TaskItem({ task, onEdit, onToggle, onDelete, busy }) {
  const completed = task.status === "completed";

  return (
    <article className={`task-card ${completed ? "completed" : ""}`}>
      <button
        className="status-toggle"
        type="button"
        aria-label={
          completed ? `Mark ${task.title} pending` : `Mark ${task.title} complete`
        }
        onClick={() => onToggle(task)}
        disabled={busy}
      >
        {completed ? "✓" : ""}
      </button>

      <div className="task-content">
        <div className="task-title-row">
          <h3>{task.title}</h3>
          <span className={`priority priority-${task.priority}`}>
            {task.priority}
          </span>
        </div>
        {task.description && <p>{task.description}</p>}
        {task.dueDate && (
          <p className="due-date">Due {formatDate(task.dueDate)}</p>
        )}
      </div>

      <div className="task-actions">
        <button type="button" onClick={() => onEdit(task)} disabled={busy}>
          Edit
        </button>
        <button
          type="button"
          className="danger-text"
          onClick={() => onDelete(task)}
          disabled={busy}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
