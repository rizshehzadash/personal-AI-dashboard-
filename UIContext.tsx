import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

type UIContextType = {
  isSidebarOpen: boolean;
  isAIPanelOpen: boolean;
  searchQuery: string;
  toggleSidebar: () => void;
  toggleAIPanel: () => void;
  setSearchQuery: (query: string) => void;
  closeAll: () => void;
};

const UIContext = createContext<UIContextType | undefined>(undefined);

export const UIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isAIPanelOpen, setAIPanelOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  // Close drawers on route change (mobile UX)
  useEffect(() => {
    setSidebarOpen(false);
    // We might want to keep AI panel open or closed depending on preference, 
    // but closing it ensures clean navigation on mobile.
    if (window.innerWidth < 1024) {
        setAIPanelOpen(false);
    }
  }, [location]);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);
  const toggleAIPanel = () => setAIPanelOpen(prev => !prev);
  const closeAll = () => {
      setSidebarOpen(false);
      setAIPanelOpen(false);
  }

  return (
    <UIContext.Provider value={{ isSidebarOpen, isAIPanelOpen, searchQuery, toggleSidebar, toggleAIPanel, setSearchQuery, closeAll }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => {
  const context = useContext(UIContext);
  if (!context) throw new Error('useUI must be used within UIProvider');
  return context;
};