import Task from "../models/Task.js";

// Wraps an async handler so any rejected promise reaches the error middleware.
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Only these fields can be set from a request body (blocks injecting _id, createdAt, etc.).
const ALLOWED_FIELDS = [
  "title",
  "description",
  "category",
  "priority",
  "status",
  "dueDate",
];
const pickAllowed = (body = {}) =>
  Object.fromEntries(
    ALLOWED_FIELDS.filter((key) => body[key] !== undefined).map((key) => [
      key,
      body[key],
    ]),
  );

const taskNotFound = () => {
  const err = new Error("Task not found");
  err.status = 404;
  return err;
};

// GET /api/tasks
export const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find().sort({ dueDate: 1, createdAt: -1 });
  res.json(tasks);
});

// GET /api/tasks/:id
export const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) throw taskNotFound();
  res.json(task);
});

// POST /api/tasks
export const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create(pickAllowed(req.body));
  res.status(201).json(task);
});

// PUT /api/tasks/:id
export const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    pickAllowed(req.body),
    {
      new: true, // return the updated document
      runValidators: true, // enforce the schema on updates too
    },
  );
  if (!task) throw taskNotFound();
  res.json(task);
});

// DELETE /api/tasks/:id
export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) throw taskNotFound();
  res.json({ message: "Task deleted", id: task._id });
});
