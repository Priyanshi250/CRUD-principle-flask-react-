import { useState, useEffect, useCallback } from 'react';
import { 
  getTasks, 
  createTask as createTaskApi, 
  updateTask as updateTaskApi, 
  deleteTask as deleteTaskApi 
} from '../services/taskService';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all tasks
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Failed to load tasks. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a new task
  const addTask = async (taskData) => {
    try {
      const newTask = await createTaskApi(taskData);
      setTasks(prevTasks => [...prevTasks, newTask]);
      return newTask;
    } catch (err) {
      console.error('Error creating task:', err);
      throw err;
    }
  };

  // Update an existing task
  const updateTask = async (taskId, taskData) => {
    try {
      const updatedTask = await updateTaskApi(taskId, taskData);
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === taskId ? { ...task, ...updatedTask } : task
        )
      );
      return updatedTask;
    } catch (err) {
      console.error(`Error updating task ${taskId}:`, err);
      throw err;
    }
  };

  // Delete a task
  const deleteTask = async (taskId) => {
    try {
      await deleteTaskApi(taskId);
      setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    } catch (err) {
      console.error(`Error deleting task ${taskId}:`, err);
      throw err;
    }
  };

  // Toggle task completion status
  const toggleTaskCompletion = async (taskId, currentStatus) => {
    try {
      const updatedTask = await updateTaskApi(taskId, { 
        completed: !currentStatus 
      });
      
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === taskId ? { ...task, completed: updatedTask.completed } : task
        )
      );
      
      return updatedTask;
    } catch (err) {
      console.error(`Error toggling task ${taskId} completion:`, err);
      throw err;
    }
  };

  // Initial data fetch
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
    refreshTasks: fetchTasks
  };
};

export default useTasks;
