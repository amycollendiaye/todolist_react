import { UserController } from "../controllers/UserController.js";
import { Router } from "express";
const router = Router();
router.get("/", UserController.getAll);
router.post('/', UserController.create);
export default router;
//# sourceMappingURL=UserRouter.js.map