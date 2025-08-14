import React, { useState } from "react";

const badgeColor = {
  daily: "bg-green-100 text-green-700",
  weekly: "bg-purple-100 text-purple-700",
  monthly: "bg-indigo-100 text-indigo-700",
};

const TaskItem = ({ task, toggleComplete, deleteTask, updateTask, onSelectTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task?.text || "");

  if (!task) return null;

  const handleEdit = () => {
    if (isEditing) updateTask(task.id, editedText.trim() || task.text);
    setIsEditing((p) => !p);
  };

  return (
    <div className="border rounded-lg px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={!!task.completed}
          onChange={() => toggleComplete(task.id)}
          className="h-5 w-5 accent-green-600"
        />

        {isEditing ? (
          <input
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            className="border rounded px-2 py-1"
          />
        ) : (
          <button
            onClick={() => onSelectTask(task.id)}
            className={`text-left ${task.completed ? "line-through text-gray-400" : "font-medium hover:underline"}`}
            title="View details"
          >
            {task.text}
          </button>
        )}

        <span className={`text-xs px-2 py-1 rounded ${badgeColor[task.type] || "bg-gray-100 text-gray-700"}`}>
          {task.type}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleEdit}
          className="px-3 py-1 rounded bg-yellow-500 text-white"
        >
          {isEditing ? "Save" : "Edit"}
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="px-3 py-1 rounded bg-red-500 text-white"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
