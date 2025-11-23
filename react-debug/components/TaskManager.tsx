import React, { useState, useMemo, useCallback } from 'react';
import { Plus, Check, Trash2, Clock, AlertCircle, Filter } from 'lucide-react';
import { Task, FilterStatus } from '../types';

interface TaskManagerProps {
  logEvent: (component: string, action: string, details: string) => void;
}

const TaskManager: React.FC<TaskManagerProps> = ({ logEvent }) => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Debug the Context Provider', description: 'Check for unnecessary re-renders in the main provider.', isComplete: true, priority: 'high', createdAt: Date.now() },
    { id: '2', title: 'Fix Infinite Loop', description: 'The useEffect in UserProfile is looping.', isComplete: false, priority: 'high', createdAt: Date.now() },
    { id: '3', title: 'Refactor Props', description: 'Drilling props down 5 levels needs to stop.', isComplete: false, priority: 'medium', createdAt: Date.now() },
  ]);
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Derived state (filtered tasks) - efficiently recalculated only when deps change
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filter === 'active') return !task.isComplete;
      if (filter === 'completed') return task.isComplete;
      return true;
    });
  }, [tasks, filter]);

  // Handlers wrapped in useCallback to prevent unnecessary child re-renders
  const addTask = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: newTaskTitle,
      description: 'New task added via manager',
      isComplete: false,
      priority: 'medium',
      createdAt: Date.now()
    };

    setTasks(prev => [...prev, newTask]);
    setNewTaskTitle('');
    logEvent('TaskManager', 'UPDATE', `Added task: ${newTask.title}`);
  }, [newTaskTitle, logEvent]);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, isComplete: !t.isComplete } : t
    ));
    logEvent('TaskManager', 'UPDATE', `Toggled task ID: ${id}`);
  }, [logEvent]);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    logEvent('TaskManager', 'UPDATE', `Deleted task ID: ${id}`);
  }, [logEvent]);

  return (
    <div className="h-full flex flex-col bg-slate-800 rounded-lg border border-slate-700 shadow-xl overflow-hidden">
      <div className="p-6 border-b border-slate-700 bg-slate-800">
        <h2 className="text-2xl font-bold text-white mb-1">Task Inspector</h2>
        <p className="text-slate-400 text-sm mb-4">Manage state and verify props propagation.</p>

        {/* Add Task Form */}
        <form onSubmit={addTask} className="flex gap-2 mb-6">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Add a new bug to fix..."
            className="flex-1 bg-slate-900 text-white rounded-lg px-4 py-2 border border-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-500"
          />
          <button 
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors font-medium"
          >
            <Plus size={18} />
            <span>Add</span>
          </button>
        </form>

        {/* Filters */}
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center text-slate-400 gap-1">
            <Filter size={14} />
            <span className="font-semibold">Filter:</span>
          </div>
          {(['all', 'active', 'completed'] as FilterStatus[]).map((f) => (
            <button
              key={f}
              onClick={() => {
                setFilter(f);
                logEvent('TaskManager', 'UPDATE', `Filter changed to: ${f}`);
              }}
              className={`px-3 py-1 rounded-full capitalize transition-all ${
                filter === f 
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/50' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-900/50">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <Clock size={48} className="mx-auto mb-3 opacity-20" />
            <p>No tasks found for this filter.</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div 
              key={task.id}
              className={`group flex items-center justify-between p-4 rounded-xl border transition-all duration-200 ${
                task.isComplete 
                  ? 'bg-slate-900/50 border-slate-800 opacity-60' 
                  : 'bg-slate-800 border-slate-700 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/5'
              }`}
            >
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    task.isComplete
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'border-slate-500 text-transparent hover:border-indigo-400'
                  }`}
                >
                  <Check size={14} strokeWidth={3} />
                </button>
                <div>
                  <h3 className={`font-medium ${task.isComplete ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                    {task.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                     <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-wider ${
                       task.priority === 'high' ? 'bg-red-500/10 text-red-400' :
                       task.priority === 'medium' ? 'bg-yellow-500/10 text-yellow-400' :
                       'bg-blue-500/10 text-blue-400'
                     }`}>
                       {task.priority}
                     </span>
                     <span className="text-xs text-slate-500">
                       ID: {task.id.slice(0,4)}...
                     </span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                title="Delete Task"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskManager;