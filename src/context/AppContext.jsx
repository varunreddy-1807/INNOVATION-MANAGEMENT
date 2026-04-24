import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('timeforge_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    const storedTasks = localStorage.getItem('timeforge_tasks');
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('timeforge_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const login = (email, password) => {
    const fakeToken = btoa(email + password);
    const userData = { email, token: fakeToken, name: email.split('@')[0] };
    setUser(userData);
    localStorage.setItem('timeforge_user', JSON.stringify(userData));
    return true;
  };

  const register = (name, email, password) => {
    const fakeToken = btoa(email + password);
    const userData = { email, token: fakeToken, name };
    setUser(userData);
    localStorage.setItem('timeforge_user', JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('timeforge_user');
  };

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now().toString(), timeSpent: 0 }]);
  };

  const updateTask = (id, updatedTask) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, ...updatedTask } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        tasks,
        addTask,
        updateTask,
        deleteTask,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
