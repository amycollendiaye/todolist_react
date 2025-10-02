import { type Tache } from '@prisma/client';
import type { IRepository } from './IRepository.js';
export declare class TacheRepository implements IRepository<Tache> {
    private Prisma;
    findAll(): Promise<Tache[]>;
    create(data: Omit<Tache, "id">): Promise<Tache>;
    findById(id: number): Promise<Tache | null>;
    update(id: number, data: Partial<Tache>): Promise<Tache>;
    delete(id: number): Promise<void>;
}
//# sourceMappingURL=TacheRepository.d.ts.map