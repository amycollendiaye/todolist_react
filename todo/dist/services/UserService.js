import { UserRepository } from "../repositories/UserRepository.js";
import bcrypt from 'bcrypt';
export class UserService {
    repo = new UserRepository();
    async create(data) {
        const pwdhasher = await bcrypt.hash(data.pwd, 10);
        const user = {
            ...data,
            pwd: pwdhasher,
        };
        return this.repo.create(user);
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
    async getALl() {
        return await this.repo.findAll();
    }
}
//# sourceMappingURL=UserService.js.map