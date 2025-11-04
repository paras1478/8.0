import React from "react";
import { FiHome, FiSettings, FiLogOut, FiUser } from "react-icons/fi";

interface Dashboard {
  userName?: string;
  onLogout?: () => void;
}

const Dashboard: React.FC<Dashboard> = ({ userName = "User", onLogout }) => {
  return (
    <div className="flex main-h-screen bg-gray-100">
    
      <aside className="w-64 bg-blue-700 text-white flex flex-col">
        <div className="p-6 text-2xl font-semibold border-b border-blue-600">
          My Dashboard
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a
            href="#home"
            className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-blue-600"
          >
            <FiHome /> Home
          </a>
          <a
            href="#profile"
            className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-blue-600"
          >
            <FiUser /> Profile
          </a>
          <a
            href="#settings"
            className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-blue-600"
          >
            <FiSettings /> Settings
          </a>
        </nav>
        <button
          onClick={onLogout}
          className="flex items-center justify-center gap-2 p-4 border-t border-blue-600 hover:bg-blue-600"
        >
          <FiLogOut /> Logout
        </button>
      </aside>

      <main className="flex-1 flex flex-col">
     
        <header className="flex items-center justify-between bg-white p-4 shadow-sm">
          <h1 className="text-xl font-semibold text-gray-700">Welcome, {userName}</h1>
          <div className="flex items-center gap-3">
            <img
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}`}
              alt="avatar"
              className="w-10 h-10 rounded-full border"
            />
          </div>
        </header>

        <section className="flex-1 p-6">
          <h2 className="text-lg font-semibold mb-4">Dashboard Overview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
            <div className="rounded-lg bg-white p-4 shadow hover:shadow-md transition">
              <h3 className="text-gray-700 font-medium mb-2">Total Users</h3>
              <p className="text-2xl font-semibold text-blue-600">1,245</p>
            </div>
            <div className="rounded-lg bg-white p-4 shadow hover:shadow-md transition">
              <h3 className="text-gray-700 font-medium mb-2">Active Sessions</h3>
              <p className="text-2xl font-semibold text-green-600">342</p>
            </div>
            <div className="rounded-lg bg-white p-4 shadow hover:shadow-md transition">
              <h3 className="text-gray-700 font-medium mb-2">Revenue</h3>
              <p className="text-2xl font-semibold text-purple-600">$12,400</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
