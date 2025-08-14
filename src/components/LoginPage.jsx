import React, { useState } from "react";

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!username || !password) return alert("Enter username and password");
    onLogin();
  };

  return (
    <div className="relative min-h-screen w-screen flex items-center justify-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://tomyaid.nl/ghana/wp-content/uploads/2023/10/to-my-aid-logo.jpg')",
        }}
      ></div>

      {/* Overlay to slightly darken background */}
      <div className="absolute inset-0 bg-black opacity-30"></div>

      {/* Login Form */}
      <div className="relative z-10 bg-white bg-opacity-70 rounded-2xl shadow-lg w-full max-w-md p-8 transform transition-transform duration-300 hover:scale-105">
        <h1 className="text-2xl font-bold text-center text-purple-700">Welcome to</h1>
        <h2 className="text-lg font-semibold text-center text-green-600 mb-6">
          To My Aid Project Management System
        </h2>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Username</label>
            <input
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-purple-300"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-purple-300"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition"
          >
            Login
          </button>
        </form>
        <p className="text-center text-gray-200 text-sm mt-4">
          Secure access to your tasks
        </p>
      </div>
    </div>
  );
};

export default LoginPage;