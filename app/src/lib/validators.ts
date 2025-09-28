import { z } from 'zod'

export const genSchema = z.object({ count: z.number().int().min(1).max(6).default(3) })
export const swapSchema = z.object({ id: z.string().min(1) })

export const onboardingSchema = z.object({
  goal: z.enum(['lose','gain','maintain']),
  diet: z.enum(['keto','lowcarb','lowcal']),
  allergies: z.string().max(200).optional().nullable().transform(v=>v??''),
  meals: z.number().min(1).max(6),
  weight: z.number().min(20).max(400),
  height: z.number().min(80).max(250),
  activity: z.enum(['low','moderate','high'])
})
