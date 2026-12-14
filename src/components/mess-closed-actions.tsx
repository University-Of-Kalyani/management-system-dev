"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { ArrowsClockwise, SignOut } from "@phosphor-icons/react"

import { signOutAction } from "@/lib/auth-actions"
import { Button } from "@/components/ui/button"

export function MessClosedActions() {
  const router = useRouter()
  const [isRetrying, startRetry] = useTransition()
  const [isSigningOut, startSignOut] = useTransition()

  return (
    <div className="flex flex-col gap-3">
      <Button
        type="button"
        variant="outline"
        className="w-full"
        disabled={isRetrying}
        onClick={() =>
          startRetry(() => {
            router.refresh()
            router.push("/")
          })
        }
      >
        <ArrowsClockwise className="mr-2 h-4 w-4" />
        {isRetrying ? "Checking..." : "Check again"}
      </Button>

      <Button
        type="button"
        variant="outline"
        className="w-full"
        disabled={isSigningOut}
        onClick={() => startSignOut(() => void signOutAction())}
      >
        <SignOut className="mr-2 h-4 w-4" />
        Sign Out
      </Button>
    </div>
  )
}
