import type { IRepository } from "./IRepository.js";
import { type User } from '@prisma/client';
export declare class UserRepository implements IRepository<User> {
    private prisma;
    create(data: Omit<User, 'id'>): Promise<User>;
    findById(id: number): Promise<User | null>;
    delete(id: number): Promise<void>;
    update(id: number, data: Partial<User>): Promise<User>;
    findAll(): Promise<User[]>;
}
//# sourceMappingURL=UserRepository.d.ts.map