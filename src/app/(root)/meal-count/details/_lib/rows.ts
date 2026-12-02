import "server-only"

import { istCalendarDay, istEndOfDay, istStartOfDay } from "@/lib/date"
import {
  GuestMealStatusType,
  MealTimeType,
  MealType,
  NonVegType,
} from "@/lib/generated/prisma"
import {
  assignBucket,
  offersForRecord,
  type MealBucket,
} from "@/lib/meal-priority"
import { getMessConfig } from "@/lib/mess-config"
import prisma from "@/lib/prisma"

export type MealCountRow = {
  /** Unique across boarders and guests. */
  id: string
  name: string
  image: string | null
  roomNo: string | null
  isGuest: boolean
  /** The boarder who booked the guest. Null for boarders. */
  requestedBy: string | null
  mealTime: MealTimeType
  /** What they are served: the same bucket the count card put them in. */
  bucket: MealBucket
  meals: number
}

/**
 * Everyone behind today's generated meal counts: the boarders on the
 * attendance list and the approved guest meals, bucketed exactly the way
 * generation bucketed them so a card and the list it opens always agree.
 */
export async function getTodaysMealCountRows(): Promise<MealCountRow[]> {
  const now = new Date()
  const dayKey = istCalendarDay(now)

  const activities = await prisma.dailyMealActivity.findMany({
    where: { date: dayKey },
    select: { mealTime: true, offeredTypes: true, actualNonVegServed: true },
  })
  if (activities.length === 0) return []

  const slots = activities.map((a) => a.mealTime)
  const { nonVegPriority } = await getMessConfig()

  const [attendances, guestMeals] = await Promise.all([
    prisma.mealAttendance.findMany({
      where: { date: dayKey, mealTime: { in: slots } },
      select: {
        id: true,
        mealTime: true,
        user: { select: { name: true, image: true, roomNo: true } },
        meal: {
          select: { type: true, nonVegType: true, dislikedNonVegTypes: true },
        },
      },
    }),
    // Same India-day window generation uses for guest meals.
    prisma.guestMeal.findMany({
      where: {
        mealTime: { in: slots },
        date: { gte: istStartOfDay(now), lte: istEndOfDay(now) },
        status: {
          in: [GuestMealStatusType.APPROVED, GuestMealStatusType.SERVED],
        },
      },
      select: {
        id: true,
        name: true,
        mealTime: true,
        numberOfMeals: true,
        type: true,
        nonVegType: true,
        user: { select: { name: true } },
      },
    }),
  ])

  const offersBySlot = new Map(
    activities.map((a) => [
      a.mealTime,
      offersForRecord(a.offeredTypes, a.actualNonVegServed, nonVegPriority),
    ])
  )

  const rows: MealCountRow[] = []

  for (const attendance of attendances) {
    if (!attendance.meal) continue
    const offers = offersBySlot.get(attendance.mealTime)

    // Rows from before the offer was recorded cannot say what was served; the
    // manager breakdown treats them as one generic non-veg group, so do the same.
    const bucket: MealBucket =
      offers == null
        ? attendance.meal.type === MealType.VEG
          ? "VEG"
          : "CHICKEN"
        : assignBucket(attendance.meal, offers)

    rows.push({
      id: `boarder-${attendance.id}`,
      name: attendance.user.name ?? "Unnamed",
      image: attendance.user.image,
      roomNo: attendance.user.roomNo,
      isGuest: false,
      requestedBy: null,
      mealTime: attendance.mealTime,
      bucket,
      meals: 1,
    })
  }

  for (const guest of guestMeals) {
    const offers = offersBySlot.get(guest.mealTime)
    const headline: MealBucket =
      (offers?.[0] as Exclude<MealBucket, "VEG"> | undefined) ?? "VEG"

    let bucket: MealBucket
    if (guest.type === MealType.VEG) bucket = "VEG"
    else if (guest.nonVegType === NonVegType.NONE) bucket = headline
    else bucket = guest.nonVegType

    rows.push({
      id: `guest-${guest.id}`,
      name: guest.name,
      image: null,
      roomNo: null,
      isGuest: true,
      requestedBy: guest.user.name ?? "Unknown",
      mealTime: guest.mealTime,
      bucket,
      meals: guest.numberOfMeals,
    })
  }

  return rows
}
