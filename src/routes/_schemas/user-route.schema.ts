import { type Static, t } from 'elysia'

export const userSchema = t.Nullable(
  t.Object({
    id: t.String(),
    email: t.String(),
    emailVerified: t.Boolean(),
    name: t.String(),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    image: t.Optional(t.Nullable(t.String())),
  }),
)

export const sessionSchema = t.Nullable(
  t.Object({
    id: t.String(),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    userId: t.String(),
    expiresAt: t.Date(),
    token: t.String(),
    ipAddress: t.Optional(t.Nullable(t.String())),
    userAgent: t.Optional(t.Nullable(t.String())),
  }),
)

export const userRouteSchema = t.Object({
  user: userSchema,
  session: sessionSchema,
})

export type UserType = Static<typeof userSchema>
export type SessionType = Static<typeof sessionSchema>
