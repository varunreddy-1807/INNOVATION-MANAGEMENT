import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { Target, TrendingUp, Clock, CheckCircle } from 'lucide-react';

const Analytics = () => {
  const { tasks } = useAppContext();

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    let timeByPriority = { high: 0, medium: 0, low: 0 };
    tasks.forEach(t => {
      if (t.timeSpent && t.priority) {
        timeByPriority[t.priority] += t.timeSpent;
      }
    });

    return { total, completed, pending, completionRate, timeByPriority };
  }, [tasks]);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${h}h ${m}m`;
  };

  const totalTime = stats.timeByPriority.high + stats.timeByPriority.medium + stats.timeByPriority.low;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-500 mt-1">Insights into your productivity.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
            <Target className="w-5 h-5 mr-2 text-indigo-600" /> Task Completion
          </h2>
          <div className="flex items-center justify-center py-6">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-100"
                  strokeWidth="3"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-indigo-600 transition-all duration-1000 ease-out"
                  strokeDasharray={`${stats.completionRate}, 100`}
                  strokeWidth="3"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-gray-900">{stats.completionRate}%</span>
                <span className="text-sm font-medium text-gray-500">Completed</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-green-50 p-4 rounded-xl border border-green-100 text-center">
              <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-700">{stats.completed}</div>
              <div className="text-xs font-medium text-green-600 uppercase">Done</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 text-center">
              <TrendingUp className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-yellow-700">{stats.pending}</div>
              <div className="text-xs font-medium text-yellow-600 uppercase">Pending</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
            <Clock className="w-5 h-5 mr-2 text-indigo-600" /> Time by Priority
          </h2>
          
          <div className="space-y-6 mt-4">
            {['high', 'medium', 'low'].map((priority) => {
              const time = stats.timeByPriority[priority] || 0;
              const percentage = totalTime > 0 ? Math.round((time / totalTime) * 100) : 0;
              const colors = {
                high: 'bg-red-500',
                medium: 'bg-yellow-500',
                low: 'bg-green-500'
              };
              
              return (
                <div key={priority}>
                  <div className="flex justify-between items-end mb-2">
                    <div>
                      <span className="text-sm font-semibold text-gray-700 capitalize">{priority} Priority</span>
                      <p className="text-xs text-gray-500">{formatTime(time)}</p>
                    </div>
                    <span className="text-sm font-bold text-gray-900">{percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                    <div className={`${colors[priority]} h-2.5 rounded-full transition-all duration-1000 ease-out`} style={{ width: `${percentage}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>

          {totalTime === 0 && (
            <div className="mt-8 text-center text-gray-500 bg-gray-50 rounded-xl p-6 border border-gray-100">
              No time tracked yet. Start tracking time on your tasks to see insights!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
