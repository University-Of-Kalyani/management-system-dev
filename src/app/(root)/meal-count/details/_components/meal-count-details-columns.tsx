"use client"

import { ColumnDef } from "@tanstack/react-table"

import { BUCKET_LABELS } from "@/lib/meal-priority"
import { Badge } from "@/components/ui/badge"
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header"
import UserAvatar from "@/components/UserAvatar"

import type { MealCountRow } from "../_lib/rows"

export function getColumns(): ColumnDef<MealCountRow>[] {
  return [
    {
      accessorKey: "name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Name" />
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <UserAvatar size={32} avatarUrl={row.original.image} />
          <div className="flex flex-col">
            <span className="font-medium">{row.original.name}</span>
            {row.original.roomNo && (
              <span className="text-muted-foreground text-xs">
                Room {row.original.roomNo}
              </span>
            )}
          </div>
        </div>
      ),
    },
    {
      accessorKey: "isGuest",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Type" />
      ),
      cell: ({ row }) => (
        <Badge variant={row.original.isGuest ? "secondary" : "outline"}>
          {row.original.isGuest ? "Guest" : "Boarder"}
        </Badge>
      ),
    },
    {
      accessorKey: "requestedBy",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Requested by" />
      ),
      cell: ({ row }) => row.original.requestedBy ?? "—",
    },
    {
      accessorKey: "mealTime",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Meal" />
      ),
      cell: ({ row }) =>
        row.original.mealTime.charAt(0) +
        row.original.mealTime.slice(1).toLowerCase(),
    },
    {
      accessorKey: "bucket",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Serving" />
      ),
      cell: ({ row }) => BUCKET_LABELS[row.original.bucket],
    },
    {
      accessorKey: "meals",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Meals" />
      ),
      cell: ({ row }) => (
        <span className="tabular-nums">{row.original.meals}</span>
      ),
    },
  ]
}
