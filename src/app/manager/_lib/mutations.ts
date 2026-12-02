import { useMutation, useQueryClient } from "@tanstack/react-query"
import { HTTPError } from "ky"

import {
  DailyMealActivity,
  GuestMeal,
  GuestMealStatusType,
} from "@/lib/generated/prisma"
import kyInstance from "@/lib/ky"
import { toast } from "@/lib/toast"

import { updateGuestMealStatus } from "./action"

type UpdateGuestMealInput = {
  id: string
  status: GuestMealStatusType
}

export function useUpdateGuestMealStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, status }: UpdateGuestMealInput) =>
      updateGuestMealStatus({ requestId: id, status }),

    onMutate: async ({ id }) => {
      await queryClient.cancelQueries({
        queryKey: ["guest-meals", "manager", "pending"],
      })

      const previousRequests = queryClient.getQueryData<GuestMeal[]>([
        "guest-meals",
        "manager",
        "pending",
      ])

      if (previousRequests) {
        queryClient.setQueryData<GuestMeal[]>(
          ["guest-meals", "manager", "pending"],
          previousRequests.filter((request) => request.id !== id)
        )
      }

      return { previousRequests }
    },

    onError: (error, _variables, context) => {
      if (context?.previousRequests) {
        queryClient.setQueryData(
          ["guest-meals", "manager", "pending"],
          context.previousRequests
        )
      }

      toast.error("Failed to update guest meal request.")
      console.error("Mutation error:", error)
    },

    onSuccess: (result, { status }) => {
      if (result.status === "success") {
        toast.success(
          status === "APPROVED"
            ? "Request approved successfully."
            : "Request declined successfully."
        )
      } else {
        toast.error(result.message || "Unexpected error occurred.")
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["guest-meals", "manager", "pending"],
      })
    },
  })
}
export function useGenerateMealData() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (): Promise<DailyMealActivity> =>
      kyInstance.post("/api/manager/meal").json(),

    onSuccess: () => {
      toast.success("Successfully generated today's meal data.")
      queryClient.invalidateQueries({ queryKey: ["daily-meal-activity"] })
    },

    onError: async (err) => {
      // ky's own message is only the status line; the route's reason (pending
      // guest requests, already generated) is in the body.
      let message = err.message
      if (err instanceof HTTPError) {
        const body = await err.response
          .json<{ error?: string }>()
          .catch(() => null)
        if (body?.error) message = body.error
      }
      toast.error(
        message || "An unexpected error occurred. Please try again later."
      )
      // A guest request may have been raised since the page loaded.
      queryClient.invalidateQueries({
        queryKey: ["guest-meals", "manager", "pending"],
      })
    },
  })
}
