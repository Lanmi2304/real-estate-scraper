import { t } from 'elysia'

export const rootRouteSchema = t.Object({
  status: t.String(),
  message: t.String(),
})
