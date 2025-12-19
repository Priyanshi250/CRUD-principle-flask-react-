import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Container, Alert } from 'react-bootstrap';

// Services
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from './services/taskService';

import {
  getTaskComments,
  addComment,
  updateComment,
  deleteComment
} from './services/commentService';

// Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Pages
import HomePage from './pages/HomePage';
import TaskDetailPage from './pages/TaskDetailPage';
import NotFoundPage from './pages/NotFoundPage';

// Styles
import './App.css';

function App() {
  // Application state
  const [state, setState] = useState({
    tasks: [],
    comments: {},
    loading: true,
    error: null,
    editingTask: null
  });
  
  const location = useLocation();

  // Load tasks when component mounts
  useEffect(() => {
    const initializeApp = async () => {
      try {
        const taskList = await getTasks();
        setState(prev => ({
          ...prev,
          tasks: taskList,
          loading: false
        }));
      } catch (err) {
        showError('Failed to load tasks. Please refresh the page.');
      }
    };

    initializeApp();
  }, []);

  // Handle errors consistently
  const showError = useCallback((message) => {
    console.error(message);
    setState(prev => ({
      ...prev,
      error: message,
      loading: false
    }));
    
    // Clear error after 5 seconds
    setTimeout(() => {
      setState(prev => ({ ...prev, error: null }));
    }, 5000);
  }, []);

  // Handle task submission (create/update)
  const handleTaskSubmit = async (taskData) => {
    try {
      setState(prev => ({ ...prev, loading: true }));
      
      if (state.editingTask) {
        const updatedTask = await updateTask(state.editingTask.id, taskData);
        setState(prev => ({
          ...prev,
          tasks: prev.tasks.map(task => 
            task.id === state.editingTask.id ? updatedTask : task
          ),
          editingTask: null,
          loading: false
        }));
      } else {
        const newTask = await createTask(taskData);
        setState(prev => ({
          ...prev,
          tasks: [...prev.tasks, newTask],
          loading: false
        }));
      }
    } catch (err) {
      showError('Failed to save task. Please try again.');
    }
  };

  // Handle task deletion
  const handleTaskDelete = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      setState(prev => ({ ...prev, loading: true }));
      await deleteTask(taskId);
      
      setState(prev => ({
        ...prev,
        tasks: prev.tasks.filter(task => task.id !== taskId),
        loading: false
      }));
    } catch (err) {
      showError('Failed to delete task. Please try again.');
    }
  };

  // Load comments for a specific task
  const loadTaskComments = useCallback(async (taskId) => {
    try {
      const taskComments = await getTaskComments(taskId);
      setState(prev => ({
        ...prev,
        comments: {
          ...prev.comments,
          [taskId]: taskComments
        }
      }));
    } catch (err) {
      showError('Failed to load comments for this task.');
    }
  }, []);

  // Handle comment operations
  const handleCommentAction = {
    // Add a new comment
    add: async (taskId, content) => {
      try {
        const newComment = await addComment(taskId, { content });
        setState(prev => ({
          ...prev,
          comments: {
            ...prev.comments,
            [taskId]: [...(prev.comments[taskId] || []), newComment]
          }
        }));
        return true;
      } catch (err) {
        showError('Failed to add comment.');
        return false;
      }
    },

    // Update an existing comment
    update: async (comment) => {
      try {
        const updatedComment = await updateComment(comment.id, {
          content: comment.content
        });

        setState(prev => ({
          ...prev,
          comments: {
            ...prev.comments,
            [comment.task_id]: prev.comments[comment.task_id]?.map(c => 
              c.id === comment.id ? updatedComment : c
            )
          }
        }));
        return true;
      } catch (err) {
        showError('Failed to update comment.');
        return false;
      }
    },

    // Delete a comment
    delete: async (comment) => {
      if (!window.confirm('Are you sure you want to delete this comment?')) {
        return false;
      }

      try {
        await deleteComment(comment.id);
        
        setState(prev => ({
          ...prev,
          comments: {
            ...prev.comments,
            [comment.task_id]: prev.comments[comment.task_id]?.filter(
              c => c.id !== comment.id
            )
          }
        }));
        return true;
      } catch (err) {
        showError('Failed to delete comment.');
        return false;
      }
    }
  };

  return (
    <div className="app d-flex flex-column min-vh-100">
      <Header />
      
      <main className="flex-grow-1 py-4">
        <Container>
          {/* Error Alert */}
          {state.error && (
            <Alert 
              variant="danger" 
              onClose={() => setState(prev => ({ ...prev, error: null }))}
              dismissible
              className="mb-4"
            >
              {state.error}
            </Alert>
          )}
          
          <Routes>
            <Route 
              path="/" 
              element={
                <HomePage 
                  tasks={state.tasks} 
                  loading={state.loading}
                  onTaskSubmit={handleTaskSubmit}
                  onTaskDelete={handleTaskDelete}
                  onViewComments={loadTaskComments}
                  comments={state.comments}
                  editingTask={state.editingTask}
                  setEditingTask={(task) => setState(prev => ({ ...prev, editingTask: task }))}
                />
              } 
            />
            
            <Route 
              path="/tasks/:id" 
              element={
                <TaskDetailPage 
                  tasks={state.tasks}
                  comments={state.comments}
                  onCommentAction={handleCommentAction}
                  key={location.pathname} // Force re-render on route change
                />
              } 
            />
            
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Container>
      </main>
      
      <Footer className="mt-auto" />
    </div>
  );
}

export default App;
