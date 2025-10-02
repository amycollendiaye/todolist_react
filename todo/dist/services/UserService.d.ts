import { type User } from "@prisma/client";
export declare class UserService {
    private repo;
    create(data: Omit<User, "id">): Promise<User>;
    Update(id: number, data: Partial<User>): Promise<User>;
    delete(id: number): Promise<void>;
    getById(id: number): Promise<User | null>;
    getALl(): Promise<User[]>;
}
//# sourceMappingURL=UserService.d.ts.map