import { describe, expect, it } from "vitest"

import { canEnterClosedMess } from "@/lib/authz"
import { UserRoleType } from "@/lib/generated/prisma"

describe("canEnterClosedMess", () => {
  it("lets the mess prefect and admins through", () => {
    expect(canEnterClosedMess(UserRoleType.MESS_PREFECT)).toBe(true)
    expect(canEnterClosedMess(UserRoleType.ADMIN)).toBe(true)
    expect(canEnterClosedMess(UserRoleType.SUPER_ADMIN)).toBe(true)
  })

  it("shuts out managers and everyone below", () => {
    for (const role of [
      UserRoleType.MANAGER,
      UserRoleType.AUDITOR,
      UserRoleType.STAFF,
      UserRoleType.STUDENT,
      UserRoleType.TEMPORARY_BOARDER,
    ]) {
      expect(canEnterClosedMess(role)).toBe(false)
    }
  })

  it("shuts out a missing role", () => {
    expect(canEnterClosedMess(null)).toBe(false)
    expect(canEnterClosedMess(undefined)).toBe(false)
  })
})
