import { Router } from "express";
import { AuthController } from "../controllers/AuthController.js";
const router = Router();
router.post('/login', AuthController.seConnecter);
export default router;
//# sourceMappingURL=AuthRouter.js.map