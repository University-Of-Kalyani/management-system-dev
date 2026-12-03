import { type Column } from "@tanstack/react-table"

const ACTION_COLUMN_IDS = ["actions", "action"]

export const STICKY_CELL_CLASS =
  "bg-background group-hover/row:bg-[color-mix(in_oklab,var(--muted)_50%,var(--background))] group-data-[state=selected]/row:bg-muted"

function isActionColumn<TData>(column: Column<TData>) {
  return ACTION_COLUMN_IDS.includes(column.id)
}

export function isStickyColumn<TData>(column: Column<TData>) {
  return Boolean(column.getIsPinned()) || isActionColumn(column)
}

export function getCommonPinningStyles<TData>({
  column,
}: {
  column: Column<TData>
}): React.CSSProperties {
  const stateSide = column.getIsPinned()
  const isAction = isActionColumn(column)
  const isPinned = stateSide || (isAction ? "right" : false)
  const isLastLeftPinnedColumn =
    isPinned === "left" && column.getIsLastColumn("left")
  const isFirstRightPinnedColumn =
    isPinned === "right" &&
    (stateSide ? column.getIsFirstColumn("right") : true)

  return {
    boxShadow: isLastLeftPinnedColumn
      ? "-5px 0 5px -5px var(--border) inset"
      : isFirstRightPinnedColumn
        ? "5px 0 5px -5px var(--border) inset"
        : undefined,
    left: isPinned === "left" ? `${column.getStart("left")}px` : undefined,
    right:
      isPinned === "right"
        ? stateSide
          ? `${column.getAfter("right")}px`
          : 0
        : undefined,
    position: isPinned ? "sticky" : "relative",
    width: isAction && !stateSide ? undefined : column.getSize(),
    zIndex: isPinned ? 1 : 0,
  }
}
