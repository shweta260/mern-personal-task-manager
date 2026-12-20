const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });

  let body;
  try {
    body = await response.json();
  } catch {
    throw new Error("The server returned an invalid response");
  }

  if (!response.ok) {
    throw new Error(body.message || "Request failed");
  }

  return body;
}

export const taskApi = {
  list(status = "all") {
    const query = status === "all" ? "" : `?status=${status}`;
    return request(`/tasks${query}`);
  },
  create(task) {
    return request("/tasks", {
      method: "POST",
      body: JSON.stringify(task),
    });
  },
  update(id, task) {
    return request(`/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify(task),
    });
  },
  remove(id) {
    return request(`/tasks/${id}`, { method: "DELETE" });
  },
};
