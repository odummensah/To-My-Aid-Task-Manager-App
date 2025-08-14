import React, { useState } from "react";

const typeLabel = (t) => (t?.[0]?.toUpperCase() || "") + (t?.slice(1) || "");

const TaskDetail = ({ task, onBack, toggleComplete, deleteTask, updateTask }) => {
  const [text, setText] = useState(task?.text || "");

  if (!task) {
    return (
      <div className="p-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500 mb-4">Task not found.</p>
          <button
            onClick={onBack}
            className="px-4 py-2 rounded bg-purple-600 text-white"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  const save = () => {
    if (!text.trim()) return;
    updateTask(task.id, text.trim());
  };

  return (
    <div className="p-6">
      <div className="bg-white p-6 rounded-lg shadow space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Task Details</h2>
          <button
            onClick={onBack}
            className="px-3 py-2 rounded bg-gray-200 hover:bg-gray-300"
          >
            Back
          </button>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Task</label>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <div className="space-y-1">
          <p>
            <span className="font-medium">Type:</span>{" "}
            <span className="capitalize">{typeLabel(task.type)}</span>
          </p>
          <p>
            <span className="font-medium">Status:</span>{" "}
            {task.completed ? "Completed" : "Pending"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => toggleComplete(task.id)}
            className="px-4 py-2 rounded bg-green-600 text-white"
          >
            {task.completed ? "Mark as Pending" : "Mark as Completed"}
          </button>

          <button
            onClick={save}
            className="px-4 py-2 rounded bg-yellow-500 text-white"
          >
            Save
          </button>

          <button
            onClick={() => deleteTask(task.id)}
            className="px-4 py-2 rounded bg-red-600 text-white"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
