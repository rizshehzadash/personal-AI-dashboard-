import React, { useState, useMemo } from 'react';
import { Header } from '../components/Header';
import { AIPanel } from '../components/AIPanel';
import { EMAILS, ACCOUNT_COLORS } from '../constants';
import { Email } from '../types';
import { useUI } from '../context/UIContext';
import { useLocation } from 'react-router-dom';

export const Emails: React.FC = () => {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const { toggleAIPanel, searchQuery } = useUI();
  const location = useLocation();

  const displayedEmails = useMemo(() => {
    let emails = EMAILS;
    
    // Filter by search query
    if (searchQuery) {
        emails = emails.filter(e => 
            e.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
            e.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
            e.preview.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    if (location.state?.filter === 'random' && !searchQuery) {
      // Shuffle and pick 5 only if not searching
      return [...emails].sort(() => 0.5 - Math.random()).slice(0, 5);
    }
    return emails;
  }, [location.state, searchQuery]);

  const handleEmailClick = (email: Email) => {
    setSelectedEmail(email);
    // On mobile, automatically open AI panel to show details/insights if desired
    if (window.innerWidth < 1024) {
        toggleAIPanel();
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      <Header title="Emails" />
      <div className="flex flex-grow overflow-hidden relative">
        <main className="flex-grow p-4 lg:p-8 overflow-y-auto bg-gray-50/50 w-full">
          <div className="max-w-4xl mx-auto space-y-4">
             {location.state?.filter === 'random' && !searchQuery && (
                <div className="mb-4 text-sm text-gray-500 bg-blue-50 p-3 rounded-lg border border-blue-100 flex items-center gap-2">
                    <span className="material-symbols-outlined text-blue-500 text-lg">shuffle</span>
                    Showing random urgent emails for review.
                </div>
            )}
            {displayedEmails.length > 0 ? displayedEmails.map((email) => (
              <div
                key={email.id}
                onClick={() => handleEmailClick(email)}
                className={`bg-white p-5 rounded-xl shadow-sm border-l-4 cursor-pointer transition-all hover:shadow-md hover:translate-x-1 ${
                    selectedEmail?.id === email.id ? 'ring-2 ring-blue-500 ring-offset-2' : ''
                } border-${ACCOUNT_COLORS[email.account]}-500`}
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-1 gap-1">
                  <div>
                    <h3 className={`font-semibold text-gray-900 ${!email.read ? 'flex items-center gap-2' : ''}`}>
                         {email.subject}
                         {!email.read && <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></span>}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                        {email.sender} <span className="text-gray-300 mx-2 hidden sm:inline">|</span> 
                        <span className="block sm:inline mt-1 sm:mt-0 text-xs sm:text-sm">{email.account}</span>
                    </p>
                  </div>
                  <span className="text-xs font-medium text-gray-400 whitespace-nowrap">{email.date}</span>
                </div>
                <p className="text-sm text-gray-600 mt-3 line-clamp-2 pl-4 border-l-2 border-gray-100">
                    {email.preview}
                </p>
              </div>
            )) : (
                <div className="p-8 text-center text-gray-500">
                    No emails found matching "{searchQuery}"
                </div>
            )}
          </div>
        </main>
        <AIPanel context="email" data={selectedEmail} />
      </div>
    </div>
  );
};