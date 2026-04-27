import api from './api';

export const getUsers = () => api.get('/users');
export const createUser = (data) => api.post('/users', data);
export const loginUser = (data) => api.post('/auth/login', data);
