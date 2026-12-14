import "server-only"

import { cache } from "react"
import { redirect } from "next/navigation"

import { canEnterClosedMess } from "@/lib/authz"
import type { UserRoleType } from "@/lib/generated/prisma"
import { MESS_CONFIG_ID } from "@/lib/mess-config"
import prisma from "@/lib/prisma"

/**
 * Read straight from the database, never through the shared Redis cache the
 * rest of the mess config uses. This flag locks the whole app, so a stale or
 * cross-environment cached "closed" must not be able to shut everyone out.
 * Per request only, so the layouts that ask share one query.
 */
export const isMessClosed = cache(async (): Promise<boolean> => {
  const row = await prisma.messConfig.findUnique({
    where: { id: MESS_CONFIG_ID },
    select: { messClosed: true },
  })
  return row?.messClosed ?? false
})

/** Whether this role should see the closed screen instead of the app. */
export async function isBlockedByClosure(
  role: UserRoleType | null | undefined
): Promise<boolean> {
  if (canEnterClosedMess(role)) return false
  return isMessClosed()
}

/** Sends a blocked role to the closed screen. Shared by the page guards. */
export async function redirectIfMessClosed(
  role: UserRoleType | null | undefined
): Promise<void> {
  if (await isBlockedByClosure(role)) redirect("/mess-closed")
}
