import { describe, expect, it } from "vitest"

import {
  ACTIVITY_LOG_ACTION_TYPES,
  levelOfActivityLog,
} from "@/lib/activity-log-display"

describe("levelOfActivityLog", () => {
  it("does not show an issued fine as an error", () => {
    expect(levelOfActivityLog("FINE_ISSUED")).toBe("warning")
  })

  it("still flags real failures and removals as errors", () => {
    expect(levelOfActivityLog("DELETE")).toBe("error")
    expect(levelOfActivityLog("USER_SUSPENDED")).toBe("error")
    expect(levelOfActivityLog("PAYMENT_FAILED")).toBe("error")
  })

  it("keeps an issued fine out of the error level for every logged action", () => {
    const errors = ACTIVITY_LOG_ACTION_TYPES.filter(
      (type) => levelOfActivityLog(type) === "error"
    )
    expect(errors).not.toContain("FINE_ISSUED")
  })
})
