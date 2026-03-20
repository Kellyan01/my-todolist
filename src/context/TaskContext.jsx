import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import TaskService from '../services/TaskService.js';
import { useAuth } from './AuthContext.jsx';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const loadData = useCallback(() => {
    if (!user) {
      setTasks([]);
      setCategories([]);
      return;
    }
    setTasks(TaskService.getTasks(user.id));
    setCategories(TaskService.getCategories(user.id));
  }, [user]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const createTask = (data) => {
    TaskService.createTask(user.id, data);
    loadData();
  };

  const updateTask = (taskId, updates) => {
    TaskService.updateTask(user.id, taskId, updates);
    loadData();
  };

  const deleteTask = (taskId) => {
    TaskService.deleteTask(user.id, taskId);
    loadData();
  };

  const addCategory = (name) => {
    TaskService.addCategory(user.id, name);
    loadData();
  };

  const deleteCategory = (name) => {
    TaskService.deleteCategory(user.id, name);
    if (selectedCategory === name) setSelectedCategory(null);
    loadData();
  };

  const filteredTasks = selectedCategory
    ? tasks.filter((t) => t.category === selectedCategory)
    : tasks;

  return (
    <TaskContext.Provider
      value={{
        tasks: filteredTasks,
        allTasks: tasks,
        categories,
        selectedCategory,
        setSelectedCategory,
        createTask,
        updateTask,
        deleteTask,
        addCategory,
        deleteCategory,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks doit être utilisé dans un TaskProvider');
  return ctx;
};
