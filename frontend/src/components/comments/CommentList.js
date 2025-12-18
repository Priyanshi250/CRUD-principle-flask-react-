import React, { useState, useEffect } from 'react';
import { Card, Spinner, Alert } from 'react-bootstrap';
import { FaEdit, FaTrash, FaUser } from 'react-icons/fa';
import { getTaskComments } from '../../services/commentService';
import CommentForm from './CommentForm';

const CommentList = ({ taskId, onCommentAdded, onCommentUpdated, onCommentDeleted }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingComment, setEditingComment] = useState(null);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const data = await getTaskComments(taskId);
      setComments(data);
      setError(null);
    } catch (err) {
      setError('Failed to load comments. Please try again.');
      console.error('Error fetching comments:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (taskId) {
      fetchComments();
    }
  }, [taskId]);

  const handleCommentAdded = (newComment) => {
    setComments(prev => [newComment, ...prev]);
    if (onCommentAdded) onCommentAdded(newComment);
  };

  const handleCommentUpdated = (updatedComment) => {
    setComments(prev => 
      prev.map(comment => 
        comment.id === updatedComment.id ? updatedComment : comment
      )
    );
    setEditingComment(null);
    if (onCommentUpdated) onCommentUpdated(updatedComment);
  };

  const handleCommentDeleted = (commentId) => {
    setComments(prev => prev.filter(comment => comment.id !== commentId));
    if (onCommentDeleted) onCommentDeleted(commentId);
  };

  if (loading) {
    return (
      <div className="text-center my-3">
        <Spinner animation="border" size="sm" />
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  return (
    <div className="comments-section">
      <h5 className="mb-3">
        Comments
        <span className="badge bg-secondary ms-2">{comments.length}</span>
      </h5>

      <CommentForm 
        taskId={taskId} 
        onCommentAdded={handleCommentAdded} 
      />

      <div className="mt-4">
        {comments.length === 0 ? (
          <p className="text-muted">No comments yet. Be the first to comment!</p>
        ) : (
          <div className="comment-list">
            {comments.map(comment => (
              <Card key={comment.id} className="mb-2">
                <Card.Body className="p-3">
                  {editingComment?.id === comment.id ? (
                    <div className="comment-edit-form">
                      <div className="d-flex mb-2">
                        <div className="d-flex align-items-center me-2">
                          <FaUser className="me-2 text-muted" />
                          <small className="text-muted">
                            {new Date(comment.created_at).toLocaleString()}
                          </small>
                        </div>
                      </div>
                      <div className="d-flex gap-2">
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={editingComment.content}
                          onChange={(e) => setEditingComment({
                            ...editingComment,
                            content: e.target.value
                          })}
                        />
                        <Button
                          variant="success"
                          size="sm"
                          onClick={() => onCommentUpdated(editingComment)}
                        >
                          Save
                        </Button>
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          onClick={() => setEditingComment(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="d-flex justify-content-between align-items-start mb-1">
                        <div className="d-flex align-items-center">
                          <FaUser className="me-2 text-muted" />
                          <small className="text-muted">
                            {new Date(comment.created_at).toLocaleString()}
                          </small>
                        </div>
                        <div>
                          <Button
                            variant="link"
                            size="sm"
                            className="text-primary p-0 me-2"
                            onClick={() => setEditingComment(comment)}
                          >
                            <FaEdit />
                          </Button>
                          <Button
                            variant="link"
                            size="sm"
                            className="text-danger p-0"
                            onClick={() => {
                              if (window.confirm('Are you sure you want to delete this comment?')) {
                                handleCommentDeleted(comment.id);
                              }
                            }}
                          >
                            <FaTrash />
                          </Button>
                        </div>
                      </div>
                      <p className="mb-0">{comment.content}</p>
                    </>
                  )}
                </Card.Body>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentList;
