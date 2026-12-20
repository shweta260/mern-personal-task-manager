import { useEffect, useState } from "react";

const EMPTY_FORM = {
  title: "",
  description: "",
  priority: "medium",
  dueDate: "",
};

export default function TaskForm({ editingTask, onSave, onCancel, busy }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description || "",
        priority: editingTask.priority,
        dueDate: editingTask.dueDate
          ? editingTask.dueDate.slice(0, 10)
          : "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setValidationError("");
  }, [editingTask]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const title = form.title.trim();

    if (!title) {
      setValidationError("Task title is required");
      return;
    }

    setValidationError("");
    onSave({
      ...form,
      title,
      dueDate: form.dueDate || null,
    });
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{editingTask ? "Update task" : "New task"}</p>
          <h2>{editingTask ? "Edit task" : "Add to your list"}</h2>
        </div>
        {editingTask && (
          <button type="button" className="text-button" onClick={onCancel}>
            Cancel edit
          </button>
        )}
      </div>

      <label>
        Task title
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          maxLength={120}
          placeholder="What needs to be done?"
          autoFocus
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          maxLength={500}
          placeholder="Add useful details..."
          rows={3}
        />
      </label>

      <div className="form-row">
        <label>
          Priority
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>

        <label>
          Due date
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
          />
        </label>
      </div>

      {validationError && (
        <p className="form-error" role="alert">
          {validationError}
        </p>
      )}

      <button className="primary-button" type="submit" disabled={busy}>
        {busy ? "Saving..." : editingTask ? "Save changes" : "Add task"}
      </button>
    </form>
  );
}
