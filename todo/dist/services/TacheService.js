import { TacheRepository } from "../repositories/TacheRepository.js";
export class TacheService {
    repo = new TacheRepository();
    async getAll() {
        return await this.repo.findAll();
    }
    async create(data) {
        return await this.repo.create(data);
    }
    async Update(id, data) {
        return await this.repo.update(id, data);
    }
    async delete(id) {
        await this.repo.delete(id);
    }
    async getById(id) {
        return await this.repo.findById(id);
    }
}
//# sourceMappingURL=TacheService.js.map