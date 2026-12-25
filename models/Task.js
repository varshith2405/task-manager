import mongoose from "mongoose";

// Single source of truth for allowed values. The frontend will mirror these.
export const CATEGORIES = ["Assignment", "Exam", "Project", "Personal"];
export const PRIORITIES = ["Low", "Medium", "High"];
export const STATUSES = ["Pending", "In Progress", "Completed"];

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
      default: "",
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: { values: CATEGORIES, message: "{VALUE} is not a valid category" },
    },
    priority: {
      type: String,
      enum: { values: PRIORITIES, message: "{VALUE} is not a valid priority" },
      default: "Medium",
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: "{VALUE} is not a valid status" },
      default: "Pending",
    },
    dueDate: {
      type: Date,
      required: [true, "Due date is required"],
    },
  },
  { timestamps: true }, // adds createdAt and updatedAt
);

export default mongoose.model("Task", taskSchema);
