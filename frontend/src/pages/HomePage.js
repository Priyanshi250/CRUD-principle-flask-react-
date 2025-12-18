import React, { useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import TaskList from '../components/tasks/TaskList';
import TaskForm from '../components/tasks/TaskForm';
import CommentList from '../components/comments/CommentList';

const HomePage = ({ 
  tasks, 
  loading, 
  onTaskSubmit, 
  onTaskDelete, 
  onViewComments, 
  comments, 
  editingTask, 
  setEditingTask 
}) => {
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const handleTaskSubmit = (taskData) => {
    onTaskSubmit(taskData);
    setEditingTask(null);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  const handleViewComments = (taskId) => {
    setSelectedTaskId(selectedTaskId === taskId ? null : taskId);
    onViewComments(taskId);
  };

  return (
    <div className="home-page">
      <h1 className="mb-4">Task Manager</h1>
      
      <Row>
        <Col lg={4} className="mb-4">
          <TaskForm 
            task={editingTask}
            onSubmit={handleTaskSubmit}
            onCancel={handleCancelEdit}
            isEditing={!!editingTask}
          />
        </Col>
        
        <Col lg={8}>
          <TaskList 
            tasks={tasks}
            loading={loading}
            onTaskDelete={onTaskDelete}
            onViewComments={handleViewComments}
            comments={comments}
            onEditTask={setEditingTask}
          />
          
          {selectedTaskId && (
            <div className="mt-4">
              <CommentList 
                taskId={selectedTaskId} 
                onCommentAdded={() => {
                  // Refresh comments after adding a new one
                  onViewComments(selectedTaskId);
                }}
              />
            </div>
          )}
        </Col>
      </Row>
    </div>
  );
};

export default HomePage;
