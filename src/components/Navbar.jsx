import React from "react";

const titleMap = {
  dashboard: "Dashboard",
  daily: "Daily Tasks",
  weekly: "Weekly Tasks",
  monthly: "Monthly Tasks",
  detail: "Task Details",
};

const Navbar = ({ onLogout, activePage }) => {
  return (
    <header className="w-full bg-gradient-to-r from-purple-700 to-green-500 text-white px-6 py-4 flex items-center justify-between shadow">
      <h1 className="text-xl md:text-2xl font-semibold">
        To My Aid International — {titleMap[activePage] || "Task Manager"}
      </h1>
      <button
        onClick={onLogout}
        className="bg-white/10 hover:bg-white/20 transition px-4 py-2 rounded-lg"
      >
        Logout
      </button>
    </header>
  );
};

export default Navbar;
