import { useCallback, useSyncExternalStore } from 'react'

export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (notify: () => void) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', notify)
      return () => mq.removeEventListener('change', notify)
    },
    [query],
  )
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches)
}

export const useReduced = () => useMediaQuery('(prefers-reduced-motion: reduce)')

/** Phones and tablets, where heavy effects are swapped for lighter ones. Keep in step with index.css. */
export const useLite = () => useMediaQuery('(max-width: 767px), (hover: none)')
