import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { DataTableSkeleton } from "@/components/data-table/data-table-skeleton"

export default function Loading() {
  return (
    <div className="w-full flex-1 space-y-6 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Skeleton className="h-6 w-6" />
          <div className="space-y-2">
            <Skeleton className="h-7 w-44" />
            <Skeleton className="h-4 w-72 max-w-full" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-9 w-9" />
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-9 w-9" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Skeleton className="h-9 w-28" />
        <Separator className="flex-1" />
        <Skeleton className="h-9 w-28" />
        <Separator className="flex-1" />
        <Skeleton className="h-9 w-28" />
      </div>

      <Card>
        <CardHeader className="space-y-2">
          <Skeleton className="h-6 w-56" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Skeleton className="h-20" />
            <Skeleton className="h-20" />
            <Skeleton className="h-20" />
            <Skeleton className="h-20" />
          </div>
          <Skeleton className="h-4 w-full" />
          <div className="flex justify-end">
            <Skeleton className="h-9 w-44" />
          </div>
        </CardContent>
      </Card>

      <DataTableSkeleton
        columnCount={4}
        rowCount={6}
        searchableColumnCount={1}
        filterableColumnCount={0}
        cellWidths={["16rem", "6rem", "8rem", "8rem"]}
        shrinkZero
      />
    </div>
  )
}
