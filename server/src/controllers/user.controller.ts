import { type Request, type Response } from "express";
import { UserService, type EditUserType } from "../services/user.service.js";
import jwt from "jsonwebtoken";
import type { NewUserType } from "~/models/user.schema.ts";
import { isValidEmail, getPasswordError } from "../utils/validation.ts";

const userService = new UserService();

export const SECRET_KEY = "HAWKJHDANVW"
export const REFRESH_SECRET_KEY = "REFRESH_HAWKJHDANVW_SECRET"

export interface IUserPayload {
    id: number,
    email: string,
    name: string
}

function generateAccessToken(id: number, email: string, name: string) {
    const payload: IUserPayload = { id, email, name }
    return jwt.sign(payload, SECRET_KEY, { expiresIn: "15m" })
}

function generateRefreshToken(id: number) {
    return jwt.sign({ id }, REFRESH_SECRET_KEY, { expiresIn: "30d" })
}

export class UserController {

    async getAllUsers(req: Request, res: Response) {
        try {
            const users = await userService.getUsersAll();
            res.json(users);
        } catch (error: any) {
            console.error("UserController getAll error:", error);
            res.status(500).json({ message: "Failed to get users", error: error.message });
        }
    }

    async getByIdUser(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const user = await userService.getUserById(id);

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            res.json(user); 
        } catch (error: any) {
            console.error("UserController getById error:", error);
            res.status(500).json({ message: "Failed to get user", error: error.message });
        }
    }

    async create(req: Request, res: Response) {
        
        try {
            const { name, email, password, avatar_url }: NewUserType = req.body;
            if (!name.trim() || !email.trim() || !password.trim()) {
                return res.status(400).json({ message: "Missing required fields" });
            }

            if (!isValidEmail(email)) {
                return res.status(400).json({ message: "Invalid email" });
            }

            const passwordError = getPasswordError(password)
            if (passwordError) {
                return res.status(400).json({ message: passwordError });
            }

            const [candidate] = await userService.getUserByEmail(email)

            if (candidate) {
                
                return res.status(400).json({ message: "Email ispolzuetsa" })
            }

            const userInfo: NewUserType = { name, email, password, avatar_url }

            const user = await userService.createUser(userInfo);

            if (!user) {
                return res.status(500).json({ message: "Failed to create user" });
            }

            const token = generateAccessToken(user.id, user.email, user.name)
            const refreshToken = generateRefreshToken(user.id)

            res.status(201).json({ ...user, token, refreshToken });
        } catch (error: any) {
            console.error("UserController create error:", error);
            res.status(500).json({ message: "Failed to create user", error: error.message });
        }
    }

    async delete(req: Request, res: Response) {
        
        try {
            const id = Number(req.query.id);
            const deleted = await userService.deleteUser(id);

            if (!deleted || isNaN(id)) {
                return res.status(404).json({ message: "User not found" });
            }

            res.status(204).json();
        } catch (error: any) {
            console.error("UserController delete error:", error);
            res.status(500).json({ message: "Failed to delete user", error: error.message });
        }
    }

    async update(req: Request, res: Response) {
        
        try {
            const id = Number(req.query.id);
            const { name, avatar_url } = req.body;

            if (!name && !avatar_url) {
                return res.status(400).json({ message: "Nothing to update" });
            }

            const userInfo: EditUserType = { id, name, avatar_url } 

            const updated = await userService.editUserInfo(userInfo);

            if (!updated) {
                return res.status(404).json({ message: "User not found" });
            }

            res.json({ message: "User updated successfully" });
        } catch (error: any) {
            console.error("UserController update error:", error);
            res.status(500).json({ message: "Failed to update user", error: error.message });
        }
    }

    async changePassword(req: Request, res: Response) {
        
        try {


            if (!req.body.newPassword || !req.params.id || !req.body.oldPassword) {
                return res.status(400).json({ message: "Nothing to update" });
            }

            const id: number = Number(req.params.id)
            const newPassword: string = req.body.newPassword
            const oldPassword: string = req.body.oldPassword

            await userService.changeUserPassword(id, oldPassword, newPassword)

            res.json({ message: "User password updated successfully" });
        } catch (error: any) {
            console.error("UserController changePassword error:", error);
            res.status(500).json({ message: "Failed to update password", error: error.message });
        }
    }

    async login(req: Request, res: Response) {

        try {


            if (!req.body.password || !req.body.email) {
                return res.status(400).json({ message: "Not all data has been received" });
            }

            const email: string = req.body.email
            const password: string = req.body.password

            const [user] = await userService.getUserByEmail(email)

            if (!user) {
                return res.status(400).json({ message: "User not found" })
            }

            await userService.loginUser({ email, password })



            const token = generateAccessToken(user.id, user.email, user.name)
            const refreshToken = generateRefreshToken(user.id)

            return res.json({ message: "User login successfully", token, refreshToken });
        } catch (error: any) {
            console.error("UserController login error:", error);
            res.status(500).json({ message: "Failed to login", error: error.message });
        }
    }

    async refresh(req: Request, res: Response) {
        try {
            const { refreshToken } = req.body
            if (!refreshToken) {
                return res.status(401).json({ message: "Refresh token required" })
            }

            const payload = jwt.verify(refreshToken, REFRESH_SECRET_KEY) as { id: number }
            const user = await userService.getUserById(payload.id)
            const token = generateAccessToken(user.id, user.email, user.name)

            return res.json({ token })
        } catch (error: any) {
            return res.status(401).json({ message: "Invalid refresh token" })
        }
    }

    async getInfo(req: Request, res: Response) {
        try {
            if (!req.user) {
                return res.status(403).json({ message: "User not auth" })
            }

            

            res.status(201).json(req.user)
        } catch (error: any) {
            res.status(500).json({
                message: 'Failed to get info user',
                error: error.message
            });
        }
    }
}