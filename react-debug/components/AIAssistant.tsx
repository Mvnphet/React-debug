import React, { useState } from 'react';
import { Bot, Send, Code2, Sparkles, Loader2 } from 'lucide-react';
import { analyzeCodeWithGemini } from '../services/geminiService';
import { ChatMessage } from '../types';
import ReactMarkdown from 'react-markdown';

const AIAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Bonjour! I am your AI Debugging Assistant. Paste your React code component below or ask me about an error you are facing." }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    if ((!query.trim() && !codeSnippet.trim()) || isLoading) return;

    const userMessage: ChatMessage = { 
      role: 'user', 
      text: query ? `${query}\n\nCode:\n${codeSnippet}` : `Analyze this code:\n${codeSnippet}` 
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await analyzeCodeWithGemini(codeSnippet, query);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error connecting to the debugging service.", isError: true }]);
    } finally {
      setIsLoading(false);
      setQuery('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-800 rounded-lg border border-slate-700 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3 text-white">
          <div className="p-2 bg-white/20 rounded-full backdrop-blur-sm">
            <Bot size={24} />
          </div>
          <div>
            <h2 className="font-bold text-lg">AI Debugger</h2>
            <p className="text-indigo-100 text-xs opacity-90">Powered by Gemini 2.5</p>
          </div>
        </div>
        <Sparkles className="text-yellow-300 opacity-75 animate-pulse" />
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] rounded-2xl px-4 py-3 ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-br-none' 
                : 'bg-slate-700 text-slate-200 rounded-bl-none border border-slate-600'
            }`}>
              <div className="prose prose-invert prose-sm max-w-none">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-700 rounded-2xl rounded-bl-none px-4 py-3 border border-slate-600 flex items-center space-x-2">
              <Loader2 className="animate-spin text-indigo-400" size={16} />
              <span className="text-slate-400 text-sm">Analyzing potential bugs...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-slate-800 border-t border-slate-700 space-y-3">
        <div className="relative">
          <Code2 className="absolute top-3 left-3 text-slate-500" size={16} />
          <textarea
            value={codeSnippet}
            onChange={(e) => setCodeSnippet(e.target.value)}
            placeholder="Paste your React component code here..."
            className="w-full bg-slate-950 text-slate-300 text-sm rounded-lg pl-10 pr-3 py-2 border border-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-transparent min-h-[80px] font-mono resize-none"
          />
        </div>
        <div className="flex space-x-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
            placeholder="Describe the bug (e.g., 'Infinite loop in useEffect')..."
            className="flex-1 bg-slate-950 text-white rounded-lg px-4 py-2 border border-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <button
            onClick={handleAnalyze}
            disabled={isLoading || (!query && !codeSnippet)}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;