'use client';

import { useSyncExternalStore } from 'react';

/**
 * Below this width the shell lays out for a phone: the sidebar and the
 * drawer open over the content instead of beside it.
 */
export const NARROW_SCREEN_QUERY = '(max-width: 767px)';

function subscribe(onChange: () => void): () => void {
  const query = window.matchMedia(NARROW_SCREEN_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/** Whether the window is phone-narrow ({@link NARROW_SCREEN_QUERY}); false when rendered on a server */
export function useNarrowScreen(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(NARROW_SCREEN_QUERY).matches,
    () => false,
  );
}
