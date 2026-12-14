"use client"

import { useState, useTransition } from "react"

import { toast } from "@/lib/toast"
import { cn } from "@/lib/utils"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

import { setMessClosed } from "../_lib/actions"

export function MessClosureCard({ closed }: { closed: boolean }) {
  const [isPending, startTransition] = useTransition()
  const [confirmOpen, setConfirmOpen] = useState(false)

  function apply(next: boolean) {
    startTransition(async () => {
      const result = await setMessClosed(next)
      if (result.status === "success") {
        toast.success(result.message)
      } else {
        toast.error(result.message)
      }
    })
  }

  return (
    <Card className={cn(closed && "border-destructive/40")}>
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <CardTitle>Mess status</CardTitle>
          <Badge variant={closed ? "destructive" : "secondary"}>
            {closed ? "Closed" : "Open"}
          </Badge>
        </div>
        <CardDescription>
          Closing the mess blocks the whole app for managers, boarders and
          everyone else. Only you and admins can still use it.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="mess-closed" className="text-sm font-medium">
            Close the mess
          </Label>
          <Switch
            id="mess-closed"
            checked={closed}
            disabled={isPending}
            onCheckedChange={(checked) =>
              checked ? setConfirmOpen(true) : apply(false)
            }
          />
        </div>
      </CardContent>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Close the mess for everyone?</AlertDialogTitle>
            <AlertDialogDescription>
              Managers, boarders and everyone else will only see a
              &ldquo;temporarily closed&rdquo; screen until you open it again.
              You and admins keep full access.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => apply(true)}>
              Close the mess
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}
