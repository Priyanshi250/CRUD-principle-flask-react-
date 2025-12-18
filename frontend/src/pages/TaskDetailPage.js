import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Container, Button, Card, Spinner, Alert } from 'react-bootstrap';
import { FaArrowLeft, FaEdit, FaTrash } from 'react-icons/fa';
import { getTaskById, updateTask, deleteTask } from '../services/taskService';
import CommentList from '../components/comments/CommentList';

const TaskDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchTask = async () => {
      try {
        setLoading(true);
        const data = await getTaskById(id);
        setTask(data);
        setFormData({
          title: data.title,
          description: data.description || ''
        });
        setError(null);
      } catch (err) {
        setError('Failed to load task. It may have been deleted or does not exist.');
        console.error('Error fetching task:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTask();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUpdateTask = async () => {
    if (validateForm()) {
      try {
        const updatedTask = await updateTask(id, formData);
        setTask(updatedTask);
        setIsEditing(false);
      } catch (err) {
        setError('Failed to update task. Please try again.');
        console.error('Error updating task:', err);
      }
    }
  };

  const handleDeleteTask = async () => {
    if (window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
      try {
        await deleteTask(id);
        navigate('/');
      } catch (err) {
        setError('Failed to delete task. Please try again.');
        console.error('Error deleting task:', err);
      }
    }
  };

  if (loading) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="my-5">
        <Alert variant="danger">{error}</Alert>
        <Button as={Link} to="/" variant="primary" className="mt-3">
          Back to Home
        </Button>
      </Container>
    );
  }

  if (!task) {
    return (
      <Container className="my-5">
        <Alert variant="warning">Task not found</Alert>
        <Button as={Link} to="/" variant="primary" className="mt-3">
          Back to Home
        </Button>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <Button 
        as={Link} 
        to="/" 
        variant="outline-secondary" 
        className="mb-4"
      >
        <FaArrowLeft className="me-2" />
        Back to Tasks
      </Button>

      <Card className="mb-4">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-start mb-3">
            <Card.Title className="mb-0">
              {isEditing ? (
                <Form.Control
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  isInvalid={!!errors.title}
                  className="h2 border-0 p-0"
                />
              ) : (
                task.title
              )}
              {errors.title && (
                <Form.Control.Feedback type="invalid" className="d-block">
                  {errors.title}
                </Form.Control.Feedback>
              )}
            </Card.Title>
            <div className="d-flex gap-2">
              {isEditing ? (
                <>
                  <Button 
                    variant="success" 
                    size="sm"
                    onClick={handleUpdateTask}
                  >
                    Save
                  </Button>
                  <Button 
                    variant="outline-secondary" 
                    size="sm"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <Button 
                    variant="outline-primary" 
                    size="sm"
                    onClick={() => setIsEditing(true)}
                  >
                    <FaEdit className="me-1" /> Edit
                  </Button>
                  <Button 
                    variant="outline-danger" 
                    size="sm"
                    onClick={handleDeleteTask}
                  >
                    <FaTrash className="me-1" /> Delete
                  </Button>
                </>
              )}
            </div>
          </div>

          <Card.Subtitle className="mb-3 text-muted">
            Created: {new Date(task.created_at).toLocaleString()}
            {task.updated_at !== task.created_at && (
              <span className="ms-2">
                (Updated: {new Date(task.updated_at).toLocaleString()})
              </span>
            )}
          </Card.Subtitle>

          <Card.Text>
            {isEditing ? (
              <Form.Group controlId="taskDescription">
                <Form.Control
                  as="textarea"
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  className="mb-3"
                />
              </Form.Group>
            ) : (
              task.description || <span className="text-muted">No description provided</span>
            )}
          </Card.Text>
        </Card.Body>
      </Card>

      <CommentList taskId={id} />
    </Container>
  );
};

export default TaskDetailPage;
