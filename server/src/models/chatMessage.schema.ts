import { pgTable, integer, text, timestamp, check, foreignKey } from "drizzle-orm/pg-core";
import { RoomsTable } from "./rooms.schema.ts";
import { GuestsTable, UsersTable } from "./user.schema.ts";
import { sql } from "drizzle-orm"; 

export const ChatMessagesTable = pgTable("chat_messages", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    room_id: integer().notNull().references(() => RoomsTable.id, { onDelete: "cascade" }),
    user_id: integer().references(() => UsersTable.id, { onDelete: "cascade" }),
    guest_id: integer().references(() => GuestsTable.id, { onDelete: "cascade" }),
    message: text("message").notNull(),
    reply_to_message_id: integer(),
    sent_at: timestamp("sent_at").defaultNow().notNull(),
}, (table) => ({
    checkUserOrGuest: check(
        "check_user_or_guest_msg",
        sql`(${table.user_id} IS NOT NULL AND ${table.guest_id} IS NULL) OR (${table.user_id} IS NULL AND ${table.guest_id} IS NOT NULL)`
    ),
    replyFk: foreignKey({
        columns: [table.reply_to_message_id],
        foreignColumns: [table.id],
        name: "reply_fk"
    }).onDelete("set null"),
}));

export type ChatMessageType = typeof ChatMessagesTable.$inferSelect;
export type NewChatMessageType = typeof ChatMessagesTable.$inferInsert;