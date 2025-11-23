import React, { useState, useCallback, useEffect } from 'react';
import TaskManager from './components/TaskManager';
import DebugConsole from './components/DebugConsole';
import AIAssistant from './components/AIAssistant';
import { DebugLog } from './types';
import { Bug, Layout, Code2 } from 'lucide-react';

const App: React.FC = () => {
  const [logs, setLogs] = useState<DebugLog[]>([]);
  const [activeTab, setActiveTab] = useState<'console' | 'ai'>('console');

  // Centralized logging function passed down as props
  const logEvent = useCallback((component: string, action: string, details: string) => {
    const newLog: DebugLog = {
      id: crypto.randomUUID(),
      timestamp: new Date().toLocaleTimeString(),
      component,
      action,
      details
    };
    setLogs(prev => [...prev.slice(-49), newLog]); // Keep last 50 logs
  }, []);

  useEffect(() => {
    logEvent('App', 'MOUNT', 'Application mounted successfully.');
  }, [logEvent]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Navbar */}
      <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
              <Bug className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                React Debug Master
              </h1>
              <p className="text-xs text-slate-500">Checkpoint Solution v1.0.0</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-full border border-slate-700">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span>System Nominal</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Task Manager (The App) */}
        <section className="lg:col-span-7 h-[600px] lg:h-[calc(100vh-8rem)]">
           <TaskManager logEvent={logEvent} />
        </section>

        {/* Right Column: Tools (Console/AI) */}
        <section className="lg:col-span-5 h-[600px] lg:h-[calc(100vh-8rem)] flex flex-col gap-4">
          
          {/* Tool Switcher */}
          <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => setActiveTab('console')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === 'console' 
                  ? 'bg-slate-800 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layout size={16} />
              State Console
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === 'ai' 
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/20' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Code2 size={16} />
              AI Assistant
            </button>
          </div>

          {/* Tool Content */}
          <div className="flex-1 overflow-hidden relative">
            {activeTab === 'console' ? (
              <DebugConsole logs={logs} onClear={() => setLogs([])} />
            ) : (
              <AIAssistant />
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;