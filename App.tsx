import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Emails } from './pages/Emails';
import { Tasks } from './pages/Tasks';
import { Files } from './pages/Files';
import { Settings } from './pages/Settings';
import { UIProvider, useUI } from './context/UIContext';

const Layout = ({ children }: { children?: React.ReactNode }) => {
  return (
      <div className="flex h-screen w-screen bg-gray-50 overflow-hidden relative">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
            {children}
        </div>
      </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <UIProvider>
        <Layout>
            <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/emails" element={<Emails />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/files" element={<Files />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Layout>
      </UIProvider>
    </HashRouter>
  );
};

export default App;
