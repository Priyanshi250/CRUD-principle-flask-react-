import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Container, Alert } from 'react-bootstrap';
import { getTasks, createTask, updateTask, deleteTask } from './services/taskService';
import { getTaskComments, addComment, updateComment, deleteComment } from './services/commentService';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import TaskDetailPage from './pages/TaskDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

function App() {
  // State management
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [comments, setComments] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch tasks on component mount
  useEffect(() => {
    loadTasks();
  }, []);

  // Load tasks from the API
  const loadTasks = async () => {
    try {
      setLoading(true);
      const taskData = await getTasks();
      setTasks(taskData);
      setError('');
    } catch (err) {
      handleError('Failed to load tasks. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  // Handle task creation and updates
  const handleTaskSubmit = async (taskData) => {
    try {
      if (editingTask) {
        await updateExistingTask(taskData);
      } else {
        await createNewTask(taskData);
      }
    } catch (err) {
      handleError('Error saving task. Please try again.');
    }
  };

  // Update an existing task
  const updateExistingTask = async (taskData) => {
    const updatedTask = await updateTask(editingTask.id, taskData);
    setTasks(tasks.map(task => 
      task.id === editingTask.id ? updatedTask : task
    ));
    setEditingTask(null);
  };

  // Create a new task
  const createNewTask = async (taskData) => {
    const newTask = await createTask(taskData);
    setTasks([...tasks, newTask]);
  };

  // Delete a task
  const handleTaskDelete = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    
    try {
      await deleteTask(taskId);
      setTasks(tasks.filter(task => task.id !== taskId));
    } catch (err) {
      handleError('Error deleting task. Please try again.');
    }
  };

  // Load comments for a task
  const loadTaskComments = async (taskId) => {
    try {
      const taskComments = await getTaskComments(taskId);
      setComments({
        ...comments,
        [taskId]: taskComments
      });
    } catch (err) {
      handleError('Failed to load comments.');
    }
  };

  // Add a new comment
  const handleAddComment = async (taskId, content) => {
    try {
      const newComment = await addComment(taskId, { content });
      setComments({
        ...comments,
        [taskId]: [...(comments[taskId] || []), newComment]
      });
    } catch (err) {
      handleError('Error adding comment.');
    }
  };

  // Update a comment
  const handleUpdateComment = async (comment) => {
    try {
      const updatedComment = await updateComment(comment.id, { 
        content: comment.content 
      });
      
      setComments({
        ...comments,
        [comment.task_id]: comments[comment.task_id].map(c => 
          c.id === comment.id ? updatedComment : c
        )
      });
    } catch (err) {
      handleError('Error updating comment.');
    }
  };

  // Delete a comment
  const handleDeleteComment = async (comment) => {
    if (!window.confirm('Delete this comment?')) return;
    
    try {
      await deleteComment(comment.id);
      setComments({
        ...comments,
        [comment.task_id]: comments[comment.task_id]
          .filter(c => c.id !== comment.id)
      });
    } catch (err) {
      handleError('Error deleting comment.');
    }
  };

  // Handle errors consistently
  const handleError = (message) => {
    setError(message);
    console.error(message);
    // Auto-hide error after 5 seconds
    setTimeout(() => setError(''), 5000);
  };

  return (
    <div className="app">
      <Header />
      
      <main className="py-4">
        <Container>
          {error && (
            <Alert 
              variant="danger" 
              onClose={() => setError('')} 
              dismissible
              className="mb-4"
            >
              {error}
            </Alert>
          )}
          
          <Routes>
            <Route 
              path="/" 
              element={
                <HomePage 
                  tasks={tasks} 
                  loading={loading}
                  onTaskSubmit={handleTaskSubmit}
                  onTaskDelete={handleTaskDelete}
                  onViewComments={loadTaskComments}
                  comments={comments}
                  editingTask={editingTask}
                  setEditingTask={setEditingTask}
                />
              } 
            />
            
            <Route 
              path="/tasks/:id" 
              element={
                <TaskDetailPage 
                  tasks={tasks}
                  comments={comments}
                  onAddComment={handleAddComment}
                  onUpdateComment={handleUpdateComment}
                  onDeleteComment={handleDeleteComment}
                />
              } 
            />
            
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Container>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
