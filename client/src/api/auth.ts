import type { StaffMember } from '../types'
import { apiFetch } from './client'

export async function login(email: string, password: string): Promise<StaffMember> {
  const { staff } = await apiFetch<{ staff: StaffMember }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  return staff
}

export async function logout(): Promise<void> {
  await apiFetch<null>('/api/auth/logout', { method: 'POST' })
}

/** Returns the logged-in staff member, or null when not logged in. */
export async function getCurrentStaff(): Promise<StaffMember | null> {
  try {
    return (await apiFetch<{ staff: StaffMember }>('/api/auth/me')).staff
  } catch {
    return null
  }
}
