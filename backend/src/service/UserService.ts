import { User } from "../entity/User";
import { getUserRepository } from "../repository/UserRepository";

export class UserService {
    private getUserRepository() {
        return getUserRepository();
    }

    async getAllUsers(): Promise<User[]> {
        return await this.getUserRepository().find();
    }

    async getUserById(id: number): Promise<User | null> {
        return await this.getUserRepository().findOneBy({ id });
    }

    async createUser(userData: Partial<User>): Promise<User> {
        const user = this.getUserRepository().create(userData);
        return await this.getUserRepository().save(user);
    }

    async updateUser(id: number, userData: Partial<User>): Promise<User | null> {
        await this.getUserRepository().update(id, userData);
        return await this.getUserById(id);
    }

    async deleteUser(id: number): Promise<void> {
        await this.getUserRepository().delete(id);
    }
}