import { Metadata } from "next"
import { redirect } from "next/navigation"

import getSession from "@/lib/get-session"
import { isBlockedByClosure } from "@/lib/mess-closure"
import { MessClosedScreen } from "@/components/MessClosedScreen"

export const metadata: Metadata = {
  title: "Mess Closed",
}

export default async function MessClosedPage() {
  const session = await getSession()
  if (!session?.user) redirect("/login")
  if (!(await isBlockedByClosure(session.user.role))) redirect("/")

  return <MessClosedScreen />
}
