import jwt from 'jsonwebtoken';
import { token } from 'morgan';
import dotenv from 'dotenv';

dotenv.config();

const {
    ACCESS_TOKEN_SECRET,
    REFRESH_TOKEN_SECRET,
    ACCESS_TOKEN_SECRET_EXPIRY = '6h',
    REFRESH_TOKEN_SECRET_EXPIRY = '6M',
} = process.env;


if(!ACCESS_TOKEN_SECRET || !REFRESH_TOKEN_SECRET){
    throw new Error("JWT Secret keys not found from ENV");
}

export const signAccessToken = (user) =>{
    const payload = {
        sub: user._id.toString(),
        role: user.role,
        plan: user.plan,
    }

    return jwt.sign(payload, ACCESS_TOKEN_SECRET, {
        expiresIn: ACCESS_TOKEN_SECRET_EXPIRY
    });
};

export const signRefreshToken = (user) => {
    const payload = {
        sub: user._id.toString(),
    }

    return jwt.sign(payload, REFRESH_TOKEN_SECRET, {
        expiresIn: REFRESH_TOKEN_SECRET_EXPIRY
    });
};

export const verifyToken = (token, type = "access") => {
    try {
        if (typeof token !== "string") {
            throw new Error("Token is not a string");
        }

        const secret =
            type === "access" ? ACCESS_TOKEN_SECRET : REFRESH_TOKEN_SECRET;

        
        const decoded = jwt.verify(token, secret);
        return decoded;
    } catch (err) {
    
        throw new Error("Error while veryifying the user " + err.message);
    }
};