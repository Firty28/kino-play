import { integer, pgTable, varchar, pgEnum, timestamp, unique } from "drizzle-orm/pg-core"
import { RoomsTable } from "./rooms.schema.ts";
import { FilmsTable } from "./films.schema.ts";

export const roleEnum = pgEnum('role', ["host", "moderator", "viewer"])

export const UsersTable = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 100 }).notNull().unique(),
    password: varchar({ length: 255 }).notNull(),
    avatar_url: varchar({ length: 255 }),
    created_at: timestamp().defaultNow(),
})

export const GuestsTable = pgTable("guests", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    session_id: varchar({ length: 255 }).unique().notNull(),
    name: varchar({ length: 255 }).notNull(), 
    create_at: timestamp()
})

export const RoomParticipantsTable = pgTable("room_participants", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    user_id: integer().references(() => UsersTable.id, { onDelete: "cascade" }),
    guest_id: integer().references(() => GuestsTable.id, { onDelete: "cascade" }),
    room_id: integer().notNull().references(() => RoomsTable.id, { onDelete: "cascade" }),
    role: roleEnum().notNull(),
    joined_at: timestamp().defaultNow().notNull()
})

export const UserFavoritesTable = pgTable("user_favorites", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    user_id: integer().notNull().references(() => UsersTable.id, { onDelete: "cascade" }),
    film_id: integer().notNull().references(() => FilmsTable.id, { onDelete: "cascade" }),
    added_at: timestamp("added_at").defaultNow().notNull(),
}, (table) => ({
    uniqueUserFilm: unique("unique_user_film").on(table.user_id, table.film_id),
}));

export type UserFavoriteType = typeof UserFavoritesTable.$inferSelect;
export type NewUserFavoriteType = typeof UserFavoritesTable.$inferInsert;


export type UserType = typeof UsersTable.$inferSelect;
export type NewUserType = typeof UsersTable.$inferInsert;

export type GuestType = typeof GuestsTable.$inferSelect;
export type NewGuestType = typeof GuestsTable.$inferInsert;

export type RoomParticipantsTableType = typeof RoomParticipantsTable.$inferSelect
export type NewRoomParticipantsTableType = typeof RoomParticipantsTable.$inferInsert