import { PrismaClient } from '@prisma/client';
export class TacheRepository {
    Prisma = new PrismaClient();
    async findAll() {
        return await this.Prisma.tache.findMany();
    }
    async create(data) {
        return await this.Prisma.tache.create({ data });
    }
    async findById(id) {
        return await this.Prisma.tache.findUnique({ where: { id } });
    }
    async update(id, data) {
        return await this.Prisma.tache.update({ where: { id }, data });
    }
    async delete(id) {
        await this.Prisma.tache.delete({ where: { id } });
    }
}
//# sourceMappingURL=TacheRepository.js.map