import { Router } from "express";
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

const router = Router();

router.route("/").get(getTasks).post(createTask);

// Phase 2 note: router.get('/stats', ...) must be declared ABOVE '/:id',
// otherwise Express would treat "stats" as an id.
router.route("/:id").get(getTaskById).put(updateTask).delete(deleteTask);

export default router;
