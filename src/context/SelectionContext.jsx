import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import {
  getCompareIds,
  getFavoriteIds,
  toggleCompareId,
  toggleFavoriteId,
} from '../utils/storage'

const SelectionContext = createContext(null)

export function SelectionProvider({ children }) {
  const [v, setV] = useState(0)
  const bump = useCallback(() => setV((x) => x + 1), [])

  const compareIds = useMemo(() => getCompareIds(), [v])
  const favoriteIds = useMemo(() => getFavoriteIds(), [v])

  const toggleCompare = useCallback(
    (id) => {
      const r = toggleCompareId(id)
      bump()
      return r
    },
    [bump]
  )

  const toggleFavorite = useCallback(
    (id) => {
      toggleFavoriteId(id)
      bump()
    },
    [bump]
  )

  const value = useMemo(
    () => ({
      compareIds,
      favoriteIds,
      toggleCompare,
      toggleFavorite,
      compareCount: compareIds.length,
    }),
    [compareIds, favoriteIds, toggleCompare, toggleFavorite]
  )

  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>
}

export function useSelection() {
  const ctx = useContext(SelectionContext)
  if (!ctx) throw new Error('useSelection must be used within SelectionProvider')
  return ctx
}
