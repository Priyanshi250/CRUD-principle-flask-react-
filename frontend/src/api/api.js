import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const getTasks = async () => {
  const response = await axios.get(`${API_URL}/tasks`);
  return response.data;
};

export const getTask = async (id) => {
  const response = await axios.get(`${API_URL}/tasks/${id}`);
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await axios.post(`${API_URL}/tasks`, taskData);
  return response.data;
};

export const updateTask = async (id, taskData) => {
  const response = await axios.put(`${API_URL}/tasks/${id}`, taskData);
  return response.data;
};

export const deleteTask = async (id) => {
  await axios.delete(`${API_URL}/tasks/${id}`);
};

export const getTaskComments = async (taskId) => {
  const response = await axios.get(`${API_URL}/tasks/${taskId}/comments`);
  return response.data;
};

export const addComment = async (taskId, content) => {
  const response = await axios.post(`${API_URL}/tasks/${taskId}/comments`, { content });
  return response.data;
};

export const updateComment = async (commentId, content) => {
  const response = await axios.put(`${API_URL}/comments/${commentId}`, { content });
  return response.data;
};

export const deleteComment = async (commentId) => {
  await axios.delete(`${API_URL}/comments/${commentId}`);
};
