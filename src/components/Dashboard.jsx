import React from "react";
import TaskForm from "./TaskForm";
import DoughnutChart from "./DoughnutChart";

const Dashboard = ({ tasks, addTask }) => {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Add a Task</h2>
        <TaskForm addTask={addTask} />
      </div>

      <div className="bg-white p-6 rounded-lg shadow flex items-center justify-center">
        <div className="w-full max-w-xs">
          <h2 className="text-xl font-semibold mb-4 text-center">Task Status</h2>
          <DoughnutChart tasks={tasks} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
