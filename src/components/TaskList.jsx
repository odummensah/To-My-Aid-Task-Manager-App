import React from "react";
import TaskItem from "./TaskItem";

const TaskList = ({ tasks, toggleComplete, deleteTask, updateTask, onSelectTask }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2">Task List</h2>
        <p className="text-gray-500">No tasks available.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Task List</h2>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            toggleComplete={toggleComplete}
            deleteTask={deleteTask}
            updateTask={updateTask}
            onSelectTask={onSelectTask}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
