import React, { useState, useMemo } from 'react';
import { Header } from '../components/Header';
import { AIPanel } from '../components/AIPanel';
import { FILES, ACCOUNT_INITIALS, ACCOUNT_COLORS } from '../constants';
import { FileDoc } from '../types';
import { useUI } from '../context/UIContext';
import { useLocation } from 'react-router-dom';

export const Files: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<FileDoc | null>(null);
  const { toggleAIPanel, searchQuery } = useUI();
  const location = useLocation();

  const displayedFiles = useMemo(() => {
    let files = FILES;
    if (searchQuery) {
        files = files.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    if (location.state?.filter === 'random' && !searchQuery) {
      return [...files].sort(() => 0.5 - Math.random()).slice(0, 5);
    }
    return files;
  }, [location.state, searchQuery]);

  const handleFileClick = (file: FileDoc) => {
    setSelectedFile(file);
    if (window.innerWidth < 1024) {
        toggleAIPanel();
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      <Header title="Documents" />
      <div className="flex flex-grow overflow-hidden relative">
        <main className="flex-grow p-4 lg:p-8 overflow-y-auto bg-gray-50/50 w-full">
          <div className="max-w-5xl mx-auto">
             {location.state?.filter === 'random' && !searchQuery && (
                 <div className="mb-4 text-sm text-gray-500 bg-blue-50 p-3 rounded-lg border border-blue-100 flex items-center gap-2">
                    <span className="material-symbols-outlined text-blue-500 text-lg">shuffle</span>
                    Showing random documents.
                 </div>
             )}
             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                            <tr className="border-b border-gray-100 bg-gray-50/50">
                                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">File Name</th>
                                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Last Modified</th>
                                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Account</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {displayedFiles.length > 0 ? displayedFiles.map(file => (
                                <tr 
                                    key={file.id} 
                                    onClick={() => handleFileClick(file)}
                                    className={`group hover:bg-blue-50/50 cursor-pointer transition-colors ${selectedFile?.id === file.id ? 'bg-blue-50' : ''}`}
                                >
                                    <td className="py-4 px-6">
                                        <div className="flex items-center">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 text-white font-bold text-xs shadow-md bg-${ACCOUNT_COLORS[file.account]}-500 flex-shrink-0`}>
                                                {ACCOUNT_INITIALS[file.account]}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">{file.name}</span>
                                                <span className="text-xs text-gray-400 uppercase">{file.type}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-500 whitespace-nowrap">
                                        {file.date}
                                    </td>
                                    <td className="py-4 px-6 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <span className={`w-2 h-2 rounded-full mr-2 bg-${ACCOUNT_COLORS[file.account]}-500`}></span>
                                            <span className={`text-sm font-medium text-${ACCOUNT_COLORS[file.account]}-600`}>
                                                {file.account}
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={3} className="p-8 text-center text-gray-500">
                                        No files found matching "{searchQuery}"
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
             </div>
          </div>
        </main>
        <AIPanel context="file" data={selectedFile} />
      </div>
    </div>
  );
};