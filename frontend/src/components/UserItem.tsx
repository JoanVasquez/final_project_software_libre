import React from 'react';
import { User } from '../types/User';

interface UserItemProps {
    user: User;
    onEdit: (user: User) => void;
    onDelete: (id: number) => void;
}

const UserItem: React.FC<UserItemProps> = ({ user, onEdit, onDelete }) => {
    return (
        <div className="user-item">
            <div className="user-info">
                <h3>{user.firstName} {user.lastName}</h3>
                <p>Email: {user.email}</p>
                <p>Age: {user.age}</p>
                <p>Created: {new Date(user.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="user-actions">
                <button 
                    className="btn-edit"
                    onClick={() => onEdit(user)}
                >
                    Edit
                </button>
                <button 
                    className="btn-delete"
                    onClick={() => onDelete(user.id)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default UserItem;