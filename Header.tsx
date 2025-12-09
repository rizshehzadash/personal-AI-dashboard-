import React, { useState } from 'react';
import { useUI } from '../context/UIContext';

interface HeaderProps {
    title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  const { toggleSidebar, toggleAIPanel, searchQuery, setSearchQuery } = useUI();
  const [showNotifications, setShowNotifications] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    if (hasUnread) setHasUnread(false);
  };

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-10 transition-all">
      <div className="flex items-center gap-3">
        <button 
            onClick={toggleSidebar}
            className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg lg:hidden"
        >
             <span className="material-symbols-outlined">menu</span>
        </button>
        <h1 className="text-xl lg:text-2xl font-bold text-gray-900 tracking-tight">{title}</h1>
      </div>
      
      <div className="flex items-center space-x-2 lg:space-x-6">
        <div className="relative group hidden md:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">search</span>
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-48 lg:w-80 pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-1">
             <span className="text-xs text-gray-400 border border-gray-200 rounded px-1.5 py-0.5">⌘K</span>
          </div>
        </div>
        
        <button className="md:hidden p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full">
             <span className="material-symbols-outlined">search</span>
        </button>

        <button 
            onClick={toggleAIPanel}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors lg:hidden"
        >
             <span className="material-symbols-outlined">smart_toy</span>
        </button>

        <div className="relative">
            <button 
                onClick={handleNotificationClick}
                className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
            >
                <span className="material-symbols-outlined">notifications</span>
                {hasUnread && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>}
            </button>
            
            {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-fadeIn">
                    <div className="px-4 py-2 border-b border-gray-50 flex justify-between items-center">
                        <h3 className="font-semibold text-sm">Notifications</h3>
                        <button className="text-xs text-blue-600 hover:underline">Mark all read</button>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                        <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                            <p className="text-sm font-medium text-gray-900">New urgent email from Sarah</p>
                            <p className="text-xs text-gray-500 mt-1">10 minutes ago</p>
                        </div>
                         <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                            <p className="text-sm font-medium text-gray-900">Task "Review Proposal" is due</p>
                            <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </div>
    </header>
  );
};