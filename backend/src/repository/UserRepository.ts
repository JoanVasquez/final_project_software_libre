import { AppDataSource } from "../app";
import { User } from "../entity/User";

export const getUserRepository = () => {
    return AppDataSource.getRepository(User);
};