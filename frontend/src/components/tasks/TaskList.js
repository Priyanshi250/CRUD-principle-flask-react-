import React from 'react';
import { Card, Button, Spinner, Alert } from 'react-bootstrap';
import { FaEdit, FaTrash, FaComments } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const TaskList = ({ 
  tasks, 
  loading, 
  onTaskDelete, 
  onViewComments, 
  comments, 
  onEditTask 
}) => {
  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <Card className="text-center p-4">
        <Card.Body>
          <Card.Text className="text-muted">
            No tasks found. Create your first task to get started!
          </Card.Text>
        </Card.Body>
      </Card>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <Card key={task.id} className="mb-3 task-card">
          <Card.Body>
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <Card.Title className="mb-1">{task.title}</Card.Title>
                {task.description && (
                  <Card.Text className="text-muted mb-2">
                    {task.description}
                  </Card.Text>
                )}
                <div className="d-flex align-items-center text-muted small mb-2">
                  <span className="me-2">
                    Created: {new Date(task.created_at).toLocaleDateString()}
                  </span>
                  {task.updated_at !== task.created_at && (
                    <span>
                      Updated: {new Date(task.updated_at).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
              <div className="d-flex gap-2">
                <Button
                  variant="outline-primary"
                  size="sm"
                  as={Link}
                  to={`/tasks/${task.id}`}
                >
                  <FaComments className="me-1" /> View
                </Button>
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={() => onEditTask(task)}
                >
                  <FaEdit className="me-1" /> Edit
                </Button>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => onTaskDelete(task.id)}
                >
                  <FaTrash className="me-1" /> Delete
                </Button>
              </div>
            </div>
            
            <div className="mt-2">
              <Button
                variant="link"
                className="p-0 text-decoration-none"
                onClick={() => onViewComments(task.id)}
              >
                <FaComments className="me-1" />
                {comments[task.id] ? 'Hide Comments' : 'View Comments'}
                {task.comments_count > 0 && (
                  <span className="badge bg-secondary ms-1">
                    {task.comments_count}
                  </span>
                )}
              </Button>
            </div>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
};

export default TaskList;
