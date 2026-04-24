import React from 'react';
import { useAppContext } from '../context/AppContext';
import { LogOut, User } from 'lucide-react';

const Topbar = () => {
  const { user, logout } = useAppContext();

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex-1"></div>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3 text-gray-700 bg-gray-50 py-1.5 px-3 rounded-full border border-gray-100">
          <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
            <User className="w-4 h-4" />
          </div>
          <span className="font-medium text-sm pr-2">{user?.name || 'Guest'}</span>
        </div>
        <button
          onClick={logout}
          className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          title="Logout"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
