import React, { useState } from 'react';
import { Header } from '../components/Header';
import { AIPanel } from '../components/AIPanel';

const Toggle = ({ label, checked, onChange }: { label: string; checked?: boolean; onChange?: () => void }) => (
    <div className="flex items-center justify-between py-3">
        <span className="text-gray-700 font-medium">{label}</span>
        <label className="relative inline-flex items-center cursor-pointer">
            <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={checked} 
                onChange={onChange} 
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
        </label>
    </div>
);

export const Settings: React.FC = () => {
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);
  const [summaryNotif, setSummaryNotif] = useState(true);
  const [dataSharing, setDataSharing] = useState(true);

  return (
    <div className="flex flex-col h-full w-full">
      <Header title="Settings" />
      <div className="flex flex-grow overflow-hidden">
        <main className="flex-grow p-8 overflow-y-auto bg-gray-50/50">
          <div className="max-w-3xl mx-auto space-y-8">
            
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Account Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">Full Name</label>
                        <input type="text" defaultValue="Andre Ullola" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">Email Address</label>
                        <input type="email" defaultValue="andre.ullola@example.com" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">Password</label>
                    <button className="px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium rounded-lg border border-gray-200 transition-colors">
                        Change Password
                    </button>
                </div>
            </section>

            <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Notification Preferences</h3>
                <div className="divide-y divide-gray-50">
                    <Toggle label="Email Notifications" checked={emailNotif} onChange={() => setEmailNotif(!emailNotif)} />
                    <Toggle label="Push Notifications" checked={pushNotif} onChange={() => setPushNotif(!pushNotif)} />
                    <Toggle label="Weekly Summary Email" checked={summaryNotif} onChange={() => setSummaryNotif(!summaryNotif)} />
                </div>
            </section>

             <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Privacy Settings</h3>
                <div className="mb-6">
                    <Toggle label="Data Sharing with AI Model" checked={dataSharing} onChange={() => setDataSharing(!dataSharing)} />
                </div>
                <div className="pt-4 border-t border-gray-50">
                    <button className="text-red-600 font-medium hover:text-red-700 text-sm bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition-colors">
                        Delete Account
                    </button>
                </div>
            </section>
            
            <div className="flex justify-end">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-xl shadow-lg shadow-blue-500/20 transition-transform active:scale-95">
                    Save Changes
                </button>
            </div>

          </div>
        </main>
        <AIPanel context="settings" data={{}} />
      </div>
    </div>
  );
};