import React, { useState, useEffect } from 'react';
import { User, CreateUserRequest } from '../types/User';

interface UserFormProps {
    user?: User | null;
    onSubmit: (userData: CreateUserRequest) => void;
    onCancel: () => void;
    isLoading?: boolean;
}

const UserForm: React.FC<UserFormProps> = ({ 
    user, 
    onSubmit, 
    onCancel, 
    isLoading = false 
}) => {
    const [formData, setFormData] = useState<CreateUserRequest>({
        firstName: '',
        lastName: '',
        email: '',
        age: 18,
    });

    useEffect(() => {
        if (user) {
            setFormData({
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                age: user.age,
            });
        }
    }, [user]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'age' ? parseInt(value) || 0 : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form className="user-form" onSubmit={handleSubmit}>
            <h2>{user ? 'Edit User' : 'Create New User'}</h2>
            
            <div className="form-group">
                <label htmlFor="firstName">First Name:</label>
                <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="lastName">Last Name:</label>
                <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="age">Age:</label>
                <input
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    min="1"
                    max="120"
                    required
                />
            </div>

            <div className="form-actions">
                <button 
                    type="button" 
                    onClick={onCancel}
                    disabled={isLoading}
                >
                    Cancel
                </button>
                <button 
                    type="submit" 
                    disabled={isLoading}
                >
                    {isLoading ? 'Saving...' : (user ? 'Update' : 'Create')}
                </button>
            </div>
        </form>
    );
};

export default UserForm;