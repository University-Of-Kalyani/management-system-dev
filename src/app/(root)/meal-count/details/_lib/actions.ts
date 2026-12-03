"use server"

import { requireUser } from "@/lib/require-user"

import { getTodaysMealCountRows, type MealCountRow } from "./rows"
import type { GetMealCountDetailsSchema, MealCountKind } from "./validations"

interface PaginatedMealCountRows {
  data: MealCountRow[]
  totalRows: number
  pageCount: number
}

// Not exported: a "use server" file may only export async functions.
function matchesKind(row: MealCountRow, kind: MealCountKind) {
  switch (kind) {
    case "guest":
      return row.isGuest
    case "veg":
      return row.bucket === "VEG"
    case "nonveg":
      return row.bucket !== "VEG"
    default:
      return true
  }
}

/**
 * Filtering, search and paging all run over the day's in-memory list: one
 * hostel's headcount for a day is small, and the card totals are the same
 * list summed, so they cannot disagree with the table.
 */
export async function getPaginatedMealCountRows(
  input: GetMealCountDetailsSchema
): Promise<PaginatedMealCountRows> {
  await requireUser()

  const all = await getTodaysMealCountRows()
  const { kind, page, per_page, name } = input

  const needle = name?.toLowerCase()
  const filtered = all
    .filter((row) => matchesKind(row, kind))
    .filter(
      (row) =>
        !needle ||
        row.name.toLowerCase().includes(needle) ||
        (row.requestedBy ?? "").toLowerCase().includes(needle)
    )
    .sort(
      (a, b) =>
        a.mealTime.localeCompare(b.mealTime) ||
        Number(a.isGuest) - Number(b.isGuest) ||
        a.name.localeCompare(b.name)
    )

  const totalRows = filtered.length
  const offset = (page - 1) * per_page

  return {
    data: filtered.slice(offset, offset + per_page),
    totalRows,
    pageCount: Math.max(1, Math.ceil(totalRows / per_page)),
  }
}
