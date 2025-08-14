import React from "react";
import logo from "../assets/to-my-aid-logo.jpg";

const Sidebar = ({ activePage, setActivePage }) => {
  const Item = ({ id, label }) => (
    <li>
      <button
        onClick={() => setActivePage(id)}
        className={`w-full text-left px-4 py-3 rounded-lg transition ${
          activePage === id ? "bg-white/20" : "hover:bg-white/10"
        }`}
      >
        {label}
      </button>
    </li>
  );

  return (
    <aside className="w-64 min-w-64 bg-gradient-to-b from-purple-700 to-green-500 text-white p-6 space-y-6 shadow-lg flex flex-col">
      {/* Logo / Menu Header */}
      <div className="flex flex-col items-center mb-6">
        <img
          src={logo}
          alt="To My Aid Logo"
          className="w-30 rounded-lg object-contain mb-2"
        />
        <h2 className="text-2xl font-bold text-white tracking-wide text-center">
          Menu
        </h2>
        <h4 className="text-sm text-white/80 mt-1 text-center">
          Manage tasks here
        </h4>
      </div>

      {/* Task Types */}
      <ul className="space-y-2 flex-1">
        <Item id="dashboard" label="Dashboard" />
        <Item id="daily" label="Daily Tasks" />
        <Item id="weekly" label="Weekly Tasks" />
        <Item id="monthly" label="Monthly Tasks" />
      </ul>

      {/* Completed Tasks Section (separated) */}
      <div className="mt-10">
        <h3 className="text-white/70 text-sm mb-2">History</h3>
        <ul className="space-y-2">
          <Item id="completed" label="Completed Tasks" />
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
