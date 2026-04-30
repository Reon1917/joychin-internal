import type { AppUser, UserRole } from "@/types/domain"

export const SESSION_USER_KEY = "joychin.currentUser"

export function normalizeUserRole(role: string | null | undefined): UserRole {
  if (role === "assistant") return "user"
  if (role === "admin" || role === "manager" || role === "user") return role
  return "user"
}

export function userRoleLabel(role: string | null | undefined) {
  const labels: Record<Exclude<UserRole, "assistant">, string> = {
    admin: "系統管理員",
    manager: "經理",
    user: "一般使用者",
  }
  return labels[normalizeUserRole(role) as Exclude<UserRole, "assistant">]
}

export function sanitizeUserSession(user: AppUser): AppUser {
  const { password_hash, ...safeUser } = user
  void password_hash
  return {
    ...safeUser,
    role: normalizeUserRole(safeUser.role),
  }
}

export function canManage(user: AppUser | null) {
  const role = normalizeUserRole(user?.role)
  return role === "admin" || role === "manager"
}
