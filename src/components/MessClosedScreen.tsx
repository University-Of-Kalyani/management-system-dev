import { BottleNotFound } from "@/components/ui/bottle-page-not-found"
import { MessClosedActions } from "@/components/mess-closed-actions"

export function MessClosedScreen() {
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
