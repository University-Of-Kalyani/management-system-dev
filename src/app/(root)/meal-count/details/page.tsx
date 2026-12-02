import * as React from "react"
import Link from "next/link"
import { SearchParams } from "@/types"
import { ArrowLeft, Users } from "@phosphor-icons/react/ssr"

import { formatIST } from "@/lib/date"
import { requireUser } from "@/lib/require-user"
import { DataTableSkeleton } from "@/components/data-table/data-table-skeleton"
import { PageContainer, PageHeader } from "@/components/page-container"

import { MealCountDetailsTable } from "./_components/meal-count-details-table"
import { getPaginatedMealCountRows } from "./_lib/actions"
import { searchParamsSchema, type MealCountKind } from "./_lib/validations"

export const metadata = {
  title: "Meal Count Details",
}

const COPY: Record<MealCountKind, { title: string; description: string }> = {
  total: {
    title: "Total Meals",
    description: "Every boarder and guest meal in today's generated counts.",
  },
  guest: {
    title: "Guest Meals",
    description: "Today's approved guest meals and who requested each one.",
  },
  veg: {
    title: "Vegetarian",
    description: "Boarders and guests having vegetarian today.",
  },
  nonveg: {
    title: "Non-Veg",
    description: "Boarders and guests having non-veg today.",
  },
}

export default async function MealCountDetailsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  await requireUser()

  const search = searchParamsSchema.parse(await searchParams)
  const rowsPromise = getPaginatedMealCountRows(search)
  const { title, description } = COPY[search.kind]

  return (
    <PageContainer>
      <Link
        href="/meal-count"
        className="text-muted-foreground hover:text-foreground -mb-2 inline-flex items-center gap-1.5 text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to meal count
      </Link>
      <PageHeader
        icon={Users}
        title={title}
        description={`${description} ${formatIST(new Date(), "EEEE, dd MMM yyyy")}`}
      />
      <React.Suspense
        fallback={
          <DataTableSkeleton
            columnCount={6}
            searchableColumnCount={1}
            filterableColumnCount={0}
            cellWidths={["14rem", "7rem", "10rem", "7rem", "8rem", "5rem"]}
            shrinkZero
          />
        }
      >
        <MealCountDetailsTable rowsPromise={rowsPromise} />
      </React.Suspense>
    </PageContainer>
  )
}
