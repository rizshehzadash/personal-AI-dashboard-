import React, { useState, useMemo } from 'react';
import { Header } from '../components/Header';
import { AIPanel } from '../components/AIPanel';
import { TASKS, ACCOUNT_COLORS } from '../constants';
import { Task, Status, AccountType } from '../types';
import { useUI } from '../context/UIContext';
import { useLocation } from 'react-router-dom';

const StatusChip = ({ status }: { status: Status }) => {
    let colorClass = 'bg-gray-100 text-gray-600';
    if (status === Status.IN_PROGRESS) colorClass = 'bg-yellow-100 text-yellow-700';
    if (status === Status.TO_DO) colorClass = 'bg-gray-100 text-gray-600';
    if (status === Status.SCHEDULED) colorClass = 'bg-blue-100 text-blue-700';
    if (status === Status.DONE) colorClass = 'bg-green-100 text-green-700';

    return (
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${colorClass}`}>
            {status}
        </span>
    );
}

export const Tasks: React.FC = () => {
  const [allTasks, setAllTasks] = useState<Task[]>(TASKS);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [newTaskAccount, setNewTaskAccount] = useState<AccountType>(AccountType.AXION);

  const { toggleAIPanel, searchQuery } = useUI();
  const location = useLocation();

  const filteredTasks = useMemo(() => {
    let tasks = allTasks;
    if (searchQuery) {
        tasks = tasks.filter(t => 
            t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
            t.account.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }
    if (location.state?.filter === 'random') {
       // Ideally we shuffle, but to keep 'Add Task' visible in this view, we just slice if random was requested originally
       // However, re-shuffling on every render is bad. 
       // For this demo, we'll just respect the search query primarily.
       // If searching, ignore random filter.
       if (!searchQuery) {
          return tasks.slice(0, 5); 
       }
    }
    return tasks;
  }, [allTasks, location.state, searchQuery]);

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    if (window.innerWidth < 1024) {
        toggleAIPanel();
    }
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask: Task = {
        id: `t${Date.now()}`,
        title: newTaskTitle,
        date: newTaskDate || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        account: newTaskAccount,
        status: Status.TO_DO,
        priority: newTaskPriority
    };
    setAllTasks([newTask, ...allTasks]);
    setIsModalOpen(false);
    // Reset form
    setNewTaskTitle('');
    setNewTaskDate('');
    setNewTaskPriority('Medium');
  };

  return (
    <div className="flex flex-col h-full w-full relative">
      <Header title="Tasks" />
      <div className="flex flex-grow overflow-hidden relative">
        <main className="flex-grow p-4 lg:p-8 overflow-y-auto bg-gray-50/50 w-full">
          <div className="max-w-5xl mx-auto">
             <div className="flex justify-between items-center mb-6">
                 {location.state?.filter === 'random' && !searchQuery ? (
                     <div className="text-sm text-gray-500 bg-blue-50 p-2 px-3 rounded-lg border border-blue-100 flex items-center gap-2">
                        <span className="material-symbols-outlined text-blue-500 text-lg">shuffle</span>
                        Showing random tasks due.
                     </div>
                 ) : <div></div>}
                 <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors flex items-center gap-2 shadow-lg shadow-gray-900/20"
                 >
                     <span className="material-symbols-outlined text-lg">add</span>
                     <span className="hidden sm:inline">New Task</span>
                 </button>
             </div>

             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Desktop Header */}
                <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-gray-50/80 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <div className="col-span-6 pl-2">Task Description</div>
                    <div className="col-span-2">Due Date</div>
                    <div className="col-span-2">Source</div>
                    <div className="col-span-2 text-center">Status</div>
                </div>
                
                <div className="divide-y divide-gray-50">
                    {filteredTasks.length > 0 ? filteredTasks.map(task => (
                        <div 
                            key={task.id}
                            onClick={() => handleTaskClick(task)}
                            className={`
                                flex flex-col md:grid md:grid-cols-12 gap-3 md:gap-4 p-4 
                                hover:bg-blue-50/50 cursor-pointer transition-colors 
                                ${selectedTask?.id === task.id ? 'bg-blue-50' : ''}
                            `}
                        >
                            <div className="md:col-span-6 flex items-start gap-3 pl-2">
                                <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${task.priority === 'High' ? 'bg-red-500' : 'bg-gray-300'}`}></div>
                                <span className="text-sm font-medium text-gray-900">{task.title}</span>
                            </div>
                            
                            <div className="flex items-center justify-between md:contents">
                                <div className="text-xs md:text-sm text-gray-500 md:col-span-2 pl-5 md:pl-0">
                                    <span className="md:hidden font-medium text-gray-400 mr-2">Due:</span>
                                    {task.date}
                                </div>
                                <div className="md:col-span-2">
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border border-${ACCOUNT_COLORS[task.account]}-200 bg-${ACCOUNT_COLORS[task.account]}-50 text-${ACCOUNT_COLORS[task.account]}-700`}>
                                        {task.account.split(' ')[0]}
                                    </span>
                                </div>
                                <div className="md:col-span-2 flex justify-end md:justify-center">
                                    <StatusChip status={task.status} />
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="p-8 text-center text-gray-500">
                            No tasks found matching "{searchQuery}"
                        </div>
                    )}
                </div>
             </div>
          </div>
        </main>
        <AIPanel context="task" data={selectedTask} />
      </div>

      {/* New Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <h3 className="font-bold text-lg text-gray-900">Create New Task</h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>
                <form onSubmit={handleAddTask} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
                        <input 
                            type="text" 
                            required
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            placeholder="e.g. Review M&A Report"
                            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                            <input 
                                type="text" 
                                placeholder="Oct 30"
                                value={newTaskDate}
                                onChange={(e) => setNewTaskDate(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                            <select 
                                value={newTaskPriority}
                                onChange={(e) => setNewTaskPriority(e.target.value as any)}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                            >
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Account</label>
                        <select 
                            value={newTaskAccount}
                            onChange={(e) => setNewTaskAccount(e.target.value as AccountType)}
                            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                        >
                            <option value={AccountType.AXION}>Axion Outlook</option>
                            <option value={AccountType.MA_HEALTHCARE}>M&A Healthcare</option>
                            <option value={AccountType.PERSONAL}>Personal</option>
                        </select>
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                        <button 
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-lg shadow-blue-500/20 transition-transform active:scale-95"
                        >
                            Create Task
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};