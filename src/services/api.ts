import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const registerStudent = async (studentData: any) => {
  const response = await api.post('/api/register', studentData);
  return response.data;
};

export const getAllStudents = async () => {
  const response = await api.get('/api/students');
  return response.data;
};

export const updateStudent = async (id: string, studentData: any) => {
  const response = await api.put(`/api/student/${id}`, studentData);
  return response.data;
};

export const deleteStudent = async (id: string) => {
  const response = await api.delete(`/api/student/${id}`);
  return response.data;
};

export const loginStudent = async (credentials: { email: string; password: string }) => {
  const response = await api.post('/api/login', credentials);
  return response.data;
};

export default api;
