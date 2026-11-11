/**
 * School group (tenant) the Super Admin is currently working in.
 * School users never need this: their tenant comes from the "tenant_id" claim of their JWT,
 * and the API ignores X-Tenant for them.
 */

export const TENANT_HEADER = 'X-Tenant'
const SELECTED_TENANT = 'selectedTenant'
export const SUPER_ADMIN_ROLE = 'SuperAdmin'

/** Identifier of the selected school group (e.g. "demo"), or null for platform-level work. */
export function getSelectedTenant(): string | null {
  const v = localStorage.getItem(SELECTED_TENANT)
  return v?.trim() ? v.trim() : null
}

/** Pass null to leave the school group and return to platform-level work. */
export function setSelectedTenant(identifier: string | null): void {
  if (identifier?.trim()) localStorage.setItem(SELECTED_TENANT, identifier.trim())
  else localStorage.removeItem(SELECTED_TENANT)
}
