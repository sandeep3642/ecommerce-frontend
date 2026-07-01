import apiClient from './apiClient';

// Auth APIs
export const registerUser = (userData) => apiClient.post('/auth/register', userData);
export const loginUser = (email, password) => apiClient.post('/auth/login', { email, password });
export const logoutUser = () => apiClient.post('/auth/logout');
export const getMe = () => apiClient.get('/me');

// Product APIs
export const getAllProducts = (params) => apiClient.get('/products', { params });
export const getProductDetails = (id) => apiClient.get(`/products/${id}`);
export const createProduct = (formData) => apiClient.post('/admin/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
});
export const updateProduct = (id, data) => apiClient.put(`/admin/products/${id}`, data);
export const deleteProduct = (id) => apiClient.delete(`/admin/products/${id}`);

// Review APIs
export const addReview = (productId, data) => apiClient.post(`/products/${productId}/review`, data);
export const deleteReview = (productId) => apiClient.delete(`/products/${productId}/review`);

// Order APIs
export const createOrder = (orderData) => apiClient.post('/orders', orderData);
export const getOrderDetails = (id) => apiClient.get(`/orders/${id}`);
export const getMyOrders = () => apiClient.get('/my-orders');
export const getAllOrders = () => apiClient.get('/admin/orders');
export const updateOrderStatus = (id, data) => apiClient.put(`/admin/orders/${id}`, data);

// User APIs
export const getAllUsers = () => apiClient.get('/admin/users');
export const getSingleUser = (id) => apiClient.get(`/admin/users/${id}`);
export const updateUserRole = (id, role) => apiClient.put(`/admin/users/${id}`, { role });
export const deleteUser = (id) => apiClient.delete(`/admin/users/${id}`);
