import { useSyncExternalStore } from 'react';
import { todayIsoDate } from './dates';

const CHECK_INTERVAL_MS = 60_000;

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, CHECK_INTERVAL_MS);
  return () => clearInterval(timer);
}

/** The current calendar day; re-renders when it changes, e.g. in a tab left open overnight. */
export const useToday = () => useSyncExternalStore(subscribe, () => todayIsoDate());
