import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';

const CalendarView = () => {
  const { tasks } = useAppContext();

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = getDaysInMonth(year, month);
  
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const tasksByDate = useMemo(() => {
    const acc = {};
    tasks.forEach(task => {
      if (task.dueDate) {
        // Simple extraction of yyyy-mm-dd
        const dateStr = task.dueDate.split('T')[0];
        if (!acc[dateStr]) acc[dateStr] = [];
        acc[dateStr].push(task);
      }
    });
    return acc;
  }, [tasks]);

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} className="min-h-[120px] bg-gray-50 p-2 border border-gray-100"></div>);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dayTasks = tasksByDate[dateStr] || [];
    const isToday = d === currentDate.getDate() && month === currentDate.getMonth() && year === currentDate.getFullYear();

    days.push(
      <div key={d} className={`min-h-[120px] bg-white p-2 border ${isToday ? 'border-2 border-indigo-500' : 'border-gray-200'} transition-all hover:bg-gray-50`}>
        <div className={`font-semibold text-sm w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-indigo-600 text-white' : 'text-gray-700'}`}>
          {d}
        </div>
        <div className="mt-2 space-y-1">
          {dayTasks.map(task => (
            <div 
              key={task.id} 
              className={`text-[10px] px-2 py-1 rounded truncate border ${task.status === 'completed' ? 'bg-gray-100 text-gray-500 border-gray-200 line-through' : 'bg-indigo-50 text-indigo-700 border-indigo-100'}`}
              title={task.title}
            >
              {task.title}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calendar View</h1>
          <p className="text-gray-500 mt-1">Your deadlines and schedule.</p>
        </div>
        <h2 className="text-xl font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-lg">
          {monthNames[month]} {year}
        </h2>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="py-3 text-center text-sm font-semibold text-gray-600 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {days}
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
