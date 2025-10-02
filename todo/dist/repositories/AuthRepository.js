import { PrismaClient } from "@prisma/client";
export class AuthRepository {
    prisma = new PrismaClient();
    async getUser(login, pwd) {
        return await this.prisma.user.findUnique({ where: { login } });
    }
}
//# sourceMappingURL=AuthRepository.js.map