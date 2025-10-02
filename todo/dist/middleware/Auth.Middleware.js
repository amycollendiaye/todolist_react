import jwt from 'jsonwebtoken';
export function middlewareAuth(req, res, next) {
    const headers = req.headers["authorization"];
    if (!headers) {
        return res.status(403).json("token manquant");
    }
    const token = headers.split(" ")[1];
    if (!token) {
        return res.status(403).json('token invalide ou manquant ');
    }
    try {
        const accessToken = process.env.ACCESS_TOKEN;
        if (token) {
            const decode = jwt.verify(token, accessToken);
            req.user = decode;
            return next();
        }
    }
    catch (error) {
        res.status(403).json('donnes invalides');
    }
}
//# sourceMappingURL=Auth.Middleware.js.map