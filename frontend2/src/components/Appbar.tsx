import React from "react";
import { FiBell, FiChevronDown, FiSearch } from "react-icons/fi";

interface AppBarProps {
  userName?: string;
  walletBalance?: number;
  notificationsCount?: number;
  onProfileClick?: () => void;
  onNotificationsClick?: () => void;
}

const AppBar: React.FC<AppBarProps> = ({
  userName = "User",
  walletBalance = 0,
  notificationsCount = 0,
  onProfileClick,
  onNotificationsClick,
}) => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-white px-6 py-3 shadow-md">
      {/* Left: Logo */}
      <div className="flex items-center gap-2">
        <img
          src="/paytm-logo.png" // Replace with your Paytm-like logo
          alt="Paytm Logo"
          className="h-8 w-auto"
        />
      </div>

      {/* Center: Search Bar */}
      <div className="hidden md:flex items-center w-1/3 bg-gray-100 rounded-full px-3 py-2">
        <FiSearch className="text-gray-500 mr-2" />
        <input
          type="text"
          placeholder="Search for payments, offers, or people..."
          className="bg-transparent outline-none w-full text-sm text-gray-700"
        />
      </div>

      {/* Right: User Actions */}
      <div className="flex items-center gap-4">
        {/* Wallet Info */}
        <div className="hidden sm:flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full cursor-default">
          <span className="text-sm font-medium">₹{walletBalance.toFixed(2)}</span>
          <FiChevronDown className="text-blue-700" />
        </div>

        {/* Notifications */}
        <button
          onClick={onNotificationsClick}
          className="relative hover:text-blue-600 transition"
          aria-label="Notifications"
        >
          <FiBell size={20} />
          {notificationsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
              {notificationsCount}
            </span>
          )}
        </button>

        {/* Profile */}
        <button
          onClick={onProfileClick}
          className="flex items-center gap-2 hover:bg-gray-100 rounded-full px-2 py-1 transition"
        >
          <img
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}`}
            alt="Profile"
            className="w-8 h-8 rounded-full border"
          />
          <span className="hidden sm:block text-sm font-medium text-gray-700">
            {userName}
          </span>
        </button>
      </div>
    </header>
  );
};

export default AppBar;
