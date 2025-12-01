import { sql } from 'drizzle-orm';
import { index } from 'drizzle-orm/sqlite-core';
import { int, sqliteTable, text } from 'drizzle-orm/sqlite-core';
const NOW = sql.raw(`(unixepoch())`)
export const players = sqliteTable(
  'players',
  {
    user_id: int().unique().notNull().primaryKey(),
    created_at: int({ mode: 'timestamp' }).notNull().default(NOW),
    username: text().notNull(),
  },
  () => [
    index('idx_username').on(players.username),
    index('idx_created_at').on(players.created_at),
    index('idx_user_id').on(players.user_id),
  ],
);

export const suggestions = sqliteTable(
  'suggestions',
  {
    suggestion_id: int().unique().notNull().primaryKey({ autoIncrement: true }),
    user_id: int().notNull(),
    content: text().notNull(),
    created_at: int({ mode: 'timestamp' }).notNull().default(NOW),
    reply: text(),
    replied_at: int({ mode: 'timestamp' }),
    replied_by: int(),
  },
  () => [
    index('idx_suggestion_user_id').on(
      suggestions.user_id,
      suggestions.suggestion_id,
    ),
    index('idx_suggestion_user_id_replied_at').on(
      suggestions.replied_at,
      suggestions.created_at
    ),
    index('idx_suggestion_created_at').on(suggestions.created_at),
  ],
);
