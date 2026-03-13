import { eq } from "drizzle-orm";
import { db } from "~/index.js";
import bcrypt from "bcrypt";
import { UsersTable, type NewUserType } from "~/models/user.schema.js";

export interface EditUserType {
    id: number;
    name: string;
    avatar_url: string;
}

export class UserService {

    private readonly SALT_ROUNDS = 7;

    async getUsersAll() {
        try {
            return await db.select({
                id: UsersTable.id,
                name: UsersTable.name,
                email: UsersTable.email,
                avatar_url: UsersTable.avatar_url,
                created_at: UsersTable.created_at
            }).from(UsersTable);
        } catch (error) {
            throw error;
        }
    }

    async getUserByEmail(email: string) {
        try {
            return await db.select({
                id: UsersTable.id,
                name: UsersTable.name,
                email: UsersTable.email,
                avatar_url: UsersTable.avatar_url,
                created_at: UsersTable.created_at
            }).from(UsersTable).where(eq(UsersTable.email, email));
        } catch (error) {
            throw error;
        }
    }

    async getUserById(id: number) {
        try {
            const [user] = await db.select({
                id: UsersTable.id,
                name: UsersTable.name,
                email: UsersTable.email,
                avatar_url: UsersTable.avatar_url,
                created_at: UsersTable.created_at
            })
                .from(UsersTable)
                .where(eq(UsersTable.id, id))
                .limit(1);

            if (!user) {
                throw new Error("User not found");
            }

            return user;
        } catch (error) {
            throw error;
        }
    }

    async createUser({ name, email, password, avatar_url }: NewUserType) {
        try {
            const hashedPassword = await bcrypt.hash(password, this.SALT_ROUNDS);

            const [user] = await db
                .insert(UsersTable)
                .values({
                    name,
                    email,
                    password: hashedPassword,
                    avatar_url,
                })
                .returning({
                    id: UsersTable.id,
                    name: UsersTable.name,
                    email: UsersTable.email,
                    avatar_url: UsersTable.avatar_url,
                    created_at: UsersTable.created_at,
                });


            return user;
        } catch (error: any) {
            if (error.code === "23505") {
                throw new Error("User with this email already exists");
            }

            throw error;
        }
    }

    async deleteUser(id: number) {
        try {
            const [user] = await db
                .delete(UsersTable)
                .where(eq(UsersTable.id, id))
                .returning({
                    id: UsersTable.id,
                });

            if (!user) {
                throw new Error("User not found");
            }

            return user;
        } catch (error) {
            throw error;
        }
    }

    async editUserInfo({ id, name, avatar_url }: EditUserType) {
        try {
            const [user] = await db
                .update(UsersTable)
                .set({ name, avatar_url })
                .where(eq(UsersTable.id, id))
                .returning({
                    id: UsersTable.id,
                    name: UsersTable.name,
                    avatar_url: UsersTable.avatar_url,
                });

            if (!user) {
                throw new Error("User not found");
            }

            return user;
        } catch (error) {
            throw error;
        }
    }

    async changeUserPassword(userId: number, oldPassword: string, newPassword: string) {
        try {
            const [user] = await db
                .select()
                .from(UsersTable)
                .where(eq(UsersTable.id, userId))
                .limit(1);

            if (!user) {
                throw new Error("Invalid credentials");
            }

            const isValidOldPassword = await bcrypt.compare(oldPassword, user.password);

            if (!isValidOldPassword) {
                throw new Error("The old password is not correct");
            }

            const isSamePassword = await bcrypt.compare(newPassword, user.password);

            if (isSamePassword) {
                throw new Error("The new password may not match the old one");
            }

            const hashedNewPassword = await bcrypt.hash(newPassword, this.SALT_ROUNDS);

            await db
                .update(UsersTable)
                .set({ password: hashedNewPassword })
                .where(eq(UsersTable.id, userId));

            return { success: true };
        } catch (error) {
            throw error;
        }
    }

    async loginUser({ email, password }: { email: string; password: string }) {
        try {
            const [user] = await db
                .select()
                .from(UsersTable)
                .where(eq(UsersTable.email, email))
                .limit(1);

            if (!user) {
                throw new Error("Invalid credentials");
            }

            const isPasswordValid = await bcrypt.compare(password, user.password);

            if (!isPasswordValid) {
                throw new Error("Invalid credentials");
            }

            return {
                id: user.id,
                name: user.name,
                email: user.email,
                avatar_url: user.avatar_url,
                created_at: user.created_at,
            };
        } catch (error) {
            throw error;
        }
    }
}
