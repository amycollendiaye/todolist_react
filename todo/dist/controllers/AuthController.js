import { AuthService } from "../services/AuthService.js";
export class AuthController {
    static service = new AuthService();
    static async seConnecter(req, res) {
        const { login, pwd } = req.body;
        const token = await AuthController.service.login(login, pwd);
        console.log(token);
        res.status(200).json(token);
    }
}
//# sourceMappingURL=AuthController.js.map