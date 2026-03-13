import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken"
import { SECRET_KEY, type IUserPayload } from "~/controllers/user.controller.ts";

export function auth(req: Request, res: Response, next: NextFunction) {

    if (req.method === "OPTIONS") {
        next()
    }

    try {

        const token = req.headers.authorization?.split(' ')[1]

        
        if (!token) {
            return res.status(403).json({ message: "Auth header is not valid" })
        }
        
        const decodateData = jwt.verify(token, SECRET_KEY) as IUserPayload
        
        req.user = decodateData 
        next()
    } catch (error) {
        console.log(error);
        
        return res.status(403).json({ message: "User not auth" })
    }

} 