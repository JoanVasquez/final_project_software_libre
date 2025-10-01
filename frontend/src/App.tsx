import React, { useState, useEffect } from 'react';
import { User, CreateUserRequest } from './types/User';
import { userApi } from './services/api';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import './App.css';

const App: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Load users on component mount
    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const usersData = await userApi.getAllUsers();
            setUsers(usersData);
        } catch (err) {
            setError('Failed to load users');
            console.error('Error loading users:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateUser = async (userData: CreateUserRequest) => {
        setIsLoading(true);
        setError(null);
        try {
            const newUser = await userApi.createUser(userData);
            setUsers(prev => [...prev, newUser]);
            setShowForm(false);
        } catch (err) {
            setError('Failed to create user');
            console.error('Error creating user:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdateUser = async (userData: CreateUserRequest) => {
        if (!editingUser) return;

        setIsLoading(true);
        setError(null);
        try {
            const updatedUser = await userApi.updateUser(editingUser.id, userData);
            setUsers(prev => prev.map(user => 
                user.id === editingUser.id ? updatedUser : user
            ));
            setEditingUser(null);
            setShowForm(false);
        } catch (err) {
            setError('Failed to update user');
            console.error('Error updating user:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteUser = async (id: number) => {
        if (!window.confirm('Are you sure you want to delete this user?')) {
            return;
        }

        setError(null);
        try {
            await userApi.deleteUser(id);
            setUsers(prev => prev.filter(user => user.id !== id));
        } catch (err) {
            setError('Failed to delete user');
            console.error('Error deleting user:', err);
        }
    };

    const handleEditUser = (user: User) => {
        setEditingUser(user);
        setShowForm(true);
    };

    const handleNewUser = () => {
        setEditingUser(null);
        setShowForm(true);
    };

    const handleCancelForm = () => {
        setEditingUser(null);
        setShowForm(false);
    };

    const handleSubmitForm = (userData: CreateUserRequest) => {
        if (editingUser) {
            handleUpdateUser(userData);
        } else {
            handleCreateUser(userData);
        }
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>User Management System</h1>
                <button 
                    className="btn-primary"
                    onClick={handleNewUser}
                    disabled={isLoading}
                >
                    Add New User
                </button>
            </header>

            <main className="app-main">
                {error && (
                    <div className="error-message">
                        {error}
                        <button onClick={() => setError(null)}>×</button>
                    </div>
                )}

                {showForm ? (
                    <UserForm
                        user={editingUser}
                        onSubmit={handleSubmitForm}
                        onCancel={handleCancelForm}
                        isLoading={isLoading}
                    />
                ) : (
                    <UserList
                        users={users}
                        onEditUser={handleEditUser}
                        onDeleteUser={handleDeleteUser}
                        isLoading={isLoading}
                    />
                )}
            </main>
        </div>
    );
};

export default App;