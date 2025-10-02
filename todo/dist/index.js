import express from "express";
import cors from 'cors';
import TacheRouter from './routers/TacheRouter.js';
import UserRouter from './routers/UserRouter.js';
import dotenv from "dotenv";
import AuthRouter from "./routers/AuthRouter.js";
dotenv.config();
const port = 3000;
const app = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.get("/", (req, res) => {
    res.json({ msg: "API OK depuis Express" });
});
app.use('/taches', TacheRouter);
app.use('/users', UserRouter);
app.use('/auth', AuthRouter);
app.listen(port, () => {
    console.log(`le  serveur est lance sur le port ${port}`);
});
//# sourceMappingURL=index.js.map