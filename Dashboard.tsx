import React from 'react';
import { Header } from '../components/Header';
import { AIPanel } from '../components/AIPanel';
import { TASKS, EMAILS, FILES } from '../constants';
import { Link, useNavigate } from 'react-router-dom';

const StatCard = ({ title, count, subtext, progress, onClick }: { title: string; count: number; subtext: string; progress: number; onClick?: () => void }) => (
  <div 
    onClick={onClick}
    className={`bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow ${onClick ? 'cursor-pointer hover:border-blue-300 active:scale-[0.99] transition-transform' : ''}`}
  >
    <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-900">{title}</h3>
    </div>
    <p className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-2">{count}</p>
    <p className="text-sm text-gray-500 mb-4">{subtext}</p>
    <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
      <div className="bg-blue-600 h-1.5 rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleCardClick = (path: string) => {
    navigate(path, { state: { filter: 'random' } });
  };

  return (
    <div className="flex flex-col h-full w-full">
      <Header title="Dashboard" />
      <div className="flex flex-grow overflow-hidden relative">
        <main className="flex-grow p-4 lg:p-8 overflow-y-auto bg-gray-50/50 w-full">
          <div className="max-w-6xl mx-auto space-y-8">
            
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                 <span className="material-symbols-outlined text-gray-400">calendar_today</span>
                 Daily View
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard 
                  title="Urgent Emails" 
                  count={5} 
                  subtext="Action Required" 
                  progress={45} 
                  onClick={() => handleCardClick('/emails')}
                />
                <StatCard 
                  title="Tasks Due" 
                  count={8} 
                  subtext="3 High Priority" 
                  progress={60} 
                  onClick={() => handleCardClick('/tasks')}
                />
                <StatCard 
                  title="Documents" 
                  count={12} 
                  subtext="Pending Review" 
                  progress={75} 
                  onClick={() => handleCardClick('/files')}
                />
              </div>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Email List Snippet */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
                <div className="flex justify-between items-center mb-4">
                     <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-600">Emails</span>
                     <Link to="/emails" className="text-blue-600 text-xs font-medium hover:underline">View All</Link>
                </div>
                <ul className="space-y-3">
                    {EMAILS.slice(0, 3).map(email => (
                        <li key={email.id} className="pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                            <p className="text-sm font-medium text-gray-900 truncate">{email.subject}</p>
                            <p className="text-xs text-gray-500 truncate">{email.sender}</p>
                        </li>
                    ))}
                </ul>
              </div>

              {/* Task List Snippet */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
                 <div className="flex justify-between items-center mb-4">
                     <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-600">Tasks</span>
                     <Link to="/tasks" className="text-blue-600 text-xs font-medium hover:underline">View All</Link>
                </div>
                <ul className="space-y-3">
                    {TASKS.slice(0, 3).map(task => (
                        <li key={task.id} className="pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                            <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                            <div className="flex items-center gap-2 mt-1">
                                <span className={`w-1.5 h-1.5 rounded-full ${task.priority === 'High' ? 'bg-red-500' : 'bg-yellow-500'}`}></span>
                                <p className="text-xs text-gray-500">{task.status}</p>
                            </div>
                        </li>
                    ))}
                </ul>
              </div>

              {/* File List Snippet */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
                <div className="flex justify-between items-center mb-4">
                     <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-600">Files</span>
                     <Link to="/files" className="text-blue-600 text-xs font-medium hover:underline">View All</Link>
                </div>
                <ul className="space-y-3">
                    {FILES.slice(0, 3).map(file => (
                        <li key={file.id} className="flex items-center gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                            <span className="material-symbols-outlined text-gray-400 text-xl">draft</span>
                            <div className="overflow-hidden">
                                <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                                <p className="text-xs text-gray-500">{file.date}</p>
                            </div>
                        </li>
                    ))}
                </ul>
              </div>
            </section>
          </div>
        </main>
        <AIPanel context="dashboard" />
      </div>
    </div>
  );
};