import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    owner: {
      type: String, // Clerk userId
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    status: {
      type: String,
      enum: ["todo", "in-progress", "done"],
      default: "todo",
      index: true,
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },

    dueDate: {
      type: Date,
      default: null,
    },

    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    completedAt: {
      type: Date,
      default: null,
    },

    isArchived: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true, // createdAt & updatedAt automatically
  },
);

// Helpful indexes
todoSchema.index({ owner: 1, status: 1 });
todoSchema.index({ owner: 1, createdAt: -1 });

const Todo = mongoose.models.Todo || mongoose.model("Todo", todoSchema);

export default Todo;
