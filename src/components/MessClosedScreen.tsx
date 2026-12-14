import Link from "next/link"

import { BottleNotFound } from "@/components/ui/bottle-page-not-found"
import { buttonVariants } from "@/components/ui/button"
import { MessClosedActions } from "@/components/mess-closed-actions"

export function MessClosedScreen({
  forPrefect = false,
}: {
  forPrefect?: boolean
}) {
  if (forPrefect) {
    return (
      <BottleNotFound
        fullScreen={false}
        className="min-h-[calc(100dvh-3.5rem)]"
        eyebrow="You closed the mess"
        title="The mess is taking a nap."
        description="Everyone else sees this screen too. Head to the Mess Prefect panel to wake it up again."
        actions={
          <Link href="/mess-prefect" className={buttonVariants()}>
            Go to Mess Prefect Panel
          </Link>
        }
      />
    )
  }

  return (
    <BottleNotFound
      eyebrow="Mess closed · back soon"
      title="The mess is taking a nap."
      description="No dal, no rice, no app for now. Dig out that emergency Maggi packet and check back in a little while."
      actions={
        <div className="w-full max-w-xs">
          <MessClosedActions />
        </div>
      }
    />
  )
}
