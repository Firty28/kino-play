import { pgTable, integer, varchar, text, date, decimal, timestamp } from "drizzle-orm/pg-core";

export const FilmsTable = pgTable("films", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    description: text(),
    poster_url: varchar({ length: 500 }),
    release_date: date("release_date", { mode: "date" }),
    rating: decimal({ precision: 3, scale: 1 }),
    duration: integer().notNull(), 
});

export type FilmType = typeof FilmsTable.$inferSelect;
export type NewFilmType = typeof FilmsTable.$inferInsert;