import { auth } from '@/server/auth'
import type { Context } from 'elysia'

export const userMiddleware = async (request: Request) => {
  const session = await auth.api.getSession({ headers: request.headers })

  if (!session) {
    return {
      user: null,
      session: null,
    }
  }

  return {
    user: session.user,
    session: session.session,
  }
}

export const betterAuthView = (context: Context) => {
  const betterAuthAcceptMethods = ['POST', 'GET']

  if (betterAuthAcceptMethods.includes(context.request.method)) {
    return auth.handler(context.request)
  }
}
