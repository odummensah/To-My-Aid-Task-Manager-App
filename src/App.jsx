import React, { useMemo, useState } from "react";
import LoginPage from "./components/LoginPage";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import TaskList from "./components/TaskList";
import TaskDetail from "./components/TaskDetail";

// App-level views
// "dashboard" | "daily" | "weekly" | "monthly" | "detail"
const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  // Dummy initial tasks
  const [tasks, setTasks] = useState([
    { id: 1, text: "Call volunteers", type: "daily", completed: false },
    { id: 2, text: "Prepare weekly report", type: "weekly", completed: true },
    { id: 3, text: "Plan monthly outreach", type: "monthly", completed: false },
  ]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActivePage("dashboard");
    setSelectedTaskId(null);
  };

  const addTask = ({ text, type }) => {
    if (!text || !type) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text, type, completed: false },
    ]);
    // After adding, stay on dashboard so chart updates
    setActivePage("dashboard");
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (selectedTaskId === id) {
      setSelectedTaskId(null);
      setActivePage("dashboard");
    }
  };

  const updateTask = (id, newText) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
  };

  const openTaskDetail = (id) => {
    setSelectedTaskId(id);
    setActivePage("detail");
  };

  const selectedTask = useMemo(
    () => tasks.find((t) => t.id === selectedTaskId) || null,
    [tasks, selectedTaskId]
  );

  const filteredTasks = useMemo(() => {
    if (activePage === "daily" || activePage === "weekly" || activePage === "monthly") {
      return tasks.filter((t) => t.type === activePage);
    }
    return tasks;
  }, [tasks, activePage]);

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activePage={activePage} setActivePage={(p) => {
        setActivePage(p);
        if (p !== "detail") setSelectedTaskId(null);
      }} />

      <div className="flex-1 flex flex-col">
        <Navbar onLogout={handleLogout} activePage={activePage} />

        {/* Page content */}
        {activePage === "dashboard" && (
          <Dashboard tasks={tasks} addTask={addTask} />
        )}

        {(activePage === "daily" ||
          activePage === "weekly" ||
          activePage === "monthly") && (
          <div className="p-6">
            <TaskList
              tasks={filteredTasks}
              toggleComplete={toggleComplete}
              deleteTask={deleteTask}
              updateTask={updateTask}
              onSelectTask={openTaskDetail}
            />
          </div>
        )}

        {activePage === "detail" && (
          <TaskDetail
            task={selectedTask}
            onBack={() => setActivePage("dashboard")}
            toggleComplete={toggleComplete}
            deleteTask={deleteTask}
            updateTask={updateTask}
          />
        )}
      </div>
    </div>
  );
};

export default App;
