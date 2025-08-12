import { rootRouteSchema } from '@/routes/_schemas/root-route.schema'
import Elysia from 'elysia'

export const root = () => {
  return {
    status: 'healthy',
    message: 'Server is running',
  }
}

export const rootRoute = new Elysia().get('/', root, {
  response: rootRouteSchema,
})
