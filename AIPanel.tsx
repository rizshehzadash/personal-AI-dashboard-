import React, { useState, useEffect } from 'react';
import { useUI } from '../context/UIContext';

interface AIPanelProps {
  title?: string;
  context?: 'dashboard' | 'email' | 'task' | 'file' | 'settings';
  data?: any;
}

export const AIPanel: React.FC<AIPanelProps> = ({ title = "AI Assistant", context = 'dashboard', data }) => {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [customQuery, setCustomQuery] = useState('');
  const { isAIPanelOpen, toggleAIPanel } = useUI();

  // Reset summary when data changes
  useEffect(() => {
    setSummary(null);
    setLoading(false);
    setCustomQuery('');
  }, [data]);

  const handleGenerate = () => {
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setLoading(false);
      if (context === 'email') {
        setSummary(`This email from ${data.sender} discusses ${data.subject}. \n\n**Key Insight**: It appears urgent and requires immediate attention regarding the Q3 projections. \n\n**Suggested Action**: Reply confirming receipt and schedule a follow-up meeting.`);
      } else if (context === 'task') {
        setSummary(`**Task Analysis**: "${data.title}"\n\nThis task is marked as ${data.priority} priority. It involves cross-referencing the compliance section of the M&A proposal.\n\n**Documents Found**: "Proposal_v2.pdf" seems relevant.`);
      } else if (context === 'file') {
        setSummary(`**Document Summary**: ${data.name}\n\nThis ${data.type.toUpperCase()} file contains financial data for the last quarter. \n\n**Key Figures**: Revenue up 12% YoY. Expenses stable.`);
      } else if (context === 'settings') {
          setSummary('**Security Audit**: Your account security is good, but password rotation is recommended in 3 days. \n\n**Privacy**: Data sharing is currently ENABLED.');
      } else {
        setSummary('I have analyzed your recent activity. You have 5 urgent emails and 3 high-priority tasks pending today. I recommend starting with the "Project Phoenix Update".');
      }
    }, 1500);
  };

  const handleCustomSubmit = () => {
      if (!customQuery.trim()) return;
      setLoading(true);
      // Simulate generic response for demo
      setTimeout(() => {
          setLoading(false);
          setSummary(`**Answer to:** "${customQuery}"\n\nI have processed your request. Here are the relevant insights based on the current context (${context}). \n\n- No critical flags found.\n- Action items are within normal parameters.`);
          setCustomQuery('');
      }, 1500);
  }

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center h-48 space-y-4">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-gray-500 animate-pulse">Analyzing context...</p>
        </div>
      );
    }

    if (summary) {
      return (
        <div className="space-y-4 animate-fadeIn">
          <div className="prose prose-sm prose-blue text-gray-600">
            {summary.split('\n').map((line, i) => (
               <p key={i} dangerouslySetInnerHTML={{__html: line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900">$1</strong>')}}></p>
            ))}
          </div>
           <div className="flex gap-2 mt-4">
            <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs font-medium text-gray-700 transition-colors">
                Copy
            </button>
            <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs font-medium text-gray-700 transition-colors">
                Draft Reply
            </button>
           </div>
        </div>
      );
    }

    // Default empty states based on context
    if (context === 'dashboard') {
        return (
             <div className="space-y-6">
                 <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <p className="text-sm text-blue-800 leading-relaxed">
                        Your AI agent is processing new emails. Key insights will appear here shortly.
                    </p>
                 </div>
                 <div className="space-y-4 pt-4 border-t border-gray-100">
                     <div className="flex justify-between items-center">
                         <span className="text-sm text-gray-500">Unread Emails</span>
                         <span className="text-lg font-bold text-gray-900">7</span>
                     </div>
                     <div className="flex justify-between items-center">
                         <span className="text-sm text-gray-500">Requires Action</span>
                         <span className="text-lg font-bold text-gray-900">2</span>
                     </div>
                     <div className="flex justify-between items-center">
                         <span className="text-sm text-gray-500">Last Sync</span>
                         <span className="text-sm font-medium text-green-600">Just now</span>
                     </div>
                 </div>
                 <button 
                    onClick={handleGenerate}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-xl shadow-lg shadow-blue-500/30 transition-all active:scale-95"
                >
                    Generate Daily Briefing
                </button>
             </div>
        )
    }

    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-4 py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-2">
            <span className="material-symbols-outlined text-gray-400 text-3xl">Auto_awesome</span>
        </div>
        <p className="text-gray-500 text-sm max-w-[200px]">
          {data 
            ? `Ready to analyze "${data.subject || data.title || data.name}"` 
            : "Select an item to generate a summary."}
        </p>
        {data && (
          <button 
            onClick={handleGenerate}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-xl shadow-lg shadow-blue-500/30 transition-all active:scale-95"
          >
            Generate Summary
          </button>
        )}
      </div>
    );
  };

  return (
    <>
         {/* Backdrop for mobile AI panel */}
         {isAIPanelOpen && (
            <div 
                className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
                onClick={toggleAIPanel}
            />
        )}
        <div className={`
            fixed lg:static inset-y-0 right-0 z-50
            w-full sm:w-96 bg-white border-l border-gray-200 flex flex-col h-full flex-shrink-0 shadow-2xl lg:shadow-none
            transform transition-transform duration-300 ease-in-out
            ${isAIPanelOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
        `}>
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-600">smart_toy</span>
                <h2 className="text-lg font-bold text-gray-900">{title}</h2>
            </div>
             <button onClick={toggleAIPanel} className="lg:hidden text-gray-400 hover:text-gray-600">
                <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          
          <div className="flex-grow overflow-y-auto p-6">
            {renderContent()}
          </div>

          <div className="p-4 bg-gray-50 border-t border-gray-200">
             <div className="relative">
                 <input 
                    type="text" 
                    value={customQuery}
                    onChange={(e) => setCustomQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCustomSubmit()}
                    placeholder="Ask AI anything..." 
                    className="w-full bg-white border border-gray-200 rounded-xl pl-4 pr-12 py-3 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm"
                 />
                 <button 
                    onClick={handleCustomSubmit}
                    disabled={!customQuery.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                 >
                    <span className="material-symbols-outlined text-xl">send</span>
                 </button>
             </div>
             <p className="text-[10px] text-center text-gray-400 mt-2">AI can make mistakes. Please verify important info.</p>
          </div>
        </div>
    </>
  );
};