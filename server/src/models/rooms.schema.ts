import { pgTable, integer, varchar, boolean, timestamp } from "drizzle-orm/pg-core";

export const RoomsTable = pgTable("rooms", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    invite_code: varchar({ length: 32 }).notNull().unique(),
    name: varchar({ length: 255 }).notNull(),
    film_url: varchar({ length: 500 }).notNull(),
    is_private: boolean().default(false).notNull(),
    created_at: timestamp("created_at").defaultNow().notNull(),
});

export type RoomType = typeof RoomsTable.$inferSelect;
export type NewRoomType = typeof RoomsTable.$inferInsert;