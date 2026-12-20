import "dotenv/config";
import mongoose from "mongoose";
import request from "supertest";
import { app } from "../src/app.js";
import { Task } from "../src/models/Task.js";

const mongoUri =
  process.env.TEST_MONGODB_URI ||
  "mongodb://127.0.0.1:27017/task-manager-test";

beforeAll(async () => {
  await mongoose.connect(mongoUri);
});

beforeEach(async () => {
  await Task.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

describe("Task API", () => {
  test("creates a task and returns 201", async () => {
    const response = await request(app).post("/api/tasks").send({
      title: "Prepare project submission",
      description: "Complete README and tests",
      priority: "high",
    });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.title).toBe("Prepare project submission");
    expect(response.body.data.status).toBe("pending");
  });

  test("rejects a task without a title", async () => {
    const response = await request(app).post("/api/tasks").send({
      description: "Missing title",
    });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain("Task title is required");
  });

  test("lists tasks and supports status filtering", async () => {
    await Task.create([
      { title: "Pending task", status: "pending" },
      { title: "Completed task", status: "completed" },
    ]);

    const response = await request(app).get("/api/tasks?status=completed");

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].title).toBe("Completed task");
  });

  test("updates and deletes a task", async () => {
    const task = await Task.create({ title: "Original title" });

    const updateResponse = await request(app)
      .put(`/api/tasks/${task._id}`)
      .send({ title: "Updated title", status: "completed" });

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.data.status).toBe("completed");

    const deleteResponse = await request(app).delete(
      `/api/tasks/${task._id}`,
    );

    expect(deleteResponse.status).toBe(200);
    expect(await Task.findById(task._id)).toBeNull();
  });

  test("returns clear errors for invalid IDs and missing tasks", async () => {
    const invalidResponse = await request(app).get("/api/tasks/not-an-id");
    expect(invalidResponse.status).toBe(400);
    expect(invalidResponse.body.message).toBe("Invalid task ID");

    const missingId = new mongoose.Types.ObjectId();
    const missingResponse = await request(app).get(`/api/tasks/${missingId}`);
    expect(missingResponse.status).toBe(404);
    expect(missingResponse.body.message).toBe("Task not found");
  });
});
