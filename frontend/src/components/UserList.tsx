import React from 'react';
import { User } from '../types/User';
import UserItem from './UserItem';

interface UserListProps {
    users: User[];
    onEditUser: (user: User) => void;
    onDeleteUser: (id: number) => void;
    isLoading?: boolean;
}

const UserList: React.FC<UserListProps> = ({ 
    users, 
    onEditUser, 
    onDeleteUser, 
    isLoading = false 
}) => {
    if (isLoading) {
        return <div className="loading">Loading users...</div>;
    }

    if (users.length === 0) {
        return <div className="no-users">No users found. Create your first user!</div>;
    }

    return (
        <div className="user-list">
            <h2>Users ({users.length})</h2>
            {users.map(user => (
                <UserItem
                    key={user.id}
                    user={user}
                    onEdit={onEditUser}
                    onDelete={onDeleteUser}
                />
            ))}
        </div>
    );
};

export default UserList;