
import { uuid, pgTable, varchar ,text } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  name: varchar('first_name', {length:55}).notNull(),
  email: varchar({length:255}).notNull(),
  password: text().notNull(),
  salt:text().notNull(),
  
});
