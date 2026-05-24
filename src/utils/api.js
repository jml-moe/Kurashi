import axios from 'axios';

const BASE_URL = 'https://6a13048f78d0434e0d5db80e.mockapi.io';

const api = axios.create({ baseURL: BASE_URL });

export const getItems = () => api.get('/items');
export const getItemById = (id) => api.get(`/items/${id}`);
export const createItem = (data) => api.post('/items', data);
export const updateItem = (id, data) => api.put(`/items/${id}`, data);
export const deleteItem = (id) => api.delete(`/items/${id}`);
