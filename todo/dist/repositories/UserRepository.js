import { PrismaClient } from '@prisma/client';
export class UserRepository {
    prisma = new PrismaClient();
    async create(data) {
        return this.prisma.user.create({ data });
    }
    async findById(id) {
        return this.prisma.user.findUnique({ where: { id } });
    }
    async delete(id) {
        this.prisma.user.delete({ where: { id } });
    }
    async update(id, data) {
        return this.prisma.user.update({ where: { id }, data });
    }
    async findAll() {
        return this.prisma.user.findMany();
    }
}
//# sourceMappingURL=UserRepository.js.map