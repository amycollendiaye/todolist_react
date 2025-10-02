import { TacheService } from "../services/TacheService.js";
//   npm install --save-dev typescript @types/express @types/node ts-node
export class TacheController {
    static service = new TacheService();
    static async getAll(_, res) {
        const taches = await TacheController.service.getAll();
        res.status(200).json(taches);
    }
    static async create(req, res) {
        const tache = await TacheController.service.create(req.body);
        res.status(201).json(tache);
    }
    static async update(req, res) {
        const id = Number(req.params.id);
        const data = req.body;
        const tache = await TacheController.service.Update(id, data);
        res.status(200).json(tache);
    }
    static async delete(req, res) {
        const id = Number(req.params.id);
        const tache = await TacheController.service.delete(id);
    }
    static async getById(req, res) {
        const id = Number(req.params.id);
        const tache = await TacheController.service.getById(id);
        res.status(200).json(tache);
    }
}
//# sourceMappingURL=TacheController.js.map