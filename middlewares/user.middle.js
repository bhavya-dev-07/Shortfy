import { verifyToken } from "../utils/jwt.js";

export const authMiddleWare = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No Token Found" });
    }

    const userToken = authHeader.split(" ")[1];

    try {
        const decoded = verifyToken(userToken);

        req.user = {
            sub: decoded.sub,
            role: decoded.role,
            plan: decoded.plan,
        };

        next();
    } catch (e) {
        console.log("Token Error: ", e.message);
        return res.status(401).json({ message: "Invalid or Expired Token" });
    }
};
