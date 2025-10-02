import { AuthRepository } from "../repositories/AuthRepository.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
const accessToken = process.env.ACCESS_TOKEN;
const refeshToken = process.env.REFRESH_TOKEN;
export class AuthService {
    repo = new AuthRepository();
    async login(login, password) {
        const user = await this.repo.getUser(login, password);
        if (!user)
            return false;
        const pwddecrypt = await bcrypt.compare(password, user.pwd);
        const { pwd, ...newuser } = user;
        if (!pwddecrypt)
            return false;
        const token = jwt.sign({
            id: user.id,
            login: user.login
        }, accessToken, { expiresIn: "1h" } // durée de validité
        );
        const refesh = jwt.sign({
            id: user.id,
            login: user.login,
        }, refeshToken, { expiresIn: "1h" } // durée de validité
        );
        return {
            token,
            refesh,
            newuser
        };
    }
}
//# sourceMappingURL=AuthService.js.map