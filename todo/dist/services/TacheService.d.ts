import { type Tache } from '@prisma/client';
export declare class TacheService {
    private repo;
    getAll(): Promise<Tache[]>;
    create(data: Omit<Tache, 'id'>): Promise<Tache>;
    Update(id: number, data: Partial<Tache>): Promise<Tache>;
    delete(id: number): Promise<void>;
    getById(id: number): Promise<Tache | null>;
}
//# sourceMappingURL=TacheService.d.ts.map