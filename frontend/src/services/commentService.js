import api from './api';

/**
 * Add a new comment to a task
 * @param {number} taskId - The ID of the task to comment on
 * @param {object} commentData - The comment data (contains 'content' field)
 * @returns {Promise<object>} The created comment
 */
export const addComment = async (taskId, commentData) => {
  try {
    const response = await api.post(`/tasks/${taskId}/comments`, commentData);
    return response;
  } catch (error) {
    console.error(`Error adding comment to task ${taskId}:`, error);
    throw error;
  }
};

/**
 * Get all comments for a specific task
 * @param {number} taskId - The ID of the task
 * @returns {Promise<Array>} Array of comments for the task
 */
export const getTaskComments = async (taskId) => {
  try {
    const response = await api.get(`/tasks/${taskId}/comments`);
    return response;
  } catch (error) {
    console.error(`Error fetching comments for task ${taskId}:`, error);
    throw error;
  }
};

/**
 * Update an existing comment
 * @param {number} commentId - The ID of the comment to update
 * @param {object} commentData - The updated comment data (contains 'content' field)
 * @returns {Promise<object>} The updated comment
 */
export const updateComment = async (commentId, commentData) => {
  try {
    const response = await api.put(`/comments/${commentId}`, commentData);
    return response;
  } catch (error) {
    console.error(`Error updating comment ${commentId}:`, error);
    throw error;
  }
};

/**
 * Delete a comment
 * @param {number} commentId - The ID of the comment to delete
 * @returns {Promise<object>} The server response
 */
export const deleteComment = async (commentId) => {
  try {
    const response = await api.delete(`/comments/${commentId}`);
    return response;
  } catch (error) {
    console.error(`Error deleting comment ${commentId}:`, error);
    throw error;
  }
};
