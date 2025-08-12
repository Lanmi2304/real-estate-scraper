import { z } from 'zod'

export const dateStringSchema = z.string().min(1)
export type DateStringInput = z.infer<typeof dateStringSchema>

export const validDateSchema = z.date()
