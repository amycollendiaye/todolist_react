import { TacheController } from "../controllers/TacheController.js";
import { middlewareAuth } from "../middleware/Auth.Middleware.js";
import { Router } from "express";
const router = Router();
router.get('/', middlewareAuth, TacheController.getAll);
router.post('/', middlewareAuth, TacheController.create);
router.get('/:id', middlewareAuth, TacheController.getById);
router.delete('/:id', middlewareAuth, TacheController.delete);
router.patch('/:id', middlewareAuth, TacheController.update);
export default router;
//# sourceMappingURL=TacheRouter.js.map