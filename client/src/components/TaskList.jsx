import TaskItem from "./TaskItem.jsx";

export default function TaskList({
  tasks,
  loading,
  busyId,
  onEdit,
  onToggle,
  onDelete,
}) {
  if (loading) {
    return <p className="state-message">Loading tasks...</p>;
  }

  if (!tasks.length) {
    return (
      <div className="empty-state">
        <span>✓</span>
        <h3>No tasks here</h3>
        <p>Add a task or change the current filter.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          busy={busyId === task._id}
          onEdit={onEdit}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
