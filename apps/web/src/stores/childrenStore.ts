import { create } from 'zustand'
import type { Child } from '@/types'

const STORAGE_KEY = 'dislexia-children:v2'
/** v1 stored the child fields in Spanish. Drop this once the backend owns children. */
const LEGACY_STORAGE_KEY = 'dislexia-children:v1'

interface LegacyChild {
  id: string
  nombre: string
  apellido: string
  edad?: number
}

interface ChildrenState {
  byUser: Record<string, Child[]>
  addChild: (userId: string, child: Omit<Child, 'id'>) => void
  updateChild: (userId: string, child: Child) => void
  deleteChild: (userId: string, childId: string) => void
}

/** One-time migration of v1 records (Spanish field names) into the v2 shape. */
function migrateLegacy(): Record<string, Child[]> | null {
  const raw = localStorage.getItem(LEGACY_STORAGE_KEY)
  if (!raw) return null

  const legacy = JSON.parse(raw) as Record<string, LegacyChild[]>
  const migrated = Object.fromEntries(
    Object.entries(legacy).map(([userId, children]) => [
      userId,
      children.map(({ id, nombre, apellido, edad }) => ({
        id,
        firstName: nombre,
        lastName: apellido,
        age: edad,
      })),
    ]),
  )

  localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated))
  localStorage.removeItem(LEGACY_STORAGE_KEY)
  return migrated
}

function loadStored(): Record<string, Child[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as Record<string, Child[]>
    return migrateLegacy() ?? {}
  } catch {
    return {}
  }
}

function persist(byUser: Record<string, Child[]>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(byUser))
  } catch {
    // ignore
  }
}

export const useChildrenStore = create<ChildrenState>((set) => ({
  byUser: loadStored(),

  addChild: (userId, child) => {
    const newChild: Child = {
      ...child,
      id: `child-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    }
    set((s) => {
      const next = {
        ...s.byUser,
        [userId]: [...(s.byUser[userId] ?? []), newChild],
      }
      persist(next)
      return { byUser: next }
    })
  },

  updateChild: (userId, child) => {
    set((s) => {
      const next = {
        ...s.byUser,
        [userId]: (s.byUser[userId] ?? []).map((c) => (c.id === child.id ? child : c)),
      }
      persist(next)
      return { byUser: next }
    })
  },

  deleteChild: (userId, childId) => {
    set((s) => {
      const next = {
        ...s.byUser,
        [userId]: (s.byUser[userId] ?? []).filter((c) => c.id !== childId),
      }
      persist(next)
      return { byUser: next }
    })
  },
}))
