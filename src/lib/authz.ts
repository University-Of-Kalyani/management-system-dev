import { UserRoleType } from "@/lib/generated/prisma"

/**
 * Roles that have manager-level access. MessPrefect inherits every Manager
 * capability, so it passes all manager guards and API checks.
 */
export const MANAGER_ROLES: UserRoleType[] = [
  UserRoleType.MANAGER,
  UserRoleType.MESS_PREFECT,
]

/** True when the role may use manager features (Manager or MessPrefect). */
export function canManage(role: UserRoleType | null | undefined): boolean {
  return role != null && MANAGER_ROLES.includes(role)
}

/**
 * True only for a plain Manager. Operational write actions — generating the
 * daily meal count and approving/rejecting guest meals — are Manager-only;
 * MessPrefect has read/oversight access to these but cannot perform them.
 */
export function isManager(role: UserRoleType | null | undefined): boolean {
  return role === UserRoleType.MANAGER
}

/**
 * Roles that can still use the app while the mess is closed: the mess prefect
 * who closed it, and the admins above them. Managers are shut out with
 * everyone else.
 */
export const CLOSURE_EXEMPT_ROLES: UserRoleType[] = [
  UserRoleType.MESS_PREFECT,
  UserRoleType.ADMIN,
  UserRoleType.SUPER_ADMIN,
]

export function canEnterClosedMess(
  role: UserRoleType | null | undefined
): boolean {
  return role != null && CLOSURE_EXEMPT_ROLES.includes(role)
}
