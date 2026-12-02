"use client"

import * as React from "react"
import type { DataTableFilterField } from "@/types"

import { useDataTable } from "@/hooks/use-data-table"
import { DataTable } from "@/components/data-table/data-table"
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar"

import { getPaginatedMealCountRows } from "../_lib/actions"
import type { MealCountRow } from "../_lib/rows"
import { getColumns } from "./meal-count-details-columns"

export function MealCountDetailsTable({
  rowsPromise,
}: {
  rowsPromise: ReturnType<typeof getPaginatedMealCountRows>
}) {
  const { data, pageCount, totalRows } = React.use(rowsPromise)

  const columns = React.useMemo(() => getColumns(), [])

  const filterFields: DataTableFilterField<MealCountRow>[] = [
    {
      label: "Name",
      value: "name",
      placeholder: "Search by name or requester...",
    },
  ]

  const { table } = useDataTable({
    data,
    columns,
    pageCount,
    filterFields,
    state: {
      sorting: [{ id: "mealTime", desc: false }],
      pagination: { pageIndex: 0, pageSize: 10 },
    },
  })

  return (
    <DataTable totalRows={totalRows} table={table}>
      <DataTableToolbar table={table} filterFields={filterFields} />
    </DataTable>
  )
}
