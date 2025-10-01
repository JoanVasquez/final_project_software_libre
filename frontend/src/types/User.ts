export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    age: number;
    createdAt: string;
    updatedAt: string;
}

export interface CreateUserRequest {
    firstName: string;
    lastName: string;
    email: string;
    age: number;
}

export interface UpdateUserRequest extends Partial<CreateUserRequest> {}