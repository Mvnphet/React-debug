import React, { useEffect, useRef } from 'react';
import { Terminal, Activity, XCircle } from 'lucide-react';
import { DebugLog } from '../types';

interface DebugConsoleProps {
  logs: DebugLog[];
  onClear: () => void;
}

const DebugConsole: React.FC<DebugConsoleProps> = ({ logs, onClear }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="flex flex-col h-full bg-slate-950 border border-slate-800 rounded-lg overflow-hidden shadow-xl">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center space-x-2 text-indigo-400">
          <Terminal size={18} />
          <span className="font-mono text-sm font-semibold">System Events & State Logger</span>
        </div>
        <button 
          onClick={onClear}
          className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-red-400 transition-colors"
          title="Clear Console"
        >
          <XCircle size={16} />
        </button>
      </div>
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-xs">
        {logs.length === 0 ? (
          <div className="text-slate-600 text-center italic mt-10">
            No events logged yet. Interact with the app to see state changes.
          </div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="flex space-x-2 animate-fadeIn">
              <span className="text-slate-500">[{log.timestamp}]</span>
              <span className={`font-bold ${
                log.action === 'ERROR' ? 'text-red-500' : 
                log.action === 'MOUNT' ? 'text-green-500' : 
                log.action === 'UPDATE' ? 'text-blue-400' : 'text-yellow-500'
              }`}>
                {log.component}
              </span>
              <span className="text-slate-300">::</span>
              <span className="text-slate-200">{log.action}</span>
              <span className="text-slate-500">-</span>
              <span className="text-slate-400 break-all">{log.details}</span>
            </div>
          ))
        )}
      </div>
      
      <div className="px-4 py-1 bg-slate-900 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between">
        <span><Activity size={10} className="inline mr-1"/>Live Monitoring</span>
        <span>{logs.length} events</span>
      </div>
    </div>
  );
};

export default DebugConsole;