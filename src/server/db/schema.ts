import type { InferSelectModel } from 'drizzle-orm'
import {
  boolean,
  index,
  integer,
  pgTable,
  real,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'
import { createInsertSchema, createSelectSchema } from 'drizzle-zod'

export const leads = pgTable(
  'leads',
  {
    id: serial('id').primaryKey(),
    title: text('title'),
    price: integer('price'),
    location: text('location'),
    street: text('street'),
    phone1: text('phone1'),
    phone2: text('phone2'),
    size: real('size'),
    rooms: text('rooms'),
    floor: text('floor'),
    heating: text('heating'),
    objectState: text('object_state'),
    advertiser: text('advertiser'),
    objectType: text('object_type'),
    url: text('url').notNull().unique(),
    advertiserOrigin: text('advertiser_origin').notNull(),
    dateRelease: timestamp('date_release', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull(),
  },
  (table) => [index('leads_date_release_idx').on(table.dateRelease)],
)

export const leadsInsertSchema = createInsertSchema(leads)
export type LeadType = InferSelectModel<typeof leads>

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('email_verified').notNull(),
  image: text('image'),
  createdAt: timestamp('created_at').notNull(),
  updatedAt: timestamp('updated_at').notNull(),
})

export const userSelectSchema = createSelectSchema(user)
export const userInsertSchema = createInsertSchema(user)

export const session = pgTable(
  'session',
  {
    id: text('id').primaryKey(),
    expiresAt: timestamp('expires_at').notNull(),
    token: text('token').notNull().unique(),
    createdAt: timestamp('created_at').notNull(),
    updatedAt: timestamp('updated_at').notNull(),
    ipAddress: text('ip_address'),
    userAgent: text('user_agent'),
    userId: text('user_id')
      .notNull()
      .references(() => user.id),
  },
  (table) => [index('session_user_id_idx').on(table.userId)],
)

export const account = pgTable(
  'account',
  {
    id: text('id').primaryKey(),
    accountId: text('account_id').notNull(),
    providerId: text('provider_id').notNull(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id),
    accessToken: text('access_token'),
    refreshToken: text('refresh_token'),
    idToken: text('id_token'),
    accessTokenExpiresAt: timestamp('access_token_expires_at'),
    refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
    scope: text('scope'),
    password: text('password'),
    createdAt: timestamp('created_at').notNull(),
    updatedAt: timestamp('updated_at').notNull(),
  },
  (table) => [index('account_user_id_idx').on(table.userId)],
)

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at'),
  updatedAt: timestamp('updated_at'),
})

export const userApartmentList = pgTable(
  'user_apartment_list',
  {
    id: serial('id').primaryKey(),
    userId: text('userId')
      .notNull()
      .references(() => user.id),
    apartmentId: integer('apartment_id').notNull(),
  },
  (table) => [index('user_apartment_list_user_id_idx').on(table.userId)],
)
