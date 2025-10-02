import { UserService } from "../services/UserService.js";
import { validateuser } from '../validator/validateuser.js';
export class UserController {
    static service = new UserService();
    static async getAll(req, res) {
        const users = await UserController.service.getALl();
        res.status(200).json(users);
    }
    static async getById(req, res) {
        const id = Number(req.params.id);
        const user = await UserController.service.getById(id);
        res.status(200).json(user);
    }
    static async create(req, res) {
        try {
            const data = req.body;
            const datavalide = validateuser.safeParse(data);
            if (datavalide.success) {
                const user = await UserController.service.create(datavalide.data);
                return res.status(201).json(user);
            }
            else {
                return res.json(datavalide.error.issues);
            }
        }
        catch (error) {
            res.send(' echec de creation  de utilisateur');
        }
    }
}
//# sourceMappingURL=UserController.js.map