import { integer, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

/**
 * A physical storage box. A QR code glued to the box encodes the URL
 * `/box/:id`, so scanning it opens that box's item list.
 */
export const boxes = pgTable('boxes', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  description: text('description'),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})

/**
 * An item stored inside a box. Deleting a box cascades to its items.
 */
export const items = pgTable('items', {
  id: uuid('id').primaryKey().defaultRandom(),
  boxId: uuid('box_id')
    .notNull()
    .references(() => boxes.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  quantity: integer('quantity').notNull().default(1),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})

export type Box = typeof boxes.$inferSelect
export type NewBox = typeof boxes.$inferInsert
export type Item = typeof items.$inferSelect
export type NewItem = typeof items.$inferInsert
