import * as z from "zod"

export const MEAL_COUNT_KINDS = ["total", "guest", "veg", "nonveg"] as const
export type MealCountKind = (typeof MEAL_COUNT_KINDS)[number]

export const searchParamsSchema = z.object({
  kind: z.enum(MEAL_COUNT_KINDS).catch("total"),
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  name: z.string().optional(),
})

export type GetMealCountDetailsSchema = z.infer<typeof searchParamsSchema>
