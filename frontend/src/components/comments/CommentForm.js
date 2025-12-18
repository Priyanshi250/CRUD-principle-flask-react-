import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { addComment } from '../../services/commentService';

const CommentForm = ({ taskId, onCommentAdded }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Comment cannot be empty');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const newComment = await addComment(taskId, { content });
      setContent('');
      
      if (onCommentAdded) {
        onCommentAdded(newComment);
      }
    } catch (err) {
      setError('Failed to add comment. Please try again.');
      console.error('Error adding comment:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <Form.Group controlId="commentContent">
        <Form.Label>Add a comment</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Write your comment here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={loading}
        />
      </Form.Group>
      
      {error && <div className="text-danger mt-2">{error}</div>}
      
      <div className="mt-2">
        <Button 
          type="submit" 
          variant="primary" 
          disabled={!content.trim() || loading}
        >
          {loading ? 'Posting...' : 'Post Comment'}
        </Button>
      </div>
    </Form>
  );
};

export default CommentForm;
