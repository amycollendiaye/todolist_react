export interface IRepository<T> {
    findAll(): Promise<T[]>;
    create(data: Omit<T, "id">): Promise<T>;
    findById(id: number): Promise<T | null>;
    update(id: number, data: Partial<T>): Promise<T>;
    delete(id: number): Promise<void>;
}
//# sourceMappingURL=IRepository.d.ts.map