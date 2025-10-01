import axios from 'axios';
import { User, CreateUserRequest, UpdateUserRequest } from '../types/User';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const userApi = {
    // Get all users
    getAllUsers: async (): Promise<User[]> => {
        const response = await api.get<User[]>('/users');
        return response.data;
    },

    // Get user by ID
    getUserById: async (id: number): Promise<User> => {
        const response = await api.get<User>(`/users/${id}`);
        return response.data;
    },

    // Create new user
    createUser: async (userData: CreateUserRequest): Promise<User> => {
        const response = await api.post<User>('/users', userData);
        return response.data;
    },

    // Update user
    updateUser: async (id: number, userData: UpdateUserRequest): Promise<User> => {
        const response = await api.put<User>(`/users/${id}`, userData);
        return response.data;
    },

    // Delete user
    deleteUser: async (id: number): Promise<void> => {
        await api.delete(`/users/${id}`);
    },
};

export default api;