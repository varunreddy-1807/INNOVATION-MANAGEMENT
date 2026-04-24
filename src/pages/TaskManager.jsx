import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../context/AppContext';
import { Plus, Trash2, Edit2, Play, Square, Check, X, Clock } from 'lucide-react';

const TaskManager = () => {
  const { tasks, addTask, updateTask, deleteTask } = useAppContext();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [activeTimerId, setActiveTimerId] = useState(null);
  
  const timerRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    status: 'pending'
  });

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  const handleTimerStart = (taskId) => {
    if (activeTimerId === taskId) {
      clearInterval(timerRef.current);
      setActiveTimerId(null);
      return;
    }

    if (activeTimerId) {
      clearInterval(timerRef.current);
    }

    setActiveTimerId(taskId);
    timerRef.current = setInterval(() => {
      updateTask(taskId, {
        timeSpent: (tasks.find(t => t.id === taskId)?.timeSpent || 0) + 1
      });
    }, 1000);
  };

  const handleTimerStop = () => {
    clearInterval(timerRef.current);
    setActiveTimerId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateTask(editingId, formData);
      setEditingId(null);
    } else {
      addTask(formData);
    }
    setFormData({ title: '', description: '', priority: 'medium', dueDate: '', status: 'pending' });
    setIsAdding(false);
  };

  const handleEdit = (task) => {
    setFormData(task);
    setEditingId(task.id);
    setIsAdding(true);
  };

  const handleDelete = (id) => {
    if (activeTimerId === id) handleTimerStop();
    deleteTask(id);
  };

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Task Manager</h1>
          <p className="text-gray-500 mt-1">Organize your work and track time.</p>
        </div>
        <button
          onClick={() => { setIsAdding(true); setEditingId(null); setFormData({ title: '', description: '', priority: 'medium', dueDate: '', status: 'pending' }); }}
          className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          <span>New Task</span>
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 animate-in fade-in slide-in-from-top-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900">{editingId ? 'Edit Task' : 'Create New Task'}</h2>
            <button onClick={() => setIsAdding(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all outline-none"
                  placeholder="What needs to be done?"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all outline-none min-h-[100px]"
                  placeholder="Add some details..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all outline-none"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all outline-none"
                />
              </div>
            </div>
            <div className="flex justify-end pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-5 py-2.5 text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 font-medium rounded-lg mr-3 transition-colors shadow-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-sm"
              >
                {editingId ? 'Update Task' : 'Save Task'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {tasks.map(task => (
          <div key={task.id} className={`bg-white p-5 rounded-xl shadow-sm border transition-all ${activeTimerId === task.id ? 'border-indigo-400 ring-1 ring-indigo-400' : 'border-gray-200 hover:shadow-md'}`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1 flex items-start space-x-4">
                <button 
                  onClick={() => updateTask(task.id, { status: task.status === 'completed' ? 'pending' : 'completed' })}
                  className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${task.status === 'completed' ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 hover:border-green-500'}`}
                >
                  {task.status === 'completed' && <Check className="w-4 h-4" />}
                </button>
                <div className="flex-1 min-w-0">
                  <h3 className={`text-lg font-semibold truncate ${task.status === 'completed' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{task.title}</h3>
                  {task.description && <p className="text-gray-500 text-sm mt-1 line-clamp-2">{task.description}</p>}
                  
                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${getPriorityColor(task.priority)}`}>
                      {task.priority || 'Medium'}
                    </span>
                    {task.dueDate && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200 flex items-center">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-6 md:border-l md:border-gray-100 md:pl-6">
                <div className="flex flex-col items-center">
                  <span className={`text-2xl font-mono tracking-tight font-bold ${activeTimerId === task.id ? 'text-indigo-600' : 'text-gray-700'}`}>
                    {formatTime(task.timeSpent || 0)}
                  </span>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Time Spent</p>
                </div>
                
                <div className="flex items-center space-x-2">
                  {activeTimerId === task.id ? (
                    <button onClick={handleTimerStop} className="p-2.5 bg-red-100 text-red-600 hover:bg-red-200 rounded-lg transition-colors" title="Stop Timer">
                      <Square className="w-5 h-5 fill-current" />
                    </button>
                  ) : (
                    <button 
                      onClick={() => handleTimerStart(task.id)} 
                      disabled={task.status === 'completed'}
                      className={`p-2.5 rounded-lg transition-colors ${task.status === 'completed' ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200'}`}
                      title={task.status === 'completed' ? "Timer disabled for completed task" : "Start Timer"}
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </button>
                  )}
                  
                  <div className="h-8 w-px bg-gray-200 mx-2"></div>
                  
                  <button onClick={() => handleEdit(task)} className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Edit">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(task.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {tasks.length === 0 && !isAdding && (
          <div className="py-16 text-center border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50">
            <Clock className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No tasks yet</h3>
            <p className="text-gray-500 max-w-sm mx-auto mb-6">Create a task to start tracking your time and organizing your workday.</p>
            <button
              onClick={() => setIsAdding(true)}
              className="inline-flex items-center space-x-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
            >
              <Plus className="w-5 h-5" />
              <span>Create your first task</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskManager;
