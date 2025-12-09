import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useUI } from '../context/UIContext';

const NavItem = ({ to, icon, label, exact = false, onClick }: { to: string; icon: string; label: string; exact?: boolean; onClick?: () => void }) => {
  const location = useLocation();
  const isActive = exact ? location.pathname === to : location.pathname.startsWith(to);
  
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${
        isActive
          ? 'bg-gray-800 text-white shadow-lg'
          : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
      }`}
    >
      <span className={`material-symbols-outlined mr-3 transition-transform group-hover:scale-110 ${isActive ? 'filled text-blue-400' : ''}`}>
        {icon}
      </span>
      <span className="font-medium">{label}</span>
    </NavLink>
  );
};

const IntegrationItem = ({ color, label }: { color: string; label: string }) => (
  <div className="flex items-center px-4 py-2.5 text-gray-400 hover:bg-gray-800/30 hover:text-gray-200 rounded-lg cursor-pointer transition-colors">
    <span className={`w-2.5 h-2.5 rounded-full bg-${color}-500 mr-3 shadow-[0_0_8px_rgba(0,0,0,0.3)]`} style={{boxShadow: `0 0 10px var(--tw-shadow-color)`}}></span>
    <span className="text-sm font-medium">{label}</span>
  </div>
);

export const Sidebar: React.FC = () => {
  const { isSidebarOpen, toggleSidebar } = useUI();

  return (
    <>
        {/* Backdrop for mobile */}
        {isSidebarOpen && (
            <div 
                className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
                onClick={toggleSidebar}
            />
        )}

        <aside className={`
            fixed lg:static inset-y-0 left-0 z-50
            w-72 bg-[#0F1218] text-white flex flex-col h-full border-r border-gray-800/50 flex-shrink-0
            transform transition-transform duration-300 ease-in-out
            ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="flex items-center justify-between px-6 h-20 border-b border-gray-800/50">
            <div className="flex items-center">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center mr-3 shadow-lg shadow-blue-500/20">
                     <span className="material-symbols-outlined text-white text-lg">smart_toy</span>
                </div>
                <h1 className="text-lg font-bold tracking-tight">RIZ Personal AI</h1>
            </div>
            <button onClick={toggleSidebar} className="lg:hidden text-gray-400 hover:text-white">
                <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <nav className="flex-grow p-4 space-y-1 overflow-y-auto">
            <div className="mb-8 space-y-1">
              <NavItem to="/" icon="dashboard" label="Dashboard" exact onClick={() => window.innerWidth < 1024 && toggleSidebar()} />
              <NavItem to="/emails" icon="mail" label="Emails" onClick={() => window.innerWidth < 1024 && toggleSidebar()} />
              <NavItem to="/calendar" icon="calendar_month" label="Calendar" onClick={() => window.innerWidth < 1024 && toggleSidebar()} />
              <NavItem to="/files" icon="folder_open" label="Documents" onClick={() => window.innerWidth < 1024 && toggleSidebar()} />
              <NavItem to="/tasks" icon="check_circle" label="Tasks" onClick={() => window.innerWidth < 1024 && toggleSidebar()} />
            </div>

            <div className="px-4 mb-2">
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Integrations</h2>
            </div>
            <div className="space-y-1 mb-8">
              <IntegrationItem color="orange" label="Axion Outlook" />
              <IntegrationItem color="blue" label="M&A Outlook" />
              <IntegrationItem color="green" label="Personal Gmail" />
            </div>
          </nav>

          <div className="p-4 border-t border-gray-800/50 bg-[#0F1218]">
            <NavItem to="/settings" icon="settings" label="Settings" onClick={() => window.innerWidth < 1024 && toggleSidebar()} />
            <div className="flex items-center gap-3 mt-4 px-4 py-2">
                <img 
                    src="https://picsum.photos/id/64/100/100" 
                    alt="Profile" 
                    className="w-8 h-8 rounded-full ring-2 ring-gray-700"
                />
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-200">Andre Ullola</span>
                    <span className="text-xs text-gray-500">CEO</span>
                </div>
            </div>
          </div>
        </aside>
    </>
  );
};